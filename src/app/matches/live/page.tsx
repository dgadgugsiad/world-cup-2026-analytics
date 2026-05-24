"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamByCode } from "@/config/teams";
import { useLiveDemo } from "@/lib/hooks/use-live-demo";
import { MatchStatsBars } from "@/components/match/match-stats-bars";
import { MatchTimeline } from "@/components/match/match-timeline";
import { Activity, Clock, Flame, Pause, Play, RefreshCw, Zap } from "lucide-react";

export default function LiveMatchesPage() {
  const demo = useLiveDemo("live-demo", "MEX", "RSA");

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
          <Flame className="w-7 h-7 text-red-400" /> Live Matches
        </h1>
        {demo.isRunning && (
          <Badge variant="outline" className="border-red-500/30 text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500 mr-1.5 animate-pulse" />
            LIVE
          </Badge>
        )}
      </div>

      {!demo.isRunning && demo.minute === 0 && demo.events.length === 0 ? (
        <Card className="glass-card border-border">
          <CardContent className="p-12 text-center">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-lg font-semibold mb-2">No Live Matches</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
              当前没有正在进行的比赛。开启下方演示模式，体验实时比分与数据更新。
            </p>
            <Button onClick={demo.start} size="lg">
              <Play className="w-4 h-4 mr-2" /> Start Live Demo
            </Button>
            <p className="text-xs text-muted-foreground mt-3">
              Mexico vs South Africa · Demo simulation
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Live Score Header */}
          <Card className="glass-card border-emerald-500/10 overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="outline" className="border-red-500/30 text-red-400 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5" />
                  {demo.period === "1H" ? "1st Half" : demo.period === "2H" ? "2nd Half" : demo.period === "HT" ? "Half Time" : "Full Time"}
                </Badge>
                <span className="text-sm font-mono text-muted-foreground">{demo.minute}'</span>
              </div>

              <div className="flex items-center justify-center gap-6 md:gap-12">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-6xl">{getFlagEmoji("mx")}</span>
                  <span className="text-lg font-bold">Mexico</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-5xl md:text-6xl font-black text-emerald-400">{demo.homeScore}</span>
                  <span className="text-3xl md:text-4xl font-light text-muted-foreground">-</span>
                  <span className="text-5xl md:text-6xl font-black text-muted-foreground">{demo.awayScore}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-6xl">{getFlagEmoji("za")}</span>
                  <span className="text-lg font-bold">South Africa</span>
                </div>
              </div>

              {/* Minute progress bar */}
              <div className="mt-6 h-1 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min((demo.minute / 90) * 100, 100)}%` }}
                />
              </div>

              {/* Controls */}
              <div className="flex justify-center gap-2 mt-4">
                {demo.isRunning ? (
                  <Button size="sm" variant="outline" onClick={demo.pause}>
                    <Pause className="w-3.5 h-3.5 mr-1" /> Pause
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={demo.start}>
                    <Play className="w-3.5 h-3.5 mr-1" />
                    {demo.period === "FT" ? "Restart" : "Resume"}
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={demo.reset}>
                  <RefreshCw className="w-3.5 h-3.5 mr-1" /> Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats + Timeline Tabs */}
          <Tabs defaultValue="stats">
            <TabsList className="w-full">
              <TabsTrigger value="stats" className="flex-1"><Activity className="w-4 h-4 mr-1" /> Live Stats</TabsTrigger>
              <TabsTrigger value="timeline" className="flex-1"><Zap className="w-4 h-4 mr-1" /> Timeline</TabsTrigger>
            </TabsList>
            <TabsContent value="stats" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  <MatchStatsBars
                    stats={demo.stats}
                    homeName="Mexico"
                    awayName="South Africa"
                  />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="timeline" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  {demo.events.length > 0 ? (
                    <MatchTimeline
                      events={[...demo.events].reverse()}
                      homeTeamId="MEX"
                      awayTeamId="RSA"
                      homeName="Mexico"
                      awayName="South Africa"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">
                      No events yet. Goals, cards, and substitutions will appear here.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
