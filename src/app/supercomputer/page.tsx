"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChampionshipBarChart } from "@/components/supercomputer/championship-bar-chart";
import { ProgressionTable } from "@/components/supercomputer/progression-table";
import { SimulationHistogram } from "@/components/supercomputer/simulation-histogram";
import { ScoreHeatmap } from "@/components/supercomputer/score-heatmap";
import { ElCapitanLoader } from "@/components/supercomputer/el-capitan-loader";
import { useElCapitan } from "@/lib/hooks/use-el-capitan";
import { Sparkles, TrendingUp, Cpu, Info, Zap, BarChart3, RefreshCw } from "lucide-react";

export default function SupercomputerPage() {
  const { rows, top, simCount, isRunning, progress, rerun, lastUpdated } = useElCapitan();

  const top10 = useMemo(
    () =>
      rows.slice(0, 10).map((r) => ({
        code: r.code,
        name: r.name,
        probability: r.winProb,
        flagEmoji: r.flagEmoji,
      })),
    [rows]
  );

  const histogramData = useMemo(() => {
    return top10.map((t) => ({
      name: t.name,
      flagEmoji: t.flagEmoji,
      probability: +(t.probability * 100).toFixed(2),
    }));
  }, [top10]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#02040a" }}>
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Badge
              variant="outline"
              className="mb-3 border-[#00d4ff]/40 text-[#00d4ff] animate-pulse"
            >
              <Cpu className="w-3 h-3 mr-1" /> 1.809 EXAFLOPS
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-[#eaeaea] flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-[#00d4ff] drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]" />
              El Capitan Prediction Engine
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Powered by <strong className="text-[#00d4ff]">El Capitan</strong>-class simulation technology —
              the world&apos;s most powerful supercomputer at <strong className="text-[#00d4ff]">1.809 ExaFLOPS</strong>.
              {simCount.toLocaleString()} Monte Carlo simulations, auto-refreshing every 2 minutes as match conditions evolve.
            </p>
          </div>
          <div className="hidden md:flex flex-col items-end gap-2">
            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs">
              LIVE · {simCount.toLocaleString()} SIMS
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={() => rerun(100000)}
              disabled={isRunning}
              className="text-xs border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/10"
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1 ${isRunning ? "animate-spin" : ""}`} />
              {isRunning ? `${progress}%` : "Re-Run 100K Sims"}
            </Button>
            <span className="text-[10px] text-muted-foreground">
              Updated: {lastUpdated.toLocaleTimeString()}
            </span>
          </div>
        </div>

        {/* Hero: El Capitan Supercomputer Pick */}
        <Card
          className="overflow-hidden border-0 relative"
          style={{
            background: "linear-gradient(135deg, rgba(0,212,255,0.12) 0%, rgba(0,82,212,0.06) 30%, rgba(0,212,255,0.02) 60%, rgba(255,107,53,0.04) 100%)",
            border: "1px solid rgba(0,212,255,0.2)",
          }}
        >
          {/* El Capitan glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-20 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,212,255,0.6) 0%, transparent 70%)" }}
          />
          <CardContent className="p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 flex flex-col items-center">
                <span className="text-8xl mb-3 drop-shadow-[0_0_30px_rgba(0,212,255,0.3)]">{top.flagEmoji}</span>
                <span className="text-[10px] text-[#00d4ff]/60 uppercase tracking-widest">
                  El Capitan Pick
                </span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20">
                  <Zap className="w-3 h-3 text-[#00d4ff]" />
                  <span className="text-[10px] text-[#00d4ff] tracking-wide">
                    EL CAPITAN PREDICTION ENGINE · 1.809 EF
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#eaeaea] mb-3">
                  {top.name} to Win the 2026 World Cup
                </h2>
                <div className="flex items-baseline gap-2 mb-4 justify-center md:justify-start">
                  <span
                    className="text-7xl font-black"
                    style={{
                      color: "#00d4ff",
                      textShadow: "0 0 40px rgba(0,212,255,0.4), 0 0 80px rgba(0,212,255,0.2)",
                    }}
                  >
                    {(top.winProb * 100).toFixed(1)}%
                  </span>
                  <span className="text-lg text-muted-foreground">probability</span>
                </div>
                <p className="text-sm text-muted-foreground max-w-lg">
                  After <strong className="text-[#eaeaea]">{simCount.toLocaleString()} Monte Carlo simulations</strong>{" "}
                  at El Capitan scale, the engine predicts{" "}
                  <strong className="text-[#eaeaea]">{top.name}</strong> as most likely champion
                  (Elo: <strong className="text-[#00d4ff]">{top.eloRating}</strong>,
                  FIFA #{top.fifaRanking}).
                  Next closest: <strong className="text-[#eaeaea]">{top.secondName}</strong> at{" "}
                  {(top.secondProb * 100).toFixed(1)}%.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* El Capitan Specs Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Compute Power", value: "1.809 EF", sub: "ExaFLOPS" },
            { label: "Simulations", value: "100K", sub: "Per Tournament" },
            { label: "Data Points", value: "~48M", sub: "Match Outcomes" },
            { label: "Models", value: "4", sub: "Poisson · Elo · xG · MC" },
          ].map((spec) => (
            <div
              key={spec.label}
              className="p-4 rounded-xl text-center border"
              style={{ backgroundColor: "rgba(0,212,255,0.04)", borderColor: "rgba(0,212,255,0.12)" }}
            >
              <div className="text-lg font-bold text-[#00d4ff]">{spec.value}</div>
              <div className="text-[10px] text-muted-foreground">{spec.label}</div>
              <div className="text-[10px] text-[#00d4ff]/40">{spec.sub}</div>
            </div>
          ))}
        </div>

        {/* Championship Bar Chart */}
        <Card
          style={{
            backgroundColor: "#02040a",
            border: "1px solid rgba(0,212,255,0.12)",
          }}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-[#eaeaea] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#00d4ff]" />
              El Capitan Championship Projection — Top 10
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChampionshipBarChart data={top10} />
          </CardContent>
        </Card>

        {/* Simulation Histogram + Score Heatmap */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card
            style={{
              backgroundColor: "#02040a",
              border: "1px solid rgba(0,212,255,0.12)",
            }}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#eaeaea] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#00d4ff]" />
                Simulation Win Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SimulationHistogram data={histogramData} />
            </CardContent>
          </Card>
          <Card
            style={{
              backgroundColor: "#02040a",
              border: "1px solid rgba(0,212,255,0.12)",
            }}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#eaeaea] flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#ff6b35]" />
                Score Probability Heatmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScoreHeatmap />
            </CardContent>
          </Card>
        </div>

        {/* Full Progression Table */}
        <Card
          style={{
            backgroundColor: "#02040a",
            border: "1px solid rgba(0,212,255,0.12)",
          }}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-[#eaeaea] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#00d4ff]" />
              Full Progression Probabilities — All 48 Teams
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressionTable data={rows} />
          </CardContent>
        </Card>

        {/* Methodology */}
        <Card
          style={{
            backgroundColor: "transparent",
            border: "1px solid rgba(0,212,255,0.08)",
          }}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#eaeaea] flex items-center gap-2">
              <Info className="w-4 h-4 text-muted-foreground" />
              El Capitan Simulation Methodology
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground space-y-2">
            <p>
              The <strong className="text-[#00d4ff]">El Capitan Prediction Engine</strong> runs{" "}
              {simCount.toLocaleString()} independent Monte Carlo simulations of the 2026 World Cup.
              Named after the world&apos;s most powerful supercomputer (1.809 ExaFLOPS at Lawrence Livermore), our engine
              applies the same principles of high-performance computing to football prediction:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong className="text-[#eaeaea]">Poisson Distribution</strong> — Goal-scoring rates derived from Elo-adjusted team strength.</li>
              <li><strong className="text-[#eaeaea]">Elo Rating System</strong> — Dynamic rating with round-specific K-factors (Group: 32, R32/R16: 36, QF/SF: 40, Final: 48).</li>
              <li><strong className="text-[#eaeaea]">Expected Goals (xG)</strong> — Shot-quality modeling integrated into match outcome probabilities.</li>
              <li><strong className="text-[#eaeaea]">Massively Parallel Simulation</strong> — Each of the 100,000 tournament runs independently simulates 104 matches through group stage, R32, R16, QF, SF, and Final.</li>
              <li><strong className="text-[#eaeaea]">Penalty Shootout Model</strong> — 50/50 resolution for knockout draws after extra time.</li>
            </ul>
            <p className="mt-3 text-[#00d4ff]/60">
              Data generated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} ·
              El Capitan Simulation Engine v2.0
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
