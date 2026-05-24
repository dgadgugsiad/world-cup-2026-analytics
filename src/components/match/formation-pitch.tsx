"use client";

import { cn } from "@/lib/utils/cn";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export interface FormationPlayer {
  name: string;
  number: number;
  position: "GK" | "DEF" | "MID" | "FWD";
}

type Formation = "4-3-3" | "4-2-3-1" | "3-5-2" | "4-4-2" | "5-3-2" | "3-4-3";

const FORMATION_COORDS: Record<Formation, { x: number; y: number }[]> = {
  "4-3-3": [
    { x: 50, y: 88 }, // GK
    { x: 22, y: 73 }, { x: 41, y: 73 }, { x: 59, y: 73 }, { x: 78, y: 73 }, // DEF
    { x: 30, y: 48 }, { x: 50, y: 52 }, { x: 70, y: 48 }, // MID
    { x: 25, y: 22 }, { x: 50, y: 18 }, { x: 75, y: 22 }, // FWD
  ],
  "4-2-3-1": [
    { x: 50, y: 88 },
    { x: 22, y: 73 }, { x: 41, y: 73 }, { x: 59, y: 73 }, { x: 78, y: 73 },
    { x: 35, y: 55 }, { x: 65, y: 55 }, // CDM
    { x: 20, y: 38 }, { x: 50, y: 42 }, { x: 80, y: 38 }, // AM
    { x: 50, y: 18 }, // ST
  ],
  "3-5-2": [
    { x: 50, y: 88 },
    { x: 30, y: 73 }, { x: 50, y: 73 }, { x: 70, y: 73 },
    { x: 15, y: 52 }, { x: 35, y: 48 }, { x: 50, y: 55 }, { x: 65, y: 48 }, { x: 85, y: 52 },
    { x: 35, y: 22 }, { x: 65, y: 22 },
  ],
  "4-4-2": [
    { x: 50, y: 88 },
    { x: 22, y: 73 }, { x: 41, y: 73 }, { x: 59, y: 73 }, { x: 78, y: 73 },
    { x: 22, y: 48 }, { x: 41, y: 48 }, { x: 59, y: 48 }, { x: 78, y: 48 },
    { x: 35, y: 22 }, { x: 65, y: 22 },
  ],
  "5-3-2": [
    { x: 50, y: 88 },
    { x: 12, y: 73 }, { x: 28, y: 73 }, { x: 50, y: 73 }, { x: 72, y: 73 }, { x: 88, y: 73 },
    { x: 30, y: 48 }, { x: 50, y: 52 }, { x: 70, y: 48 },
    { x: 35, y: 22 }, { x: 65, y: 22 },
  ],
  "3-4-3": [
    { x: 50, y: 88 },
    { x: 30, y: 73 }, { x: 50, y: 73 }, { x: 70, y: 73 },
    { x: 22, y: 52 }, { x: 41, y: 52 }, { x: 59, y: 52 }, { x: 78, y: 52 },
    { x: 25, y: 22 }, { x: 50, y: 18 }, { x: 75, y: 22 },
  ],
};

function positionColor(pos: string): string {
  switch (pos) {
    case "GK": return "#f59e0b";
    case "DEF": return "#3b82f6";
    case "MID": return "#10b981";
    case "FWD": return "#ef4444";
    default: return "#6b7280";
  }
}

interface FormationPitchProps {
  formation: Formation;
  players: FormationPlayer[];
  teamName: string;
  teamColor?: string;
  className?: string;
}

export function FormationPitch({
  formation,
  players,
  teamName,
  teamColor = "#00d4ff",
  className,
}: FormationPitchProps) {
  const coords = FORMATION_COORDS[formation] ?? FORMATION_COORDS["4-3-3"];
  const displayedPlayers = players.slice(0, 11);

  if (displayedPlayers.length === 0) {
    return (
      <div className="text-center py-12 text-sm text-muted-foreground">
        Lineup data will be available when match starts.
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <span className="text-sm font-semibold mb-3" style={{ color: teamColor }}>
        {teamName} — {formation}
      </span>
      <div className="relative w-full max-w-[300px] aspect-[3/4]">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Pitch background */}
          <defs>
            <linearGradient id="pitchGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f1923" />
              <stop offset="100%" stopColor="#0a0f14" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="96" height="96" rx="2" fill="url(#pitchGrad)" stroke="#1a2a3e" strokeWidth="0.3" />

          {/* Pitch markings */}
          <line x1="2" y1="50" x2="98" y2="50" stroke="#1a2a3e" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="12" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />

          {/* Penalty areas */}
          <rect x="22" y="4" width="56" height="20" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="30" y="4" width="40" height="10" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="22" y="76" width="56" height="20" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />
          <rect x="30" y="86" width="40" height="10" fill="none" stroke="#1a2a3e" strokeWidth="0.2" />

          {/* Players */}
          {displayedPlayers.map((player, idx) => {
            const coord = coords[idx] ?? coords[coords.length - 1];
            const color = positionColor(player.position);
            return (
              <g key={idx}>
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r="4"
                  fill={`${color}22`}
                  stroke={color}
                  strokeWidth="0.6"
                  className="transition-all hover:r-5 cursor-pointer"
                />
                <text
                  x={coord.x}
                  y={coord.y + 0.6}
                  textAnchor="middle"
                  fill="#eaeaea"
                  fontSize="2.8"
                  fontWeight="bold"
                  fontFamily="monospace"
                  className="pointer-events-none select-none"
                >
                  {player.number}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Player list below */}
        <div className="mt-3 space-y-1.5">
          {displayedPlayers.map((player, idx) => {
            const color = positionColor(player.position);
            return (
              <div key={idx} className="flex items-center gap-2 text-xs">
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold font-mono" style={{ backgroundColor: `${color}22`, color }}>
                  {player.number}
                </span>
                <span className="text-muted-foreground truncate">{player.name}</span>
                <span className="ml-auto text-[10px] text-muted-foreground/60">{player.position}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
