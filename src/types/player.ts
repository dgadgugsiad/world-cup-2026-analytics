export interface Player {
  id: string;
  external_id: number | null;
  team_id: string;
  name: string;
  name_zh: string | null;
  number: number | null;
  position: "GK" | "DEF" | "MID" | "FWD";
  age: number | null;
  height: string | null;
  nationality: string | null;
  photo_url: string | null;
  created_at: string;

  // Stats
  stats?: PlayerStats;
}

export interface PlayerStats {
  id: string;
  player_id: string;
  appearances: number;
  goals: number;
  assists: number;
  yellow_cards: number;
  red_cards: number;
  minutes_played: number;
  xg: number | null;
  xa: number | null;
  pass_accuracy: number | null;
  tackles: number | null;
  interceptions: number | null;
  shots_on_target: number | null;
  dribbles_completed: number | null;
}
