"use client";

import { cn } from "@/lib/utils/cn";

interface KellyGaugeProps {
  kellyFraction: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function KellyGauge({ kellyFraction, size = "md", className }: KellyGaugeProps) {
  const clamped = Math.min(Math.max(kellyFraction, 0), 0.4);
  const percent = Math.round(clamped * 100);
  const angle = (clamped / 0.4) * 180;

  const dimensions = { sm: 80, md: 120, lg: 160 };
  const dim = dimensions[size];

  // Color based on Kelly value
  const color =
    clamped >= 0.15 ? "#10b981" :
    clamped >= 0.05 ? "#f59e0b" :
    clamped > 0 ? "#6b7280" : "#374151";

  const strokeWidth = size === "sm" ? 6 : size === "lg" ? 10 : 8;
  const radius = dim / 2 - strokeWidth - 4;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (angle / 180) * circumference;

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <svg width={dim} height={dim / 2 + 10} viewBox={`0 0 ${dim} ${dim / 2 + 10}`}>
        {/* Background arc */}
        <path
          d={`M ${strokeWidth + 4} ${dim / 2} A ${radius} ${radius} 0 0 1 ${dim - strokeWidth - 4} ${dim / 2}`}
          fill="none"
          stroke="#1e1e2e"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Value arc */}
        <path
          d={`M ${strokeWidth + 4} ${dim / 2} A ${radius} ${radius} 0 0 1 ${dim - strokeWidth - 4} ${dim / 2}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
          transform={`rotate(180 ${dim / 2} ${dim / 2})`}
          style={{
            transformOrigin: "center",
          }}
        />
      </svg>

      {/* Center value */}
      <div className="absolute bottom-0 flex flex-col items-center" style={{ top: dim * 0.45 }}>
        <span className={cn("font-bold tabular-nums", size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-lg")}>
          {percent}%
        </span>
        <span className={cn("text-muted-foreground", size === "sm" ? "text-[8px]" : "text-[10px]")}>
          Kelly
        </span>
      </div>

      {/* Labels */}
      <div className="flex justify-between w-full mt-1 text-[10px] text-muted-foreground px-1">
        <span>0%</span>
        <span>10%</span>
        <span>20%</span>
        <span>30%</span>
        <span>40%</span>
      </div>
    </div>
  );
}
