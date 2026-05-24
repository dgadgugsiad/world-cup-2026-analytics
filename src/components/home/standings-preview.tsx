import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlagEmoji } from "@/lib/utils/flags";
import { cn } from "@/lib/utils/cn";
import { Trophy } from "lucide-react";
import { teams } from "@/config/teams";
import { groups } from "@/config/groups";

interface StandingsPreviewProps {
  className?: string;
}

export function StandingsPreview({ className }: StandingsPreviewProps) {
  // Build standings with Elo rating as ranking source
  const sorted = [...teams]
    .sort((a, b) => b.eloRating - a.eloRating)
    .slice(0, 8);

  return (
    <Card className={cn("glass-card", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Trophy className="w-4 h-4 text-emerald-400" />
          Power Rankings — Top 8
        </CardTitle>
      </CardHeader>
      <CardContent className="px-2">
        <div className="space-y-0.5">
          {sorted.map((team, idx) => {
            const group = groups.find((g) => g.teams.includes(team.code));
            return (
              <div
                key={team.code}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <span
                  className={cn(
                    "w-6 text-center text-sm font-bold tabular-nums",
                    idx < 3 ? "text-emerald-400" : "text-muted-foreground"
                  )}
                >
                  {idx + 1}
                </span>
                <span className="text-lg">{getFlagEmoji(team.countryCode)}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{team.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {group?.name || ""} · ELO {team.eloRating}
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  #{team.fifaRanking}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
