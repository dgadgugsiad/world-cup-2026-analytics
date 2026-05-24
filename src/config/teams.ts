export interface TeamStaticData {
  code: string;
  name: string;
  nameZh: string;
  countryCode: string;
  confederation: "UEFA" | "CONMEBOL" | "CONCACAF" | "CAF" | "AFC" | "OFC";
  fifaRanking: number;
  eloRating: number;
  worldCupAppearances: number;
  bestResult: string;
  groupId: string;
}

export const teams: TeamStaticData[] = [
  // Group A
  { code: "MEX", name: "Mexico", nameZh: "墨西哥", countryCode: "mx", confederation: "CONCACAF", fifaRanking: 19, eloRating: 1850, worldCupAppearances: 18, bestResult: "Quarter-finals", groupId: "A" },
  { code: "RSA", name: "South Africa", nameZh: "南非", countryCode: "za", confederation: "CAF", fifaRanking: 58, eloRating: 1530, worldCupAppearances: 4, bestResult: "Group Stage", groupId: "A" },
  { code: "KOR", name: "South Korea", nameZh: "韩国", countryCode: "kr", confederation: "AFC", fifaRanking: 23, eloRating: 1780, worldCupAppearances: 12, bestResult: "Fourth place", groupId: "A" },
  { code: "CZE", name: "Czechia", nameZh: "捷克", countryCode: "cz", confederation: "UEFA", fifaRanking: 34, eloRating: 1710, worldCupAppearances: 9, bestResult: "Runner-up", groupId: "A" },
  // Group B
  { code: "CAN", name: "Canada", nameZh: "加拿大", countryCode: "ca", confederation: "CONCACAF", fifaRanking: 35, eloRating: 1720, worldCupAppearances: 3, bestResult: "Group Stage", groupId: "B" },
  { code: "BIH", name: "Bosnia & Herzegovina", nameZh: "波黑", countryCode: "ba", confederation: "UEFA", fifaRanking: 50, eloRating: 1570, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "B" },
  { code: "QAT", name: "Qatar", nameZh: "卡塔尔", countryCode: "qa", confederation: "AFC", fifaRanking: 48, eloRating: 1600, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "B" },
  { code: "SUI", name: "Switzerland", nameZh: "瑞士", countryCode: "ch", confederation: "UEFA", fifaRanking: 16, eloRating: 1830, worldCupAppearances: 13, bestResult: "Quarter-finals", groupId: "B" },
  // Group C
  { code: "BRA", name: "Brazil", nameZh: "巴西", countryCode: "br", confederation: "CONMEBOL", fifaRanking: 3, eloRating: 2090, worldCupAppearances: 22, bestResult: "Winner (5)", groupId: "C" },
  { code: "MAR", name: "Morocco", nameZh: "摩洛哥", countryCode: "ma", confederation: "CAF", fifaRanking: 14, eloRating: 1840, worldCupAppearances: 7, bestResult: "Fourth place", groupId: "C" },
  { code: "HAI", name: "Haiti", nameZh: "海地", countryCode: "ht", confederation: "CONCACAF", fifaRanking: 85, eloRating: 1430, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "C" },
  { code: "SCO", name: "Scotland", nameZh: "苏格兰", countryCode: "gb", confederation: "UEFA", fifaRanking: 42, eloRating: 1630, worldCupAppearances: 9, bestResult: "Group Stage", groupId: "C" },
  // Group D
  { code: "USA", name: "United States", nameZh: "美国", countryCode: "us", confederation: "CONCACAF", fifaRanking: 8, eloRating: 1880, worldCupAppearances: 12, bestResult: "Third place", groupId: "D" },
  { code: "PAR", name: "Paraguay", nameZh: "巴拉圭", countryCode: "py", confederation: "CONMEBOL", fifaRanking: 44, eloRating: 1690, worldCupAppearances: 9, bestResult: "Quarter-finals", groupId: "D" },
  { code: "AUS", name: "Australia", nameZh: "澳大利亚", countryCode: "au", confederation: "AFC", fifaRanking: 26, eloRating: 1700, worldCupAppearances: 7, bestResult: "Round of 16", groupId: "D" },
  { code: "TUR", name: "Turkiye", nameZh: "土耳其", countryCode: "tr", confederation: "UEFA", fifaRanking: 36, eloRating: 1720, worldCupAppearances: 3, bestResult: "Third place", groupId: "D" },
  // Group E
  { code: "GER", name: "Germany", nameZh: "德国", countryCode: "de", confederation: "UEFA", fifaRanking: 10, eloRating: 1960, worldCupAppearances: 21, bestResult: "Winner (4)", groupId: "E" },
  { code: "CUW", name: "Curacao", nameZh: "库拉索", countryCode: "cw", confederation: "CONCACAF", fifaRanking: 87, eloRating: 1400, worldCupAppearances: 1, bestResult: "Group Stage", groupId: "E" },
  { code: "CIV", name: "Ivory Coast", nameZh: "科特迪瓦", countryCode: "ci", confederation: "CAF", fifaRanking: 38, eloRating: 1620, worldCupAppearances: 5, bestResult: "Group Stage", groupId: "E" },
  { code: "ECU", name: "Ecuador", nameZh: "厄瓜多尔", countryCode: "ec", confederation: "CONMEBOL", fifaRanking: 36, eloRating: 1730, worldCupAppearances: 6, bestResult: "Round of 16", groupId: "E" },
  // Group F
  { code: "NED", name: "Netherlands", nameZh: "荷兰", countryCode: "nl", confederation: "UEFA", fifaRanking: 7, eloRating: 1980, worldCupAppearances: 12, bestResult: "Runner-up", groupId: "F" },
  { code: "JPN", name: "Japan", nameZh: "日本", countryCode: "jp", confederation: "AFC", fifaRanking: 15, eloRating: 1820, worldCupAppearances: 8, bestResult: "Round of 16", groupId: "F" },
  { code: "SWE", name: "Sweden", nameZh: "瑞典", countryCode: "se", confederation: "UEFA", fifaRanking: 27, eloRating: 1770, worldCupAppearances: 13, bestResult: "Runner-up", groupId: "F" },
  { code: "TUN", name: "Tunisia", nameZh: "突尼斯", countryCode: "tn", confederation: "CAF", fifaRanking: 31, eloRating: 1660, worldCupAppearances: 7, bestResult: "Group Stage", groupId: "F" },
  // Group G
  { code: "BEL", name: "Belgium", nameZh: "比利时", countryCode: "be", confederation: "UEFA", fifaRanking: 11, eloRating: 1950, worldCupAppearances: 15, bestResult: "Third place", groupId: "G" },
  { code: "EGY", name: "Egypt", nameZh: "埃及", countryCode: "eg", confederation: "CAF", fifaRanking: 33, eloRating: 1650, worldCupAppearances: 4, bestResult: "Round of 16", groupId: "G" },
  { code: "IRN", name: "Iran", nameZh: "伊朗", countryCode: "ir", confederation: "AFC", fifaRanking: 22, eloRating: 1750, worldCupAppearances: 7, bestResult: "Group Stage", groupId: "G" },
  { code: "NZL", name: "New Zealand", nameZh: "新西兰", countryCode: "nz", confederation: "OFC", fifaRanking: 89, eloRating: 1480, worldCupAppearances: 3, bestResult: "Group Stage", groupId: "G" },
  // Group H
  { code: "ESP", name: "Spain", nameZh: "西班牙", countryCode: "es", confederation: "UEFA", fifaRanking: 6, eloRating: 2040, worldCupAppearances: 17, bestResult: "Winner (1)", groupId: "H" },
  { code: "CPV", name: "Cape Verde", nameZh: "佛得角", countryCode: "cv", confederation: "CAF", fifaRanking: 62, eloRating: 1450, worldCupAppearances: 1, bestResult: "Group Stage", groupId: "H" },
  { code: "KSA", name: "Saudi Arabia", nameZh: "沙特阿拉伯", countryCode: "sa", confederation: "AFC", fifaRanking: 53, eloRating: 1580, worldCupAppearances: 7, bestResult: "Round of 16", groupId: "H" },
  { code: "URU", name: "Uruguay", nameZh: "乌拉圭", countryCode: "uy", confederation: "CONMEBOL", fifaRanking: 13, eloRating: 1880, worldCupAppearances: 15, bestResult: "Winner (2)", groupId: "H" },
  // Group I
  { code: "FRA", name: "France", nameZh: "法国", countryCode: "fr", confederation: "UEFA", fifaRanking: 2, eloRating: 2100, worldCupAppearances: 17, bestResult: "Winner (2)", groupId: "I" },
  { code: "SEN", name: "Senegal", nameZh: "塞内加尔", countryCode: "sn", confederation: "CAF", fifaRanking: 17, eloRating: 1800, worldCupAppearances: 4, bestResult: "Quarter-finals", groupId: "I" },
  { code: "IRQ", name: "Iraq", nameZh: "伊拉克", countryCode: "iq", confederation: "AFC", fifaRanking: 62, eloRating: 1510, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "I" },
  { code: "NOR", name: "Norway", nameZh: "挪威", countryCode: "no", confederation: "UEFA", fifaRanking: 37, eloRating: 1780, worldCupAppearances: 4, bestResult: "Round of 16", groupId: "I" },
  // Group J
  { code: "ARG", name: "Argentina", nameZh: "阿根廷", countryCode: "ar", confederation: "CONMEBOL", fifaRanking: 1, eloRating: 2120, worldCupAppearances: 19, bestResult: "Winner (3)", groupId: "J" },
  { code: "ALG", name: "Algeria", nameZh: "阿尔及利亚", countryCode: "dz", confederation: "CAF", fifaRanking: 34, eloRating: 1670, worldCupAppearances: 5, bestResult: "Round of 16", groupId: "J" },
  { code: "AUT", name: "Austria", nameZh: "奥地利", countryCode: "at", confederation: "UEFA", fifaRanking: 24, eloRating: 1790, worldCupAppearances: 8, bestResult: "Third place", groupId: "J" },
  { code: "JOR", name: "Jordan", nameZh: "约旦", countryCode: "jo", confederation: "AFC", fifaRanking: 68, eloRating: 1460, worldCupAppearances: 1, bestResult: "Group Stage", groupId: "J" },
  // Group K
  { code: "POR", name: "Portugal", nameZh: "葡萄牙", countryCode: "pt", confederation: "UEFA", fifaRanking: 5, eloRating: 2030, worldCupAppearances: 9, bestResult: "Third place", groupId: "K" },
  { code: "COD", name: "DR Congo", nameZh: "刚果(金)", countryCode: "cd", confederation: "CAF", fifaRanking: 57, eloRating: 1510, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "K" },
  { code: "UZB", name: "Uzbekistan", nameZh: "乌兹别克斯坦", countryCode: "uz", confederation: "AFC", fifaRanking: 65, eloRating: 1500, worldCupAppearances: 1, bestResult: "Group Stage", groupId: "K" },
  { code: "COL", name: "Colombia", nameZh: "哥伦比亚", countryCode: "co", confederation: "CONMEBOL", fifaRanking: 12, eloRating: 1860, worldCupAppearances: 7, bestResult: "Quarter-finals", groupId: "K" },
  // Group L
  { code: "ENG", name: "England", nameZh: "英格兰", countryCode: "gb", confederation: "UEFA", fifaRanking: 4, eloRating: 2050, worldCupAppearances: 17, bestResult: "Winner (1)", groupId: "L" },
  { code: "CRO", name: "Croatia", nameZh: "克罗地亚", countryCode: "hr", confederation: "UEFA", fifaRanking: 10, eloRating: 1900, worldCupAppearances: 7, bestResult: "Runner-up", groupId: "L" },
  { code: "GHA", name: "Ghana", nameZh: "加纳", countryCode: "gh", confederation: "CAF", fifaRanking: 59, eloRating: 1560, worldCupAppearances: 5, bestResult: "Quarter-finals", groupId: "L" },
  { code: "PAN", name: "Panama", nameZh: "巴拿马", countryCode: "pa", confederation: "CONCACAF", fifaRanking: 61, eloRating: 1480, worldCupAppearances: 2, bestResult: "Group Stage", groupId: "L" },
];

export function getTeamByCode(code: string): TeamStaticData | undefined {
  return teams.find((t) => t.code === code);
}

export function getTeamsByGroup(groupId: string): TeamStaticData[] {
  return teams.filter((t) => t.groupId === groupId);
}
