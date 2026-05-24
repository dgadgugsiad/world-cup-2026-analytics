import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";

export interface PlayerCardStats {
  label: string;
  value: string;
}

interface PlayerCardProps {
  name: string;
  number: number | string;
  position: string;
  stats: PlayerCardStats[];
  tag?: string;
  tagColor?: string;
  className?: string;
}

export function PlayerCard({
  name,
  number,
  position,
  stats,
  tag,
  tagColor = "#00d4ff",
  className,
}: PlayerCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg border transition-all",
        "bg-[#0d0d1a] border-[#1a1a2e] hover:border-[#00d4ff]/20",
        className
      )}
    >
      {/* Number circle */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold text-muted-foreground flex-shrink-0"
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #0d0d1a)",
          border: "1px solid #2a2a3e",
        }}
      >
        {number}
      </div>

      {/* Name + position */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate text-foreground">{name}</div>
        <div className="text-[10px] text-muted-foreground">{position}</div>
      </div>

      {/* Stats */}
      <div className="flex gap-3">
        {stats.map((s) => (
          <div key={s.label} className="text-right">
            <div className="text-sm font-bold tabular-nums" style={{ color: tagColor }}>
              {s.value}
            </div>
            <div className="text-[10px] text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Optional tag */}
      {tag && (
        <Badge
          variant="outline"
          className="text-[9px] px-1.5 py-0 flex-shrink-0"
          style={{ borderColor: tagColor, color: tagColor }}
        >
          {tag}
        </Badge>
      )}
    </div>
  );
}
