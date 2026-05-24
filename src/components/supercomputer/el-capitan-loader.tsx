"use client";

import { useEffect, useState } from "react";
import { Cpu } from "lucide-react";

interface ElCapitanLoaderProps {
  message?: string;
  className?: string;
}

export function ElCapitanLoader({
  message = "El Capitan Simulation Running...",
  className,
}: ElCapitanLoaderProps) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const t = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 400);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className={`flex flex-col items-center justify-center py-16 gap-6 ${className ?? ""}`}
      style={{ backgroundColor: "#02040a" }}
    >
      {/* Animated core */}
      <div className="relative">
        <div
          className="w-24 h-24 rounded-full animate-pulse"
          style={{
            background: "radial-gradient(circle, rgba(0,212,255,0.3) 0%, rgba(0,212,255,0.05) 60%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-2 rounded-full animate-spin"
          style={{
            background: "conic-gradient(from 0deg, transparent 0%, rgba(0,212,255,0.4) 25%, transparent 50%, rgba(0,212,255,0.4) 75%, transparent 100%)",
            animationDuration: "3s",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Cpu className="w-8 h-8 text-[#00d4ff] drop-shadow-[0_0_15px_rgba(0,212,255,0.6)]" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(0,212,255,0.1)" }}>
        <div
          className="h-full rounded-full animate-pulse"
          style={{
            background: "linear-gradient(90deg, rgba(0,212,255,0.4), rgba(0,212,255,0.9), rgba(0,212,255,0.4))",
            width: "100%",
            animation: "pulse 1.5s infinite",
          }}
        />
      </div>

      {/* Status text */}
      <div className="text-center space-y-1">
        <p className="text-sm text-[#00d4ff] font-mono tracking-wide">
          {message}{dots}
        </p>
        <p className="text-[10px] text-muted-foreground">
          1.809 ExaFLOPS · Monte Carlo · Poisson · Elo · xG
        </p>
      </div>

      {/* Particle simulation dots */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full animate-bounce"
            style={{
              backgroundColor: "rgba(0,212,255,0.6)",
              animationDelay: `${i * 150}ms`,
              animationDuration: "1s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
