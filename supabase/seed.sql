-- WorldCup 2026 Analytics Hub - Seed Data
-- 48 Teams, 12 Groups, 16 Venues

-- ============================================================
-- GROUPS
-- ============================================================
INSERT INTO groups (id, name) VALUES
  ('A', 'Group A'), ('B', 'Group B'), ('C', 'Group C'), ('D', 'Group D'),
  ('E', 'Group E'), ('F', 'Group F'), ('G', 'Group G'), ('H', 'Group H'),
  ('I', 'Group I'), ('J', 'Group J'), ('K', 'Group K'), ('L', 'Group L');

-- ============================================================
-- VENUES
-- ============================================================
INSERT INTO venues (id, name, city, city_zh, country, capacity, host) VALUES
  ('metlife', 'MetLife Stadium', 'East Rutherford', '东卢瑟福', 'USA', 82500, 'USA'),
  ('sofi', 'SoFi Stadium', 'Los Angeles', '洛杉矶', 'USA', 70240, 'USA'),
  ('att', 'AT&T Stadium', 'Arlington', '阿灵顿', 'USA', 80000, 'USA'),
  ('arrowhead', 'Arrowhead Stadium', 'Kansas City', '堪萨斯城', 'USA', 76416, 'USA'),
  ('mercedes_benz', 'Mercedes-Benz Stadium', 'Atlanta', '亚特兰大', 'USA', 71000, 'USA'),
  ('nrg', 'NRG Stadium', 'Houston', '休斯顿', 'USA', 72220, 'USA'),
  ('lincoln', 'Lincoln Financial Field', 'Philadelphia', '费城', 'USA', 67594, 'USA'),
  ('lumen', 'Lumen Field', 'Seattle', '西雅图', 'USA', 68740, 'USA'),
  ('levis', 'Levi''s Stadium', 'Santa Clara', '圣克拉拉', 'USA', 68500, 'USA'),
  ('gillette', 'Gillette Stadium', 'Foxborough', '福克斯堡', 'USA', 65878, 'USA'),
  ('hard_rock', 'Hard Rock Stadium', 'Miami Gardens', '迈阿密花园', 'USA', 64767, 'USA'),
  ('azteca', 'Estadio Azteca', 'Mexico City', '墨西哥城', 'Mexico', 87523, 'Mexico'),
  ('bbva', 'Estadio BBVA', 'Monterrey', '蒙特雷', 'Mexico', 53500, 'Mexico'),
  ('akron', 'Estadio Akron', 'Guadalajara', '瓜达拉哈拉', 'Mexico', 48071, 'Mexico'),
  ('bmo', 'BMO Field', 'Toronto', '多伦多', 'Canada', 30000, 'Canada'),
  ('bc_place', 'BC Place', 'Vancouver', '温哥华', 'Canada', 54320, 'Canada');

