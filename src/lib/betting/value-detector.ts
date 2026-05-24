/**
 * Value Detector — Core engine for finding value betting opportunities
 *
 * Compares Poisson model probabilities with bookmaker-implied probabilities
 * across all Asian Handicap lines and bet types.
 */

import type { HandicapAnalysis, BookmakerOdds } from "@/types/betting";
import type { PoissonResult } from "@/lib/prediction/poisson";
import {
  calculateCoverProbability,
  getHandicapLabel,
  STANDARD_AH_LINES,
  type HandicapLine,
} from "./asian-handicap";
import { fairProbabilities } from "./odds-converter";
import { calculateKelly } from "./kelly";

const VALUE_THRESHOLD = 0.03; // 3% edge = "value"
const STRONG_VALUE_THRESHOLD = 0.08; // 8% edge = "strong value"

export function detectAHValue(
  poissonResult: PoissonResult,
  bookmakerOdds: BookmakerOdds
): HandicapAnalysis[] {
  const analyses: HandicapAnalysis[] = [];

  for (const ahOdds of bookmakerOdds.asianHandicaps) {
    const { line, homeOdds, awayOdds } = ahOdds;

    // Model cover probabilities
    const { homeCoverProb } = calculateCoverProbability(poissonResult.scoreProbabilities, line);
    const awayCoverProb = 1 - homeCoverProb;

    // Market implied probabilities (vig-adjusted)
    const [fairHome, fairAway] = fairProbabilities([homeOdds, awayOdds]);

    // Edge calculation
    const homeEdge = homeCoverProb - fairHome;
    const awayEdge = awayCoverProb - fairAway;

    // Determine which side has more edge
    let edge: number;
    let edgeSide: "home" | "away" | "none";
    let kellyFraction: number;

    if (homeEdge > awayEdge && homeEdge > 0) {
      edge = homeEdge;
      edgeSide = "home";
      kellyFraction = calculateKelly(homeCoverProb, homeOdds).fullKelly;
    } else if (awayEdge > 0) {
      edge = awayEdge;
      edgeSide = "away";
      kellyFraction = calculateKelly(awayCoverProb, awayOdds).fullKelly;
    } else {
      edge = 0;
      edgeSide = "none";
      kellyFraction = 0;
    }

    // Value level
    let valueLevel: HandicapAnalysis["valueLevel"];
    let recommendation: string;

    if (edge >= STRONG_VALUE_THRESHOLD) {
      valueLevel = "strong";
      recommendation =
        edgeSide === "home"
          ? `强烈建议主队 ${getHandicapLabel(line)} @${homeOdds}`
          : `强烈建议客队 ${getHandicapLabel(line)} @${awayOdds}`;
    } else if (edge >= VALUE_THRESHOLD) {
      valueLevel = "moderate";
      recommendation =
        edgeSide === "home"
          ? `可考虑主队 ${getHandicapLabel(line)} @${homeOdds}`
          : `可考虑客队 ${getHandicapLabel(line)} @${awayOdds}`;
    } else if (edge > 0) {
      valueLevel = "marginal";
      recommendation = "边缘优势，风险较高";
    } else {
      valueLevel = "none";
      recommendation = "无明显价值";
    }

    analyses.push({
      line,
      lineLabel: getHandicapLabel(line),
      homeCoverProb,
      awayCoverProb,
      homeImpliedProb: fairHome,
      awayImpliedProb: fairAway,
      homeOdds,
      awayOdds,
      edge,
      edgeSide,
      kellyFraction,
      valueLevel,
      recommendation,
    });
  }

  // Sort by absolute edge descending
  return analyses.sort((a, b) => Math.abs(b.edge) - Math.abs(a.edge));
}

/**
 * Detect value across a union of bookmakers (consensus analysis).
 * Uses the best available odds for each line.
 */
export function detectBestAHValue(
  poissonResult: PoissonResult,
  bookmakerOddsList: BookmakerOdds[]
): HandicapAnalysis[] {
  // For each line, pick the best home odds and best away odds
  const bestByLine = new Map<
    HandicapLine,
    { homeOdds: number; awayOdds: number; homeBookmaker: string; awayBookmaker: string }
  >();

  for (const bm of bookmakerOddsList) {
    for (const ah of bm.asianHandicaps) {
      const existing = bestByLine.get(ah.line);
      if (!existing || ah.homeOdds > existing.homeOdds || ah.awayOdds > existing.awayOdds) {
        bestByLine.set(ah.line, {
          homeOdds: existing ? Math.max(existing.homeOdds, ah.homeOdds) : ah.homeOdds,
          awayOdds: existing ? Math.max(existing.awayOdds, ah.awayOdds) : ah.awayOdds,
          homeBookmaker: ah.homeOdds > (existing?.homeOdds ?? 0) ? ah.bookmaker : existing?.homeBookmaker ?? ah.bookmaker,
          awayBookmaker: ah.awayOdds > (existing?.awayOdds ?? 0) ? ah.bookmaker : existing?.awayBookmaker ?? ah.bookmaker,
        });
      }
    }
  }

  const bestBookmakerOdds: BookmakerOdds = {
    bookmaker: "Best Available",
    odds1x2: { home: 0, draw: 0, away: 0 },
    asianHandicaps: [],
    overUnder: [],
    btts: { yes: 0, no: 0 },
    handicap1x2: [],
    halfFullTime: [],
    correctScore: [],
    totalGoals: [],
    timestamp: new Date().toISOString(),
  };

  for (const [line, odds] of bestByLine) {
    bestBookmakerOdds.asianHandicaps.push({
      line,
      homeOdds: odds.homeOdds,
      awayOdds: odds.awayOdds,
      bookmaker: `${odds.homeBookmaker}/${odds.awayBookmaker}`,
      timestamp: new Date().toISOString(),
    });
  }

  return detectAHValue(poissonResult, bestBookmakerOdds);
}
