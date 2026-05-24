import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BettingAnalysisSection } from "@/components/betting/betting-analysis-section";
import { getFlagEmoji } from "@/lib/utils/flags";
import { ArrowLeft, Brain, TrendingUp, Radar, Coins } from "lucide-react";
import Link from "next/link";

export default async function PredictionDetailPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;

  const homeTeam = { name: "Italy", code: "IT", elo: 1950, rank: 9 };
  const awayTeam = { name: "Uruguay", code: "UY", elo: 1880, rank: 13 };

  const prediction = {
    homeWinProb: 0.42,
    drawProb: 0.28,
    awayWinProb: 0.30,
    predictedHomeScore: 1.4,
    predictedAwayScore: 1.1,
    over25Prob: 0.52,
    bttsProb: 0.61,
    confidence: 78,
    mostLikelyScores: [
      { home: 1, away: 0, prob: 0.12 },
      { home: 1, away: 1, prob: 0.10 },
      { home: 2, away: 1, prob: 0.08 },
      { home: 0, away: 0, prob: 0.07 },
      { home: 2, away: 0, prob: 0.06 },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <Link href="/predictions" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3 h-3" /> All Predictions
      </Link>

      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-border">
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-4xl mb-2">{getFlagEmoji(homeTeam.code)}</span>
            <span className="text-lg font-bold">{homeTeam.name}</span>
          </div>
          <div className="text-center">
            <Badge variant="live" className="mb-2">VS</Badge>
            <div className="text-xs text-muted-foreground">Group I</div>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl mb-2">{getFlagEmoji(awayTeam.code)}</span>
            <span className="text-lg font-bold">{awayTeam.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">AI Confidence: {prediction.confidence}%</span>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="w-full max-w-xs mb-6">
          <TabsTrigger value="overview" className="flex-1">
            <Brain className="w-4 h-4 mr-1" /> Overview
          </TabsTrigger>
          <TabsTrigger value="handicap" className="flex-1">
            <Coins className="w-4 h-4 mr-1" /> 亚盘
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Win Probabilities */}
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Match Outcome Probabilities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex h-4 rounded-full overflow-hidden">
              <div className="bg-emerald-500 flex items-center justify-center text-xs font-bold text-black" style={{ width: `${prediction.homeWinProb * 100}%` }}>
                {prediction.homeWinProb > 0.15 && `${(prediction.homeWinProb * 100).toFixed(0)}%`}
              </div>
              <div className="bg-muted-foreground/30 flex items-center justify-center text-xs" style={{ width: `${prediction.drawProb * 100}%` }}>
                {prediction.drawProb > 0.15 && `${(prediction.drawProb * 100).toFixed(0)}%`}
              </div>
              <div className="bg-blue-500 flex items-center justify-center text-xs font-bold" style={{ width: `${prediction.awayWinProb * 100}%` }}>
                {prediction.awayWinProb > 0.15 && `${(prediction.awayWinProb * 100).toFixed(0)}%`}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                <div className="text-3xl font-bold text-emerald-400">{(prediction.homeWinProb * 100).toFixed(1)}%</div>
                <div className="text-xs text-muted-foreground mt-1">{homeTeam.name} Win</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/50 border border-border text-center">
                <div className="text-3xl font-bold">{(prediction.drawProb * 100).toFixed(1)}%</div>
                <div className="text-xs text-muted-foreground mt-1">Draw</div>
              </div>
              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
                <div className="text-3xl font-bold text-blue-400">{(prediction.awayWinProb * 100).toFixed(1)}%</div>
                <div className="text-xs text-muted-foreground mt-1">{awayTeam.name} Win</div>
              </div>
            </div>

            {/* Most Likely Scores */}
            <div>
              <h4 className="text-sm font-semibold mb-3">Most Likely Scores</h4>
              <div className="space-y-2">
                {prediction.mostLikelyScores.map((score, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-sm font-mono font-bold w-12 text-emerald-400">
                      {score.home}-{score.away}
                    </span>
                    <Progress value={score.prob * 100} className="flex-1" indicatorClassName="bg-emerald-500/60" />
                    <span className="text-xs text-muted-foreground w-12 text-right">{(score.prob * 100).toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Probs */}
        <div className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base">Betting Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Over 2.5 Goals</span>
                <Badge variant={prediction.over25Prob > 0.5 ? "default" : "secondary"}>
                  {(prediction.over25Prob * 100).toFixed(0)}%
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Both Teams to Score</span>
                <Badge variant={prediction.bttsProb > 0.5 ? "default" : "secondary"}>
                  {(prediction.bttsProb * 100).toFixed(0)}%
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Predicted Score</span>
                <span className="font-bold">{prediction.predictedHomeScore.toFixed(1)} - {prediction.predictedAwayScore.toFixed(1)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Radar className="w-4 h-4 text-emerald-400" /> Team Comparison
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Elo Rating", home: homeTeam.elo / 2100, away: awayTeam.elo / 2100 },
                { label: "FIFA Rank", home: 1 - homeTeam.rank / 50, away: 1 - awayTeam.rank / 50 },
                { label: "Attack", home: 0.78, away: 0.72 },
                { label: "Defense", home: 0.85, away: 0.80 },
                { label: "Form", home: 0.70, away: 0.75 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{homeTeam.name}</span>
                    <span className="text-muted-foreground">{item.label}</span>
                    <span>{awayTeam.name}</span>
                  </div>
                  <div className="flex h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500" style={{ width: `${item.home * 100}%` }} />
                    <div className="bg-muted w-1" />
                    <div className="bg-blue-500" style={{ width: `${item.away * 100}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Key Factors */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Brain className="w-4 h-4 text-emerald-400" /> AI Analysis — Key Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { factor: "Elo Rating Advantage", impact: "positive" as const, description: "Italy has a 70-point Elo advantage (1950 vs 1880), translating to a measurable edge in expected performance." },
              { factor: "Midfield Control", impact: "positive" as const, description: "Italy's midfield dominance with Barella and Tonali gives them control of possession and tempo." },
              { factor: "Counter-Attack Threat", impact: "negative" as const, description: "Uruguay's Darwin Nunez and Federico Valverde pose a significant counter-attacking threat that could exploit Italy's high line." },
              { factor: "Set Pieces", impact: "neutral" as const, description: "Both teams are strong on set pieces. Uruguay's aerial ability vs Italy's organized defense will be a key battle." },
              { factor: "Tournament Experience", impact: "positive" as const, description: "Italy's championship pedigree and tournament experience give them an edge in high-pressure situations." },
            ].map((factor, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  factor.impact === "positive" ? "bg-emerald-400" : factor.impact === "negative" ? "bg-red-400" : "bg-yellow-400"
                }`} />
                <div>
                  <div className="text-sm font-medium">{factor.factor}</div>
                  <div className="text-xs text-muted-foreground">{factor.description}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
        </TabsContent>

        <TabsContent value="handicap" className="mt-0">
          <BettingAnalysisSection
            homeCode={homeTeam.code}
            awayCode={awayTeam.code}
            homeName={homeTeam.name}
            awayName={awayTeam.name}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
