"use client";

import { cn } from "@/lib/utils/cn";
import type { MatchStats } from "@/types/match";

interface StatRow {
  label: string;
  homeValue: number;
  awayValue: number;
  maxValue: number;
  isPercentage: boolean;
}

function buildStatRows(stats: MatchStats): StatRow[] {
  return [
    { label: "Possession", homeValue: stats.home_possession ?? 0, awayValue: stats.away_possession ?? 0, maxValue: 100, isPercentage: true },
    { label: "Shots", homeValue: stats.home_shots ?? 0, awayValue: stats.away_shots ?? 0, maxValue: 30, isPercentage: false },
    { label: "Shots on Target", homeValue: stats.home_shots_on_target ?? 0, awayValue: stats.away_shots_on_target ?? 0, maxValue: 15, isPercentage: false },
    { label: "Corners", homeValue: stats.home_corners ?? 0, awayValue: stats.away_corners ?? 0, maxValue: 15, isPercentage: false },
    { label: "Fouls", homeValue: stats.home_fouls ?? 0, awayValue: stats.away_fouls ?? 0, maxValue: 25, isPercentage: false },
    { label: "Yellow Cards", homeValue: stats.home_yellow_cards ?? 0, awayValue: stats.away_yellow_cards ?? 0, maxValue: 6, isPercentage: false },
    { label: "Red Cards", homeValue: stats.home_red_cards ?? 0, awayValue: stats.away_red_cards ?? 0, maxValue: 2, isPercentage: false },
    { label: "xG", homeValue: stats.home_xg ?? 0, awayValue: stats.away_xg ?? 0, maxValue: 4, isPercentage: false },
    { label: "Pass Accuracy", homeValue: stats.home_pass_accuracy ?? 0, awayValue: stats.away_pass_accuracy ?? 0, maxValue: 100, isPercentage: true },
  ];
}

interface MatchStatsBarsProps {
  stats: MatchStats;
  homeName: string;
  awayName: string;
  className?: string;
}

export function MatchStatsBars({ stats, homeName, awayName, className }: MatchStatsBarsProps) {
  const rows = buildStatRows(stats);
  const isEmpty = rows.every((r) => r.homeValue === 0 && r.awayValue === 0);

  if (isEmpty) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground">
        比赛尚未开始，数据将在开赛后实时更新。
      </div>
    );
  }

  return (
    <div className={cn("space-y-1", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <span className="text-xs font-medium text-emerald-400 w-24 text-right">{homeName}</span>
        <span className="text-xs text-muted-foreground" />
        <span className="text-xs font-medium text-blue-400 w-24">{awayName}</span>
      </div>

      {rows.map((row) => {
        const homePct = Math.min((row.homeValue / row.maxValue) * 100, 100);
        const awayPct = Math.min((row.awayValue / row.maxValue) * 100, 100);
        const homeWins = row.homeValue > row.awayValue;
        const awayWins = row.awayValue > row.homeValue;

        const formatValue = (v: number) => row.isPercentage ? `${v}%` : v.toFixed(1);

        return (
          <div key={row.label} className="flex items-center py-1.5 px-1">
            {/* Home value */}
            <span
              className={cn(
                "w-12 text-right text-sm font-mono tabular-nums mr-3",
                homeWins ? "text-emerald-400" : "text-muted-foreground"
              )}
            >
              {formatValue(row.homeValue)}
            </span>

            {/* Home bar */}
            <div className="flex-1 flex justify-end">
              <div
                className="h-2 rounded-l-full transition-all duration-500"
                style={{
                  width: `${homePct}%`,
                  backgroundColor: homeWins ? "#10b981" : "#6b7280",
                  opacity: homeWins ? 1 : 0.5,
                }}
              />
            </div>

            {/* Center label */}
            <span className="w-28 text-center text-xs text-muted-foreground mx-2">
              {row.label}
            </span>

            {/* Away bar */}
            <div className="flex-1 flex justify-start">
              <div
                className="h-2 rounded-r-full transition-all duration-500"
                style={{
                  width: `${awayPct}%`,
                  backgroundColor: awayWins ? "#3b82f6" : "#6b7280",
                  opacity: awayWins ? 1 : 0.5,
                }}
              />
            </div>

            {/* Away value */}
            <span
              className={cn(
                "w-12 text-left text-sm font-mono tabular-nums ml-3",
                awayWins ? "text-blue-400" : "text-muted-foreground"
              )}
            >
              {formatValue(row.awayValue)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
