/**
 * Odds Converter & Probability Utilities
 *
 * Convert between decimal odds and implied probabilities,
 * remove bookmaker vig (overround), and utility functions.
 */

/**
 * Convert decimal odds to implied probability
 */
export function decimalToImpliedProb(odds: number): number {
  if (odds <= 1) return 0;
  return 1 / odds;
}

/**
 * Convert probability to fair decimal odds
 */
export function probToDecimal(prob: number): number {
  if (prob <= 0) return Infinity;
  return 1 / prob;
}

/**
 * Remove vigorish (overround) from a set of probabilities.
 * Normalizes so that all probabilities sum to 1.
 */
export function removeVig(probs: number[]): number[] {
  const total = probs.reduce((sum, p) => sum + p, 0);
  if (total <= 0) return probs;
  return probs.map((p) => p / total);
}

/**
 * Given both sides' decimal odds, return fair (vig-free) implied probabilities.
 * Works for Asian Handicap (2-way) and 1X2 (3-way).
 */
export function fairProbabilities(odds: number[]): number[] {
  const implieds = odds.map(decimalToImpliedProb);
  return removeVig(implieds);
}

/**
 * Calculate the bookmaker's overround (vig margin) as a percentage
 */
export function overround(odds: number[]): number {
  const total = odds.reduce((sum, o) => sum + decimalToImpliedProb(o), 0);
  return (total - 1) * 100;
}

/**
 * Convert American odds to decimal
 */
export function americanToDecimal(american: number): number {
  if (american > 0) return 1 + american / 100;
  return 1 - 100 / american;
}

/**
 * Convert decimal odds to American
 */
export function decimalToAmerican(decimal: number): number {
  if (decimal >= 2) return Math.round((decimal - 1) * 100);
  return Math.round(-100 / (decimal - 1));
}

/**
 * Convert HK odds to decimal
 */
export function hkToDecimal(hk: number): number {
  return hk + 1;
}

/**
 * Convert decimal odds to HK
 */
export function decimalToHK(decimal: number): number {
  return decimal - 1;
}

/**
 * Get the handicap line as a goal spread for display
 */
export function asianLineToGoalDiff(line: number): string {
  if (line === 0) return "0";
  return line < 0 ? `${Math.abs(line)}` : `+${line}`;
}

/**
 * Determine if odds represent "high water" (高水), "low water" (低水), or "mid water" (平水)
 * In Asian bookmaking, "water" refers to the odds level.
 */
export function waterLevel(odds: number): { level: "高水" | "中水" | "低水"; levelEn: "High" | "Mid" | "Low"; color: string } {
  if (odds >= 2.00) return { level: "高水", levelEn: "High", color: "#ef4444" };
  if (odds >= 1.85) return { level: "中水", levelEn: "Mid", color: "#f59e0b" };
  return { level: "低水", levelEn: "Low", color: "#10b981" };
}
