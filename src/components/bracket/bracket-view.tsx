"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamByCode } from "@/config/teams";

export interface BracketMatch {
  id: string;
  homeTeam: { code: string; name: string; winProb: number } | null;
  awayTeam: { code: string; name: string; winProb: number } | null;
  winner: { code: string; name: string } | null;
  date?: string;
}

export interface BracketRound {
  name: string;
  matches: BracketMatch[];
}

interface BracketViewProps {
  rounds: BracketRound[];
  className?: string;
}

function MatchSlot({
  match,
  isHovered,
  onHover,
}: {
  match: BracketMatch;
  isHovered: boolean;
  onHover: (v: boolean) => void;
}) {
  const home = match.homeTeam;
  const away = match.awayTeam;
  const homeFlag = home ? getFlagEmoji(getTeamByCode(home.code)?.countryCode ?? "") : "?";
  const awayFlag = away ? getFlagEmoji(getTeamByCode(away.code)?.countryCode ?? "") : "?";

  return (
    <div
      className={cn(
        "relative p-2 rounded-lg border text-xs transition-all cursor-pointer",
        isHovered
          ? "border-[#00d4ff]/30 bg-[#00d4ff]/5"
          : "border-[#1a1a2e] bg-[#0d0d1a]"
      )}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {/* Home team */}
      <div className={cn("flex items-center gap-1.5 py-0.5", match.winner?.code === home?.code && "text-[#00d4ff]")}>
        <span className="w-4 text-center">{homeFlag}</span>
        <span className="flex-1 truncate text-foreground">{home?.name ?? "TBD"}</span>
        {home && (
          <span className="text-[10px] text-muted-foreground tabular-nums">
            {(home.winProb * 100).toFixed(0)}%
          </span>
        )}
      </div>
      {/* Away team */}
      <div className={cn("flex items-center gap-1.5 py-0.5", match.winner?.code === away?.code && "text-[#00d4ff]")}>
        <span className="w-4 text-center">{awayFlag}</span>
        <span className="flex-1 truncate text-foreground">{away?.name ?? "TBD"}</span>
        {away && (
          <span className="text-[10px] text-muted-foreground tabular-nums">
            {(away.winProb * 100).toFixed(0)}%
          </span>
        )}
      </div>
      {/* Win prob bar */}
      {home && away && (
        <div className="mt-1.5 h-0.5 rounded-full bg-[#1a1a2e] overflow-hidden flex">
          <div
            className="h-full bg-[#00d4ff] transition-all"
            style={{ width: `${home.winProb * 100}%` }}
          />
          <div
            className="h-full bg-[#ff6b35] transition-all"
            style={{ width: `${away.winProb * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}

export function BracketView({ rounds, className }: BracketViewProps) {
  const [hoveredMatch, setHoveredMatch] = useState<string | null>(null);

  if (rounds.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground text-sm">
        No bracket data available.
      </div>
    );
  }

  const matchCount = rounds[0]?.matches.length ?? 0;

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div
        className="grid gap-4 min-w-[800px]"
        style={{
          gridTemplateColumns: rounds.map(() => "1fr").join(" "),
        }}
      >
        {rounds.map((round, roundIdx) => {
          const matchHeight = matchCount > 0 ? 80 / matchCount : 60;
          return (
            <div key={round.name} className="flex flex-col">
              {/* Round header */}
              <div className="text-center mb-3">
                <span className="text-[10px] font-mono text-[#ff6b35] uppercase tracking-wider">
                  {round.name}
                </span>
              </div>
              {/* Match slots */}
              <div
                className="flex flex-col justify-around flex-1 gap-2"
                style={{ minHeight: matchHeight * round.matches.length }}
              >
                {round.matches.map((match) => (
                  <MatchSlot
                    key={match.id}
                    match={match}
                    isHovered={hoveredMatch === match.id}
                    onHover={(v) => setHoveredMatch(v ? match.id : null)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile notice */}
      <p className="text-center text-[10px] text-muted-foreground mt-4 md:hidden">
        Scroll horizontally to view the full bracket →
      </p>
    </div>
  );
}
