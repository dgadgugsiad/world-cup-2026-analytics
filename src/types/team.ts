import type { Player } from "./player";

export interface Team {
  id: string;
  external_id: number | null;
  name: string;
  name_zh: string | null;
  country_code: string;
  flag_url: string;
  fifa_ranking: number | null;
  elo_rating: number | null;
  group_id: string | null;
  confederation: string;
  coach: string | null;
  world_cup_appearances: number | null;
  best_result: string | null;
  created_at: string;
  updated_at: string;

  // Joined
  group?: Group;
  players?: Player[];
}

export interface Group {
  id: string;
  name: string;
  teams: string[];
}

export interface StandingsRow {
  id: string;
  group_id: string;
  team_id: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  goal_diff: number;
  points: number;
  form: string | null;
  position: number;
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  city_zh: string | null;
  country: string;
  capacity: number;
  image_url: string | null;
}
