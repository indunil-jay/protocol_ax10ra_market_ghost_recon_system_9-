export const siteConfig = {
  name: "CryptoAnalyzer",
  description:
    "Professional cryptocurrency trading analysis, technical indicators, pattern detection, and learning center.",
  url: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
  version: "1.0.0",

  nav: {
    main: [
      { label: "Dashboard", href: "/", icon: "LayoutDashboard" },
      { label: "Charts", href: "/charts/BTCUSDT", icon: "CandlestickChart" },
      { label: "Scanner", href: "/scanner", icon: "ScanSearch" },
      { label: "News", href: "/news", icon: "Newspaper" },
      { label: "Analysis", href: "/analysis", icon: "BrainCircuit" },
      { label: "Portfolio", href: "/portfolio", icon: "PieChart" },
    ],
    learn: [
      { label: "Indicators", href: "/learn/indicators", icon: "TrendingUp" },
      { label: "Patterns", href: "/learn/patterns", icon: "Activity" },
    ],
  },
} as const;
