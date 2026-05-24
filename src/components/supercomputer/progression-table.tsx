"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { ProgressionRow } from "@/lib/simulation/precomputed-mc";

type SortKey = keyof ProgressionRow;

interface ProgressionTableProps {
  data: ProgressionRow[];
  className?: string;
}

export function ProgressionTable({ data, className }: ProgressionTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("winProb");
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = [...data].sort((a, b) => {
    const aVal = a[sortKey] as number;
    const bVal = b[sortKey] as number;
    return sortAsc ? aVal - bVal : bVal - aVal;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const columns: { key: SortKey; label: string }[] = [
    { key: "fifaRanking", label: "Rank" },
    { key: "eloRating", label: "Elo" },
    { key: "r16Prob", label: "R16" },
    { key: "qfProb", label: "QF" },
    { key: "sfProb", label: "SF" },
    { key: "finalProb", label: "Final" },
    { key: "winProb", label: "Win" },
  ];

  const formatPct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1a1a2e] text-muted-foreground text-xs">
            <th className="text-left py-3 font-medium sticky left-0 bg-[#06060e] z-10">#</th>
            <th className="text-left py-3 font-medium sticky left-8 bg-[#06060e] z-10">Team</th>
            <th className="text-center py-3 font-medium">Group</th>
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "text-center py-3 font-medium cursor-pointer hover:text-foreground transition-colors",
                  sortKey === col.key && "text-[#00d4ff]"
                )}
                onClick={() => toggleSort(col.key)}
              >
                {col.label}
                {sortKey === col.key && (sortAsc ? " ↑" : " ↓")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, idx) => {
            const winPct = row.winProb * 100;
            return (
              <tr
                key={row.code}
                className={cn(
                  "border-b border-[#1a1a2e]/50 hover:bg-[#00d4ff]/5 transition-colors",
                  idx === 0 && "bg-[#00d4ff]/5"
                )}
              >
                <td className="py-2.5 text-muted-foreground">{idx + 1}</td>
                <td className="py-2.5">
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{row.flagEmoji}</span>
                    <span className="font-medium text-foreground">{row.name}</span>
                  </span>
                </td>
                <td className="text-center py-2.5 text-muted-foreground">{row.groupId}</td>
                <td className="text-center py-2.5 tabular-nums text-muted-foreground">
                  {row.fifaRanking}
                </td>
                <td className="text-center py-2.5 tabular-nums text-muted-foreground">
                  {row.eloRating}
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  {formatPct(row.r16Prob)}
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  {formatPct(row.qfProb)}
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  {formatPct(row.sfProb)}
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  {formatPct(row.finalProb)}
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  <span
                    className={cn(
                      "font-bold",
                      winPct > 10
                        ? "text-[#00d4ff]"
                        : winPct > 5
                          ? "text-emerald-400"
                          : "text-muted-foreground"
                    )}
                    style={{
                      background: `linear-gradient(90deg, rgba(0,212,255,0.2) ${winPct * 3}%, transparent ${winPct * 3}%)`,
                    }}
                  >
                    {formatPct(row.winProb)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
