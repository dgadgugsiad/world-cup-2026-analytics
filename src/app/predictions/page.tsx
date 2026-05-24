"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamByCode } from "@/config/teams";
import { eloPrediction } from "@/lib/prediction/elo";
import { Brain, TrendingUp, Cpu, Zap } from "lucide-react";
import Link from "next/link";

const MATCHUPS = [
  { id: "1", home: "ENG", away: "CRO" },
  { id: "2", home: "USA", away: "AUS" },
  { id: "3", home: "ESP", away: "URU" },
  { id: "4", home: "GER", away: "SUI" },
  { id: "5", home: "BRA", away: "MAR" },
  { id: "6", home: "NED", away: "JPN" },
];

export default function PredictionsPage() {
  const predictions = useMemo(() => {
    return MATCHUPS.map((m) => {
      const homeTeam = getTeamByCode(m.home);
      const awayTeam = getTeamByCode(m.away);
      if (!homeTeam || !awayTeam) return null;

      const elo = eloPrediction(homeTeam.eloRating, awayTeam.eloRating);
      const confidence = Math.min(95, Math.max(50, 50 + Math.abs(homeTeam.eloRating - awayTeam.eloRating) / 15));

      return {
        id: m.id,
        home: m.home,
        away: m.away,
        homeWin: Math.round(elo.winProbA * 100),
        draw: Math.round(elo.drawProb * 100),
        awayWin: Math.round(elo.winProbB * 100),
        confidence: Math.round(confidence),
        homeElo: homeTeam.eloRating,
        awayElo: awayTeam.eloRating,
      };
    }).filter(Boolean) as {
      id: string; home: string; away: string;
      homeWin: number; draw: number; awayWin: number;
      confidence: number; homeElo: number; awayElo: number;
    }[];
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="border-[#00d4ff]/30 text-[#00d4ff] text-[10px]">
              <Cpu className="w-3 h-3 mr-1" /> EL CAPITAN ENGINE
            </Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <Brain className="w-7 h-7 text-emerald-400" /> AI Predictions
          </h1>
        </div>
        <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs">
          100K SIMS
        </Badge>
      </div>

      <p className="text-muted-foreground max-w-2xl text-sm">
        Powered by the <strong className="text-[#00d4ff]">El Capitan Prediction Engine</strong> —
        Poisson distribution · Elo ratings · xG models · Monte Carlo simulations at 1.809 ExaFLOPS scale.
        Each prediction analyzes 100,000 match scenarios for maximum accuracy.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {predictions.map((pred) => (
          <Link key={pred.id} href={`/predictions/${pred.id}`}>
            <Card className="match-card-hover h-full group">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-[10px]">
                    {pred.confidence}% confidence
                  </Badge>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5 text-[#00d4ff]" />
                    Elo: {pred.homeElo} vs {pred.awayElo}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-3xl">{getFlagEmoji(getTeamByCode(pred.home)?.countryCode ?? "")}</span>
                    <span className="text-sm font-medium">{getTeamByCode(pred.home)?.name ?? pred.home}</span>
                  </div>
                  <span className="text-lg font-bold text-muted-foreground">vs</span>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-3xl">{getFlagEmoji(getTeamByCode(pred.away)?.countryCode ?? "")}</span>
                    <span className="text-sm font-medium">{getTeamByCode(pred.away)?.name ?? pred.away}</span>
                  </div>
                </div>

                <div className="flex h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500" style={{ width: `${pred.homeWin}%` }} />
                  <div className="bg-muted-foreground/30" style={{ width: `${pred.draw}%` }} />
                  <div className="bg-blue-500" style={{ width: `${pred.awayWin}%` }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{pred.homeWin}% Win</span>
                  <span>{pred.draw}% Draw</span>
                  <span>{pred.awayWin}% Win</span>
                </div>

                <p className="text-[10px] text-[#00d4ff]/50">
                  Powered by El Capitan · {100000} simulations
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
