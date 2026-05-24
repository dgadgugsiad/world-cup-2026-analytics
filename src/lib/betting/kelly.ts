/**
 * Kelly Criterion Calculator
 *
 * kelly_fraction = (p * b - (1-p)) / b
 * where p = win probability, b = decimal_odds - 1
 */

export interface KellyResult {
  fullKelly: number;
  halfKelly: number;
  quarterKelly: number;
  conservativeKelly: number;
  recommendation: "strong_value" | "moderate_value" | "marginal" | "no_bet" | "invalid";
  description: string;
  descriptionZh: string;
}

/**
 * Calculate Kelly fraction for a given probability and decimal odds.
 *
 * @param prob - Model-estimated probability of winning (0-1)
 * @param odds - Decimal odds offered by bookmaker
 * @returns Kelly fractions at various risk levels
 */
export function calculateKelly(prob: number, odds: number): KellyResult {
  if (odds <= 1 || prob <= 0) {
    return {
      fullKelly: 0,
      halfKelly: 0,
      quarterKelly: 0,
      conservativeKelly: 0,
      recommendation: "no_bet",
      description: "No edge — skip this bet",
      descriptionZh: "无优势 — 建议不投注",
    };
  }

  const b = odds - 1;
  const q = 1 - prob;
  const fullKelly = (prob * b - q) / b;

  // Risk-adjusted fractions
  const halfKelly = fullKelly * 0.5;
  const quarterKelly = fullKelly * 0.25;
  const conservativeKelly = fullKelly * 0.125;

  let recommendation: KellyResult["recommendation"];
  let description: string;
  let descriptionZh: string;

  if (fullKelly <= 0) {
    recommendation = "no_bet";
    description = "No edge — skip this bet";
    descriptionZh = "无优势 — 建议不投注";
  } else if (fullKelly >= 0.2) {
    recommendation = "strong_value";
    description = "Strong value — significant edge detected";
    descriptionZh = "高价值 — 检测到显著优势";
  } else if (fullKelly >= 0.08) {
    recommendation = "moderate_value";
    description = "Moderate value — reasonable edge";
    descriptionZh = "中等价值 — 有一定优势";
  } else if (fullKelly >= 0.02) {
    recommendation = "marginal";
    description = "Marginal edge — small advantage";
    descriptionZh = "边缘优势 — 小幅优势";
  } else {
    recommendation = "no_bet";
    description = "Insufficient edge";
    descriptionZh = "优势不足";
  }

  return {
    fullKelly: Math.max(0, fullKelly),
    halfKelly: Math.max(0, halfKelly),
    quarterKelly: Math.max(0, quarterKelly),
    conservativeKelly: Math.max(0, conservativeKelly),
    recommendation,
    description,
    descriptionZh,
  };
}

/**
 * Batch-calculate Kelly for an array of betting opportunities.
 */
export function findBestKelly(
  opportunities: { prob: number; odds: number; label: string }[]
): { label: string; kelly: KellyResult; prob: number; odds: number }[] {
  return opportunities
    .map((opp) => ({
      ...opp,
      kelly: calculateKelly(opp.prob, opp.odds),
    }))
    .filter((r) => r.kelly.recommendation !== "no_bet")
    .sort((a, b) => b.kelly.fullKelly - a.kelly.fullKelly);
}
