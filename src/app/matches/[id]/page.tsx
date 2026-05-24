import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getFlagEmoji } from "@/lib/utils/flags";
import { teams } from "@/config/teams";
import { ArrowLeft, Activity, LineChart, Shield, Zap, Coins, Target } from "lucide-react";
import { BettingAnalysisSection } from "@/components/betting/betting-analysis-section";
import { MatchStatsBars } from "@/components/match/match-stats-bars";
import { MatchTimeline } from "@/components/match/match-timeline";
import { FormationPitch } from "@/components/match/formation-pitch";
import type { FormationPlayer } from "@/components/match/formation-pitch";
import type { MatchStats, MatchEvent } from "@/types/match";
import Link from "next/link";

const mockHomePlayers: FormationPlayer[] = [
  { name: "G. Ochoa", number: 13, position: "GK" },
  { name: "J. Sanchez", number: 2, position: "DEF" },
  { name: "C. Montes", number: 3, position: "DEF" },
  { name: "J. Vasquez", number: 4, position: "DEF" },
  { name: "G. Arteaga", number: 23, position: "DEF" },
  { name: "E. Alvarez", number: 14, position: "MID" },
  { name: "L. Chavez", number: 24, position: "MID" },
  { name: "O. Pineda", number: 17, position: "MID" },
  { name: "S. Gimenez", number: 11, position: "FWD" },
  { name: "H. Lozano", number: 22, position: "FWD" },
  { name: "A. Vega", number: 10, position: "FWD" },
];

const mockAwayPlayers: FormationPlayer[] = [
  { name: "R. Williams", number: 1, position: "GK" },
  { name: "T. Morena", number: 2, position: "DEF" },
  { name: "S. Xulu", number: 5, position: "DEF" },
  { name: "N. Sibisi", number: 4, position: "DEF" },
  { name: "A. Modiba", number: 14, position: "DEF" },
  { name: "T. Zwane", number: 6, position: "MID" },
  { name: "S. Mokoena", number: 8, position: "MID" },
  { name: "P. Tau", number: 10, position: "MID" },
  { name: "T. Lorch", number: 7, position: "FWD" },
  { name: "L. Foster", number: 9, position: "FWD" },
  { name: "T. Hlongwane", number: 11, position: "FWD" },
];

const mockStats: MatchStats = {
  id: "stats-1",
  match_id: "1",
  home_possession: 54,
  away_possession: 46,
  home_shots: 14,
  away_shots: 9,
  home_shots_on_target: 5,
  away_shots_on_target: 2,
  home_corners: 7,
  away_corners: 3,
  home_fouls: 11,
  away_fouls: 14,
  home_yellow_cards: 2,
  away_yellow_cards: 3,
  home_red_cards: 0,
  away_red_cards: 0,
  home_xg: 1.8,
  away_xg: 0.7,
  home_pass_accuracy: 87,
  away_pass_accuracy: 79,
  updated_at: new Date().toISOString(),
};

const mockEvents: MatchEvent[] = [
  { id: "e1", match_id: "1", type: "goal", minute: 23, extra_minute: null, team_id: "MEX", player_id: null, player_name: "S. Gimenez", assist_player_id: null, assist_player_name: "H. Lozano", detail: null, created_at: "" },
  { id: "e2", match_id: "1", type: "yellow_card", minute: 31, extra_minute: null, team_id: "RSA", player_id: null, player_name: "S. Mokoena", assist_player_id: null, assist_player_name: null, detail: "Foul", created_at: "" },
  { id: "e3", match_id: "1", type: "goal", minute: 45, extra_minute: 2, team_id: "MEX", player_id: null, player_name: "H. Lozano", assist_player_id: null, assist_player_name: null, detail: null, created_at: "" },
  { id: "e4", match_id: "1", type: "yellow_card", minute: 52, extra_minute: null, team_id: "MEX", player_id: null, player_name: "E. Alvarez", assist_player_id: null, assist_player_name: null, detail: "Foul", created_at: "" },
  { id: "e5", match_id: "1", type: "substitution", minute: 64, extra_minute: null, team_id: "RSA", player_id: null, player_name: "P. Tau", assist_player_id: null, assist_player_name: null, detail: "Tactical", created_at: "" },
  { id: "e6", match_id: "1", type: "var", minute: 71, extra_minute: null, team_id: "MEX", player_id: null, player_name: "VAR Check", assist_player_id: null, assist_player_name: null, detail: "Possible penalty - not given", created_at: "" },
  { id: "e7", match_id: "1", type: "yellow_card", minute: 78, extra_minute: null, team_id: "RSA", player_id: null, player_name: "T. Zwane", assist_player_id: null, assist_player_name: null, detail: "Foul", created_at: "" },
  { id: "e8", match_id: "1", type: "substitution", minute: 82, extra_minute: null, team_id: "MEX", player_id: null, player_name: "A. Vega", assist_player_id: null, assist_player_name: null, detail: "Tactical", created_at: "" },
];

