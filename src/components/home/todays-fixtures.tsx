import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { getFlagEmoji } from "@/lib/utils/flags";
import { cn } from "@/lib/utils/cn";
import { Calendar } from "lucide-react";

interface FixtureItem {
  home: { name: string; code: string };
  away: { name: string; code: string };
  time: string;
  venue: string;
  group: string;
}

interface TodaysFixturesProps {
  fixtures: FixtureItem[];
  className?: string;
}

export function TodaysFixtures({ fixtures, className }: TodaysFixturesProps) {
  return (
    <Card className={cn("glass-card", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Calendar className="w-4 h-4 text-emerald-400" />
          Today&apos;s Matches
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {fixtures.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No matches scheduled for today.
          </p>
        ) : (
          fixtures.map((fixture, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
            >
              <div className="flex-1 flex items-center gap-2 min-w-0">
                <span className="text-xl">{getFlagEmoji(fixture.home.code)}</span>
                <span className="text-sm font-medium truncate">{fixture.home.name}</span>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-emerald-400">{fixture.time}</div>
                <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                  {fixture.group}
                </Badge>
              </div>
              <div className="flex-1 flex items-center gap-2 justify-end min-w-0">
                <span className="text-sm font-medium truncate">{fixture.away.name}</span>
                <span className="text-xl">{getFlagEmoji(fixture.away.code)}</span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
