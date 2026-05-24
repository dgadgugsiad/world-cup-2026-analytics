"use client";

import { cn } from "@/lib/utils/cn";
import type { MatchEvent } from "@/types/match";
import { Goal, ShieldAlert, Square, ArrowUpDown, Monitor } from "lucide-react";

const eventIcons: Record<string, React.ReactNode> = {
  goal: <Goal className="w-3.5 h-3.5" />,
  penalty_goal: <Goal className="w-3.5 h-3.5" />,
  own_goal: <Goal className="w-3.5 h-3.5 text-red-400" />,
  yellow_card: <Square className="w-3 h-3 fill-yellow-400 text-yellow-400" />,
  red_card: <Square className="w-3 h-3 fill-red-500 text-red-500" />,
  substitution: <ArrowUpDown className="w-3.5 h-3.5" />,
  var: <Monitor className="w-3.5 h-3.5" />,
};

const eventColors: Record<string, string> = {
  goal: "#10b981",
  penalty_goal: "#10b981",
  own_goal: "#ef4444",
  yellow_card: "#facc15",
  red_card: "#ef4444",
  substitution: "#6b7280",
  var: "#f59e0b",
};

function formatMinute(e: MatchEvent): string {
  if (e.extra_minute) return `${e.minute}+${e.extra_minute}'`;
  return `${e.minute}'`;
}

interface MatchTimelineProps {
  events: MatchEvent[];
  homeTeamId: string;
  awayTeamId: string;
  homeName: string;
  awayName: string;
  className?: string;
}

export function MatchTimeline({
  events,
  homeTeamId,
  awayTeamId,
  homeName,
  awayName,
  className,
}: MatchTimelineProps) {
  if (events.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground">
        比赛尚未开始，时间线将在开赛后更新。
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {/* Center line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

      <div className="space-y-0">
        {events.map((event, idx) => {
          const isHome = event.team_id === homeTeamId;
          const color = eventColors[event.type] ?? "#6b7280";

          return (
            <div
              key={event.id || idx}
              className="relative flex items-center py-2"
            >
              {/* Left side (away events) */}
              <div className="flex-1 flex justify-end pr-6">
                {!isHome && (
                  <div className="text-right">
                    <span className="text-sm font-medium text-foreground">
                      {event.player_name}
                    </span>
                    {event.assist_player_name && (
                      <span className="text-xs text-muted-foreground ml-1">
                        (assist: {event.assist_player_name})
                      </span>
                    )}
                    {event.detail && (
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {event.detail}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Center node */}
              <div className="absolute left-1/2 -translate-x-1/2 z-10">
                <div
                  className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-white"
                  style={{
                    backgroundColor: `${color}22`,
                    borderColor: color,
                    color: color,
                  }}
                >
                  {eventIcons[event.type] ?? (
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  )}
                </div>
              </div>

              {/* Right side (home events) */}
              <div className="flex-1 pl-6">
                {isHome && (
                  <div className="text-left">
                    <span className="text-sm font-medium text-foreground">
                      {event.player_name}
                    </span>
                    {event.assist_player_name && (
                      <span className="text-xs text-muted-foreground ml-1">
                        (assist: {event.assist_player_name})
                      </span>
                    )}
                    {event.detail && (
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {event.detail}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Minute badge */}
              <div
                className={cn(
                  "absolute text-[10px] font-mono text-muted-foreground px-1.5 py-0.5 rounded",
                  isHome ? "left-[calc(50%+16px)] ml-2" : "right-[calc(50%+16px)] mr-2"
                )}
                style={{
                  [isHome ? "left" : "right"]: "calc(50% + 16px)",
                  [isHome ? "marginLeft" : "marginRight"]: "8px",
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              >
                {formatMinute(event)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
