interface Line { pts: string; color: string; dash?: boolean; width?: number; opacity?: number }
interface Def { path: string; lines?: Line[]; arrowUp?: boolean; arrowDown?: boolean }

const B = "#3b82f6", G = "#22c55e", R = "#ef4444", D = "#4b5563";

const P: Record<string, Def> = {
  "head-and-shoulders":         { path:"10,118 28,102 55,48 75,84 130,22 178,82 210,48 232,84 270,128", lines:[{pts:"10,84 270,84",color:B,dash:true,width:1.5}], arrowDown:true },
  "inverse-head-and-shoulders": { path:"10,42 28,58 55,112 85,76 130,140 178,78 210,110 235,76 270,38", lines:[{pts:"10,76 270,76",color:B,dash:true,width:1.5}], arrowUp:true },
  "double-top":    { path:"10,130 45,40 88,84 128,42 168,86 215,90 270,122", lines:[{pts:"10,84 270,84",color:B,dash:true,width:1.5}], arrowDown:true },
  "double-bottom": { path:"10,28 45,122 88,70 128,120 168,70 215,62 270,30", lines:[{pts:"10,70 270,70",color:B,dash:true,width:1.5}], arrowUp:true },
  "triple-top":    { path:"10,130 36,38 64,82 95,40 126,82 158,40 184,84 225,86 270,122", lines:[{pts:"10,82 270,82",color:B,dash:true,width:1.5}], arrowDown:true },
  "triple-bottom": { path:"10,26 36,122 64,66 95,120 126,64 158,122 184,62 225,56 270,26", lines:[{pts:"10,66 270,66",color:B,dash:true,width:1.5}], arrowUp:true },
  "rounding-bottom": { path:"10,30 22,52 36,78 54,102 72,118 90,126 110,122 130,108 150,85 168,62 185,44 210,35 270,22", arrowUp:true },
  "rounding-top":    { path:"10,130 22,108 36,82 54,58 72,40 90,32 110,36 130,50 152,68 170,92 188,110 210,122 270,138", arrowDown:true },
  "diamond-top":   { path:"10,110 28,80 50,45 70,80 90,30 110,82 130,40 150,78 168,55 182,72 270,120", lines:[{pts:"10,80 270,80",color:B,dash:true,width:1.2,opacity:0.5}], arrowDown:true },
  "v-bottom":      { path:"10,30 40,55 65,80 85,105 100,125 115,140 130,125 148,100 165,72 182,52 205,38 270,22", arrowUp:true },
  "bull-flag":     { path:"10,140 52,28 72,48 92,40 112,56 132,46 152,62 168,52 185,68 270,20", lines:[{pts:"52,30 185,54",color:D,dash:true,width:1,opacity:0.7},{pts:"52,46 185,70",color:D,dash:true,width:1,opacity:0.7}], arrowUp:true },
  "bear-flag":     { path:"10,26 52,118 72,100 92,108 112,92 132,100 152,86 168,94 185,82 270,140", lines:[{pts:"52,100 185,80",color:D,dash:true,width:1,opacity:0.7},{pts:"52,118 185,98",color:D,dash:true,width:1,opacity:0.7}], arrowDown:true },
  "bull-pennant":  { path:"10,140 48,28 68,50 82,42 96,52 110,44 122,50 135,46 270,15", lines:[{pts:"48,30 135,44",color:D,dash:true,width:1,opacity:0.7},{pts:"48,46 135,50",color:D,dash:true,width:1,opacity:0.7}], arrowUp:true },
  "bear-pennant":  { path:"10,20 48,128 68,110 82,118 96,108 110,116 122,110 135,114 270,145", lines:[{pts:"48,110 135,112",color:D,dash:true,width:1,opacity:0.7},{pts:"48,126 135,116",color:D,dash:true,width:1,opacity:0.7}], arrowDown:true },
  "ascending-triangle":  { path:"10,112 40,42 65,90 96,42 116,78 142,42 160,70 170,42 270,18", lines:[{pts:"10,42 270,42",color:B,dash:true,width:1.5,opacity:0.9},{pts:"10,112 170,68",color:G,dash:true,width:1.2,opacity:0.7}], arrowUp:true },
  "descending-triangle": { path:"10,36 40,118 64,70 96,118 116,88 142,118 158,100 170,118 270,142", lines:[{pts:"10,118 270,118",color:B,dash:true,width:1.5,opacity:0.9},{pts:"10,36 170,100",color:R,dash:true,width:1.2,opacity:0.7}], arrowDown:true },
  "symmetrical-triangle": { path:"10,28 38,112 65,58 90,98 112,70 130,92 148,76 162,86 176,80 270,28", lines:[{pts:"10,28 176,74",color:R,dash:true,width:1.2,opacity:0.65},{pts:"10,112 176,86",color:G,dash:true,width:1.2,opacity:0.65}], arrowUp:true },
  "wedge-rising":  { path:"10,124 36,72 60,112 85,68 108,98 130,60 148,86 165,56 178,76 192,52 270,132", lines:[{pts:"10,108 192,35",color:R,dash:true,width:1.3,opacity:0.8},{pts:"10,126 192,76",color:R,dash:true,width:1.3,opacity:0.8}], arrowDown:true },
  "wedge-falling": { path:"10,42 36,98 60,72 84,108 108,82 128,106 148,86 162,102 175,90 188,100 270,38", lines:[{pts:"10,38 192,80",color:G,dash:true,width:1.3,opacity:0.8},{pts:"10,58 192,112",color:G,dash:true,width:1.3,opacity:0.8}], arrowUp:true },
  "cup-and-handle": { path:"10,50 24,62 40,80 58,100 76,118 95,126 114,118 132,100 150,78 165,62 178,50 192,64 205,58 218,68 228,58 270,28", lines:[{pts:"10,50 270,50",color:B,dash:true,width:1.2,opacity:0.6}], arrowUp:true },
  "rectangle":     { path:"10,70 30,90 48,50 65,90 82,50 100,90 118,50 135,90 152,50 168,90 185,50 270,22", lines:[{pts:"10,50 185,50",color:B,dash:true,width:1.4,opacity:0.8},{pts:"10,90 185,90",color:B,dash:true,width:1.4,opacity:0.8}], arrowUp:true },
  // ── Extended chart patterns ──
  "broadening-formation": { path:"10,75 30,50 55,105 80,32 102,115 128,22 148,122 170,18 188,125 270,118", lines:[{pts:"10,52 188,16",color:R,dash:true,width:1.2,opacity:0.7},{pts:"10,102 188,128",color:R,dash:true,width:1.2,opacity:0.7}], arrowDown:true },
  "island-reversal-bull": { path:"10,28 35,55 62,80 78,112 90,130 102,122 112,114 122,120 135,110 148,132 162,115 270,28", lines:[{pts:"78,112 148,112",color:"#f59e0b",dash:false,width:2,opacity:0.6}], arrowUp:true },
  "island-reversal-bear": { path:"10,132 35,105 62,80 78,48 90,30 102,38 112,46 122,40 135,50 148,28 162,45 270,132", lines:[{pts:"78,48 148,48",color:"#f59e0b",dash:false,width:2,opacity:0.6}], arrowDown:true },
  "measured-move-up":     { path:"10,120 65,45 110,85 165,10 270,50", lines:[{pts:"10,120 65,45",color:G,width:2},{pts:"110,85 165,10",color:G,dash:true,width:1.5}], arrowUp:true },
  "measured-move-down":   { path:"10,40 65,115 110,75 165,150 270,110", lines:[{pts:"10,40 65,115",color:R,width:2},{pts:"110,75 165,150",color:R,dash:true,width:1.5}], arrowDown:true },
  "dead-cat-bounce":      { path:"10,28 35,55 55,90 75,120 90,140 112,112 130,125 148,110 165,130 270,148", lines:[{pts:"90,112 165,112",color:R,dash:true,width:1.2,opacity:0.6}], arrowDown:true },
  "support-resistance-flip":{ path:"10,55 55,55 80,45 100,55 120,65 130,55 135,42 180,42 200,50 215,42 240,38 270,22", lines:[{pts:"10,55 270,55",color:B,dash:true,width:1.3,opacity:0.75}], arrowDown:true },
  "breakout-retest":      { path:"10,80 40,80 65,72 90,80 112,78 130,82 148,80 162,55 180,58 195,80 215,76 245,62 270,40", lines:[{pts:"10,80 270,80",color:B,dash:true,width:1.3,opacity:0.7}], arrowUp:true },
  "hh-hl-trend":          { path:"10,120 35,90 58,108 80,72 102,92 125,55 148,76 172,45 195,65 218,30 270,22", arrowUp:true },
  "ll-lh-trend":          { path:"10,38 35,68 58,50 80,88 102,68 125,105 148,82 172,115 195,95 218,130 270,140", arrowDown:true },
  "range-break":          { path:"10,70 30,88 48,52 65,88 82,52 100,88 118,52 135,88 152,52 168,88 180,52 270,22", lines:[{pts:"10,52 180,52",color:B,dash:true,width:1.3,opacity:0.75},{pts:"10,88 180,88",color:B,dash:true,width:1.3,opacity:0.75}], arrowUp:true },
  "trend-following-pullback":{ path:"10,130 40,100 60,115 82,78 105,95 125,62 148,78 168,50 190,65 215,38 270,22", arrowUp:true },
};

export function ChartPatternDiagram({ patternId }: { patternId: string }) {
  const def = P[patternId];
  if (!def) return null;
  const last = def.path.trim().split(" ").pop()!.split(",");
  const ax = parseFloat(last[0]), ay = parseFloat(last[1]);
  return (
    <svg viewBox="0 0 280 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="160" fill="#0b0e14" rx="10" />
      {[40, 80, 120].map((y) => <line key={y} x1="10" y1={y} x2="270" y2={y} stroke="#1a2030" strokeWidth="0.8" />)}
      {def.lines?.map((ln, i) => <polyline key={i} points={ln.pts} fill="none" stroke={ln.color} strokeWidth={ln.width??1.5} strokeDasharray={ln.dash?"5 3":undefined} opacity={ln.opacity??1} strokeLinecap="round" />)}
      <polyline points={def.path} fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {def.arrowUp  && <g transform={`translate(${ax},${ay})`}><circle r="5" fill="#22c55e" opacity="0.9"/><polyline points="-3,2 0,-3 3,2" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></g>}
      {def.arrowDown && <g transform={`translate(${ax},${ay})`}><circle r="5" fill="#ef4444" opacity="0.9"/><polyline points="-3,-2 0,3 3,-2" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></g>}
    </svg>
  );
}
