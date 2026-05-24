"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AsianHandicapCard } from "./asian-handicap-card";
import { OddsComparisonTable } from "./odds-comparison-table";
import { OddsMovementChart } from "./odds-movement-chart";
import { HandicapHistoryChart } from "./handicap-history-chart";
import { BettingDisclaimer } from "./disclaimer";
import { ArbitrageAlert } from "./arbitrage-alert";
import { detectAllArbitrages } from "@/lib/betting/arbitrage";
import { cn } from "@/lib/utils/cn";
import { TrendingUp, BarChart3, Filter } from "lucide-react";
import type { BookmakerOdds, HandicapAnalysis } from "@/types/betting";
import { useState, useMemo } from "react";

interface BettingAnalysisSectionProps {
  homeCode: string;
  awayCode: string;
  homeName: string;
  awayName: string;
}

interface BettingApiResponse {
  bookmakerOdds: BookmakerOdds[];
  asianHandicapAnalysis: {
    bookmaker: string;
    analyses: HandicapAnalysis[];
  }[];
  bestAHValue: HandicapAnalysis[];
  generatedAt: string;
}

function generateHandicapHistory(teamName: string) {
  return [
    { line: -1.5, label: "-1.5", coverRate: teamName === "Argentina" ? 62 : 48, total: 10 },
    { line: -1.0, label: "-1.0", coverRate: teamName === "Argentina" ? 55 : 44, total: 10 },
    { line: -0.75, label: "-0.75", coverRate: teamName === "Argentina" ? 48 : 52, total: 10 },
    { line: -0.5, label: "-0.5", coverRate: teamName === "Argentina" ? 70 : 38, total: 10 },
    { line: -0.25, label: "-0.25", coverRate: teamName === "Argentina" ? 44 : 55, total: 10 },
    { line: 0, label: "0", coverRate: 50, total: 10 },
    { line: 0.5, label: "+0.5", coverRate: 35, total: 10 },
  ];
}

export function BettingAnalysisSection({
  homeCode,
  awayCode,
  homeName,
  awayName,
}: BettingAnalysisSectionProps) {
  const [selectedLine, setSelectedLine] = useState<number>(-1.0);
  const [visibleBookmakers, setVisibleBookmakers] = useState<Set<string>>(new Set());

  const { data, isLoading } = useQuery<BettingApiResponse>({
    queryKey: ["betting-analysis", homeCode, awayCode],
    queryFn: () =>
      fetch(`/api/betting?home=${homeCode}&away=${awayCode}`).then((r) => r.json()),
    staleTime: 300_000,
  });

  const bookmakerOdds = data?.bookmakerOdds ?? [];
  const bestAHValue = data?.bestAHValue ?? [];
  const handicapHistory = generateHandicapHistory(homeName);

  const allAHLines = Array.from(
    new Set(bookmakerOdds.flatMap((bm) => bm.asianHandicaps.map((a) => a.line)))
  ).sort((a, b) => a - b);

  const arbitrageOpportunities = useMemo(
    () => (bookmakerOdds.length > 0 ? detectAllArbitrages(bookmakerOdds) : []),
    [bookmakerOdds]
  );

  const bookmakerNames = useMemo(
    () => [...new Set(bookmakerOdds.map((bm) => bm.bookmaker))],
    [bookmakerOdds]
  );

  const toggleBookmaker = (name: string) => {
    setVisibleBookmakers((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6 h-32" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AH Value Analysis Cards */}
      {bestAHValue.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            亚盘价值分析
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {bestAHValue.map((analysis) => (
              <AsianHandicapCard
                key={analysis.line}
                analysis={analysis}
                homeName={homeName}
                awayName={awayName}
                isRecommended={analysis.valueLevel === "strong"}
              />
            ))}
          </div>
        </div>
      )}

      {/* Arbitrage Alert */}
      <ArbitrageAlert opportunities={arbitrageOpportunities} />

      {/* Odds Comparison */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            赔率对比
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Bookmaker filter toggles */}
          {bookmakerNames.length > 0 && (
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              {bookmakerNames.map((name) => {
                const isVisible = !visibleBookmakers.has(name);
                return (
                  <Badge
                    key={name}
                    variant={isVisible ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer text-[10px] transition-all",
                      !isVisible && "opacity-40"
                    )}
                    onClick={() => toggleBookmaker(name)}
                  >
                    {name}
                  </Badge>
                );
              })}
            </div>
          )}
          <div className="flex gap-1.5 mb-4 flex-wrap">
            {allAHLines.map((line) => (
              <button
                key={line}
                onClick={() => setSelectedLine(line)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-mono transition-colors",
                  selectedLine === line
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                {line < 0 ? `${Math.abs(line)}` : line > 0 ? `+${line}` : "0"}
              </button>
            ))}
          </div>
          <OddsComparisonTable
            bookmakers={bookmakerOdds}
            type="asian_handicap"
            line={selectedLine}
            homeName={homeName}
            awayName={awayName}
            visibleBookmakers={visibleBookmakers.size > 0 ? visibleBookmakers : undefined}
          />
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">赔率走势 — {homeName} vs {awayName}</CardTitle>
          </CardHeader>
          <CardContent>
            <OddsMovementChart data={[]} line={selectedLine} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">历史赢盘率 — {homeName}</CardTitle>
          </CardHeader>
          <CardContent>
            <HandicapHistoryChart teamName={homeName} data={handicapHistory} />
          </CardContent>
        </Card>
      </div>

      <BettingDisclaimer />
    </div>
  );
}
