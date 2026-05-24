"use client";

import { useMemo, Suspense } from "react";
import { LiveScoreCard } from "@/components/home/live-score-card";
import { TodaysFixtures } from "@/components/home/todays-fixtures";
import { TopPredictions } from "@/components/home/top-predictions";
import { StandingsPreview } from "@/components/home/standings-preview";
import { DashboardSkeleton } from "@/components/shared/loading-skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Flame, ArrowRight, Zap, Trophy, Target, Star } from "lucide-react";
import { buildProgressionRows, getTopChampion, ensureInitialized, getPrecomputedMC } from "@/lib/simulation/precomputed-mc";
import { groups } from "@/config/groups";
import { teams } from "@/config/teams";
import Link from "next/link";

function getFlagUrl(countryCode: string) {
  return `https://flagcdn.com/w80/${countryCode}.png`;
}

const upcomingMatches = [
  { homeTeam: { name: "Mexico", code: "mx" }, awayTeam: { name: "South Africa", code: "za" }, homeScore: null, awayScore: null, minute: null, status: "upcoming" as const, date: "6/11 20:00", group: "Group A" },
  { homeTeam: { name: "England", code: "gb" }, awayTeam: { name: "Croatia", code: "hr" }, homeScore: null, awayScore: null, minute: null, status: "upcoming" as const, date: "6/22 17:00", group: "Group L" },
  { homeTeam: { name: "Brazil", code: "br" }, awayTeam: { name: "Morocco", code: "ma" }, homeScore: null, awayScore: null, minute: null, status: "upcoming" as const, date: "6/13 21:00", group: "Group C" },
  { homeTeam: { name: "Germany", code: "de" }, awayTeam: { name: "Curaçao", code: "cw" }, homeScore: null, awayScore: null, minute: null, status: "upcoming" as const, date: "6/15 20:00", group: "Group E" },
];

const todayFixtures = [
  { home: { name: "Spain", code: "es" }, away: { name: "Cape Verde", code: "cv" }, time: "17:00", venue: "MetLife Stadium", group: "Group H" },
  { home: { name: "Portugal", code: "pt" }, away: { name: "DR Congo", code: "cd" }, time: "17:00", venue: "Levi's Stadium", group: "Group K" },
  { home: { name: "France", code: "fr" }, away: { name: "Senegal", code: "sn" }, time: "15:00", venue: "NRG Stadium", group: "Group I" },
];

const predictedMatches = [
  { home: { name: "Netherlands", code: "nl" }, away: { name: "Japan", code: "jp" }, homeWinProb: 0.44, drawProb: 0.27, awayWinProb: 0.29, confidence: 76 },
  { home: { name: "Argentina", code: "ar" }, away: { name: "Algeria", code: "dz" }, homeWinProb: 0.58, drawProb: 0.22, awayWinProb: 0.20, confidence: 88 },
  { home: { name: "Belgium", code: "be" }, away: { name: "Egypt", code: "eg" }, homeWinProb: 0.51, drawProb: 0.25, awayWinProb: 0.24, confidence: 82 },
];

