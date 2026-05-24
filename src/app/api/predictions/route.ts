import { NextRequest, NextResponse } from "next/server";
import { calculatePoissonPrediction } from "@/lib/prediction/poisson";
import { eloPrediction } from "@/lib/prediction/elo";
import { getTeamByCode } from "@/config/teams";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const matchId = searchParams.get("matchId");
  const homeCode = searchParams.get("home");
  const awayCode = searchParams.get("away");

  if (!matchId && (!homeCode || !awayCode)) {
    return NextResponse.json({ error: "Provide matchId or home/away team codes" }, { status: 400 });
  }

  const homeTeam = getTeamByCode(homeCode || "ARG");
  const awayTeam = getTeamByCode(awayCode || "RSA");

  if (!homeTeam || !awayTeam) {
    return NextResponse.json({ error: "Team not found" }, { status: 404 });
  }

  // Calculate Elo-based probabilities
  const elo = eloPrediction(homeTeam.eloRating, awayTeam.eloRating);

  // Calculate Poisson-based prediction
  const leagueAvgGoals = 2.6;
  const homeAdvantage = 1.15;

  const attackHome = homeTeam.eloRating / 1850;
  const defenseHome = (1850 - homeTeam.eloRating * 0.3) / 1850;
  const attackAway = awayTeam.eloRating / 1850;
  const defenseAway = (1850 - awayTeam.eloRating * 0.3) / 1850;

  const poisson = calculatePoissonPrediction({
    teamAAttack: attackHome,
    teamADefense: Math.max(0.5, defenseHome),
    teamBAttack: attackAway,
    teamBDefense: Math.max(0.5, defenseAway),
    leagueAvgGoals,
    homeAdvantage,
  });

  // Blend Elo and Poisson for final prediction
  const blendWeight = 0.5;
  const homeWinProb = elo.winProbA * blendWeight + poisson.homeWinProb * (1 - blendWeight);
  const drawProb = elo.drawProb * blendWeight + poisson.drawProb * (1 - blendWeight);
  const awayWinProb = elo.winProbB * blendWeight + poisson.awayWinProb * (1 - blendWeight);

  const confidence = Math.min(95, Math.max(40, 50 + Math.abs(homeTeam.eloRating - awayTeam.eloRating) / 20));

  return NextResponse.json({
    matchId,
    homeTeam: { code: homeTeam.code, name: homeTeam.name },
    awayTeam: { code: awayTeam.code, name: awayTeam.name },
    homeWinProb: Math.round(homeWinProb * 10000) / 10000,
    drawProb: Math.round(drawProb * 10000) / 10000,
    awayWinProb: Math.round(awayWinProb * 10000) / 10000,
    predictedHomeScore: poisson.predictedHomeScore.toFixed(2),
    predictedAwayScore: poisson.predictedAwayScore.toFixed(2),
    over25Prob: Math.round(poisson.over25Prob * 10000) / 10000,
    bttsProb: Math.round(poisson.bttsProb * 10000) / 10000,
    confidence: Math.round(confidence),
    mostLikelyScores: poisson.mostLikelyScores.slice(0, 5).map((s) => ({
      home: s.home,
      away: s.away,
      probability: Math.round(s.probability * 10000) / 10000,
    })),
    eloData: {
      homeRating: homeTeam.eloRating,
      awayRating: awayTeam.eloRating,
      diff: homeTeam.eloRating - awayTeam.eloRating,
    },
  });
}
