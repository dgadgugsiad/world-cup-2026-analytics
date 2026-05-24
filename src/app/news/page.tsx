"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import { Newspaper, Search, Clock, Globe, ExternalLink, TrendingUp, Trophy, Users, ChevronRight } from "lucide-react";
import Link from "next/link";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: "match" | "transfer" | "injury" | "analysis" | "team" | "tournament";
  date: string;
  imageUrl: string | null;
  tags: string[];
}

const CATEGORIES = [
  { key: "all", label: "All News" },
  { key: "match", label: "Matches" },
  { key: "analysis", label: "Analysis" },
  { key: "team", label: "Teams" },
  { key: "injury", label: "Injuries" },
  { key: "tournament", label: "Tournament" },
] as const;

const MOCK_NEWS: NewsItem[] = [
  {
    id: "1", title: "Mexico Announces Final 26-Man Squad for World Cup Opener",
    summary: "Head coach Javier Aguirre has revealed the final squad ahead of the tournament opener against South Africa at Estadio Azteca. Veteran goalkeeper Guillermo Ochoa will captain the side in his sixth World Cup appearance.",
    source: "ESPN Deportes", category: "team", date: "2026-06-09T14:30:00Z", imageUrl: null,
    tags: ["Mexico", "Squad", "Group A"],
  },
  {
    id: "2", title: "Brazil vs Morocco: Tactical Preview and Key Battles",
    summary: "Brazil enters as heavy favorites, but Morocco's counter-attacking system proved deadly in 2022. Can the Atlas Lions upset the Selecao in Group C? We break down the key tactical matchups.",
    source: "The Athletic", category: "analysis", date: "2026-06-10T09:15:00Z", imageUrl: null,
    tags: ["Brazil", "Morocco", "Group C", "Preview"],
  },
  {
    id: "3", title: "Messi Confirms This Will Be His Final World Cup",
    summary: "Argentina captain Lionel Messi has confirmed that the 2026 World Cup will be his last. At 38, the eight-time Ballon d'Or winner aims to defend the title Argentina won in Qatar.",
    source: "BBC Sport", category: "tournament", date: "2026-06-10T16:45:00Z", imageUrl: null,
    tags: ["Argentina", "Messi", "Group J"],
  },
  {
    id: "4", title: "England Injury Crisis: Three Key Players Doubtful for Croatia Clash",
    summary: "Gareth Southgate faces a selection headache with Jude Bellingham, Bukayo Saka, and John Stones all racing against time to be fit for England's Group L opener against Croatia.",
    source: "Sky Sports", category: "injury", date: "2026-06-09T20:00:00Z", imageUrl: null,
    tags: ["England", "Croatia", "Injury", "Group L"],
  },
  {
    id: "5", title: "USA vs Paraguay: Home Advantage Could Be Decisive",
    summary: "The USMNT will look to leverage home-continent advantage in Group D. Christian Pulisic and Gio Reyna are in peak form, but Paraguay's defensive organization under Gustavo Alfaro poses a serious test.",
    source: "CBS Sports", category: "match", date: "2026-06-10T07:00:00Z", imageUrl: null,
    tags: ["USA", "Paraguay", "Group D", "Preview"],
  },
  {
    id: "6", title: "M19 Supercomputer Ranks Top 10 Favorites: Surprising Results",
    summary: "The M19 analytics engine has run 10,000 Monte Carlo simulations of the 2026 World Cup. Brazil leads with the highest championship probability, but several dark-horse candidates are turning heads.",
    source: "M19 Analytics", category: "analysis", date: "2026-06-08T12:00:00Z", imageUrl: null,
    tags: ["Supercomputer", "Predictions", "Rankings"],
  },
  {
    id: "7", title: "Germany's New Generation: Wirtz and Musiala Ready to Shine",
    summary: "Julian Nagelsmann has built a dynamic young squad around Florian Wirtz and Jamal Musiala. Can Germany's new tactical identity deliver a fifth World Cup title?",
    source: "Kicker", category: "team", date: "2026-06-08T10:00:00Z", imageUrl: null,
    tags: ["Germany", "Group E", "Wirtz", "Musiala"],
  },
  {
    id: "8", title: "Group of Death Analysis: Why Group L Is the Toughest Draw",
    summary: "England, Croatia, Ghana, and Panama make up what many analysts consider the most competitive group. We analyze each team's path to the knockout stage.",
    source: "The Analyst", category: "analysis", date: "2026-06-07T15:30:00Z", imageUrl: null,
    tags: ["Group L", "England", "Croatia", "Ghana", "Panama"],
  },
  {
    id: "9", title: "France Striker Search: Who Will Lead the Line?",
    summary: "With Kylian Mbappe recovering from a late-season knock, Didier Deschamps must decide between Randal Kolo Muani, Marcus Thuram, and Christopher Nkunku to lead the attack against Senegal.",
    source: "L'Equipe", category: "injury", date: "2026-06-07T08:00:00Z", imageUrl: null,
    tags: ["France", "Senegal", "Group I", "Mbappe"],
  },
  {
    id: "10", title: "Curaçao's Fairytale: The Smallest Nation at World Cup 2026",
    summary: "With a population of just 150,000, Curaçao is the smallest nation ever to qualify for a World Cup. Managed by Patrick Kluivert, their journey to Group E is one of football's great underdog stories.",
    source: "FIFA.com", category: "team", date: "2026-06-06T18:00:00Z", imageUrl: null,
    tags: ["Curaçao", "Group E", "Underdog"],
  },
  {
    id: "11", title: "Saudi Arabia's Billion-Dollar World Cup Prep",
    summary: "With unprecedented investment in player development and overseas training camps, Saudi Arabia arrives in North America better prepared than ever. Can they escape Group H alongside Spain and Uruguay?",
    source: "Al Jazeera Sport", category: "team", date: "2026-06-06T14:00:00Z", imageUrl: null,
    tags: ["Saudi Arabia", "Group H", "Preparation"],
  },
  {
    id: "12", title: "Knockout Bracket Projection: Who Faces Whom in the Round of 32?",
    summary: "Based on group-stage predictions, we project the full knockout bracket from the Round of 32 through to the final at MetLife Stadium.",
    source: "M19 Analytics", category: "tournament", date: "2026-06-05T20:00:00Z", imageUrl: null,
    tags: ["Bracket", "Knockout", "Projection"],
  },
];

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffH = Math.floor(diffMs / 3600000);
  if (diffH < 1) return `${Math.floor(diffMs / 60000)}m ago`;
  if (diffH < 24) return `${diffH}h ago`;
  if (diffH < 48) return "Yesterday";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const categoryIcons: Record<string, React.ReactNode> = {
  match: <Trophy className="w-3.5 h-3.5" />,
  analysis: <TrendingUp className="w-3.5 h-3.5" />,
  team: <Users className="w-3.5 h-3.5" />,
  injury: <Clock className="w-3.5 h-3.5" />,
  tournament: <Globe className="w-3.5 h-3.5" />,
  transfer: <ExternalLink className="w-3.5 h-3.5" />,
};

