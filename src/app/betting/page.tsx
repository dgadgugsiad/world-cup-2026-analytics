"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OddsComparisonTable } from "@/components/betting/odds-comparison-table";
import { AsianHandicapCard } from "@/components/betting/asian-handicap-card";
import { ValueBadge } from "@/components/betting/value-indicator";
import { OddsMovementChart } from "@/components/betting/odds-movement-chart";
import { HandicapHistoryChart } from "@/components/betting/handicap-history-chart";
import { BettingDisclaimer } from "@/components/betting/disclaimer";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamByCode } from "@/config/teams";
import { cn } from "@/lib/utils/cn";
import { Coins, TrendingUp, BarChart3, ChevronDown, Filter } from "lucide-react";
import { ArbitrageAlert } from "@/components/betting/arbitrage-alert";
import { detectAllArbitrages } from "@/lib/betting/arbitrage";
import type { BookmakerOdds, HandicapAnalysis } from "@/types/betting";
import { useMemo } from "react";

const MATCH_OPTIONS = [
  { home: "MEX", away: "RSA", label: "墨西哥 vs 南非", labelEn: "Mexico vs South Africa" },
  { home: "BRA", away: "MAR", label: "巴西 vs 摩洛哥", labelEn: "Brazil vs Morocco" },
  { home: "FRA", away: "SEN", label: "法国 vs 塞内加尔", labelEn: "France vs Senegal" },
  { home: "ENG", away: "CRO", label: "英格兰 vs 克罗地亚", labelEn: "England vs Croatia" },
];

interface BettingApiResponse {
  match: {
    homeTeam: { code: string; name: string; elo: number };
    awayTeam: { code: string; name: string; elo: number };
  };
  modelPrediction: {
    homeWinProb: number;
    drawProb: number;
    awayWinProb: number;
    predictedHomeScore: string;
    predictedAwayScore: string;
    over25Prob: number;
    bttsProb: number;
  };
  bookmakerOdds: BookmakerOdds[];
  asianHandicapAnalysis: {
    bookmaker: string;
    analyses: HandicapAnalysis[];
  }[];
  bestAHValue: HandicapAnalysis[];
  generatedAt: string;
}

function generateHandicapHistory() {
  return [
    { line: -1.5, label: "-1.5", coverRate: 62, total: 10 },
    { line: -1.0, label: "-1.0", coverRate: 55, total: 10 },
    { line: -0.75, label: "-0.75", coverRate: 48, total: 10 },
    { line: -0.5, label: "-0.5", coverRate: 70, total: 10 },
    { line: -0.25, label: "-0.25", coverRate: 44, total: 10 },
    { line: 0, label: "0", coverRate: 50, total: 10 },
    { line: 0.5, label: "+0.5", coverRate: 35, total: 10 },
  ];
}

