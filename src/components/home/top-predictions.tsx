import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getFlagEmoji } from "@/lib/utils/flags";
import { cn } from "@/lib/utils/cn";
import { Brain } from "lucide-react";

interface PredictionItem {
  home: { name: string; code: string };
  away: { name: string; code: string };
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  confidence: number;
}

interface TopPredictionsProps {
  predictions: PredictionItem[];
  className?: string;
}

export function TopPredictions({ predictions, className }: TopPredictionsProps) {
  return (
    <Card className={cn("glass-card", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Brain className="w-4 h-4 text-emerald-400" />
          AI Predictions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {predictions.map((pred, idx) => (
          <div
            key={idx}
            className="p-3 rounded-lg border border-border/50 hover:border-emerald-500/30 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm">{getFlagEmoji(pred.home.code)}</span>
                <span className="text-sm font-medium">{pred.home.name}</span>
                <span className="text-xs text-muted-foreground">vs</span>
                <span className="text-sm font-medium">{pred.away.name}</span>
                <span className="text-sm">{getFlagEmoji(pred.away.code)}</span>
              </div>
              <Badge variant="secondary" className="text-[10px]">
                {pred.confidence}% confidence
              </Badge>
            </div>
            {/* Probability bars */}
            <div className="flex h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 transition-all"
                style={{ width: `${(pred.homeWinProb * 100).toFixed(0)}%` }}
              />
              <div
                className="bg-muted-foreground/30 transition-all"
                style={{ width: `${(pred.drawProb * 100).toFixed(0)}%` }}
              />
              <div
                className="bg-blue-500 transition-all"
                style={{ width: `${(pred.awayWinProb * 100).toFixed(0)}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-muted-foreground">
              <span>{(pred.homeWinProb * 100).toFixed(0)}%</span>
              <span>{(pred.drawProb * 100).toFixed(0)}%</span>
              <span>{(pred.awayWinProb * 100).toFixed(0)}%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
