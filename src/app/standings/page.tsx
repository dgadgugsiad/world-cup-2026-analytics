"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamsByGroup } from "@/config/teams";
import { groups } from "@/config/groups";
import { calculateGroupProgressionOdds } from "@/lib/simulation/group-progression";
import { Trophy, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function StandingsPage() {
  const [showProgression, setShowProgression] = useState(true);

  const groupProgs = useMemo(() => {
    const results: Record<string, Record<string, number>> = {};
    for (const g of groups) {
      const progs = calculateGroupProgressionOdds(g.id, 2000);
      const map: Record<string, number> = {};
      for (const t of progs.teams) {
        map[t.code] = t.advanceProb;
      }
      results[g.id] = map;
    }
    return results;
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
          <Trophy className="w-7 h-7 text-emerald-400" /> Standings
        </h1>
        <button
          onClick={() => setShowProgression(!showProgression)}
          className={cn(
            "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
            showProgression
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              : "bg-secondary/50 text-muted-foreground border-transparent"
          )}
        >
          <TrendingUp className="w-3.5 h-3.5 inline mr-1" />
          {showProgression ? "Progression On" : "Progression Off"}
        </button>
      </div>

      {/* Summary card */}
      <Card className="glass-card">
        <CardContent className="p-4 text-sm text-muted-foreground text-center">
          Group stage simulations: 2,000 runs per group.
          Progression odds show probability of finishing in the top 2.
          Sorted by Elo rating (pre-tournament seed).
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => {
          const groupTeams = getTeamsByGroup(group.id)
            .sort((a, b) => b.eloRating - a.eloRating)
            .map((team, idx) => ({
              ...team,
              pos: idx + 1,
              played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, pts: 0,
            }));

          return (
            <Card key={group.id} className="glass-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Badge variant="secondary">{group.name}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground text-xs">
                      <th className="text-left pl-5 py-2 w-8">#</th>
                      <th className="text-left py-2">Team</th>
                      <th className="text-center py-2 w-6">P</th>
                      <th className="text-center py-2 w-6">GD</th>
                      {showProgression && <th className="text-center py-2 w-12">Adv%</th>}
                      <th className="text-center pr-5 py-2 w-6">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupTeams.map((team) => {
                      const advProb = groupProgs[group.id]?.[team.code] ?? 0;
                      const advPct = (advProb * 100).toFixed(0);
                      return (
                        <tr key={team.code} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="pl-5 py-2.5 text-xs text-muted-foreground">{team.pos}</td>
                          <td className="py-2.5">
                            <div className="flex items-center gap-2">
                              <span>{getFlagEmoji(team.countryCode)}</span>
                              <span className="font-medium text-xs">{team.name}</span>
                            </div>
                          </td>
                          <td className="text-center py-2.5 text-xs">{team.played}</td>
                          <td className="text-center py-2.5 text-xs">{team.gf - team.ga}</td>
                          {showProgression && (
                            <td className="text-center py-2.5 text-xs">
                              <span
                                className={cn(
                                  "font-bold tabular-nums",
                                  advProb > 0.6 ? "text-emerald-400" : advProb > 0.4 ? "text-yellow-400" : "text-muted-foreground"
                                )}
                              >
                                {advPct}%
                              </span>
                            </td>
                          )}
                          <td className="text-center pr-5 py-2.5 font-bold text-xs">{team.pts}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
