"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BracketView, type BracketMatch, type BracketRound } from "@/components/bracket/bracket-view";
import { buildProgressionRows } from "@/lib/simulation/precomputed-mc";
import { teams } from "@/config/teams";
import { Swords, Trophy } from "lucide-react";

function buildBracket(): BracketRound[] {
  const rows = buildProgressionRows();
  const top32 = rows.slice(0, 32);

  function makeMatch(id: string, hIdx: number, aIdx: number): BracketMatch {
    const home = top32[hIdx];
    const away = top32[aIdx];
    return {
      id,
      homeTeam: home ? { code: home.code, name: home.name, winProb: home.winProb / (home.winProb + (away?.winProb ?? 0.01)) } : null,
      awayTeam: away ? { code: away.code, name: away.name, winProb: away.winProb / (home?.winProb ?? 0.01 + away.winProb) } : null,
      winner: home ? { code: home.code, name: home.name } : null,
    };
  }

  const r32: BracketMatch[] = [];
  for (let i = 0; i < 16; i++) {
    r32.push(makeMatch(`r32-${i}`, i, 31 - i));
  }

  const r16: BracketMatch[] = [];
  for (let i = 0; i < 8; i++) {
    r16.push(makeMatch(`r16-${i}`, i, 15 - i));
  }

  const qf: BracketMatch[] = [];
  for (let i = 0; i < 4; i++) {
    qf.push(makeMatch(`qf-${i}`, i, 7 - i));
  }

  const sf: BracketMatch[] = [
    makeMatch("sf-0", 0, 3),
    makeMatch("sf-1", 1, 2),
  ];

  const final: BracketMatch[] = [
    makeMatch("final", 0, 1),
  ];

  return [
    { name: "Round of 32", matches: r32 },
    { name: "Round of 16", matches: r16 },
    { name: "Quarterfinals", matches: qf },
    { name: "Semifinals", matches: sf },
    { name: "Final", matches: final },
  ];
}

export default function BracketPage() {
  const rounds = useMemo(() => buildBracket(), []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#06060e" }}>
      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="outline" className="mb-3 border-[#ff6b35]/30 text-[#ff6b35]">
              <Trophy className="w-3 h-3 mr-1" /> KNOCKOUT STAGE
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-[#eaeaea] flex items-center gap-3">
              <Swords className="w-8 h-8 text-[#00d4ff]" />
              Predicted Bracket
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Predicted knockout bracket based on M19 Supercomputer simulations.
              Team probabilities show the predicted win chance for each matchup.
            </p>
          </div>
          <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-xs">
            BASED ON ELO
          </Badge>
        </div>

        {/* Bracket */}
        <Card
          style={{
            backgroundColor: "#0d0d1a",
            border: "1px solid #1a1a2e",
          }}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-[#eaeaea]">
              Knockout Bracket — Predicted Path
            </CardTitle>
          </CardHeader>
          <CardContent>
            <BracketView rounds={rounds} />
          </CardContent>
        </Card>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#00d4ff]" /> Higher probability
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#ff6b35]" /> Lower probability
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#374151]" /> 50/50
          </span>
        </div>
      </div>
    </div>
  );
}