const mockShots = [
  { x: 55, y: 22, xg: 0.45, team: "home" as const, player: "S. Gimenez", minute: 23, result: "goal" as const },
  { x: 72, y: 35, xg: 0.15, team: "home" as const, player: "H. Lozano", minute: 45, result: "goal" as const },
  { x: 60, y: 40, xg: 0.08, team: "home" as const, player: "S. Gimenez", minute: 8, result: "save" as const },
  { x: 45, y: 15, xg: 0.20, team: "home" as const, player: "H. Lozano", minute: 34, result: "save" as const },
  { x: 80, y: 50, xg: 0.05, team: "home" as const, player: "A. Vega", minute: 56, result: "miss" as const },
  { x: 50, y: 30, xg: 0.12, team: "home" as const, player: "L. Chavez", minute: 62, result: "block" as const },
  { x: 38, y: 60, xg: 0.03, team: "away" as const, player: "L. Foster", minute: 15, result: "miss" as const },
  { x: 42, y: 45, xg: 0.07, team: "away" as const, player: "P. Tau", minute: 39, result: "save" as const },
  { x: 50, y: 55, xg: 0.04, team: "away" as const, player: "T. Lorch", minute: 68, result: "block" as const },
  { x: 44, y: 35, xg: 0.06, team: "away" as const, player: "L. Foster", minute: 76, result: "save" as const },
];