-- ============================================================
-- TEAMS (48 teams, all 12 groups)
-- ============================================================
INSERT INTO teams (id, name, name_zh, country_code, fifa_ranking, elo_rating, group_id, confederation, world_cup_appearances, best_result) VALUES
  -- Group A
  ('MEX', 'Mexico', '墨西哥', 'mx', 19, 1850, 'A', 'CONCACAF', 18, 'Quarter-finals'),
  ('IRN', 'Iran', '伊朗', 'ir', 22, 1750, 'A', 'AFC', 7, 'Group Stage'),
  ('NED', 'Netherlands', '荷兰', 'nl', 7, 1980, 'A', 'UEFA', 12, 'Runner-up'),
  ('SEN', 'Senegal', '塞内加尔', 'sn', 17, 1800, 'A', 'CAF', 4, 'Quarter-finals'),
  -- Group B
  ('ARG', 'Argentina', '阿根廷', 'ar', 1, 2120, 'B', 'CONMEBOL', 19, 'Winner (3)'),
  ('UKR', 'Ukraine', '乌克兰', 'ua', 25, 1720, 'B', 'UEFA', 2, 'Quarter-finals'),
  ('KSA', 'Saudi Arabia', '沙特阿拉伯', 'sa', 53, 1580, 'B', 'AFC', 7, 'Round of 16'),
  ('AUS', 'Australia', '澳大利亚', 'au', 26, 1700, 'B', 'AFC', 7, 'Round of 16'),
  -- Group C
  ('FRA', 'France', '法国', 'fr', 2, 2100, 'C', 'UEFA', 17, 'Winner (2)'),
  ('NGA', 'Nigeria', '尼日利亚', 'ng', 30, 1680, 'C', 'CAF', 7, 'Round of 16'),
  ('PER', 'Peru', '秘鲁', 'pe', 32, 1750, 'C', 'CONMEBOL', 6, 'Quarter-finals'),
  ('JPN', 'Japan', '日本', 'jp', 15, 1820, 'C', 'AFC', 8, 'Round of 16'),
  -- Group D
  ('BRA', 'Brazil', '巴西', 'br', 3, 2090, 'D', 'CONMEBOL', 22, 'Winner (5)'),
  ('CRO', 'Croatia', '克罗地亚', 'hr', 10, 1900, 'D', 'UEFA', 7, 'Runner-up'),
  ('BFA', 'Burkina Faso', '布基纳法索', 'bf', 55, 1520, 'D', 'CAF', 1, 'Group Stage'),
  ('QAT', 'Qatar', '卡塔尔', 'qa', 48, 1600, 'D', 'AFC', 2, 'Group Stage'),
  -- Group E
  ('ENG', 'England', '英格兰', 'gb-eng', 4, 2050, 'E', 'UEFA', 17, 'Winner (1)'),
  ('EGY', 'Egypt', '埃及', 'eg', 33, 1650, 'E', 'CAF', 4, 'Round of 16'),
  ('KOR', 'South Korea', '韩国', 'kr', 23, 1780, 'E', 'AFC', 12, 'Fourth place'),
  ('CAN', 'Canada', '加拿大', 'ca', 35, 1720, 'E', 'CONCACAF', 3, 'Group Stage'),
  -- Group F
  ('ESP', 'Spain', '西班牙', 'es', 6, 2040, 'F', 'UEFA', 17, 'Winner (1)'),
  ('CHI', 'Chile', '智利', 'cl', 40, 1760, 'F', 'CONMEBOL', 10, 'Third place'),
  ('MLI', 'Mali', '马里', 'ml', 50, 1550, 'F', 'CAF', 1, 'Group Stage'),
  ('NZL', 'New Zealand', '新西兰', 'nz', 89, 1480, 'F', 'OFC', 3, 'Group Stage'),
  -- Group G
  ('GER', 'Germany', '德国', 'de', 11, 1960, 'G', 'UEFA', 21, 'Winner (4)'),
  ('MAR', 'Morocco', '摩洛哥', 'ma', 14, 1840, 'G', 'CAF', 7, 'Fourth place'),
  ('JAM', 'Jamaica', '牙买加', 'jm', 60, 1500, 'G', 'CONCACAF', 2, 'Group Stage'),
  ('UAE', 'United Arab Emirates', '阿联酋', 'ae', 67, 1490, 'G', 'AFC', 2, 'Group Stage'),
  -- Group H
  ('POR', 'Portugal', '葡萄牙', 'pt', 5, 2030, 'H', 'UEFA', 9, 'Third place'),
  ('COL', 'Colombia', '哥伦比亚', 'co', 12, 1860, 'H', 'CONMEBOL', 7, 'Quarter-finals'),
  ('CIV', 'Ivory Coast', '科特迪瓦', 'ci', 38, 1620, 'H', 'CAF', 4, 'Group Stage'),
  ('CHN', 'China', '中国', 'cn', 79, 1450, 'H', 'AFC', 2, 'Group Stage'),
  -- Group I
  ('ITA', 'Italy', '意大利', 'it', 9, 1950, 'I', 'UEFA', 19, 'Winner (4)'),
  ('URU', 'Uruguay', '乌拉圭', 'uy', 13, 1880, 'I', 'CONMEBOL', 15, 'Winner (2)'),
  ('TUN', 'Tunisia', '突尼斯', 'tn', 31, 1660, 'I', 'CAF', 7, 'Group Stage'),
  ('IRQ', 'Iraq', '伊拉克', 'iq', 62, 1510, 'I', 'AFC', 2, 'Group Stage'),
  -- Group J
  ('USA', 'United States', '美国', 'us', 8, 1880, 'J', 'CONCACAF', 12, 'Third place'),
  ('POL', 'Poland', '波兰', 'pl', 28, 1740, 'J', 'UEFA', 10, 'Third place'),
  ('RSA', 'South Africa', '南非', 'za', 58, 1530, 'J', 'CAF', 4, 'Group Stage'),
  ('UZB', 'Uzbekistan', '乌兹别克斯坦', 'uz', 65, 1500, 'J', 'AFC', 1, 'Group Stage'),
  -- Group K
  ('BEL', 'Belgium', '比利时', 'be', 3, 2000, 'K', 'UEFA', 15, 'Third place'),
  ('SRB', 'Serbia', '塞尔维亚', 'rs', 29, 1770, 'K', 'UEFA', 13, 'Fourth place'),
  ('ECU', 'Ecuador', '厄瓜多尔', 'ec', 36, 1730, 'K', 'CONMEBOL', 5, 'Round of 16'),
  ('NCL', 'New Caledonia', '新喀里多尼亚', 'nc', 150, 1350, 'K', 'OFC', 1, 'Group Stage'),
  -- Group L
  ('DEN', 'Denmark', '丹麦', 'dk', 18, 1870, 'L', 'UEFA', 7, 'Quarter-finals'),
  ('SUI', 'Switzerland', '瑞士', 'ch', 16, 1830, 'L', 'UEFA', 13, 'Quarter-finals'),
  ('NOR', 'Norway', '挪威', 'no', 43, 1780, 'L', 'UEFA', 4, 'Round of 16'),
  ('HON', 'Honduras', '洪都拉斯', 'hn', 76, 1470, 'L', 'CONCACAF', 4, 'Group Stage');

