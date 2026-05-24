import * as React from "react";
import { cn } from "@/lib/utils/cn";

function Progress({
  className,
  value = 0,
  max = 100,
  indicatorClassName,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  value?: number;
  max?: number;
  indicatorClassName?: string;
}) {
  const percent = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-secondary", className)}
      {...props}
    >
      <div
        className={cn("h-full rounded-full bg-emerald-500 transition-all duration-500", indicatorClassName)}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
Progress.displayName = "Progress";

export { Progress };
