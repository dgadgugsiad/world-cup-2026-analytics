"use client";

const SCORES = [
  { home: 0, away: 0, prob: 5.2 },
  { home: 1, away: 0, prob: 8.1 },
  { home: 2, away: 0, prob: 6.3 },
  { home: 3, away: 0, prob: 3.8 },
  { home: 4, away: 0, prob: 1.5 },
  { home: 0, away: 1, prob: 6.8 },
  { home: 1, away: 1, prob: 9.5 },
  { home: 2, away: 1, prob: 7.4 },
  { home: 3, away: 1, prob: 4.2 },
  { home: 4, away: 1, prob: 1.8 },
  { home: 0, away: 2, prob: 4.6 },
  { home: 1, away: 2, prob: 6.2 },
  { home: 2, away: 2, prob: 5.1 },
  { home: 3, away: 2, prob: 2.9 },
  { home: 4, away: 2, prob: 1.1 },
  { home: 0, away: 3, prob: 2.3 },
  { home: 1, away: 3, prob: 3.1 },
  { home: 2, away: 3, prob: 2.5 },
  { home: 3, away: 3, prob: 1.4 },
  { home: 4, away: 3, prob: 0.5 },
  { home: 0, away: 4, prob: 0.9 },
  { home: 1, away: 4, prob: 1.2 },
  { home: 2, away: 4, prob: 0.8 },
  { home: 3, away: 4, prob: 0.4 },
  { home: 4, away: 4, prob: 0.2 },
];

const maxProb = Math.max(...SCORES.map((s) => s.prob));

function heatColor(prob: number): string {
  const ratio = prob / maxProb;
  if (ratio > 0.8) return "rgba(0, 212, 255, 0.9)";
  if (ratio > 0.6) return "rgba(0, 180, 220, 0.75)";
  if (ratio > 0.4) return "rgba(0, 140, 180, 0.55)";
  if (ratio > 0.2) return "rgba(0, 100, 140, 0.35)";
  return "rgba(0, 60, 100, 0.15)";
}

export function ScoreHeatmap({ className }: { className?: string }) {
  return (
    <div className={className} style={{ width: "100%" }}>
      <div className="grid" style={{ gridTemplateColumns: `40px repeat(5, 1fr)` }}>
        <div />
        {[0, 1, 2, 3, 4].map((h) => (
          <div key={h} className="text-center text-[10px] text-muted-foreground pb-1">
            {h}
          </div>
        ))}
        {[0, 1, 2, 3, 4].map((a) => (
          <div key={a} className="contents">
            <div className="flex items-center justify-end pr-1.5 text-[10px] text-muted-foreground">
              {a}
            </div>
            {[0, 1, 2, 3, 4].map((h) => {
              const entry = SCORES.find((s) => s.home === h && s.away === a);
              const prob = entry?.prob ?? 0;
              return (
                <div
                  key={`${h}-${a}`}
                  className="aspect-square flex items-center justify-center rounded-sm m-0.5 text-[10px] font-mono transition-all hover:scale-110 hover:z-10 cursor-default"
                  style={{
                    backgroundColor: heatColor(prob),
                    color: prob / maxProb > 0.6 ? "#02040a" : prob > 0 ? "#9ca3af" : "transparent",
                  }}
                  title={`${h}-${a}: ${prob.toFixed(1)}%`}
                >
                  {prob > 0.5 ? prob.toFixed(1) : ""}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-muted-foreground">
        <span>Home Goals →</span>
        <span>↑ Away Goals</span>
        <div className="flex items-center gap-1 ml-2">
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: "rgba(0,60,100,0.15)" }} />
          <span>Low</span>
          <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: "rgba(0,212,255,0.9)" }} />
          <span>High</span>
        </div>
      </div>
    </div>
  );
}