-- ============================================================
-- INITIAL STANDINGS (all zero)
-- ============================================================
INSERT INTO standings (group_id, team_id, position) VALUES
  ('A', 'MEX', 0), ('A', 'IRN', 0), ('A', 'NED', 0), ('A', 'SEN', 0),
  ('B', 'ARG', 0), ('B', 'UKR', 0), ('B', 'KSA', 0), ('B', 'AUS', 0),
  ('C', 'FRA', 0), ('C', 'NGA', 0), ('C', 'PER', 0), ('C', 'JPN', 0),
  ('D', 'BRA', 0), ('D', 'CRO', 0), ('D', 'BFA', 0), ('D', 'QAT', 0),
  ('E', 'ENG', 0), ('E', 'EGY', 0), ('E', 'KOR', 0), ('E', 'CAN', 0),
  ('F', 'ESP', 0), ('F', 'CHI', 0), ('F', 'MLI', 0), ('F', 'NZL', 0),
  ('G', 'GER', 0), ('G', 'MAR', 0), ('G', 'JAM', 0), ('G', 'UAE', 0),
  ('H', 'POR', 0), ('H', 'COL', 0), ('H', 'CIV', 0), ('H', 'CHN', 0),
  ('I', 'ITA', 0), ('I', 'URU', 0), ('I', 'TUN', 0), ('I', 'IRQ', 0),
  ('J', 'USA', 0), ('J', 'POL', 0), ('J', 'RSA', 0), ('J', 'UZB', 0),
  ('K', 'BEL', 0), ('K', 'SRB', 0), ('K', 'ECU', 0), ('K', 'NCL', 0),
  ('L', 'DEN', 0), ('L', 'SUI', 0), ('L', 'NOR', 0), ('L', 'HON', 0);

-- ============================================================
-- ELO RATINGS (initial baseline)
-- ============================================================
INSERT INTO elo_ratings (team_id, rating, date) VALUES
  ('ARG', 2120, '2026-05-01'), ('FRA', 2100, '2026-05-01'), ('BRA', 2090, '2026-05-01'),
  ('ENG', 2050, '2026-05-01'), ('ESP', 2040, '2026-05-01'), ('POR', 2030, '2026-05-01'),
  ('BEL', 2000, '2026-05-01'), ('NED', 1980, '2026-05-01'), ('GER', 1960, '2026-05-01'),
  ('ITA', 1950, '2026-05-01'), ('CRO', 1900, '2026-05-01'), ('URU', 1880, '2026-05-01'),
  ('USA', 1880, '2026-05-01'), ('DEN', 1870, '2026-05-01'), ('COL', 1860, '2026-05-01'),
  ('MEX', 1850, '2026-05-01'), ('MAR', 1840, '2026-05-01'), ('SUI', 1830, '2026-05-01'),
  ('JPN', 1820, '2026-05-01'), ('SEN', 1800, '2026-05-01'), ('NOR', 1780, '2026-05-01'),
  ('KOR', 1780, '2026-05-01'), ('SRB', 1770, '2026-05-01'), ('CHI', 1760, '2026-05-01'),
  ('IRN', 1750, '2026-05-01'), ('PER', 1750, '2026-05-01'), ('POL', 1740, '2026-05-01'),
  ('ECU', 1730, '2026-05-01'), ('UKR', 1720, '2026-05-01'), ('CAN', 1720, '2026-05-01'),
  ('AUS', 1700, '2026-05-01'), ('NGA', 1680, '2026-05-01'), ('TUN', 1660, '2026-05-01'),
  ('EGY', 1650, '2026-05-01'), ('CIV', 1620, '2026-05-01'), ('QAT', 1600, '2026-05-01'),
  ('KSA', 1580, '2026-05-01'), ('MLI', 1550, '2026-05-01'), ('RSA', 1530, '2026-05-01'),
  ('BFA', 1520, '2026-05-01'), ('IRQ', 1510, '2026-05-01'), ('JAM', 1500, '2026-05-01'),
  ('UZB', 1500, '2026-05-01'), ('UAE', 1490, '2026-05-01'), ('NZL', 1480, '2026-05-01'),
  ('HON', 1470, '2026-05-01'), ('CHN', 1450, '2026-05-01'), ('NCL', 1350, '2026-05-01');
