import { NextRequest, NextResponse } from "next/server";
import { getTeamByCode } from "@/config/teams";
import { calculatePoissonPrediction } from "@/lib/prediction/poisson";
import { eloPrediction } from "@/lib/prediction/elo";
import { detectAHValue, detectBestAHValue } from "@/lib/betting/value-detector";
import { getMockOdds } from "@/lib/betting/bookmaker-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const homeCode = searchParams.get("home") || "ARG";
  const awayCode = searchParams.get("away") || "RSA";

  const homeTeam = getTeamByCode(homeCode);
  const awayTeam = getTeamByCode(awayCode);

  if (!homeTeam || !awayTeam) {
    return NextResponse.json({ error: "Team not found" }, { status: 404 });
  }

  // Run prediction models
  const leagueAvgGoals = 2.6;
  const homeAdvantage = 1.15;
  const attackHome = homeTeam.eloRating / 1850;
  const defenseHome = Math.max(0.5, (1850 - homeTeam.eloRating * 0.3) / 1850);
  const attackAway = awayTeam.eloRating / 1850;
  const defenseAway = Math.max(0.5, (1850 - awayTeam.eloRating * 0.3) / 1850);

  const poisson = calculatePoissonPrediction({
    teamAAttack: attackHome,
    teamADefense: defenseHome,
    teamBAttack: attackAway,
    teamBDefense: defenseAway,
    leagueAvgGoals,
    homeAdvantage,
  });

  const elo = eloPrediction(homeTeam.eloRating, awayTeam.eloRating);

  // Get odds data (mock for now; swap with live API when available)
  const bookmakerOddsList = getMockOdds(homeCode, awayCode);

  // Run value detection on each bookmaker
  const ahAnalysisByBookmaker = bookmakerOddsList.map((bm) => ({
    bookmaker: bm.bookmaker,
    analyses: detectAHValue(poisson, bm),
  }));

  // Best-value consensus analysis
  const bestAHValue = detectBestAHValue(poisson, bookmakerOddsList);

  return NextResponse.json({
    match: {
      homeTeam: { code: homeTeam.code, name: homeTeam.name, elo: homeTeam.eloRating },
      awayTeam: { code: awayTeam.code, name: awayTeam.name, elo: awayTeam.eloRating },
    },
    modelPrediction: {
      homeWinProb: Math.round((elo.winProbA * 0.5 + poisson.homeWinProb * 0.5) * 10000) / 10000,
      drawProb: Math.round((elo.drawProb * 0.5 + poisson.drawProb * 0.5) * 10000) / 10000,
      awayWinProb: Math.round((elo.winProbB * 0.5 + poisson.awayWinProb * 0.5) * 10000) / 10000,
      predictedHomeScore: poisson.predictedHomeScore.toFixed(2),
      predictedAwayScore: poisson.predictedAwayScore.toFixed(2),
      over25Prob: Math.round(poisson.over25Prob * 10000) / 10000,
      bttsProb: Math.round(poisson.bttsProb * 10000) / 10000,
    },
    bookmakerOdds: bookmakerOddsList,
    asianHandicapAnalysis: ahAnalysisByBookmaker,
    bestAHValue,
    generatedAt: new Date().toISOString(),
  });
}
