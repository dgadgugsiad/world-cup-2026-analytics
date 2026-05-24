import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getFlagEmoji } from "@/lib/utils/flags";
import { getTeamByCode } from "@/config/teams";
import { getGroupByTeam } from "@/config/groups";
import { PlayerCard, type PlayerCardStats } from "@/components/team/player-card";
import { notFound } from "next/navigation";
import { ArrowLeft, TrendingUp, Trophy, Users } from "lucide-react";
import Link from "next/link";

const MOCK_PLAYERS: Record<string, { name: string; number: number; position: string; stats: PlayerCardStats[]; tag: string; tagColor: string }[]> = {
  ARG: [
    { name: "L. Messi", number: 10, position: "FW", stats: [{ label: "Goals", value: "7" }, { label: "Ast", value: "3" }], tag: "CAPTAIN", tagColor: "#f59e0b" },
    { name: "J. Alvarez", number: 9, position: "FW", stats: [{ label: "Goals", value: "4" }, { label: "xG", value: "3.8" }], tag: "RISING", tagColor: "#10b981" },
    { name: "E. Martinez", number: 23, position: "GK", stats: [{ label: "CS", value: "5" }, { label: "Saves", value: "18" }], tag: "ELITE", tagColor: "#00d4ff" },
    { name: "R. De Paul", number: 7, position: "MF", stats: [{ label: "Pass%", value: "89" }, { label: "Tckl", value: "14" }], tag: "ENGINE", tagColor: "#8b5cf6" },
    { name: "C. Romero", number: 13, position: "DF", stats: [{ label: "Tckl", value: "12" }, { label: "Int", value: "20" }], tag: "WALL", tagColor: "#ef4444" },
  ],
  BRA: [
    { name: "Vinicius Jr", number: 7, position: "FW", stats: [{ label: "Goals", value: "6" }, { label: "Ast", value: "4" }], tag: "STAR", tagColor: "#f59e0b" },
    { name: "Alisson", number: 1, position: "GK", stats: [{ label: "CS", value: "6" }, { label: "Saves", value: "15" }], tag: "ELITE", tagColor: "#00d4ff" },
    { name: "Rodrygo", number: 10, position: "FW", stats: [{ label: "Goals", value: "3" }, { label: "xG", value: "3.2" }], tag: "CREATOR", tagColor: "#10b981" },
    { name: "Marquinhos", number: 4, position: "DF", stats: [{ label: "Tckl", value: "15" }, { label: "Int", value: "18" }], tag: "WALL", tagColor: "#ef4444" },
    { name: "B. Guimaraes", number: 8, position: "MF", stats: [{ label: "Pass%", value: "91" }, { label: "Tckl", value: "10" }], tag: "ENGINE", tagColor: "#8b5cf6" },
  ],
};

const DEFAULT_PLAYERS = [
  { name: "Key Player 1", number: 10, position: "FW", stats: [{ label: "Goals", value: "-" }, { label: "Ast", value: "-" }], tag: "STAR", tagColor: "#f59e0b" },
  { name: "Key Player 2", number: 1, position: "GK", stats: [{ label: "CS", value: "-" }, { label: "Saves", value: "-" }], tag: "ELITE", tagColor: "#00d4ff" },
  { name: "Key Player 3", number: 7, position: "MF", stats: [{ label: "Pass%", value: "-" }, { label: "Tckl", value: "-" }], tag: "ENGINE", tagColor: "#8b5cf6" },
  { name: "Key Player 4", number: 4, position: "DF", stats: [{ label: "Tckl", value: "-" }, { label: "Int", value: "-" }], tag: "WALL", tagColor: "#ef4444" },
];

function getFormString(elo: number): string {
  const base = Math.floor(elo / 100);
  const patterns = ["WWWWW", "WWDLW", "WWDDW", "WDWLW", "WWLWW", "WDWWL", "DLWWW", "WWWDW"];
  const idx = base % patterns.length;
  return patterns[idx];
}

function FormDots({ form }: { form: string }) {
  return (
    <div className="flex gap-1">
      {form.split("").map((r, i) => (
        <span
          key={i}
          className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
          style={{
            backgroundColor: r === "W" ? "#10b98133" : r === "D" ? "#f59e0b33" : "#ef444433",
            color: r === "W" ? "#10b981" : r === "D" ? "#f59e0b" : "#ef4444",
          }}
        >
          {r}
        </span>
      ))}
    </div>
  );
}

export default async function TeamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const team = getTeamByCode(id);
  if (!team) notFound();

  const group = getGroupByTeam(team.code);
  const players = MOCK_PLAYERS[team.code] ?? DEFAULT_PLAYERS;
  const form = getFormString(team.eloRating);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-6">
      <Link href="/teams" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-3 h-3" /> All Teams
      </Link>

      <Card className="glass-card">
        <CardContent className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <span className="text-7xl">{getFlagEmoji(team.countryCode)}</span>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{team.name}</h1>
              <p className="text-muted-foreground mb-3">{team.nameZh}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                <Badge>{group?.name || "Unknown Group"}</Badge>
                <Badge variant="secondary">#{team.fifaRanking} FIFA</Badge>
                <Badge variant="outline">ELO {team.eloRating}</Badge>
                <Badge variant="outline">{team.confederation}</Badge>
              </div>
              {/* Form guide */}
              <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                <span className="text-xs text-muted-foreground">Recent Form:</span>
                <FormDots form={form} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Team Info */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Trophy className="w-4 h-4 text-emerald-400" /> History</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">World Cup Appearances</span><span className="font-medium">{team.worldCupAppearances}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Best Result</span><span className="font-medium">{team.bestResult}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">FIFA Ranking</span><span className="font-medium">#{team.fifaRanking}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Confederation</span><span className="font-medium">{team.confederation}</span></div>
          </CardContent>
        </Card>

        {/* Strengths */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /> Team Strength</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "进攻 (Attack)", value: Math.min(team.eloRating / 25, 100) },
              { label: "防守 (Defense)", value: Math.min((team.eloRating - 200) / 25, 100) },
              { label: "中场 (Midfield)", value: Math.min((team.eloRating - 100) / 25, 100) },
              { label: "近期状态 (Form)", value: Math.min(team.eloRating / 22, 100) },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.label}</span>
                  <span className="text-emerald-400">{item.value.toFixed(0)}</span>
                </div>
                <Progress value={item.value} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Key Players */}
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Users className="w-4 h-4 text-emerald-400" /> Key Players</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {players.map((player, idx) => (
              <PlayerCard
                key={idx}
                name={player.name}
                number={player.number}
                position={player.position}
                stats={player.stats}
                tag={player.tag}
                tagColor={player.tagColor}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
