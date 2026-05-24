/**
 * Poisson Distribution Model for Football Match Score Prediction
 *
 * λ_home = league_avg * attack_strength_home * defense_strength_away * home_advantage
 * λ_away = league_avg * attack_strength_away * defense_strength_home
 */

export interface PoissonInput {
  teamAAttack: number;
  teamADefense: number;
  teamBAttack: number;
  teamBDefense: number;
  leagueAvgGoals: number;
  homeAdvantage: number;
}

export interface PoissonResult {
  scoreProbabilities: Map<string, number>;
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  over25Prob: number;
  bttsProb: number;
  predictedHomeScore: number;
  predictedAwayScore: number;
  mostLikelyScores: { home: number; away: number; probability: number }[];
}

function factorial(n: number): number {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function poissonPmf(lambda: number, k: number): number {
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
}

export function calculatePoissonPrediction(input: PoissonInput): PoissonResult {
  const { teamAAttack, teamADefense, teamBAttack, teamBDefense, leagueAvgGoals, homeAdvantage } = input;

  const lambdaHome = leagueAvgGoals * teamAAttack * teamBDefense * homeAdvantage;
  const lambdaAway = leagueAvgGoals * teamBAttack * teamADefense;

  const maxGoals = 10;
  const scoreProbabilities = new Map<string, number>();
  const scoreList: { home: number; away: number; probability: number }[] = [];

  let homeWinProb = 0;
  let drawProb = 0;
  let awayWinProb = 0;
  let over25Prob = 0;
  let bttsProb = 0;

  for (let h = 0; h <= maxGoals; h++) {
    for (let a = 0; a <= maxGoals; a++) {
      const prob = poissonPmf(lambdaHome, h) * poissonPmf(lambdaAway, a);
      const key = `${h}-${a}`;
      scoreProbabilities.set(key, prob);
      scoreList.push({ home: h, away: a, probability: prob });

      if (h > a) homeWinProb += prob;
      else if (h === a) drawProb += prob;
      else awayWinProb += prob;

      if (h + a > 2.5) over25Prob += prob;
      if (h > 0 && a > 0) bttsProb += prob;
    }
  }

  scoreList.sort((a, b) => b.probability - a.probability);

  const predictedHomeScore = lambdaHome;
  const predictedAwayScore = lambdaAway;

  return {
    scoreProbabilities,
    homeWinProb,
    drawProb,
    awayWinProb,
    over25Prob,
    bttsProb,
    predictedHomeScore,
    predictedAwayScore,
    mostLikelyScores: scoreList.slice(0, 10),
  };
}

export function goalProbability(lambda: number, goals: number): number {
  return poissonPmf(lambda, goals);
}
