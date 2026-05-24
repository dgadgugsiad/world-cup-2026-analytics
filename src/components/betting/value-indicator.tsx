import { cn } from "@/lib/utils/cn";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ValueIndicatorProps {
  edge: number;
  valueLevel: "strong" | "moderate" | "marginal" | "none";
  className?: string;
}

const config = {
  strong: {
    bg: "bg-emerald-500/20 border-emerald-500/40",
    text: "text-emerald-400",
    label: "High Value",
    labelZh: "高价值",
  },
  moderate: {
    bg: "bg-emerald-500/10 border-emerald-500/20",
    text: "text-emerald-300",
    label: "Value",
    labelZh: "有价值",
  },
  marginal: {
    bg: "bg-yellow-500/10 border-yellow-500/20",
    text: "text-yellow-400",
    label: "Marginal",
    labelZh: "边缘",
  },
  none: {
    bg: "bg-secondary/50 border-border",
    text: "text-muted-foreground",
    label: "No Edge",
    labelZh: "无优势",
  },
};

export function ValueIndicator({ edge, valueLevel, className }: ValueIndicatorProps) {
  const style = config[valueLevel];
  const edgePercent = (edge * 100).toFixed(1);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold",
        style.bg,
        style.text,
        className
      )}
    >
      {edge > 0 ? (
        <TrendingUp className="w-3 h-3" />
      ) : edge < 0 ? (
        <TrendingDown className="w-3 h-3" />
      ) : (
        <Minus className="w-3 h-3" />
      )}
      <span>{style.label}</span>
      {edge !== 0 && (
        <span className="tabular-nums">
          {edge > 0 ? "+" : ""}{edgePercent}%
        </span>
      )}
    </div>
  );
}

export function ValueBadge({ valueLevel }: { valueLevel: "strong" | "moderate" | "marginal" | "none" }) {
  const style = config[valueLevel];
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase",
        valueLevel === "strong"
          ? "bg-emerald-500 text-black"
          : valueLevel === "moderate"
          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
          : valueLevel === "marginal"
          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
          : "bg-secondary text-muted-foreground"
      )}
    >
      {valueLevel === "strong" ? "🔥 " : valueLevel === "moderate" ? "✓ " : valueLevel === "marginal" ? "· " : ""}
      {style.label}
    </span>
  );
}
