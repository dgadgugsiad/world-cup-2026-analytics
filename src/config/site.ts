export const siteConfig = {
  name: "WorldCup 2026 Analytics Hub",
  nameZh: "2026世界杯智析平台",
  description: "AI-powered 2026 FIFA World Cup analytics, predictions, and live match tracking.",
  descriptionZh: "AI 驱动的 2026 年 FIFA 世界杯分析、预测与实时比赛追踪平台。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    twitter: "https://twitter.com/wc2026analytics",
    github: "https://github.com/worldcup2026-analytics",
  },
};

export const navigationItems = [
  { label: "Home", labelZh: "首页", href: "/", icon: "Home" },
  { label: "Matches", labelZh: "比赛", href: "/matches", icon: "Swords" },
  { label: "Predictions", labelZh: "预测", href: "/predictions", icon: "Brain" },
  { label: "Betting", labelZh: "赔率", href: "/betting", icon: "Coins" },
  { label: "News", labelZh: "新闻", href: "/news", icon: "Newspaper" },
  { label: "El Capitan", labelZh: "El Capitan", href: "/supercomputer", icon: "Cpu" },
  { label: "Bracket", labelZh: "淘汰赛树", href: "/bracket", icon: "Swords" },
  { label: "Standings", labelZh: "积分榜", href: "/standings", icon: "Trophy" },
  { label: "Teams", labelZh: "球队", href: "/teams", icon: "Shield" },
] as const;

export const confederations = [
  { code: "UEFA", name: "UEFA", color: "#3b82f6" },
  { code: "CONMEBOL", name: "CONMEBOL", color: "#22c55e" },
  { code: "CONCACAF", name: "CONCACAF", color: "#f59e0b" },
  { code: "CAF", name: "CAF", color: "#ef4444" },
  { code: "AFC", name: "AFC", color: "#8b5cf6" },
  { code: "OFC", name: "OFC", color: "#06b6d4" },
] as const;