export default function NewsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    let items = MOCK_NEWS;
    if (activeCategory !== "all") {
      items = items.filter((n) => n.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return items;
  }, [search, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <Newspaper className="w-7 h-7 text-emerald-400" /> Football News
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time World Cup 2026 news, analysis, and updates
          </p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-3 py-2 w-full rounded-lg bg-secondary/40 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-emerald-500/50"
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
              activeCategory === cat.key
                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                : "bg-secondary/40 text-muted-foreground border-transparent hover:text-foreground"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* News Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Newspaper className="w-12 h-12 mx-auto mb-3 opacity-30" />
          No news found for the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Featured first item - full width */}
          {filtered.length > 0 && (
            <Card
              key={filtered[0].id}
              className="glass-card border-emerald-500/10 hover:border-emerald-500/25 transition-all md:col-span-2 lg:col-span-3 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0 w-full md:w-48 h-32 rounded-lg bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border border-border/50 flex items-center justify-center">
                    <Newspaper className="w-12 h-12 text-muted-foreground/40" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-[10px] border-[#ff6b35]/30 text-[#ff6b35]">
                        FEATURED
                      </Badge>
                      <Badge variant="secondary" className="text-[10px] gap-1">
                        {categoryIcons[filtered[0].category]}{filtered[0].category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">{filtered[0].source}</span>
                      <span className="text-[10px] text-muted-foreground">{formatDate(filtered[0].date)}</span>
                    </div>
                    <h2 className="text-lg font-bold leading-snug">{filtered[0].title}</h2>
                    <p className="text-sm text-muted-foreground">{filtered[0].summary}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {filtered[0].tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Remaining items */}
          {filtered.slice(1).map((item) => (
            <Card
              key={item.id}
              className="glass-card hover:border-emerald-500/20 transition-all cursor-pointer"
            >
              <CardContent className="p-5 space-y-3">
                <div className="w-full h-28 rounded-lg bg-gradient-to-br from-secondary/30 to-secondary/10 border border-border/50 flex items-center justify-center">
                  <Newspaper className="w-8 h-8 text-muted-foreground/30" />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-[10px] gap-1">
                    {categoryIcons[item.category]}{item.category}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">{formatDate(item.date)}</span>
                </div>
                <h3 className="text-sm font-semibold leading-snug line-clamp-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-3">{item.summary}</p>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex gap-1 flex-wrap">
                    {item.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{item.source}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Links to related pages */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Supercomputer", href: "/supercomputer", desc: "Tournament predictions" },
          { label: "Bracket", href: "/bracket", desc: "Knockout projections" },
          { label: "Predictions", href: "/predictions", desc: "Match-by-match AI picks" },
          { label: "Standings", href: "/standings", desc: "Group tables & progression" },
        ].map((link) => (
          <Link key={link.href} href={link.href}>
            <div className="p-4 rounded-xl bg-secondary/20 border border-border/50 hover:border-emerald-500/20 transition-all cursor-pointer text-center">
              <div className="text-sm font-medium">{link.label}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">{link.desc}</div>
              <ChevronRight className="w-3.5 h-3.5 text-emerald-400 mx-auto mt-2" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
