import type { LearnPattern } from "@/domain/market/learn-pattern.types";
import { CandlestickDiagram } from "./CandlestickDiagram";
import { ChartPatternDiagram } from "./ChartPatternDiagram";
import { HarmonicDiagram } from "./HarmonicDiagram";

interface Props {
  pattern: Pick<LearnPattern, "id" | "category">;
  className?: string;
}

export function PatternDiagram({ pattern, className }: Props) {
  const { id, category } = pattern;
  let diagram: React.ReactNode;

  if (category === "harmonic") {
    diagram = <HarmonicDiagram patternId={id} />;
  } else if (category === "chart-reversal" || category === "chart-continuation") {
    diagram = <ChartPatternDiagram patternId={id} />;
  } else {
    diagram = <CandlestickDiagram patternId={id} />;
  }

  return <div className={className}>{diagram}</div>;
}
