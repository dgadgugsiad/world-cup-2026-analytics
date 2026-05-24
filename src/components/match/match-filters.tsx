"use client";

import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";

const GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
const STATUSES = [
  { value: "all", label: "All", labelZh: "全部" },
  { value: "upcoming", label: "Upcoming", labelZh: "即将开始" },
  { value: "live", label: "Live", labelZh: "进行中" },
  { value: "finished", label: "Finished", labelZh: "已结束" },
];

interface MatchFiltersProps {
  selectedGroup: string;
  selectedStatus: string;
  onGroupChange: (group: string) => void;
  onStatusChange: (status: string) => void;
  className?: string;
}

export function MatchFilters({
  selectedGroup,
  selectedStatus,
  onGroupChange,
  onStatusChange,
  className,
}: MatchFiltersProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Group filters */}
      <div className="flex flex-wrap gap-1.5">
        <Badge
          variant={selectedGroup === "all" ? "default" : "outline"}
          className="cursor-pointer text-xs hover:opacity-80 transition-opacity"
          onClick={() => onGroupChange("all")}
        >
          All Groups
        </Badge>
        {GROUPS.map((g) => (
          <Badge
            key={g}
            variant={selectedGroup === g ? "default" : "outline"}
            className={cn(
              "cursor-pointer text-xs hover:opacity-80 transition-opacity",
              selectedGroup === g && "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
            )}
            onClick={() => onGroupChange(g)}
          >
            Group {g}
          </Badge>
        ))}
      </div>

      {/* Status filters */}
      <div className="flex gap-2">
        {STATUSES.map((s) => {
          const isLive = s.value === "live";
          return (
            <button
              key={s.value}
              onClick={() => onStatusChange(s.value)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-medium transition-all",
                selectedStatus === s.value
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : "bg-secondary/50 text-muted-foreground border border-transparent hover:text-foreground"
              )}
            >
              {isLive && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1 animate-pulse" />
              )}
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
