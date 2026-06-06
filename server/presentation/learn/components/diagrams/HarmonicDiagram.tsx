interface Pt { x: number; y: number; label: string }
interface HarmonicDef {
  points: Pt[];        // XABCD or ABCD
  bullish: boolean;
  ratios?: { pos: [number, number]; text: string }[];
}

const DEFS: Record<string, HarmonicDef> = {
  "abcd-bull": {
    bullish: true,
    points: [
      { x: 50,  y: 35,  label: "A" },
      { x: 120, y: 110, label: "B" },
      { x: 175, y: 65,  label: "C" },
      { x: 248, y: 120, label: "D" },
    ],
    ratios: [
      { pos: [85, 68],  text: "0.618" },
      { pos: [212, 88], text: "1.272" },
    ],
  },
  "abcd-bear": {
    bullish: false,
    points: [
      { x: 50,  y: 125, label: "A" },
      { x: 120, y: 50,  label: "B" },
      { x: 175, y: 95,  label: "C" },
      { x: 248, y: 42,  label: "D" },
    ],
    ratios: [
      { pos: [85, 92],  text: "0.618" },
      { pos: [212, 72], text: "1.272" },
    ],
  },
  "gartley-bull": {
    bullish: true,
    points: [
      { x: 18,  y: 115, label: "X" },
      { x: 72,  y: 30,  label: "A" },
      { x: 128, y: 90,  label: "B" },
      { x: 178, y: 55,  label: "C" },
      { x: 248, y: 105, label: "D" },
    ],
    ratios: [
      { pos: [100, 55], text: "0.618" },
      { pos: [216, 78], text: "0.786" },
    ],
  },
  "gartley-bear": {
    bullish: false,
    points: [
      { x: 18,  y: 45,  label: "X" },
      { x: 72,  y: 130, label: "A" },
      { x: 128, y: 70,  label: "B" },
      { x: 178, y: 105, label: "C" },
      { x: 248, y: 55,  label: "D" },
    ],
    ratios: [
      { pos: [100, 105], text: "0.618" },
      { pos: [216, 82],  text: "0.786" },
    ],
  },
  "butterfly-bull": {
    bullish: true,
    points: [
      { x: 18,  y: 95,  label: "X" },
      { x: 70,  y: 28,  label: "A" },
      { x: 130, y: 82,  label: "B" },
      { x: 178, y: 45,  label: "C" },
      { x: 248, y: 128, label: "D" },
    ],
    ratios: [
      { pos: [100, 50], text: "0.786" },
      { pos: [213, 85], text: "1.272" },
    ],
  },
  "bat-bull": {
    bullish: true,
    points: [
      { x: 18,  y: 112, label: "X" },
      { x: 72,  y: 30,  label: "A" },
      { x: 135, y: 85,  label: "B" },
      { x: 182, y: 50,  label: "C" },
      { x: 248, y: 108, label: "D" },
    ],
    ratios: [
      { pos: [105, 52], text: "0.500" },
      { pos: [215, 80], text: "0.886" },
    ],
  },
  "shark-bull": {
    bullish: true,
    points: [
      { x: 18, y: 90, label: "O" },
      { x: 70, y: 28, label: "X" },
      { x: 125, y: 75, label: "A" },
      { x: 172, y: 48, label: "B" },
      { x: 248, y: 130, label: "C" },
    ],
    ratios: [{ pos: [97, 46], text: "0.500" }, { pos: [212, 88], text: "1.130" }],
  },
  "cypher-bull": {
    bullish: true,
    points: [
      { x: 18, y: 115, label: "X" },
      { x: 72, y: 30, label: "A" },
      { x: 128, y: 82, label: "B" },
      { x: 182, y: 18, label: "C" },
      { x: 248, y: 102, label: "D" },
    ],
    ratios: [{ pos: [100, 50], text: "0.500" }, { pos: [216, 60], text: "0.786" }],
  },
  "three-drives-bull": {
    bullish: true,
    points: [
      { x: 40, y: 120, label: "1" },
      { x: 80, y: 88, label: "R1" },
      { x: 120, y: 108, label: "2" },
      { x: 165, y: 72, label: "R2" },
      { x: 248, y: 130, label: "3" },
    ],
    ratios: [{ pos: [110, 96], text: "equal" }, { pos: [206, 100], text: "equal" }],
  },
  "three-drives-bear": {
    bullish: false,
    points: [
      { x: 40, y: 42, label: "1" },
      { x: 80, y: 75, label: "R1" },
      { x: 120, y: 55, label: "2" },
      { x: 165, y: 90, label: "R2" },
      { x: 248, y: 35, label: "3" },
    ],
    ratios: [{ pos: [110, 62], text: "equal" }, { pos: [206, 62], text: "equal" }],
  },
  "crab-bull": {
    bullish: true,
    points: [
      { x: 18,  y: 110, label: "X" },
      { x: 68,  y: 30,  label: "A" },
      { x: 125, y: 78,  label: "B" },
      { x: 172, y: 50,  label: "C" },
      { x: 248, y: 135, label: "D" },
    ],
    ratios: [
      { pos: [98, 50], text: "0.382" },
      { pos: [213, 92], text: "1.618" },
    ],
  },
};

