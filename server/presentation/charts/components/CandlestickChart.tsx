"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  LineSeries,
  ColorType,
  CrosshairMode,
  LineStyle,
  type IChartApi,
  type Time,
} from "lightweight-charts";
import type { Candle } from "@/domain/market/market.types";

export type DrawingTool = "cursor" | "hline" | "trendline" | "ray";

interface CrosshairCandle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface SvgPreview {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

interface Props {
  candles: Candle[];
  onCrosshairMove?: (candle: CrosshairCandle | null) => void;
  activeTool: DrawingTool;
  clearKey: number;
}

export function CandlestickChart({ candles, onCrosshairMove, activeTool, clearKey }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const candleSeriesRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const volumeSeriesRef = useRef<any>(null);

  // Drawing refs — price lines and trend line series
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const priceLineRefs = useRef<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const trendSeriesRefs = useRef<any[]>([]);

  // Live drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [preview, setPreview] = useState<SvgPreview | null>(null);
  const drawStartRef = useRef<{ x: number; y: number } | null>(null);

  // ── Chart init ────────────────────────────────────────────────────────────────

  const initChart = useCallback(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "#0f1117" },
        textColor: "#9ca3af",
        fontFamily: "Inter, sans-serif",
        fontSize: 12,
      },
      grid: {
        vertLines: { color: "#1f2937" },
        horzLines: { color: "#1f2937" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: "#4b5563", labelBackgroundColor: "#1f2937" },
        horzLine: { color: "#4b5563", labelBackgroundColor: "#1f2937" },
      },
      rightPriceScale: { borderColor: "#1f2937" },
      timeScale: { borderColor: "#1f2937", timeVisible: true, secondsVisible: false },
      handleScroll: true,
      handleScale: true,
    });

    chartRef.current = chart;

    candleSeriesRef.current = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderUpColor: "#22c55e",
      borderDownColor: "#ef4444",
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    volumeSeriesRef.current = chart.addSeries(HistogramSeries, {
      priceScaleId: "volume",
      priceFormat: { type: "volume" as const },
    });

    chart.priceScale("volume").applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } });

    if (onCrosshairMove) {
      chart.subscribeCrosshairMove((param) => {
        if (!param.time || !candleSeriesRef.current) {
          onCrosshairMove(null);
          return;
        }
        const bar = param.seriesData.get(candleSeriesRef.current) as
          | { open: number; high: number; low: number; close: number }
          | undefined;
        if (bar) {
          onCrosshairMove({ time: param.time as number, ...bar });
        } else {
          onCrosshairMove(null);
        }
      });
    }

    const ro = new ResizeObserver(() => {
      if (containerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    });
    ro.observe(containerRef.current);

    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const cleanup = initChart();
    return () => {
      cleanup?.();
      chartRef.current?.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
      priceLineRefs.current = [];
      trendSeriesRefs.current = [];
    };
  }, [initChart]);

  useEffect(() => {
    if (!candleSeriesRef.current || !volumeSeriesRef.current || !candles.length) return;

    const sorted = [...candles].sort((a, b) => a.time - b.time);

    candleSeriesRef.current.setData(
      sorted.map((c) => ({
        time: c.time as Time,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }))
    );

    volumeSeriesRef.current.setData(
      sorted.map((c) => ({
        time: c.time as Time,
        value: c.volume,
        color: c.close >= c.open ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)",
      }))
    );

    chartRef.current?.timeScale().fitContent();
  }, [candles]);

  // ── Clear all drawings ────────────────────────────────────────────────────────

  const clearAllDrawings = useCallback(() => {
    priceLineRefs.current.forEach((pl) => {
      try { candleSeriesRef.current?.removePriceLine(pl); } catch { /* ignore */ }
    });
    priceLineRefs.current = [];

    trendSeriesRefs.current.forEach((s) => {
      try { chartRef.current?.removeSeries(s); } catch { /* ignore */ }
    });
    trendSeriesRefs.current = [];
  }, []);

  useEffect(() => {
    if (clearKey > 0) clearAllDrawings();
  }, [clearKey, clearAllDrawings]);

  // ── Drawing event handlers ────────────────────────────────────────────────────

  const getRelCoords = (e: React.MouseEvent) => {
    const rect = containerRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const { x, y } = getRelCoords(e);

    if (activeTool === "hline") {
      const price = candleSeriesRef.current?.coordinateToPrice(y);
      if (price != null) {
        const pl = candleSeriesRef.current.createPriceLine({
          price,
          color: "#facc15",
          lineWidth: 1,
          lineStyle: LineStyle.Dashed,
          axisLabelVisible: true,
          title: "",
        });
        priceLineRefs.current.push(pl);
      }
      return;
    }

    if (activeTool === "trendline" || activeTool === "ray") {
      drawStartRef.current = { x, y };
      setIsDrawing(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing || !drawStartRef.current) return;
    const { x, y } = getRelCoords(e);
    setPreview({ x1: drawStartRef.current.x, y1: drawStartRef.current.y, x2: x, y2: y });
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDrawing || !drawStartRef.current) return;
    const { x: x2, y: y2 } = getRelCoords(e);

    const chart = chartRef.current;
    const series = candleSeriesRef.current;
    if (!chart || !series) { resetDraw(); return; }

    const rawT1 = chart.timeScale().coordinateToTime(drawStartRef.current.x) as number | null;
    const rawT2 = chart.timeScale().coordinateToTime(x2) as number | null;
    const rawP1 = series.coordinateToPrice(drawStartRef.current.y);
    const rawP2 = series.coordinateToPrice(y2);

    if (rawT1 == null || rawT2 == null || rawP1 == null || rawP2 == null || rawT1 === rawT2) {
      resetDraw();
      return;
    }

    // Sort so time is ascending
    const [t1, p1, t2, p2] =
      rawT1 < rawT2
        ? [rawT1, rawP1, rawT2, rawP2]
        : [rawT2, rawP2, rawT1, rawP1];

    // For a ray: extend the line to the right edge
    let lineData: { time: Time; value: number }[];

    if (activeTool === "ray") {
      // Compute slope in price/time units and extend to the last available candle time
      const sorted = [...candles].sort((a, b) => a.time - b.time);
      const lastTime = sorted[sorted.length - 1]?.time ?? t2;
      const slope = (p2 - p1) / (t2 - t1);
      const extendedPrice = p1 + slope * ((lastTime as number) - t1);

      lineData = [
        { time: t1 as Time, value: p1 },
        { time: lastTime as Time, value: extendedPrice },
      ];
    } else {
      lineData = [
        { time: t1 as Time, value: p1 },
        { time: t2 as Time, value: p2 },
      ];
    }

    const lineSeries = chart.addSeries(LineSeries, {
      color: "#facc15",
      lineWidth: 1,
      lineStyle: LineStyle.Solid,
      crosshairMarkerVisible: false,
      lastValueVisible: false,
      priceLineVisible: false,
    });
    lineSeries.setData(lineData);
    trendSeriesRefs.current.push(lineSeries);

    resetDraw();
  };

  function resetDraw() {
    setIsDrawing(false);
    setPreview(null);
    drawStartRef.current = null;
  }

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {activeTool !== "cursor" && (
        <div
          className="absolute inset-0 z-10"
          style={{ cursor: "crosshair" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={resetDraw}
        >
          <svg className="w-full h-full pointer-events-none">
            {preview && (
              <line
                x1={preview.x1}
                y1={preview.y1}
                x2={preview.x2}
                y2={preview.y2}
                stroke="#facc15"
                strokeWidth="1.5"
                strokeDasharray="6,3"
              />
            )}
          </svg>
        </div>
      )}
    </div>
  );
}