export default function BettingPage() {
  const [selectedMatch, setSelectedMatch] = useState(MATCH_OPTIONS[0]);
  const [activeMarket, setActiveMarket] = useState("asian_handicap");
  const [selectedLine, setSelectedLine] = useState<number>(-1.0);
  const [selectedH1x2Line, setSelectedH1x2Line] = useState<number>(-1);
  const [selectedOULine, setSelectedOULine] = useState<number>(2.5);
  const [showMatchDropdown, setShowMatchDropdown] = useState(false);
  const [visibleBookmakers, setVisibleBookmakers] = useState<Set<string>>(new Set());

  const { data, isLoading, isError } = useQuery<BettingApiResponse>({
    queryKey: ["betting", selectedMatch.home, selectedMatch.away],
    queryFn: () =>
      fetch(`/api/betting?home=${selectedMatch.home}&away=${selectedMatch.away}`).then((r) => r.json()),
    staleTime: 300_000,
  });

  const homeTeam = data?.match.homeTeam;
  const awayTeam = data?.match.awayTeam;
  const bookmakerOdds = data?.bookmakerOdds ?? [];
  const ahAnalyses = data?.asianHandicapAnalysis ?? [];
  const bestAHValue = data?.bestAHValue ?? [];
  const modelPred = data?.modelPrediction;

  // Collect all unique AH lines across bookmakers
  const allAHLines = Array.from(
    new Set(bookmakerOdds.flatMap((bm) => bm.asianHandicaps.map((a) => a.line)))
  ).sort((a, b) => a - b);

  const allOULines = Array.from(
    new Set(bookmakerOdds.flatMap((bm) => bm.overUnder.map((o) => o.line)))
  ).sort((a, b) => a - b);

  const allH1x2Lines = Array.from(
    new Set(bookmakerOdds.flatMap((bm) => bm.handicap1x2.map((h) => h.line)))
  ).sort((a, b) => a - b);

  const handicapHistory = generateHandicapHistory();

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

  const vmProp = visibleBookmakers.size > 0 ? visibleBookmakers : undefined;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Coins className="w-6 h-6 text-emerald-400" />
            赔率分析中心
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            多平台赔率对比 · 亚洲让球盘分析 · AI 价值检测
          </p>
        </div>

        {/* Match Selector */}
        <div className="relative">
          <button
            onClick={() => setShowMatchDropdown(!showMatchDropdown)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border hover:bg-secondary transition-colors text-sm font-medium"
          >
            <span className="text-lg">
              {getFlagEmoji(selectedMatch.home)}{getFlagEmoji(selectedMatch.away)}
            </span>
            <span>{selectedMatch.label}</span>
            <ChevronDown className={cn("w-4 h-4 transition-transform", showMatchDropdown && "rotate-180")} />
          </button>

          {showMatchDropdown && (
            <div className="absolute right-0 top-full mt-1 w-56 rounded-lg border border-border bg-background shadow-xl z-50 py-1">
              {MATCH_OPTIONS.map((opt) => (
                <button
                  key={`${opt.home}_${opt.away}`}
                  onClick={() => {
                    setSelectedMatch(opt);
                    setShowMatchDropdown(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2.5 text-sm hover:bg-secondary/50 transition-colors flex items-center gap-2",
                    selectedMatch.home === opt.home && "bg-emerald-500/10 text-emerald-400"
                  )}
                >
                  <span>{getFlagEmoji(opt.home)}{getFlagEmoji(opt.away)}</span>
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6 h-48" />
            </Card>
          ))}
        </div>
      )}

      {isError && (
        <Card className="border-red-500/20 bg-red-500/5">
          <CardContent className="p-6 text-center text-red-400">
            数据加载失败，请重试
          </CardContent>
        </Card>
      )}

      {data && (
        <>
          {/* Match Overview Bar */}
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <span className="text-2xl">{getFlagEmoji(homeTeam!.code)}</span>
                    <p className="text-sm font-bold mt-1">{homeTeam!.name}</p>
                    <p className="text-[10px] text-muted-foreground">Elo: {homeTeam!.elo}</p>
                  </div>
                  <div className="text-center px-4">
                    <Badge variant="live" className="mb-1">VS</Badge>
                    <p className="text-xs text-muted-foreground">
                      预测: {modelPred?.predictedHomeScore} - {modelPred?.predictedAwayScore}
                    </p>
                  </div>
                  <div className="text-center">
                    <span className="text-2xl">{getFlagEmoji(awayTeam!.code)}</span>
                    <p className="text-sm font-bold mt-1">{awayTeam!.name}</p>
                    <p className="text-[10px] text-muted-foreground">Elo: {awayTeam!.elo}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className="text-center px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <p className="text-emerald-400 font-bold">{((modelPred?.homeWinProb ?? 0) * 100).toFixed(1)}%</p>
                    <p className="text-muted-foreground">主胜</p>
                  </div>
                  <div className="text-center px-3 py-1.5 rounded-lg bg-secondary/50 border border-border">
                    <p className="font-bold">{((modelPred?.drawProb ?? 0) * 100).toFixed(1)}%</p>
                    <p className="text-muted-foreground">平局</p>
                  </div>
                  <div className="text-center px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-blue-400 font-bold">{((modelPred?.awayWinProb ?? 0) * 100).toFixed(1)}%</p>
                    <p className="text-muted-foreground">客胜</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Arbitrage Alert */}
          <ArbitrageAlert opportunities={arbitrageOpportunities} />

          {/* Bookmaker filters */}
          {bookmakerNames.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground mr-1">博彩公司:</span>
              {bookmakerNames.map((name) => {
                const isVisible = !visibleBookmakers.has(name);
                return (
                  <Badge
                    key={name}
                    variant={isVisible ? "default" : "outline"}
                    className={`cursor-pointer text-[10px] transition-all ${!isVisible ? "opacity-40" : ""}`}
                    onClick={() => toggleBookmaker(name)}
                  >
                    {name}
                  </Badge>
                );
              })}
            </div>
          )}

          {/* Market Tabs */}
          <Tabs value={activeMarket} onValueChange={setActiveMarket}>
            <TabsList className="w-full max-w-2xl mx-auto grid grid-cols-4 gap-1">
              <TabsTrigger value="asian_handicap" className="text-xs">亚洲让球盘</TabsTrigger>
              <TabsTrigger value="1x2" className="text-xs">胜平负</TabsTrigger>
              <TabsTrigger value="handicap_1x2" className="text-xs">让球胜平负</TabsTrigger>
              <TabsTrigger value="over_under" className="text-xs">大小球</TabsTrigger>
              <TabsTrigger value="total_goals" className="text-xs">总进球数</TabsTrigger>
              <TabsTrigger value="btts" className="text-xs">双方进球</TabsTrigger>
              <TabsTrigger value="half_full_time" className="text-xs">半全场</TabsTrigger>
              <TabsTrigger value="correct_score" className="text-xs">比分</TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-6">
              {/* Asian Handicap Tab */}
              <TabsContent value="asian_handicap" className="space-y-6 mt-0">
                {/* AH Value Analysis Cards */}
                {bestAHValue.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-emerald-400" />
                      亚盘价值分析
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {bestAHValue.map((analysis) => (
                        <AsianHandicapCard
                          key={analysis.line}
                          analysis={analysis}
                          homeName={homeTeam!.name}
                          awayName={awayTeam!.name}
                          isRecommended={analysis.valueLevel === "strong"}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Line selector for odds comparison */}
                {allAHLines.length > 0 && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-emerald-400" />
                        赔率对比
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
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
                        homeName={homeTeam!.name}
                        awayName={awayTeam!.name}
                        visibleBookmakers={vmProp}
                      />
                    </CardContent>
                  </Card>
                )}

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">赔率走势 — {homeTeam!.name} vs {awayTeam!.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <OddsMovementChart data={[]} line={selectedLine} />
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">历史赢盘率 — {homeTeam!.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <HandicapHistoryChart
                        teamName={homeTeam!.name}
                        data={handicapHistory}
                      />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* 1X2 Tab */}
              <TabsContent value="1x2" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">胜平负赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="1x2"
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>

                {/* Quick model vs market comparison */}
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {(["home", "draw", "away"] as const).map((outcome) => {
                    const modelProb =
                      outcome === "home"
                        ? modelPred?.homeWinProb ?? 0
                        : outcome === "draw"
                          ? modelPred?.drawProb ?? 0
                          : modelPred?.awayWinProb ?? 0;
                    const avgOdds =
                      bookmakerOdds.length > 0
                        ? bookmakerOdds.reduce(
                            (s, bm) =>
                              s +
                              (outcome === "home"
                                ? bm.odds1x2.home
                                : outcome === "draw"
                                  ? bm.odds1x2.draw
                                  : bm.odds1x2.away),
                            0
                          ) / bookmakerOdds.length
                        : 2;
                    const marketProb = 1 / avgOdds;
                    const edge = modelProb - marketProb;

                    return (
                      <Card
                        key={outcome}
                        className={cn(
                          "text-center p-3",
                          edge > 0.03 && "ring-1 ring-emerald-500/30"
                        )}
                      >
                        <p className="text-xs text-muted-foreground mb-1">
                          {outcome === "home" ? "主胜" : outcome === "draw" ? "平局" : "客胜"}
                        </p>
                        <p className="text-lg font-bold">
                          {(modelProb * 100).toFixed(1)}%
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          市场: {(marketProb * 100).toFixed(1)}%
                        </p>
                        {edge > 0.03 && (
                          <ValueBadge valueLevel="moderate" />
                        )}
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              {/* Over/Under Tab */}
              <TabsContent value="over_under" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">大小球赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-1.5 mb-4 flex-wrap">
                      {(allOULines.length > 0 ? allOULines : [2.0, 2.5, 3.0, 3.5]).map((l) => (
                        <button
                          key={l}
                          onClick={() => setSelectedOULine(l)}
                          className={cn(
                            "px-3 py-1 rounded-md text-xs font-mono transition-colors",
                            selectedOULine === l
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                          )}
                        >
                          {l}球
                        </button>
                      ))}
                    </div>
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="over_under"
                      line={selectedOULine}
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Card className="p-4 text-center">
                    <p className="text-xs text-muted-foreground mb-1">模型: 大于 2.5 球</p>
                    <p className="text-2xl font-bold text-emerald-400">
                      {((modelPred?.over25Prob ?? 0) * 100).toFixed(1)}%
                    </p>
                  </Card>
                  <Card className="p-4 text-center">
                    <p className="text-xs text-muted-foreground mb-1">模型: 双方进球 (BTTS)</p>
                    <p className="text-2xl font-bold text-emerald-400">
                      {((modelPred?.bttsProb ?? 0) * 100).toFixed(1)}%
                    </p>
                  </Card>
                </div>
              </TabsContent>

              {/* BTTS Tab */}
              <TabsContent value="btts" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">双方进球 (BTTS) 赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="btts"
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Handicap 1X2 Tab */}
              <TabsContent value="handicap_1x2" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">让球胜平负赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-1.5 mb-4 flex-wrap">
                      {(allH1x2Lines.length > 0 ? allH1x2Lines : [-2, -1, +1]).map((l) => (
                        <button
                          key={l}
                          onClick={() => setSelectedH1x2Line(l)}
                          className={cn(
                            "px-3 py-1 rounded-md text-xs font-mono transition-colors",
                            selectedH1x2Line === l
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                              : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-transparent"
                          )}
                        >
                          {l < 0 ? `让${Math.abs(l)}球` : l > 0 ? `受让${l}球` : "平手"}
                        </button>
                      ))}
                    </div>
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="handicap_1x2"
                      line={selectedH1x2Line}
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Half/Full Time Tab */}
              <TabsContent value="half_full_time" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">半全场胜平负赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent className="overflow-x-auto">
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="half_full_time"
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Correct Score Tab */}
              <TabsContent value="correct_score" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">比分赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent className="overflow-x-auto">
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="correct_score"
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Total Goals Tab */}
              <TabsContent value="total_goals" className="mt-0">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">总进球数赔率对比</CardTitle>
                  </CardHeader>
                  <CardContent className="overflow-x-auto">
                    <OddsComparisonTable
                      bookmakers={bookmakerOdds}
                      type="total_goals"
                      homeName={homeTeam!.name}
                      awayName={awayTeam!.name}
                      visibleBookmakers={vmProp}
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>

          {/* Disclaimer */}
          <BettingDisclaimer />

          {/* Data freshness indicator */}
          <p className="text-center text-[10px] text-muted-foreground/50">
            数据生成时间: {new Date(data.generatedAt).toLocaleString("zh-CN")} · 赔率数据为模拟数据，实际部署使用实时 API
          </p>
        </>
      )}
    </div>
  );
}
