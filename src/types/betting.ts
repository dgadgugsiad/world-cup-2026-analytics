/** Asian Handicap & Betting Types */

export type HandicapLine = number;

export interface AsianHandicapOdds {
  line: HandicapLine;
  homeOdds: number;
  awayOdds: number;
  bookmaker: string;
  timestamp: string;
}

export interface HandicapAnalysis {
  line: HandicapLine;
  lineLabel: string;
  homeCoverProb: number;
  awayCoverProb: number;
  homeImpliedProb: number;
  awayImpliedProb: number;
  homeOdds: number;
  awayOdds: number;
  edge: number;
  edgeSide: "home" | "away" | "none";
  kellyFraction: number;
  valueLevel: "strong" | "moderate" | "marginal" | "none";
  recommendation: string;
}

export interface Handicap1x2Odds {
  line: number;
  home: number;
  draw: number;
  away: number;
  bookmaker: string;
  timestamp: string;
}

export interface HalfFullTimeOdds {
  half: "H" | "D" | "A";
  full: "H" | "D" | "A";
  odds: number;
}

export interface CorrectScoreOdds {
  home: number;
  away: number;
  odds: number;
}

export interface TotalGoalsOdds {
  goals: number;
  odds: number;
}

export interface BookmakerOdds {
  bookmaker: string;
  odds1x2: { home: number; draw: number; away: number };
  asianHandicaps: AsianHandicapOdds[];
  overUnder: { line: number; over: number; under: number }[];
  btts: { yes: number; no: number };
  handicap1x2: Handicap1x2Odds[];
  halfFullTime: HalfFullTimeOdds[];
  correctScore: CorrectScoreOdds[];
  totalGoals: TotalGoalsOdds[];
  timestamp: string;
}

export type MarketType =
  | "1x2"
  | "asian_handicap"
  | "over_under"
  | "btts"
  | "handicap_1x2"
  | "half_full_time"
  | "correct_score"
  | "total_goals";

export interface CoverRateRecord {
  line: HandicapLine;
  coverRate: number;
  totalMatches: number;
}

export interface HandicapHistory {
  teamCode: string;
  teamName: string;
  records: CoverRateRecord[];
}

export interface OddsMovement {
  timestamp: string;
  homeOdds: number;
  awayOdds: number;
  line: HandicapLine;
}
