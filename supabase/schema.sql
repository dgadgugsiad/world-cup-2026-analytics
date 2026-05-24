-- WorldCup 2026 Analytics Hub - Database Schema
-- Supabase PostgreSQL

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- GROUPS
-- ============================================================
CREATE TABLE groups (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- VENUES
-- ============================================================
CREATE TABLE venues (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  city_zh TEXT,
  country TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  host TEXT CHECK (host IN ('USA', 'Mexico', 'Canada')) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- TEAMS
-- ============================================================
CREATE TABLE teams (
  id TEXT PRIMARY KEY,
  external_id INTEGER,
  name TEXT NOT NULL,
  name_zh TEXT,
  country_code TEXT NOT NULL,
  flag_url TEXT,
  fifa_ranking INTEGER,
  elo_rating DECIMAL(10,2),
  group_id TEXT REFERENCES groups(id),
  confederation TEXT CHECK (confederation IN ('UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC')) NOT NULL,
  coach TEXT,
  world_cup_appearances INTEGER,
  best_result TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_teams_group ON teams(group_id);

-- ============================================================
-- PLAYERS
-- ============================================================
CREATE TABLE players (
  id TEXT PRIMARY KEY,
  external_id INTEGER,
  team_id TEXT REFERENCES teams(id) NOT NULL,
  name TEXT NOT NULL,
  name_zh TEXT,
  number INTEGER,
  position TEXT CHECK (position IN ('GK', 'DEF', 'MID', 'FWD')) NOT NULL,
  age INTEGER,
  height TEXT,
  nationality TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_players_team ON players(team_id);

-- ============================================================
-- PLAYER STATS
-- ============================================================
CREATE TABLE player_stats (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  player_id TEXT REFERENCES players(id) NOT NULL UNIQUE,
  appearances INTEGER DEFAULT 0,
  goals INTEGER DEFAULT 0,
  assists INTEGER DEFAULT 0,
  yellow_cards INTEGER DEFAULT 0,
  red_cards INTEGER DEFAULT 0,
  minutes_played INTEGER DEFAULT 0,
  xg DECIMAL(8,4),
  xa DECIMAL(8,4),
  pass_accuracy DECIMAL(5,2),
  tackles INTEGER DEFAULT 0,
  interceptions INTEGER DEFAULT 0,
  shots_on_target INTEGER DEFAULT 0,
  dribbles_completed INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- MATCHES
-- ============================================================
CREATE TABLE matches (
  id TEXT PRIMARY KEY,
  external_id INTEGER,
  group_id TEXT REFERENCES groups(id),
  home_team_id TEXT REFERENCES teams(id) NOT NULL,
  away_team_id TEXT REFERENCES teams(id) NOT NULL,
  home_score INTEGER,
  away_score INTEGER,
  home_penalty INTEGER,
  away_penalty INTEGER,
  status TEXT CHECK (status IN ('scheduled', 'live', 'finished', 'postponed', 'cancelled')) DEFAULT 'scheduled',
  period TEXT CHECK (period IN ('1H', 'HT', '2H', 'ET', 'PEN', 'FT')),
  minute INTEGER,
  date TIMESTAMPTZ NOT NULL,
  venue_id TEXT REFERENCES venues(id) NOT NULL,
  round TEXT NOT NULL DEFAULT 'group',
  attendance INTEGER,
  referee TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_matches_date ON matches(date);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_matches_group ON matches(group_id);

-- ============================================================
-- MATCH EVENTS
-- ============================================================
CREATE TABLE match_events (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id TEXT REFERENCES matches(id) NOT NULL,
  type TEXT CHECK (type IN ('goal', 'penalty_goal', 'own_goal', 'yellow_card', 'red_card', 'substitution', 'var')) NOT NULL,
  minute INTEGER NOT NULL,
  extra_minute INTEGER,
  team_id TEXT REFERENCES teams(id) NOT NULL,
  player_id TEXT REFERENCES players(id),
  player_name TEXT NOT NULL,
  assist_player_id TEXT REFERENCES players(id),
  assist_player_name TEXT,
  detail TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_events_match ON match_events(match_id);

-- ============================================================
-- MATCH STATS
-- ============================================================
CREATE TABLE match_stats (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id TEXT REFERENCES matches(id) NOT NULL UNIQUE,
  home_possession DECIMAL(5,2),
  away_possession DECIMAL(5,2),
  home_shots INTEGER,
  away_shots INTEGER,
  home_shots_on_target INTEGER,
  away_shots_on_target INTEGER,
  home_corners INTEGER,
  away_corners INTEGER,
  home_fouls INTEGER,
  away_fouls INTEGER,
  home_yellow_cards INTEGER,
  away_yellow_cards INTEGER,
  home_red_cards INTEGER,
  away_red_cards INTEGER,
  home_xg DECIMAL(8,4),
  away_xg DECIMAL(8,4),
  home_pass_accuracy DECIMAL(5,2),
  away_pass_accuracy DECIMAL(5,2),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- STANDINGS
-- ============================================================
CREATE TABLE standings (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id TEXT REFERENCES groups(id) NOT NULL,
  team_id TEXT REFERENCES teams(id) NOT NULL,
  played INTEGER DEFAULT 0,
  won INTEGER DEFAULT 0,
  drawn INTEGER DEFAULT 0,
  lost INTEGER DEFAULT 0,
  goals_for INTEGER DEFAULT 0,
  goals_against INTEGER DEFAULT 0,
  goal_diff INTEGER GENERATED ALWAYS AS (goals_for - goals_against) STORED,
  points INTEGER DEFAULT 0,
  form TEXT,
  position INTEGER DEFAULT 0,
  UNIQUE(group_id, team_id)
);

CREATE INDEX idx_standings_group ON standings(group_id);

-- ============================================================
-- ELO RATINGS
-- ============================================================
CREATE TABLE elo_ratings (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  team_id TEXT REFERENCES teams(id) NOT NULL,
  rating DECIMAL(10,2) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  change DECIMAL(6,2) DEFAULT 0,
  UNIQUE(team_id, date)
);

CREATE INDEX idx_elo_team ON elo_ratings(team_id, date);

-- ============================================================
-- PREDICTIONS
-- ============================================================
CREATE TABLE predictions (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id TEXT REFERENCES matches(id) NOT NULL UNIQUE,
  home_win_prob DECIMAL(6,4) NOT NULL,
  draw_prob DECIMAL(6,4) NOT NULL,
  away_win_prob DECIMAL(6,4) NOT NULL,
  predicted_home_score DECIMAL(6,4) NOT NULL,
  predicted_away_score DECIMAL(6,4) NOT NULL,
  over_25_prob DECIMAL(6,4),
  btts_prob DECIMAL(6,4),
  confidence DECIMAL(5,2) NOT NULL,
  key_factors JSONB DEFAULT '[]',
  most_likely_scores JSONB DEFAULT '[]',
  monte_carlo_data JSONB,
  ai_insight TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- USER FAVORITES
-- ============================================================
CREATE TABLE user_favorites (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  type TEXT CHECK (type IN ('match', 'team', 'player')) NOT NULL,
  target_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, type, target_id)
);

CREATE INDEX idx_favorites_user ON user_favorites(user_id);

-- ============================================================
-- USER NOTIFICATIONS
-- ============================================================
CREATE TABLE user_notifications (
  id TEXT PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  match_id TEXT REFERENCES matches(id),
  event_types TEXT[] DEFAULT '{}',
  enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- ENABLE REALTIME
-- ============================================================
ALTER PUBLICATION supabase_realtime ADD TABLE matches;
ALTER PUBLICATION supabase_realtime ADD TABLE match_events;
ALTER PUBLICATION supabase_realtime ADD TABLE match_stats;
ALTER PUBLICATION supabase_realtime ADD TABLE standings;

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE standings ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;

-- Public read access for match data
CREATE POLICY "Public read access for matches" ON matches FOR SELECT USING (true);
CREATE POLICY "Public read access for events" ON match_events FOR SELECT USING (true);
CREATE POLICY "Public read access for stats" ON match_stats FOR SELECT USING (true);
CREATE POLICY "Public read access for standings" ON standings FOR SELECT USING (true);
CREATE POLICY "Public read access for teams" ON teams FOR SELECT USING (true);
CREATE POLICY "Public read access for players" ON players FOR SELECT USING (true);
CREATE POLICY "Public read access for predictions" ON predictions FOR SELECT USING (true);

-- Authenticated user access for favorites/notifications
CREATE POLICY "Users manage own favorites" ON user_favorites
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own notifications" ON user_notifications
  FOR ALL USING (auth.uid() = user_id);

-- Service role can manage all data (for admin API)
CREATE POLICY "Service role manages matches" ON matches
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "Service role manages predictions" ON predictions
  FOR ALL USING (auth.role() = 'service_role');
