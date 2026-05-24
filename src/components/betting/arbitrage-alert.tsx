import type { ArbitrageOpportunity } from "@/lib/betting/arbitrage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingUp } from "lucide-react";

interface ArbitrageAlertProps {
  opportunities: ArbitrageOpportunity[];
  className?: string;
}

export function ArbitrageAlert({ opportunities, className }: ArbitrageAlertProps) {
  if (opportunities.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="p-4 text-center">
          <AlertTriangle className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">No arbitrage opportunities detected across bookmakers.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`border-amber-500/20 bg-amber-500/5 ${className ?? ""}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 text-amber-400">
          <TrendingUp className="w-4 h-4" />
          Arbitrage Opportunities Detected
          <Badge variant="outline" className="border-amber-500/30 text-amber-400 text-[10px]">
            {opportunities.length} found
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {opportunities.map((opp, idx) => (
          <div key={idx} className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">{opp.market}</span>
              <Badge className="text-xs bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                +{opp.arbitragePercent.toFixed(2)}% profit
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {opp.outcomes.map((o, i) => (
                <div key={i} className="text-center p-1.5 rounded bg-secondary/50">
                  <div className="text-muted-foreground">{o.label}</div>
                  <div className="font-bold text-emerald-400">{o.odds.toFixed(2)}</div>
                  <div className="text-[10px] text-muted-foreground">{o.bookmaker}</div>
                </div>
              ))}
            </div>
            <div className="text-[10px] text-muted-foreground">
              Guaranteed: ¥{opp.guaranteedReturn.toFixed(2)} from ¥{opp.totalStake} stake
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
