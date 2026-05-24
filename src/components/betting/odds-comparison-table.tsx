import type { BookmakerOdds } from "@/types/betting";
import { Badge } from "@/components/ui/badge";
import { waterLevel } from "@/lib/betting/odds-converter";
import { cn } from "@/lib/utils/cn";

interface OddsComparisonTableProps {
  bookmakers: BookmakerOdds[];
  type: "1x2" | "asian_handicap" | "over_under" | "btts" | "handicap_1x2" | "half_full_time" | "correct_score" | "total_goals";
  line?: number;
  homeName?: string;
  awayName?: string;
  visibleBookmakers?: Set<string>;
}

const HFT_LABELS: Record<string, string> = {
  "HH": "主/主", "HD": "主/平", "HA": "主/客",
  "DH": "平/主", "DD": "平/平", "DA": "平/客",
  "AH": "客/主", "AD": "客/平", "AA": "客/客",
};

export function OddsComparisonTable({
  bookmakers,
  type,
  line: selectedLine,
  homeName = "Home",
  awayName = "Away",
  visibleBookmakers,
}: OddsComparisonTableProps) {
  const filtered = visibleBookmakers
    ? bookmakers.filter((bm) => visibleBookmakers.has(bm.bookmaker))
    : bookmakers;

  if (type === "1x2") {
    const bestHome = Math.max(...filtered.map((bm) => bm.odds1x2.home));
    const bestDraw = Math.max(...filtered.map((bm) => bm.odds1x2.draw));
    const bestAway = Math.max(...filtered.map((bm) => bm.odds1x2.away));
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">主胜</th>
            <th className="text-center py-2 font-medium">平局</th>
            <th className="text-center py-2 font-medium">客胜</th>
            <th className="text-center py-2 font-medium">返还率</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const impliedSum = (1 / bm.odds1x2.home + 1 / bm.odds1x2.draw + 1 / bm.odds1x2.away) * 100;
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={bm.odds1x2.home} isBest={bm.odds1x2.home === bestHome} /></td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={bm.odds1x2.draw} isBest={bm.odds1x2.draw === bestDraw} /></td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={bm.odds1x2.away} isBest={bm.odds1x2.away === bestAway} /></td>
                <td className="text-center py-2.5 tabular-nums text-xs text-muted-foreground">{impliedSum.toFixed(1)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  if (type === "asian_handicap" && selectedLine !== undefined) {
    const ahOdds = filtered.flatMap((bm) => bm.asianHandicaps.filter((a) => a.line === selectedLine));
    const bestHome = Math.max(...ahOdds.map((a) => a.homeOdds));
    const bestAway = Math.max(...ahOdds.map((a) => a.awayOdds));
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">{homeName}</th>
            <th className="text-center py-2 font-medium">盘口</th>
            <th className="text-center py-2 font-medium">{awayName}</th>
            <th className="text-center py-2 font-medium">水位</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const ah = bm.asianHandicaps.find((a) => a.line === selectedLine);
            if (!ah) return null;
            const homeWater = waterLevel(ah.homeOdds);
            const awayWater = waterLevel(ah.awayOdds);
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  <OddsCell odds={ah.homeOdds} isBest={ah.homeOdds === bestHome} />
                </td>
                <td className="text-center py-2.5">
                  <Badge variant="secondary" className="text-[10px] px-1.5">
                    {selectedLine < 0 ? `${Math.abs(selectedLine)}球` : selectedLine > 0 ? `+${selectedLine}球` : "平手"}
                  </Badge>
                </td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs">
                  <OddsCell odds={ah.awayOdds} isBest={ah.awayOdds === bestAway} />
                </td>
                <td className="text-center py-2.5 text-[10px]">
                  <span className={cn(homeWater.level === "高水" ? "text-red-400" : homeWater.level === "低水" ? "text-emerald-400" : "text-muted-foreground")}>
                    {homeWater.level}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  if (type === "over_under" && selectedLine !== undefined) {
    const ouOdds = filtered.flatMap((bm) => bm.overUnder.filter((o) => o.line === selectedLine));
    const bestOver = Math.max(...ouOdds.map((o) => o.over));
    const bestUnder = Math.max(...ouOdds.map((o) => o.under));
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">大球</th>
            <th className="text-center py-2 font-medium">盘口</th>
            <th className="text-center py-2 font-medium">小球</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const ou = bm.overUnder.find((o) => o.line === selectedLine);
            if (!ou) return null;
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={ou.over} isBest={ou.over === bestOver} /></td>
                <td className="text-center py-2.5"><Badge variant="secondary" className="text-[10px] px-1.5">{selectedLine}</Badge></td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={ou.under} isBest={ou.under === bestUnder} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  if (type === "btts") {
    const bestYes = Math.max(...filtered.map((bm) => bm.btts.yes));
    const bestNo = Math.max(...filtered.map((bm) => bm.btts.no));
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">是 (Yes)</th>
            <th className="text-center py-2 font-medium">否 (No)</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => (
            <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
              <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={bm.btts.yes} isBest={bm.btts.yes === bestYes} /></td>
              <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={bm.btts.no} isBest={bm.btts.no === bestNo} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (type === "handicap_1x2" && selectedLine !== undefined) {
    const hOdds = filtered.flatMap((bm) => bm.handicap1x2.filter((x) => x.line === selectedLine));
    const bestHomeH = Math.max(...hOdds.map((h) => h.home));
    const bestDrawH = Math.max(...hOdds.map((h) => h.draw));
    const bestAwayH = Math.max(...hOdds.map((h) => h.away));
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">主胜</th>
            <th className="text-center py-2 font-medium">平局</th>
            <th className="text-center py-2 font-medium">客胜</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const h = bm.handicap1x2.find((x) => x.line === selectedLine);
            if (!h) return null;
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={h.home} isBest={h.home === bestHomeH} /></td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={h.draw} isBest={h.draw === bestDrawH} /></td>
                <td className="text-center py-2.5 tabular-nums font-mono text-xs"><OddsCell odds={h.away} isBest={h.away === bestAwayH} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  if (type === "half_full_time") {
    const combos = ["HH","HD","HA","DH","DD","DA","AH","AD","AA"];
    const bestHFT: Record<string, number> = {};
    for (const key of combos) {
      bestHFT[key] = Math.max(...filtered.map((bm) => bm.halfFullTime.find((x) => x.half === key[0] && x.full === key[1])?.odds ?? 0));
    }
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">主/主</th>
            <th className="text-center py-2 font-medium">主/平</th>
            <th className="text-center py-2 font-medium">主/客</th>
            <th className="text-center py-2 font-medium">平/主</th>
            <th className="text-center py-2 font-medium">平/平</th>
            <th className="text-center py-2 font-medium">平/客</th>
            <th className="text-center py-2 font-medium">客/主</th>
            <th className="text-center py-2 font-medium">客/平</th>
            <th className="text-center py-2 font-medium">客/客</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const getOdds = (h: string, f: string) => bm.halfFullTime.find((x) => x.half === h && x.full === f)?.odds;
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                {combos.map((key) => {
                  const odds = getOdds(key[0], key[1]);
                  return (
                    <td key={key} className="text-center py-2.5 tabular-nums font-mono text-[11px]">
                      {odds ? <OddsCell odds={odds} isBest={odds === bestHFT[key]} /> : "-"}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  if (type === "correct_score") {
    const scoreKeys = [
      { h: 1, a: 0 }, { h: 2, a: 0 }, { h: 2, a: 1 },
      { h: 3, a: 0 }, { h: 3, a: 1 }, { h: 3, a: 2 },
      { h: 0, a: 0 }, { h: 1, a: 1 }, { h: 2, a: 2 },
      { h: 0, a: 1 }, { h: 0, a: 2 }, { h: 1, a: 2 },
    ];
    const bestCS: Record<string, number> = {};
    for (const s of scoreKeys) {
      bestCS[`${s.h}-${s.a}`] = Math.max(...filtered.map((bm) => bm.correctScore.find((x) => x.home === s.h && x.away === s.a)?.odds ?? 0));
    }
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">1-0</th>
            <th className="text-center py-2 font-medium">2-0</th>
            <th className="text-center py-2 font-medium">2-1</th>
            <th className="text-center py-2 font-medium">3-0</th>
            <th className="text-center py-2 font-medium">3-1</th>
            <th className="text-center py-2 font-medium">3-2</th>
            <th className="text-center py-2 font-medium">0-0</th>
            <th className="text-center py-2 font-medium">1-1</th>
            <th className="text-center py-2 font-medium">2-2</th>
            <th className="text-center py-2 font-medium">0-1</th>
            <th className="text-center py-2 font-medium">0-2</th>
            <th className="text-center py-2 font-medium">1-2</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => (
            <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
              <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
              {scoreKeys.map((s) => {
                const cs = bm.correctScore.find((x) => x.home === s.h && x.away === s.a);
                const key = `${s.h}-${s.a}`;
                return (
                  <td key={key} className="text-center py-2.5 tabular-nums font-mono text-[11px]">
                    {cs ? <OddsCell odds={cs.odds} isBest={cs.odds === bestCS[key]} /> : "-"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  if (type === "total_goals") {
    const goals = [0, 1, 2, 3, 4, 5, 6, 7];
    const bestTG: Record<number, number> = {};
    for (const g of goals) {
      bestTG[g] = Math.max(...filtered.map((bm) => bm.totalGoals.find((x) => x.goals === g)?.odds ?? 0));
    }
    return (
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-muted-foreground text-xs">
            <th className="text-left py-2 font-medium">博彩公司</th>
            <th className="text-center py-2 font-medium">0球</th>
            <th className="text-center py-2 font-medium">1球</th>
            <th className="text-center py-2 font-medium">2球</th>
            <th className="text-center py-2 font-medium">3球</th>
            <th className="text-center py-2 font-medium">4球</th>
            <th className="text-center py-2 font-medium">5球</th>
            <th className="text-center py-2 font-medium">6球</th>
            <th className="text-center py-2 font-medium">7+球</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((bm) => {
            const goalOdds = goals.map((g) => bm.totalGoals.find((x) => x.goals === g)?.odds);
            return (
              <tr key={bm.bookmaker} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                <td className="py-2.5 text-xs font-medium">{bm.bookmaker}</td>
                {goalOdds.map((odds, i) => (
                  <td key={i} className="text-center py-2.5 tabular-nums font-mono text-[11px]">
                    {odds ? <OddsCell odds={odds} isBest={odds === bestTG[i]} /> : "-"}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  }

  return null;
}

function OddsCell({ odds, isBest }: { odds: number; isBest?: boolean }) {
  const water = waterLevel(odds);
  return (
    <span className={cn(
      water.level === "高水" ? "text-red-400" :
      water.level === "低水" ? "text-emerald-400" :
      "text-yellow-400",
      isBest && "font-bold drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]"
    )}>
      {odds.toFixed(2)}
    </span>
  );
}
