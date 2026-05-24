import type { HandicapAnalysis } from "@/types/betting";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ValueBadge } from "./value-indicator";
import { KellyGauge } from "./kelly-gauge";
import { cn } from "@/lib/utils/cn";

interface AsianHandicapCardProps {
  analysis: HandicapAnalysis;
  homeName: string;
  awayName: string;
  isRecommended?: boolean;
  className?: string;
}

export function AsianHandicapCard({
  analysis,
  homeName,
  awayName,
  isRecommended,
  className,
}: AsianHandicapCardProps) {
  const {
    line,
    lineLabel,
    homeCoverProb,
    awayCoverProb,
    homeImpliedProb,
    awayImpliedProb,
    homeOdds,
    awayOdds,
    edge,
    edgeSide,
    kellyFraction,
    valueLevel,
    recommendation,
  } = analysis;

  const isHighlighted = valueLevel === "strong" || valueLevel === "moderate";

  return (
    <Card
      className={cn(
        "transition-all",
        isHighlighted && "ring-1 ring-emerald-500/30 shadow-lg shadow-emerald-500/5",
        isRecommended && "ring-2 ring-emerald-500/50",
        className
      )}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header: Line + Value Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant={isHighlighted ? "default" : "secondary"} className="font-mono text-sm px-2.5 py-1">
              {lineLabel}
            </Badge>
            {isHighlighted && <ValueBadge valueLevel={valueLevel} />}
          </div>
          {edge !== 0 && (
            <span
              className={cn(
                "text-xs font-bold tabular-nums",
                edgeSide === "home" && edge > 0 ? "text-emerald-400" : edgeSide === "away" && edge > 0 ? "text-blue-400" : "text-muted-foreground"
              )}
            >
              {(edge * 100).toFixed(1)}% Edge
            </span>
          )}
        </div>

        {/* Cover probability comparison */}
        <div className="space-y-2">
          {/* Home side */}
          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="truncate">{homeName}</span>
              <span className="tabular-nums text-emerald-400 font-medium">
                @{homeOdds.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${(homeCoverProb * 100).toFixed(0)}%` }}
                />
              </div>
              <span className="text-xs tabular-nums w-10 text-right text-emerald-400">
                {(homeCoverProb * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground mt-0.5">
              <span>模型胜率</span>
              <span>市场隐含: {(homeImpliedProb * 100).toFixed(1)}%</span>
            </div>
          </div>

          {/* Away side */}
          <div>
            <div className="flex justify-between text-xs mb-0.5">
              <span className="truncate">{awayName}</span>
              <span className="tabular-nums text-blue-400 font-medium">
                @{awayOdds.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full transition-all"
                  style={{ width: `${(awayCoverProb * 100).toFixed(0)}%` }}
                />
              </div>
              <span className="text-xs tabular-nums w-10 text-right text-blue-400">
                {(awayCoverProb * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Recommendation */}
        {valueLevel !== "none" && (
          <div className="flex items-center gap-3 pt-2 border-t border-border">
            <KellyGauge kellyFraction={kellyFraction} size="sm" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">
                {recommendation}
              </p>
              <p className="text-[10px] text-muted-foreground/60 mt-0.5">
                Kelly: {(kellyFraction * 100).toFixed(1)}% · {edgeSide === "home" ? homeName : awayName} #{homeOdds > awayOdds ? homeOdds : awayOdds}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
