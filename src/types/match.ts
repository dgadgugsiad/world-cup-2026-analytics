import type { Team, Venue } from "./team";

export type MatchStatus = "scheduled" | "live" | "finished" | "postponed" | "cancelled";
export type MatchPeriod = "1H" | "HT" | "2H" | "ET" | "PEN" | "FT";

export interface Match {
  id: string;
  external_id: number | null;
  group_id: string | null;
  home_team_id: string;
  away_team_id: string;
  home_score: number | null;
  away_score: number | null;
  home_penalty: number | null;
  away_penalty: number | null;
  status: MatchStatus;
  period: MatchPeriod | null;
  minute: number | null;
  date: string;
  venue_id: string;
  round: string;
  attendance: number | null;
  referee: string | null;
  created_at: string;
  updated_at: string;

  // Joined fields
  home_team?: Team;
  away_team?: Team;
  venue?: Venue;
  events?: MatchEvent[];
  stats?: MatchStats;
}

export interface MatchEvent {
  id: string;
  match_id: string;
  type: "goal" | "penalty_goal" | "own_goal" | "yellow_card" | "red_card" | "substitution" | "var";
  minute: number;
  extra_minute: number | null;
  team_id: string;
  player_id: string | null;
  player_name: string;
  assist_player_id: string | null;
  assist_player_name: string | null;
  detail: string | null;
  created_at: string;
}

export interface MatchStats {
  id: string;
  match_id: string;
  home_possession: number | null;
  away_possession: number | null;
  home_shots: number | null;
  away_shots: number | null;
  home_shots_on_target: number | null;
  away_shots_on_target: number | null;
  home_corners: number | null;
  away_corners: number | null;
  home_fouls: number | null;
  away_fouls: number | null;
  home_yellow_cards: number | null;
  away_yellow_cards: number | null;
  home_red_cards: number | null;
  away_red_cards: number | null;
  home_xg: number | null;
  away_xg: number | null;
  home_pass_accuracy: number | null;
  away_pass_accuracy: number | null;
  updated_at: string;
}