function TournamentInsights() {
  const mc = useMemo(() => {
    ensureInitialized(50000);
    return getPrecomputedMC();
  }, []);
  const rows = useMemo(() => buildProgressionRows(mc), [mc]);
  const top = useMemo(() => getTopChampion(mc), [mc]);

  const insights = useMemo(() => {
    const totalMatches = 104;
    const avgGoals = 2.6;
    const totalGoals = Math.round(totalMatches * avgGoals);
    const top3 = rows.slice(0, 3);
    const top10Elos = [...rows].sort((a, b) => b.eloRating - a.eloRating).slice(0, 10);
    const darkHorse = [...rows]
      .filter((r) => !top10Elos.some((t) => t.code === r.code))
      .sort((a, b) => b.winProb - a.winProb)[0];

    // Most competitive group = smallest Elo std dev
    const groupStdDev = groups.map((g) => {
      const gTeams = teams.filter((t) => g.teams.includes(t.code));
      const elos = gTeams.map((t) => t.eloRating);
      const mean = elos.reduce((s, e) => s + e, 0) / elos.length;
      const variance = elos.reduce((s, e) => s + (e - mean) ** 2, 0) / elos.length;
      return { name: g.name, stdDev: Math.sqrt(variance) };
    });
    const mostCompetitive = groupStdDev.sort((a, b) => a.stdDev - b.stdDev)[0];
    const contenders = rows.filter((r) => r.winProb > 0.05).length;

    return { totalGoals, totalMatches, avgGoals, top3, darkHorse, mostCompetitive, contenders };
  }, [rows]);

  return (
    <div className="glass-card rounded-xl border border-border p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          Tournament Insights
        </h3>
        <Badge variant="outline" className="text-[10px] border-[#00d4ff]/30 text-[#00d4ff]">
          EL CAPITAN ENGINE
        </Badge>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <Trophy className="w-5 h-5 text-yellow-400 mb-2" />
          <div className="text-sm font-bold">{top.name}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{((top.winProb ?? 0) * 100).toFixed(1)}% champion</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Predicted Champion</div>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <Target className="w-5 h-5 text-emerald-400 mb-2" />
          <div className="text-sm font-bold">{insights.totalGoals}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{insights.avgGoals}/match × {insights.totalMatches}</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Expected Goals</div>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <Star className="w-5 h-5 text-[#00d4ff] mb-2" />
          <div className="text-sm font-bold">{insights.contenders} teams</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{'>'} 5% win probability</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Serious Contenders</div>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <Zap className="w-5 h-5 text-purple-400 mb-2" />
          <div className="text-sm font-bold">{insights.mostCompetitive?.name ?? "N/A"}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">Elo σ: {Math.round(insights.mostCompetitive?.stdDev ?? 0)}</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Most Competitive Group</div>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <Zap className="w-5 h-5 text-[#ff6b35] mb-2" />
          <div className="text-sm font-bold">{insights.darkHorse?.name ?? "N/A"}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{((insights.darkHorse?.winProb ?? 0) * 100).toFixed(2)}% win · Elo {insights.darkHorse?.eloRating}</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Dark Horse</div>
        </div>
        <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
          <TrendingUp className="w-5 h-5 text-blue-400 mb-2" />
          <div className="text-sm font-bold line-clamp-1">{insights.top3.map((t) => t.name).join(" · ")}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{insights.top3.map((t) => ((t.winProb ?? 0) * 100).toFixed(1) + "%").join(" · ")}</div>
          <div className="text-[10px] text-muted-foreground/60 mt-1">Top 3 Favorites</div>
        </div>
      </div>
      <p className="text-[10px] text-muted-foreground/40 text-right">
        El Capitan · {mc.simulations.toLocaleString()} simulations · {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 md:space-y-8">
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/10 via-card to-card border border-border p-6 md:p-10">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary" className="text-xs"><Zap className="w-3 h-3 mr-1" /> 2026</Badge>
              <span className="text-sm text-muted-foreground">2026 FIFA World Cup</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              <span className="text-gradient">World Cup 2026</span><br />
              <span className="text-foreground">Analytics & Predictions</span>
            </h1>
            <p className="text-muted-foreground max-w-xl text-sm md:text-base mb-6">
              El Capitan-powered match predictions · 100,000 Monte Carlo simulations · Real-time statistics across all 48 teams.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/matches"><Button size="lg"><Flame className="w-4 h-4 mr-2" /> View Matches</Button></Link>
              <Link href="/predictions"><Button size="lg" variant="outline">AI Predictions</Button></Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2"><Flame className="w-5 h-5 text-emerald-400" /> Upcoming Matches</h2>
            <Link href="/matches" className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1">All Matches <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {upcomingMatches.map((match, idx) => (<LiveScoreCard key={idx} {...match} />))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TodaysFixtures fixtures={todayFixtures} className="lg:col-span-1" />
          <TopPredictions predictions={predictedMatches} className="lg:col-span-2" />
        </div>

        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TournamentInsights />
            <StandingsPreview />
          </div>
        </section>
      </div>
    </Suspense>
  );
}
