import type { BookmakerOdds, Handicap1x2Odds, HalfFullTimeOdds, CorrectScoreOdds, TotalGoalsOdds } from "@/types/betting";

const NOW = new Date().toISOString();

function xtra(bm: string, strength: "strong" | "moderate" = "strong") {
  const m = bm === "Pinnacle" ? 1.02 : bm === "竞彩官方" ? 0.94 : bm === "澳门" ? 0.96 : 1.0;
  const adj = strength === "moderate" ? 1.08 : 1.0; // closer match = higher odds

  const handicap1x2: Handicap1x2Odds[] = [
    { line: -2, home: +(3.20 * m * adj).toFixed(2), draw: +(3.60 * m * adj).toFixed(2), away: +(1.90 * m / adj).toFixed(2), bookmaker: bm, timestamp: NOW },
    { line: -1, home: +(1.72 * m * adj).toFixed(2), draw: +(3.50 * m * adj).toFixed(2), away: +(4.20 * m / adj).toFixed(2), bookmaker: bm, timestamp: NOW },
    { line: +1, home: +(1.08 * m / adj).toFixed(2), draw: +(7.50 * m).toFixed(2), away: +(18.0 * m * adj).toFixed(2), bookmaker: bm, timestamp: NOW },
  ];

  const halfFullTime: HalfFullTimeOdds[] = [
    { half: "H", full: "H", odds: +(2.10 * m * adj).toFixed(2) },
    { half: "H", full: "D", odds: +(4.80 * m * adj).toFixed(2) },
    { half: "H", full: "A", odds: +(34.0 * m * adj).toFixed(2) },
    { half: "D", full: "H", odds: +(4.40 * m * adj).toFixed(2) },
    { half: "D", full: "D", odds: +(5.00 * m).toFixed(2) },
    { half: "D", full: "A", odds: +(6.50 * m / adj).toFixed(2) },
    { half: "A", full: "H", odds: +(21.0 * m).toFixed(2) },
    { half: "A", full: "D", odds: +(9.00 * m).toFixed(2) },
    { half: "A", full: "A", odds: +(13.0 * m * adj).toFixed(2) },
  ];

  const correctScore: CorrectScoreOdds[] = [
    { home: 1, away: 0, odds: +(5.50 * m * adj).toFixed(2) },
    { home: 2, away: 0, odds: +(5.00 * m * adj).toFixed(2) },
    { home: 2, away: 1, odds: +(7.00 * m * adj).toFixed(2) },
    { home: 3, away: 0, odds: +(9.00 * m * adj).toFixed(2) },
    { home: 3, away: 1, odds: +(12.0 * m * adj).toFixed(2) },
    { home: 3, away: 2, odds: +(23.0 * m).toFixed(2) },
    { home: 0, away: 0, odds: +(11.0 * m).toFixed(2) },
    { home: 1, away: 1, odds: +(7.50 * m).toFixed(2) },
    { home: 2, away: 2, odds: +(19.0 * m).toFixed(2) },
    { home: 0, away: 1, odds: +(13.0 * m / adj).toFixed(2) },
    { home: 0, away: 2, odds: +(26.0 * m / adj).toFixed(2) },
    { home: 1, away: 2, odds: +(19.0 * m / adj).toFixed(2) },
  ];

  const totalGoals: TotalGoalsOdds[] = [
    { goals: 0, odds: +(11.0 * m).toFixed(2) },
    { goals: 1, odds: +(5.00 * m).toFixed(2) },
    { goals: 2, odds: +(3.60 * m).toFixed(2) },
    { goals: 3, odds: +(3.75 * m).toFixed(2) },
    { goals: 4, odds: +(5.50 * m).toFixed(2) },
    { goals: 5, odds: +(9.00 * m).toFixed(2) },
    { goals: 6, odds: +(17.0 * m).toFixed(2) },
    { goals: 7, odds: +(29.0 * m).toFixed(2) },
  ];

  return { handicap1x2, halfFullTime, correctScore, totalGoals };
}

export const BOOKMAKER_NAMES = ["Bet365", "Pinnacle", "澳门", "皇冠", "竞彩官方"] as const;

