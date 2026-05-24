import type { BookmakerOdds } from "@/types/betting";

export interface ArbitrageOpportunity {
  market: string;
  outcomes: {
    label: string;
    odds: number;
    bookmaker: string;
  }[];
  arbitragePercent: number;
  totalStake: number;
  stakes: { label: string; amount: number; bookmaker: string }[];
  guaranteedReturn: number;
  timestamp: string;
}

function detect1X2Arbitrage(bookmakers: BookmakerOdds[]): ArbitrageOpportunity | null {
  let bestHome = { odds: 0, bookmaker: "" };
  let bestDraw = { odds: 0, bookmaker: "" };
  let bestAway = { odds: 0, bookmaker: "" };

  for (const bm of bookmakers) {
    if (bm.odds1x2.home > bestHome.odds) bestHome = { odds: bm.odds1x2.home, bookmaker: bm.bookmaker };
    if (bm.odds1x2.draw > bestDraw.odds) bestDraw = { odds: bm.odds1x2.draw, bookmaker: bm.bookmaker };
    if (bm.odds1x2.away > bestAway.odds) bestAway = { odds: bm.odds1x2.away, bookmaker: bm.bookmaker };
  }

  const impliedSum = 1 / bestHome.odds + 1 / bestDraw.odds + 1 / bestAway.odds;
  if (impliedSum >= 1) return null;

  const totalStake = 1000;
  const stakes = [
    { label: "Home", amount: (totalStake / bestHome.odds) / impliedSum, bookmaker: bestHome.bookmaker },
    { label: "Draw", amount: (totalStake / bestDraw.odds) / impliedSum, bookmaker: bestDraw.bookmaker },
    { label: "Away", amount: (totalStake / bestAway.odds) / impliedSum, bookmaker: bestAway.bookmaker },
  ];

  const guaranteedReturn = totalStake / impliedSum;
  const arbitragePercent = (1 - impliedSum) * 100;

  return {
    market: "1X2",
    outcomes: [
      { label: "Home", odds: bestHome.odds, bookmaker: bestHome.bookmaker },
      { label: "Draw", odds: bestDraw.odds, bookmaker: bestDraw.bookmaker },
      { label: "Away", odds: bestAway.odds, bookmaker: bestAway.bookmaker },
    ],
    arbitragePercent,
    totalStake,
    stakes,
    guaranteedReturn,
    timestamp: new Date().toISOString(),
  };
}

function detectBTTSArbitrage(bookmakers: BookmakerOdds[]): ArbitrageOpportunity | null {
  let bestYes = { odds: 0, bookmaker: "" };
  let bestNo = { odds: 0, bookmaker: "" };

  for (const bm of bookmakers) {
    if (bm.btts.yes > bestYes.odds) bestYes = { odds: bm.btts.yes, bookmaker: bm.bookmaker };
    if (bm.btts.no > bestNo.odds) bestNo = { odds: bm.btts.no, bookmaker: bm.bookmaker };
  }

  const impliedSum = 1 / bestYes.odds + 1 / bestNo.odds;
  if (impliedSum >= 1) return null;

  const totalStake = 1000;
  const stakes = [
    { label: "Yes", amount: (totalStake / bestYes.odds) / impliedSum, bookmaker: bestYes.bookmaker },
    { label: "No", amount: (totalStake / bestNo.odds) / impliedSum, bookmaker: bestNo.bookmaker },
  ];

  const guaranteedReturn = totalStake / impliedSum;
  const arbitragePercent = (1 - impliedSum) * 100;

  return {
    market: "BTTS",
    outcomes: [
      { label: "Yes", odds: bestYes.odds, bookmaker: bestYes.bookmaker },
      { label: "No", odds: bestNo.odds, bookmaker: bestNo.bookmaker },
    ],
    arbitragePercent,
    totalStake,
    stakes,
    guaranteedReturn,
    timestamp: new Date().toISOString(),
  };
}

function detectOverUnderArbitrage(
  bookmakers: BookmakerOdds[],
  line: number
): ArbitrageOpportunity | null {
  let bestOver = { odds: 0, bookmaker: "" };
  let bestUnder = { odds: 0, bookmaker: "" };

  for (const bm of bookmakers) {
    const ou = bm.overUnder.find((o) => o.line === line);
    if (!ou) continue;
    if (ou.over > bestOver.odds) bestOver = { odds: ou.over, bookmaker: bm.bookmaker };
    if (ou.under > bestUnder.odds) bestUnder = { odds: ou.under, bookmaker: bm.bookmaker };
  }

  if (bestOver.odds === 0 || bestUnder.odds === 0) return null;

  const impliedSum = 1 / bestOver.odds + 1 / bestUnder.odds;
  if (impliedSum >= 1) return null;

  const totalStake = 1000;
  const stakes = [
    { label: `Over ${line}`, amount: (totalStake / bestOver.odds) / impliedSum, bookmaker: bestOver.bookmaker },
    { label: `Under ${line}`, amount: (totalStake / bestUnder.odds) / impliedSum, bookmaker: bestUnder.bookmaker },
  ];

  const guaranteedReturn = totalStake / impliedSum;
  const arbitragePercent = (1 - impliedSum) * 100;

  return {
    market: `Over/Under ${line}`,
    outcomes: [
      { label: `Over ${line}`, odds: bestOver.odds, bookmaker: bestOver.bookmaker },
      { label: `Under ${line}`, odds: bestUnder.odds, bookmaker: bestUnder.bookmaker },
    ],
    arbitragePercent,
    totalStake,
    stakes,
    guaranteedReturn,
    timestamp: new Date().toISOString(),
  };
}

export function detectAllArbitrages(bookmakers: BookmakerOdds[]): ArbitrageOpportunity[] {
  const results: ArbitrageOpportunity[] = [];

  const arb1x2 = detect1X2Arbitrage(bookmakers);
  if (arb1x2) results.push(arb1x2);

  const arbBTTS = detectBTTSArbitrage(bookmakers);
  if (arbBTTS) results.push(arbBTTS);

  const lines = [2.5, 3.0, 3.5, 2.0];
  for (const line of lines) {
    const arbOU = detectOverUnderArbitrage(bookmakers, line);
    if (arbOU) results.push(arbOU);
  }

  return results;
}
