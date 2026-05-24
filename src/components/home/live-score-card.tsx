import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { getFlagEmoji } from "@/lib/utils/flags";
import { cn } from "@/lib/utils/cn";

interface LiveScoreCardProps {
  homeTeam: { name: string; code: string };
  awayTeam: { name: string; code: string };
  homeScore: number | null;
  awayScore: number | null;
  minute: number | null;
  status: "live" | "finished" | "upcoming";
  date: string;
  group?: string;
  className?: string;
}

export function LiveScoreCard({
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  minute,
  status,
  date,
  group,
  className,
}: LiveScoreCardProps) {
  return (
    <Card className={cn("match-card-hover cursor-pointer overflow-hidden", className)}>
      <CardContent className="p-4">
        {/* Status badge */}
        <div className="flex items-center justify-between mb-3">
          <Badge variant={status === "live" ? "live" : status === "finished" ? "secondary" : "outline"}>
            {status === "live" ? `LIVE ${minute}'` : status === "finished" ? "FT" : date}
          </Badge>
          {group && (
            <span className="text-xs text-muted-foreground">{group}</span>
          )}
        </div>

        {/* Teams & Score */}
        <div className="flex items-center justify-between">
          {/* Home */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <span className="text-4xl">{getFlagEmoji(homeTeam.code)}</span>
            <span className="text-sm font-medium text-center leading-tight line-clamp-1">
              {homeTeam.name}
            </span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center px-4">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "text-3xl font-bold tabular-nums",
                  status === "live" && "text-emerald-400"
                )}
              >
                {homeScore ?? "-"}
              </span>
              <span className="text-xl text-muted-foreground">:</span>
              <span
                className={cn(
                  "text-3xl font-bold tabular-nums",
                  status === "live" && "text-emerald-400"
                )}
              >
                {awayScore ?? "-"}
              </span>
            </div>
            {status === "live" && (
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 live-pulse" />
                <span className="text-[10px] text-red-400 font-medium uppercase">Live</span>
              </div>
            )}
          </div>

          {/* Away */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <span className="text-4xl">{getFlagEmoji(awayTeam.code)}</span>
            <span className="text-sm font-medium text-center leading-tight line-clamp-1">
              {awayTeam.name}
            </span>
          </div>
        </div>

        {/* Progress bar for live matches */}
        {status === "live" && minute != null && (
          <div className="mt-3 w-full h-1 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-1000"
              style={{ width: `${Math.min((minute / 90) * 100, 100)}%` }}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