function ShotMap({ shots, homeName, awayName }: {
  shots: typeof mockShots;
  homeName: string;
  awayName: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-center gap-6 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> {homeName}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> {awayName}
        </span>
        <span className="text-muted-foreground">Size = xG value</span>
      </div>
      <div className="relative w-full max-w-[280px] mx-auto aspect-[3/4]">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="shotPitch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f1923" />
              <stop offset="100%" stopColor="#0a0f14" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="100" fill="url(#shotPitch)" stroke="#1a2a3e" strokeWidth="0.3" rx="2" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#1a2a3e" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="12" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="20" y="0" width="60" height="18" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="28" y="0" width="44" height="8" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="20" y="82" width="60" height="18" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="28" y="92" width="44" height="8" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />

          {shots.map((s, i) => {
            const r = Math.max(3, Math.min(s.xg * 20, 12));
            const color = s.team === "home" ? "#10b981" : "#3b82f6";
            const isGoal = s.result === "goal";
            const isMiss = s.result === "miss";
            const isBlock = s.result === "block";
            return (
              <g key={i}>
                {isGoal && (
                  <circle cx={s.x} cy={s.y} r={r + 1.5} fill="none" stroke={color} strokeWidth="1" opacity={0.6} />
                )}
                <circle
                  cx={s.x} cy={s.y} r={r}
                  fill={isGoal ? color : isMiss ? "none" : isBlock ? `${color}44` : `${color}66`}
                  stroke={color}
                  strokeWidth="0.5"
                  className="cursor-pointer hover:opacity-80"
                />
                {isBlock && (
                  <>
                    <line x1={s.x - r * 0.6} y1={s.y - r * 0.6} x2={s.x + r * 0.6} y2={s.y + r * 0.6} stroke={color} strokeWidth="0.5" />
                    <line x1={s.x + r * 0.6} y1={s.y - r * 0.6} x2={s.x - r * 0.6} y2={s.y + r * 0.6} stroke={color} strokeWidth="0.5" />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default async function MatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const match = {
    id,
    home: "MEX",
    away: "RSA",
    homeScore: 2 as number | null,
    awayScore: 0 as number | null,
    status: "finished",
    date: "2026-06-11T20:00:00Z",
    venue: "Estadio Azteca",
    group: "A",
    attendance: 87523,
    referee: "Daniele Orsato",
  };

  const home = teams.find((t) => t.code === match.home)!;
  const away = teams.find((t) => t.code === match.away)!;
  const isFinished = match.status === "finished";

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <Link href="/matches" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3 h-3" /> Back to Matches
      </Link>

      {/* Match Header */}
      <Card className="glass-card overflow-hidden">
        <CardContent className="p-6 md:p-10">
          <div className="text-center mb-4">
            <Badge variant="outline" className="mb-2">
              {isFinished ? "Full Time" : "即将开始"} · {match.date.split("T")[0]}
            </Badge>
            <div className="text-sm text-muted-foreground">
              Group {match.group} · {match.venue} · Attendance: {match.attendance?.toLocaleString()}
            </div>
          </div>

          <div className="flex items-center justify-center gap-6 md:gap-12">
            <div className="flex flex-col items-center gap-3">
              <span className="text-6xl md:text-7xl">{getFlagEmoji(home.countryCode)}</span>
              <h2 className="text-lg md:text-xl font-bold">{home.name}</h2>
            </div>

            <div className="flex flex-col items-center gap-1">
              {isFinished ? (
                <>
                  <div className="flex items-baseline gap-3">
                    <span className="text-5xl md:text-6xl font-black text-emerald-400">{match.homeScore}</span>
                    <span className="text-3xl md:text-4xl font-light text-muted-foreground">-</span>
                    <span className="text-5xl md:text-6xl font-black text-muted-foreground">{match.awayScore}</span>
                  </div>
                  <span className="text-xs text-muted-foreground mt-2">Full Time</span>
                </>
              ) : (
                <>
                  <span className="text-4xl md:text-5xl font-black text-muted-foreground">VS</span>
                  <span className="text-xs text-muted-foreground">即将开始</span>
                </>
              )}
            </div>

            <div className="flex flex-col items-center gap-3">
              <span className="text-6xl md:text-7xl">{getFlagEmoji(away.countryCode)}</span>
              <h2 className="text-lg md:text-xl font-bold">{away.name}</h2>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="stats">
        <TabsList className="w-full grid grid-cols-6">
          <TabsTrigger value="stats"><Activity className="w-4 h-4 mr-1" /> Stats</TabsTrigger>
          <TabsTrigger value="timeline"><Zap className="w-4 h-4 mr-1" /> Timeline</TabsTrigger>
          <TabsTrigger value="shots"><Target className="w-4 h-4 mr-1" /> Shots</TabsTrigger>
          <TabsTrigger value="lineups"><Shield className="w-4 h-4 mr-1" /> Lineups</TabsTrigger>
          <TabsTrigger value="predictions"><LineChart className="w-4 h-4 mr-1" /> Prediction</TabsTrigger>
          <TabsTrigger value="handicap"><Coins className="w-4 h-4 mr-1" /> 亚盘</TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-4 mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Match Statistics</CardTitle></CardHeader>
            <CardContent>
              {isFinished ? (
                <MatchStatsBars
                  stats={mockStats}
                  homeName={home.name}
                  awayName={away.name}
                />
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  比赛尚未开始，数据将在开赛后实时更新。
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Match Timeline</CardTitle></CardHeader>
            <CardContent>
              {isFinished ? (
                <MatchTimeline
                  events={mockEvents}
                  homeTeamId={match.home}
                  awayTeamId={match.away}
                  homeName={home.name}
                  awayName={away.name}
                />
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  比赛尚未开始，时间线将在开赛后更新。
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shots" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Shot Map (xG)</CardTitle></CardHeader>
            <CardContent>
              {isFinished ? (
                <ShotMap shots={mockShots} homeName={home.name} awayName={away.name} />
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  比赛尚未开始，射门数据将在开赛后更新。
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lineups" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Lineups</CardTitle></CardHeader>
            <CardContent>
              <Tabs defaultValue="home">
                <TabsList className="w-full">
                  <TabsTrigger value="home" className="flex-1">{home.name}</TabsTrigger>
                  <TabsTrigger value="away" className="flex-1">{away.name}</TabsTrigger>
                </TabsList>
                <TabsContent value="home" className="mt-4">
                  <FormationPitch
                    formation="4-3-3"
                    players={mockHomePlayers}
                    teamName={home.name}
                    teamColor="#00d4ff"
                  />
                </TabsContent>
                <TabsContent value="away" className="mt-4">
                  <FormationPitch
                    formation="4-2-3-1"
                    players={mockAwayPlayers}
                    teamName={away.name}
                    teamColor="#ff6b35"
                  />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                El Capitan Prediction Report
                <Badge variant="outline" className="text-[10px] border-[#00d4ff]/30 text-[#00d4ff]">
                  100K SIMS
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-2xl font-bold text-emerald-400">42%</div>
                  <div className="text-xs text-muted-foreground">{home.name} Win</div>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <div className="text-2xl font-bold">28%</div>
                  <div className="text-xs text-muted-foreground">Draw</div>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="text-2xl font-bold text-blue-400">30%</div>
                  <div className="text-xs text-muted-foreground">{away.name} Win</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Powered by the <strong className="text-[#00d4ff]">El Capitan Prediction Engine</strong> —
                100,000 Monte Carlo simulations combining Elo ratings ({home.eloRating} vs {away.eloRating}),
                Poisson distribution, xG modeling, and environmental factors for high-confidence results.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="handicap">
          <BettingAnalysisSection
            homeCode={match.home}
            awayCode={match.away}
            homeName={home.name}
            awayName={away.name}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
