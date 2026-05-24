/**
 * Asian Handicap Core Logic
 *
 * Settlement rules, cover probability calculation,
 * best line finding, and handicap label generation.
 */

export type HandicapLine = number;

/**
 * Settlement result for a given goal difference and handicap line.
 * Returns 1.0 (full win), 0.5 (half win/push), or 0.0 (loss)
 */
export function settleHandicap(goalDiff: number, line: HandicapLine): number {
  // goalDiff = home_goals - away_goals
  // line is the handicap applied to the HOME team
  // E.g., line = -1.5 means home gives 1.5 goals
  const adjusted = goalDiff + line;

  // Integer line
  if (line % 1 === 0) {
    if (adjusted > 0) return 1.0;
    if (adjusted === 0) return 0.5;
    return 0.0;
  }

  // Half line (e.g., -0.5, -1.5)
  if (line % 0.5 === 0 && line % 1 !== 0) {
    return adjusted > 0 ? 1.0 : 0.0;
  }

  // Quarter line (e.g., -0.25, -0.75, -1.25)
  // Split into two half-bets on the surrounding lines
  const lower = Math.floor(line * 2) / 2;
  const upper = Math.ceil(line * 2) / 2;
  const resultLower = settleHandicap(goalDiff, lower);
  const resultUpper = settleHandicap(goalDiff, upper);
  return (resultLower + resultUpper) / 2;
}

/**
 * Calculate the probability that home/away covers a given AH line
 * using the Poisson score distribution.
 *
 * Returns probability from home team's perspective:
 * - homeCoverProb: P(home covers line from home perspective)
 * - awayCoverProb: P(away covers line from away perspective) = 1 - homeCoverProb (including pushes)
 */
export function calculateCoverProbability(
  scoreProbs: Map<string, number>,
  line: HandicapLine
): { homeCoverProb: number; awayCoverProb: number } {
  let homeCoverProb = 0;

  for (const [key, prob] of scoreProbs) {
    const [h, a] = key.split("-").map(Number);
    const goalDiff = h - a;
    const result = settleHandicap(goalDiff, line);
    homeCoverProb += prob * result;
  }

  // For the away side: away covers = 1 - home cover - push probability
  const awayCoverProb = 1 - homeCoverProb;

  return { homeCoverProb, awayCoverProb };
}

/**
 * Get Chinese-readable handicap label
 */
export function getHandicapLabel(line: HandicapLine): string {
  const absLine = Math.abs(line);
  const isHomeGive = line < 0;

  let ballLabel: string;
  if (absLine === 0) {
    ballLabel = "平手";
  } else if (absLine === 0.25) {
    ballLabel = "平手/半球";
  } else if (absLine === 0.5) {
    ballLabel = "半球";
  } else if (absLine === 0.75) {
    ballLabel = "半球/一球";
  } else if (absLine === 1.0) {
    ballLabel = "一球";
  } else if (absLine === 1.25) {
    ballLabel = "一球/球半";
  } else if (absLine === 1.5) {
    ballLabel = "球半";
  } else if (absLine === 1.75) {
    ballLabel = "球半/两球";
  } else if (absLine === 2.0) {
    ballLabel = "两球";
  } else if (absLine === 2.25) {
    ballLabel = "两球/两球半";
  } else if (absLine === 2.5) {
    ballLabel = "两球半";
  } else if (absLine === 2.75) {
    ballLabel = "两球半/三球";
  } else if (absLine === 3.0) {
    ballLabel = "三球";
  } else {
    ballLabel = `${absLine}球`;
  }

  return isHomeGive ? `主让${ballLabel}` : line > 0 ? `客让${ballLabel}` : ballLabel;
}

/**
 * Get English handicap label
 */
export function getHandicapLabelEn(line: HandicapLine): string {
  if (line === 0) return "PK (0)";
  const absLine = Math.abs(line);
  let label: string;
  if (absLine === 0.25) label = "0.25";
  else if (absLine === 0.5) label = "0.5";
  else if (absLine === 0.75) label = "0.75";
  else if (absLine === 1.0) label = "1";
  else if (absLine === 1.25) label = "1.25";
  else if (absLine === 1.5) label = "1.5";
  else if (absLine === 1.75) label = "1.75";
  else if (absLine === 2.0) label = "2";
  else if (absLine === 2.25) label = "2.25";
  else if (absLine === 2.5) label = "2.5";
  else label = absLine.toString();
  return line < 0 ? `-${label}` : `+${label}`;
}

/**
 * Find the handicap line with the highest expected value for a given cover probability.
 */
export function findBestLine(
  availableLines: { line: HandicapLine; homeOdds: number; awayOdds: number }[],
  homeCoverProb: number
): {
  bestHomeLine: { line: HandicapLine; ev: number; odds: number } | null;
  bestAwayLine: { line: HandicapLine; ev: number; odds: number } | null;
} {
  let bestHomeEV = -Infinity;
  let bestAwayEV = -Infinity;
  let bestHome: { line: HandicapLine; ev: number; odds: number } | null = null;
  let bestAway: { line: HandicapLine; ev: number; odds: number } | null = null;

  for (const item of availableLines) {
    const homeEV = homeCoverProb * item.homeOdds - 1;
    if (homeEV > bestHomeEV) {
      bestHomeEV = homeEV;
      bestHome = { line: item.line, ev: homeEV, odds: item.homeOdds };
    }

    const awayCoverProb = 1 - homeCoverProb;
    const awayEV = awayCoverProb * item.awayOdds - 1;
    if (awayEV > bestAwayEV) {
      bestAwayEV = awayEV;
      bestAway = { line: item.line, ev: awayEV, odds: item.awayOdds };
    }
  }

  return { bestHomeLine: bestHome, bestAwayLine: bestAway };
}

/** Standard AH lines available in the market */
export const STANDARD_AH_LINES: HandicapLine[] = [
  -2.5, -2.25, -2.0, -1.75, -1.5, -1.25, -1.0, -0.75, -0.5, -0.25,
  0,
  0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0, 2.25, 2.5,
];
