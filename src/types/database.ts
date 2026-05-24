export interface UserFavorite {
  id: string;
  user_id: string;
  type: "match" | "team" | "player";
  target_id: string;
  created_at: string;
}

export interface UserNotification {
  id: string;
  user_id: string;
  match_id: string;
  event_types: string[];
  enabled: boolean;
}
