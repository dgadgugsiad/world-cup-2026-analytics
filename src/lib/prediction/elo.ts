/**
 * Elo Rating System for International Football
 *
 * Standard Elo with K-factor adjustments based on match importance.
 * Used to convert Elo difference to win/draw/loss probabilities.
 */

export interface EloMatchResult {
  teamA: { id: string; rating: number };
  teamB: { id: string; rating: number };
  scoreA: number;
  scoreB: number;
  kFactor?: number;
}

export interface EloPrediction {
  winProbA: number;
  drawProb: number;
  winProbB: number;
  expectedScoreA: number;
  expectedScoreB: number;
}

const BASE_K = 32;
const GROUP_STAGE_K = 32;
const KNOCKOUT_K = 40;
const FINAL_K = 48;

export function getKFactor(round: string): number {
  switch (round) {
    case "final": return FINAL_K;
    case "semifinal": case "quarterfinal": case "round_of_16": return KNOCKOUT_K;
    default: return GROUP_STAGE_K;
  }
}

/**
 * Elo win probability formula adapted for football (accounts for draw)
 */
export function eloPrediction(ratingA: number, ratingB: number): EloPrediction {
  const diff = ratingA - ratingB;

  const expectedScoreA = 1 / (1 + Math.pow(10, -diff / 400));
  const expectedScoreB = 1 - expectedScoreA;

  // Weibull distribution approximation for draw probability
  const drawProb = 0.22 * Math.exp(-Math.pow(Math.abs(diff) / 200, 1.5));

  const remainingA = 1 - drawProb;
  const remainingB = 1 - drawProb;

  let winProbA: number;
  let winProbB: number;

  if (diff >= 0) {
    const dominanceRatio = diff / 400;
    winProbA = drawProb * dominanceRatio + remainingA * (1 - 1 / (1 + Math.exp(-diff / 150)));
    winProbB = 1 - winProbA - drawProb;
  } else {
    const dominanceRatio = -diff / 400;
    winProbB = drawProb * dominanceRatio + remainingB * (1 - 1 / (1 + Math.exp(diff / 150)));
    winProbA = 1 - winProbB - drawProb;
  }

  // Ensure no negative probabilities
  winProbA = Math.max(0, Math.min(1, winProbA));
  winProbB = Math.max(0, Math.min(1, winProbB));
  const totalP = winProbA + winProbB;
  if (totalP > 1) {
    winProbA /= totalP;
    winProbB /= totalP;
  }

  return { winProbA, drawProb: Math.max(0, 1 - winProbA - winProbB), winProbB, expectedScoreA, expectedScoreB };
}

/**
 * Calculate new Elo ratings after a match
 */
export function updateEloRatings(result: EloMatchResult): { newRatingA: number; newRatingB: number; changeA: number; changeB: number } {
  const { teamA, teamB, scoreA, scoreB } = result;
  const k = result.kFactor ?? BASE_K;

  const { expectedScoreA, expectedScoreB } = eloPrediction(teamA.rating, teamB.rating);

  let actualA: number;
  if (scoreA > scoreB) actualA = 1;
  else if (scoreA === scoreB) actualA = 0.5;
  else actualA = 0;

  const actualB = 1 - actualA;

  // Goal difference multiplier
  const goalDiff = Math.abs(scoreA - scoreB);
  let goalMultiplier = 1;
  if (goalDiff === 2) goalMultiplier = 1.5;
  else if (goalDiff === 3) goalMultiplier = 1.75;
  else if (goalDiff >= 4) goalMultiplier = 1.75 + (goalDiff - 3) * 0.25;

  const changeA = Math.round(k * goalMultiplier * (actualA - expectedScoreA));
  const changeB = Math.round(k * goalMultiplier * (actualB - expectedScoreB));

  return {
    newRatingA: teamA.rating + changeA,
    newRatingB: teamB.rating + changeB,
    changeA,
    changeB,
  };
}