export function HarmonicDiagram({ patternId }: { patternId: string }) {
  const def = DEFS[patternId];
  if (!def) return null;
  const { points, bullish, ratios } = def;
  const D = points[points.length - 1];
  const segColors = bullish
    ? ["#22c55e", "#ef4444", "#22c55e", "#ef4444"]
    : ["#ef4444", "#22c55e", "#ef4444", "#22c55e"];

  return (
    <svg viewBox="0 0 280 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="160" fill="#0b0e14" rx="10" />
      {[40, 80, 120].map((y) => <line key={y} x1="10" y1={y} x2="270" y2={y} stroke="#1a2030" strokeWidth="0.8" />)}

      {/* PRZ shaded zone */}
      <rect x={D.x - 14} y={D.y - 14} width="28" height="28" fill={bullish ? "#22c55e22" : "#ef444422"} rx="4" />

      {/* Segments */}
      {points.slice(0, -1).map((pt, i) => {
        const next = points[i + 1];
        return <line key={i} x1={pt.x} y1={pt.y} x2={next.x} y2={next.y} stroke={segColors[i]} strokeWidth="2" strokeLinecap="round" />;
      })}

      {/* XD line (dashed, shows overall retracement) */}
      {points.length === 5 && (
        <line x1={points[0].x} y1={points[0].y} x2={D.x} y2={D.y} stroke="#6b7280" strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
      )}

      {/* Point labels */}
      {points.map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy={pt.y} r="5" fill={pt.label === "D" ? (bullish ? "#22c55e" : "#ef4444") : "#1e293b"} stroke={pt.label === "D" ? (bullish ? "#22c55e" : "#ef4444") : "#6b7280"} strokeWidth="1.5" />
          <text x={pt.x} y={pt.y - 9} textAnchor="middle" fontSize="10" fontWeight="700" fill={pt.label === "D" ? (bullish ? "#4ade80" : "#f87171") : "#94a3b8"} fontFamily="monospace">{pt.label}</text>
        </g>
      ))}

      {/* Ratio labels */}
      {ratios?.map((r, i) => (
        <text key={i} x={r.pos[0]} y={r.pos[1]} textAnchor="middle" fontSize="8.5" fill="#64748b" fontFamily="monospace">{r.text}</text>
      ))}

      {/* Entry label at D */}
      <text x={D.x} y={D.y + 20} textAnchor="middle" fontSize="8" fill={bullish ? "#4ade80" : "#f87171"} fontWeight="600" fontFamily="monospace">{bullish ? "BUY" : "SELL"}</text>
    </svg>
  );
}
