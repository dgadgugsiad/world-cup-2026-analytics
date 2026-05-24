import type { Match } from "./match";
import type { Team } from "./team";

export interface Prediction {
  id: string;
  match_id: string;
  home_win_prob: number;
  draw_prob: number;
  away_win_prob: number;
  predicted_home_score: number;
  predicted_away_score: number;
  over_25_prob: number;
  btts_prob: number;
  confidence: number;
  key_factors: KeyFactor[];
  most_likely_scores: ScoreProbability[];
  monte_carlo_data: MonteCarloResult | null;
  ai_insight: string | null;
  created_at: string;
  updated_at: string;

  // Joined
  match?: Match;
}

export interface KeyFactor {
  factor: string;
  impact: "positive" | "negative" | "neutral";
  description: string;
}

export interface ScoreProbability {
  home: number;
  away: number;
  probability: number;
}

export interface MonteCarloResult {
  simulations: number;
  home_wins: number;
  draws: number;
  away_wins: number;
  avg_home_goals: number;
  avg_away_goals: number;
}

export interface EloRating {
  team_id: string;
  rating: number;
  date: string;
  change: number;
}

export interface TeamStrength {
  attack: number;
  defense: number;
  midfield: number;
  form: number;
  home_advantage: number;
}
