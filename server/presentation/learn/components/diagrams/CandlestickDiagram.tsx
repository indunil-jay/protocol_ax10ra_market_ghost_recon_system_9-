interface CD { o: number; c: number; h: number; l: number; dim?: boolean }
const py = (p: number) => 15 + (100 - p) * 1.3;

function Candle({ cx, d, w = 15 }: { cx: number; d: CD; w?: number }) {
  const bull = d.c >= d.o;
  const fill = d.dim ? (bull ? "#14532d" : "#7f1d1d") : (bull ? "#22c55e" : "#ef4444");
  const wick = d.dim ? "#374151" : "#6b7280";
  const top = py(Math.max(d.o, d.c));
  const bot = py(Math.min(d.o, d.c));
  return (
    <g>
      <line x1={cx} y1={py(d.h)} x2={cx} y2={py(d.l)} stroke={wick} strokeWidth="1.5" strokeLinecap="round" />
      <rect x={cx - w / 2} y={top} width={w} height={Math.max(bot - top, 2)} fill={fill} rx="1" />
    </g>
  );
}

const X5 = [44, 86, 128, 170, 212] as const;
const X6 = [28, 66, 104, 142, 180, 218] as const;

type Def = { xs: readonly number[]; candles: CD[] };

const P: Record<string, Def> = {
  // ── Single ──
  "doji":             { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:49,c:49,h:64,l:33}] },
  "gravestone-doji":  { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:72,h:90,l:71}] },
  "dragonfly-doji":   { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:50,c:50,h:51,l:28}] },
  "long-legged-doji": { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:50,c:51,h:74,l:26}] },
  "hammer":           { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:46,c:52,h:54,l:24}] },
  "inverted-hammer":  { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:46,c:50,h:70,l:44}] },
  "hanging-man":      { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:76,c:70,h:78,l:53}] },
  "shooting-star":    { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:67,h:90,l:65}] },
  "spinning-top":     { xs: X5, candles: [{o:80,c:72,h:82,l:70,dim:true},{o:70,c:62,h:72,l:60,dim:true},{o:61,c:53,h:63,l:51,dim:true},{o:52,c:44,h:54,l:42,dim:true},{o:48,c:44,h:62,l:30}] },
  "marubozu-bull":    { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:42,c:68,h:68,l:42}] },
  "marubozu-bear":    { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:46,h:72,l:46}] },
  "belt-hold-bull":   { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:42,c:60,h:62,l:42}] },
  "belt-hold-bear":   { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:54,h:72,l:53}] },
  // ── Two ──
  "bullish-engulfing": { xs: X5, candles: [{o:80,c:72,h:82,l:70,dim:true},{o:70,c:62,h:72,l:60,dim:true},{o:61,c:53,h:63,l:51,dim:true},{o:53,c:46,h:55,l:44},{o:44,c:62,h:64,l:43}] },
  "bearish-engulfing": { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:63,c:70,h:72,l:61},{o:72,c:53,h:74,l:51}] },
  "bullish-harami":    { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:65,c:42,h:67,l:40},{o:46,c:56,h:58,l:44}] },
  "bearish-harami":    { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:40,c:65,h:67,l:38},{o:62,c:52,h:64,l:50}] },
  "tweezer-bottom":    { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:55,c:44,h:56,l:38},{o:39,c:50,h:51,l:38}] },
  "tweezer-top":       { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:54,c:65,h:70,l:52},{o:65,c:55,h:70,l:53}] },
  "piercing-line":     { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:62,c:54,h:64,l:52,dim:true},{o:53,c:45,h:55,l:43,dim:true},{o:44,c:30,h:46,l:28},{o:26,c:41,h:43,l:24}] },
  "dark-cloud-cover":  { xs: X5, candles: [{o:35,c:45,h:47,l:33,dim:true},{o:46,c:56,h:58,l:44,dim:true},{o:57,c:67,h:69,l:55,dim:true},{o:68,c:82,h:84,l:66},{o:86,c:71,h:87,l:69}] },
  "bullish-kicker":    { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:65,c:46,h:67,l:44},{o:67,c:80,h:82,l:66}] },
  "bearish-kicker":    { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:40,c:62,h:64,l:38},{o:39,c:22,h:41,l:20}] },
  // ── Three ──
  "morning-star":       { xs: X5, candles: [{o:78,c:70,h:80,l:68,dim:true},{o:68,c:60,h:70,l:58,dim:true},{o:58,c:44,h:60,l:42},{o:40,c:41,h:46,l:36},{o:43,c:58,h:60,l:41}] },
  "evening-star":       { xs: X5, candles: [{o:30,c:42,h:44,l:28,dim:true},{o:43,c:56,h:58,l:41,dim:true},{o:57,c:71,h:73,l:55},{o:75,c:76,h:81,l:72},{o:74,c:59,h:76,l:57}] },
  "morning-doji-star":  { xs: X5, candles: [{o:78,c:70,h:80,l:68,dim:true},{o:68,c:60,h:70,l:58,dim:true},{o:60,c:44,h:62,l:42},{o:39,c:39,h:44,l:34},{o:42,c:58,h:60,l:40}] },
  "evening-doji-star":  { xs: X5, candles: [{o:30,c:42,h:44,l:28,dim:true},{o:43,c:56,h:58,l:41,dim:true},{o:55,c:70,h:72,l:53},{o:75,c:75,h:80,l:70},{o:73,c:57,h:75,l:55}] },
  "three-white-soldiers": { xs: X6, candles: [{o:55,c:47,h:57,l:45,dim:true},{o:46,c:40,h:48,l:38,dim:true},{o:40,c:54,h:56,l:38},{o:54,c:67,h:69,l:52},{o:67,c:80,h:82,l:65}] },
  "three-black-crows":    { xs: X6, candles: [{o:57,c:66,h:68,l:55,dim:true},{o:67,c:75,h:77,l:65,dim:true},{o:74,c:60,h:76,l:58},{o:60,c:47,h:62,l:45},{o:47,c:34,h:49,l:32}] },
  "three-inside-up":    { xs: X6, candles: [{o:78,c:70,h:80,l:68,dim:true},{o:68,c:60,h:70,l:58,dim:true},{o:65,c:48,h:67,l:46},{o:52,c:58,h:60,l:50},{o:58,c:70,h:72,l:56}] },
  "three-inside-down":  { xs: X6, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:45,c:62,h:64,l:43},{o:58,c:52,h:60,l:50},{o:52,c:40,h:53,l:38}] },
  "three-outside-up":   { xs: X6, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:55,c:48,h:57,l:46},{o:46,c:62,h:63,l:45},{o:62,c:73,h:75,l:61}] },
  "three-outside-down": { xs: X6, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:52,c:59,h:61,l:50},{o:61,c:45,h:63,l:44},{o:45,c:35,h:47,l:33}] },
  "abandoned-baby-bull": { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:65,c:48,h:67,l:46},{o:40,c:40,h:44,l:36},{o:47,c:62,h:64,l:46}] },
  "abandoned-baby-bear": { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:45,c:62,h:64,l:43},{o:68,c:68,h:72,l:64},{o:63,c:48,h:64,l:46}] },
  // ── Price Action (candlestick-based) ──
  "pin-bar-bull":          { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:46,c:52,h:54,l:24}] },
  "pin-bar-bear":          { xs: X5, candles: [{o:30,c:40,h:42,l:28,dim:true},{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:67,h:90,l:65}] },
  "inside-bar":            { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:62,c:44,h:64,l:42},{o:48,c:55,h:60,l:46}] },
  "outside-bar":           { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:53,c:46,h:55,l:44},{o:42,c:65,h:66,l:40}] },
  "fakey":                 { xs: X6, candles: [{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:62,c:44,h:64,l:42},{o:48,c:55,h:60,l:46},{o:63,c:42,h:65,l:40},{o:38,c:55,h:56,l:36}] },
  "two-bar-reversal-bull": { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:62,c:44,h:64,l:42},{o:42,c:64,h:66,l:40}] },
  "two-bar-reversal-bear": { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:40,c:64,h:66,l:38},{o:66,c:40,h:68,l:38}] },
  "gap-and-go":            { xs: X5, candles: [{o:54,c:46,h:56,l:44,dim:true},{o:46,c:52,h:54,l:44,dim:true},{o:52,c:60,h:62,l:50,dim:true},{o:62,c:70,h:72,l:60,dim:true},{o:76,c:84,h:86,l:75}] },
  // ── Extended patterns ──
  "high-wave":             { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:52,c:48,h:78,l:22}] },
  "four-price-doji":       { xs: X5, candles: [{o:82,c:74,h:84,l:72,dim:true},{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:50,c:50,h:50,l:50}] },
  "long-day-bull":         { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:46,c:52,h:54,l:44,dim:true},{o:32,c:80,h:82,l:30}] },
  "long-day-bear":         { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:72,c:76,h:78,l:70,dim:true},{o:78,c:28,h:80,l:26}] },
  "on-neck":               { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:58,c:40,h:60,l:38},{o:36,c:41,h:43,l:34}] },
  "in-neck":               { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:58,c:40,h:60,l:38},{o:36,c:44,h:46,l:34}] },
  "thrusting":             { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:60,c:42,h:62,l:40},{o:38,c:49,h:51,l:36}] },
  "meeting-lines-bull":    { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:68,c:48,h:70,l:46},{o:42,c:48,h:50,l:40}] },
  "meeting-lines-bear":    { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:42,c:62,h:64,l:40},{o:68,c:62,h:70,l:61}] },
  "separating-lines-bull": { xs: X5, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:64,c:74,h:76,l:62,dim:true},{o:65,c:55,h:67,l:53},{o:65,c:76,h:78,l:64}] },
  "separating-lines-bear": { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:45,c:55,h:57,l:43},{o:45,c:34,h:47,l:32}] },
  "homing-pigeon":         { xs: X5, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:54,c:46,h:56,l:44,dim:true},{o:65,c:44,h:67,l:42},{o:62,c:48,h:64,l:46}] },
  "rising-three-methods":  { xs: X6, candles: [{o:30,c:42,h:44,l:28,dim:true},{o:42,c:65,h:67,l:40},{o:62,c:55,h:64,l:53},{o:54,c:50,h:56,l:48},{o:49,c:46,h:51,l:44},{o:47,c:72,h:74,l:45}] },
  "falling-three-methods": { xs: X6, candles: [{o:72,c:60,h:74,l:58,dim:true},{o:65,c:42,h:67,l:40},{o:45,c:52,h:54,l:43},{o:53,c:56,h:58,l:51},{o:57,c:60,h:62,l:55},{o:59,c:34,h:61,l:32}] },
  "upside-tasuki-gap":     { xs: X5, candles: [{o:42,c:54,h:56,l:40,dim:true},{o:55,c:67,h:69,l:53,dim:true},{o:67,c:80,h:82,l:65},{o:84,c:88,h:90,l:82},{o:87,c:80,h:88,l:79}] },
  "downside-tasuki-gap":   { xs: X5, candles: [{o:70,c:58,h:72,l:56,dim:true},{o:57,c:45,h:59,l:43,dim:true},{o:45,c:32,h:47,l:30},{o:28,c:24,h:30,l:22},{o:25,c:32,h:33,l:24}] },
  "three-line-strike-bull":{ xs: X6, candles: [{o:72,c:64,h:74,l:62,dim:true},{o:63,c:55,h:65,l:53,dim:true},{o:55,c:47,h:57,l:45},{o:46,c:38,h:48,l:36},{o:37,c:29,h:39,l:27},{o:28,c:58,h:60,l:26}] },
  "three-line-strike-bear":{ xs: X6, candles: [{o:41,c:52,h:54,l:39,dim:true},{o:53,c:63,h:65,l:51,dim:true},{o:48,c:57,h:59,l:46},{o:58,c:67,h:69,l:56},{o:68,c:77,h:79,l:66},{o:78,c:46,h:80,l:44}] },
  "advance-block":         { xs: X5, candles: [{o:40,c:55,h:57,l:38,dim:true},{o:56,c:70,h:72,l:54,dim:true},{o:71,c:82,h:85,l:69},{o:83,c:88,h:94,l:81},{o:89,c:92,h:99,l:87}] },
  "deliberation":          { xs: X5, candles: [{o:40,c:55,h:57,l:38,dim:true},{o:56,c:70,h:72,l:54,dim:true},{o:71,c:83,h:85,l:69},{o:84,c:91,h:93,l:82},{o:92,c:94,h:97,l:90}] },
  "hh-hl-trend":           { xs: X6, candles: [{o:30,c:40,h:42,l:28},{o:38,c:33,h:40,l:31},{o:35,c:50,h:52,l:34},{o:48,c:42,h:50,l:40},{o:44,c:62,h:64,l:43},{o:60,c:52,h:62,l:50}] },
  "ll-lh-trend":           { xs: X6, candles: [{o:72,c:62,h:74,l:60},{o:64,c:70,h:72,l:62},{o:68,c:55,h:70,l:53},{o:57,c:63,h:65,l:55},{o:61,c:46,h:63,l:44},{o:48,c:54,h:56,l:46}] },
  "support-resistance-flip":{ xs: X6, candles: [{o:55,c:65,h:67,l:53},{o:63,c:56,h:65,l:54},{o:55,c:42,h:57,l:40},{o:44,c:50,h:52,l:42},{o:52,c:46,h:54,l:44},{o:48,c:40,h:50,l:38}] },
  "breakout-retest":       { xs: X6, candles: [{o:50,c:60,h:62,l:48},{o:58,c:52,h:60,l:50},{o:50,c:70,h:72,l:49},{o:68,c:75,h:77,l:67},{o:74,c:70,h:76,l:69},{o:71,c:80,h:82,l:70}] },
  "trend-following-pullback":{ xs: X6, candles: [{o:30,c:42,h:44,l:28},{o:40,c:55,h:57,l:38},{o:53,c:48,h:55,l:46},{o:48,c:65,h:67,l:47},{o:63,c:58,h:65,l:56},{o:58,c:75,h:77,l:57}] },
  "range-break":           { xs: X6, candles: [{o:55,c:48,h:57,l:46},{o:48,c:57,h:59,l:46},{o:56,c:49,h:58,l:47},{o:50,c:58,h:60,l:48},{o:57,c:50,h:59,l:48},{o:50,c:75,h:77,l:49}] },
  "measured-move-up":      { xs: X6, candles: [{o:30,c:44,h:46,l:28},{o:42,c:38,h:44,l:36},{o:38,c:58,h:60,l:36},{o:56,c:50,h:58,l:48},{o:50,c:72,h:74,l:49},{o:70,c:65,h:73,l:63}] },
  "measured-move-down":    { xs: X6, candles: [{o:78,c:64,h:80,l:62},{o:66,c:72,h:74,l:64},{o:70,c:50,h:72,l:48},{o:52,c:58,h:60,l:50},{o:56,c:38,h:58,l:36},{o:40,c:46,h:48,l:38}] },
  "dead-cat-bounce":       { xs: X6, candles: [{o:70,c:58,h:72,l:56},{o:56,c:44,h:58,l:42},{o:44,c:56,h:58,l:42},{o:54,c:46,h:56,l:44},{o:46,c:34,h:48,l:32},{o:36,c:24,h:38,l:22}] },
};

export function CandlestickDiagram({ patternId }: { patternId: string }) {
  const def = P[patternId];
  if (!def) return null;
  const { candles, xs } = def;
  const firstActive = candles.findIndex((c) => !c.dim);
  const active = firstActive >= 0 ? candles.slice(firstActive) : [];
  const axs = firstActive >= 0 ? [...xs].slice(firstActive) : [];
  const box = active.length > 0 ? {
    x1: Math.min(...axs) - 11, x2: Math.max(...axs) + 11,
    y1: Math.min(...active.map((c) => py(c.h))) - 6,
    y2: Math.max(...active.map((c) => py(c.l))) + 6,
  } : null;
  return (
    <svg viewBox="0 0 280 160" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="160" fill="#0b0e14" rx="10" />
      {[25, 50, 75].map((p) => <line key={p} x1="10" y1={py(p)} x2="270" y2={py(p)} stroke="#1a2030" strokeWidth="0.8" />)}
      {candles.map((c, i) => <Candle key={i} cx={xs[i]} d={c} />)}
      {box && <rect x={box.x1} y={box.y1} width={box.x2-box.x1} height={box.y2-box.y1} fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4 3" rx="4" opacity="0.7" />}
    </svg>
  );
}