export const mockOdds_FAVORITE_UNDERDOG: BookmakerOdds[] = [
  {
    bookmaker: "Bet365", odds1x2: { home: 1.44, draw: 4.33, away: 7.50 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.82, awayOdds: 2.08, bookmaker: "Bet365", timestamp: NOW },
      { line: -1.25, homeOdds: 2.05, awayOdds: 1.85, bookmaker: "Bet365", timestamp: NOW },
      { line: -1.5, homeOdds: 2.30, awayOdds: 1.67, bookmaker: "Bet365", timestamp: NOW },
      { line: -0.75, homeOdds: 1.60, awayOdds: 2.40, bookmaker: "Bet365", timestamp: NOW },
      { line: -0.5, homeOdds: 1.45, awayOdds: 2.75, bookmaker: "Bet365", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 2.00, under: 1.85 }, { line: 3.0, over: 2.40, under: 1.58 }],
    btts: { yes: 2.10, no: 1.72 }, ...xtra("Bet365"), timestamp: NOW,
  },
  {
    bookmaker: "Pinnacle", odds1x2: { home: 1.47, draw: 4.42, away: 7.80 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.84, awayOdds: 2.10, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -1.25, homeOdds: 2.08, awayOdds: 1.87, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -1.5, homeOdds: 2.33, awayOdds: 1.69, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -0.75, homeOdds: 1.63, awayOdds: 2.44, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -0.5, homeOdds: 1.47, awayOdds: 2.80, bookmaker: "Pinnacle", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 2.03, under: 1.87 }, { line: 3.0, over: 2.44, under: 1.60 }],
    btts: { yes: 2.14, no: 1.74 }, ...xtra("Pinnacle"), timestamp: NOW,
  },
  {
    bookmaker: "澳门", odds1x2: { home: 1.42, draw: 4.20, away: 7.00 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.80, awayOdds: 2.05, bookmaker: "澳门", timestamp: NOW },
      { line: -1.25, homeOdds: 2.02, awayOdds: 1.83, bookmaker: "澳门", timestamp: NOW },
      { line: -1.5, homeOdds: 2.25, awayOdds: 1.65, bookmaker: "澳门", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.95, under: 1.80 }],
    btts: { yes: 2.05, no: 1.68 }, ...xtra("澳门"), timestamp: NOW,
  },
  {
    bookmaker: "皇冠", odds1x2: { home: 1.45, draw: 4.35, away: 7.60 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.83, awayOdds: 2.07, bookmaker: "皇冠", timestamp: NOW },
      { line: -1.25, homeOdds: 2.06, awayOdds: 1.84, bookmaker: "皇冠", timestamp: NOW },
      { line: -1.5, homeOdds: 2.32, awayOdds: 1.66, bookmaker: "皇冠", timestamp: NOW },
      { line: -0.5, homeOdds: 1.46, awayOdds: 2.70, bookmaker: "皇冠", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 2.02, under: 1.84 }, { line: 3.0, over: 2.42, under: 1.56 }],
    btts: { yes: 2.12, no: 1.70 }, ...xtra("皇冠"), timestamp: NOW,
  },
  {
    bookmaker: "竞彩官方", odds1x2: { home: 1.38, draw: 4.10, away: 6.80 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.76, awayOdds: 2.02, bookmaker: "竞彩官方", timestamp: NOW },
      { line: -1.5, homeOdds: 2.18, awayOdds: 1.62, bookmaker: "竞彩官方", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.92, under: 1.78 }],
    btts: { yes: 2.00, no: 1.65 }, ...xtra("竞彩官方"), timestamp: NOW,
  },
];

export const mockOdds_BRA_CRO: BookmakerOdds[] = [
  {
    bookmaker: "Bet365", odds1x2: { home: 1.53, draw: 4.00, away: 6.50 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.95, awayOdds: 1.95, bookmaker: "Bet365", timestamp: NOW },
      { line: -1.25, homeOdds: 2.20, awayOdds: 1.72, bookmaker: "Bet365", timestamp: NOW },
      { line: -0.75, homeOdds: 1.72, awayOdds: 2.20, bookmaker: "Bet365", timestamp: NOW },
      { line: -0.5, homeOdds: 1.55, awayOdds: 2.50, bookmaker: "Bet365", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.90, under: 1.95 }, { line: 2.0, over: 1.60, under: 2.30 }],
    btts: { yes: 1.85, no: 1.95 }, ...xtra("Bet365", "moderate"), timestamp: NOW,
  },
  {
    bookmaker: "Pinnacle", odds1x2: { home: 1.56, draw: 4.10, away: 6.80 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.98, awayOdds: 1.98, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -1.25, homeOdds: 2.23, awayOdds: 1.75, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -0.75, homeOdds: 1.75, awayOdds: 2.25, bookmaker: "Pinnacle", timestamp: NOW },
      { line: -0.5, homeOdds: 1.58, awayOdds: 2.55, bookmaker: "Pinnacle", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.93, under: 1.98 }],
    btts: { yes: 1.88, no: 1.98 }, ...xtra("Pinnacle", "moderate"), timestamp: NOW,
  },
  {
    bookmaker: "澳门", odds1x2: { home: 1.50, draw: 3.95, away: 6.20 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.92, awayOdds: 1.92, bookmaker: "澳门", timestamp: NOW },
      { line: -0.75, homeOdds: 1.70, awayOdds: 2.15, bookmaker: "澳门", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.85, under: 1.90 }],
    btts: { yes: 1.82, no: 1.88 }, ...xtra("澳门", "moderate"), timestamp: NOW,
  },
  {
    bookmaker: "皇冠", odds1x2: { home: 1.54, draw: 4.05, away: 6.60 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.96, awayOdds: 1.94, bookmaker: "皇冠", timestamp: NOW },
      { line: -1.25, homeOdds: 2.22, awayOdds: 1.73, bookmaker: "皇冠", timestamp: NOW },
      { line: -0.5, homeOdds: 1.56, awayOdds: 2.48, bookmaker: "皇冠", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.92, under: 1.93 }],
    btts: { yes: 1.86, no: 1.94 }, ...xtra("皇冠", "moderate"), timestamp: NOW,
  },
  {
    bookmaker: "竞彩官方", odds1x2: { home: 1.46, draw: 3.90, away: 5.80 },
    asianHandicaps: [
      { line: -1.0, homeOdds: 1.88, awayOdds: 1.90, bookmaker: "竞彩官方", timestamp: NOW },
    ],
    overUnder: [{ line: 2.5, over: 1.82, under: 1.88 }],
    btts: { yes: 1.80, no: 1.85 }, ...xtra("竞彩官方", "moderate"), timestamp: NOW,
  },
];

export function getMockOdds(homeCode: string, awayCode: string): BookmakerOdds[] {
  const key = `${homeCode}_${awayCode}`;
  switch (key) {
    case "BRA_MAR":
    case "ENG_CRO":
      return mockOdds_BRA_CRO;
    case "MEX_RSA":
    case "FRA_SEN":
    default:
      return mockOdds_FAVORITE_UNDERDOG;
  }
}
