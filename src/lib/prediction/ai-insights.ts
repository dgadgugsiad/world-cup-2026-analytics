/**
 * AI Insights — Integration with Claude / OpenAI for match prediction narratives
 *
 * Provides qualitative analysis and key factors for match predictions.
 */

export interface AIMatchContext {
  homeTeam: {
    name: string;
    fifaRanking: number;
    eloRating: number;
    recentForm: string;
    strengths: string[];
    weaknesses: string[];
    keyPlayer: string;
  };
  awayTeam: {
    name: string;
    fifaRanking: number;
    eloRating: number;
    recentForm: string;
    strengths: string[];
    weaknesses: string[];
    keyPlayer: string;
  };
  matchContext: {
    round: string;
    venue: string;
    headToHead: string;
    stakes: string;
  };
  predictionData: {
    homeWinProb: number;
    drawProb: number;
    awayWinProb: number;
    predictedScore: string;
    confidence: number;
  };
}

export interface AIInsight {
  summary: string;
  keyFactors: { factor: string; impact: "positive" | "negative" | "neutral"; description: string }[];
  confidence: number;
}

const PROMPT_TEMPLATE = `You are a World Cup football analyst AI. Analyze the following match and provide insights.

HOME: {homeName} (FIFA #{homeRank}, ELO {homeElo})
Form: {homeForm}
Strengths: {homeStrengths}
Weaknesses: {homeWeaknesses}
Key Player: {homeKeyPlayer}

AWAY: {awayName} (FIFA #{awayRank}, ELO {awayElo})
Form: {awayForm}
Strengths: {awayStrengths}
Weaknesses: {awayWeaknesses}
Key Player: {awayKeyPlayer}

MATCH: {round} at {venue}
Head to Head: {h2h}
Stakes: {stakes}

MODEL PREDICTION:
- {homeName} Win: {(homeWinProb * 100).toFixed(1)}%
- Draw: {(drawProb * 100).toFixed(1)}%
- {awayName} Win: {(awayWinProb * 100).toFixed(1)}%
- Predicted Score: {predictedScore}
- Confidence: {confidence}%

Provide:
1. A 2-3 sentence match summary
2. 3-5 key factors that will influence the outcome (each with impact: positive/negative/neutral)
3. Your confidence level (0-100)

Respond in JSON format:
{
  "summary": "...",
  "keyFactors": [{"factor": "...", "impact": "positive|negative|neutral", "description": "..."}],
  "confidence": 75
}`;

export async function getAIInsight(context: AIMatchContext): Promise<AIInsight> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return generateFallbackInsight(context);
  }

  try {
    const prompt = PROMPT_TEMPLATE
      .replace("{homeName}", context.homeTeam.name)
      .replace("{homeRank}", context.homeTeam.fifaRanking.toString())
      .replace("{homeElo}", context.homeTeam.eloRating.toString())
      .replace("{homeForm}", context.homeTeam.recentForm)
      .replace("{homeStrengths}", context.homeTeam.strengths.join(", "))
      .replace("{homeWeaknesses}", context.homeTeam.weaknesses.join(", "))
      .replace("{homeKeyPlayer}", context.homeTeam.keyPlayer)
      .replace("{awayName}", context.awayTeam.name)
      .replace("{awayRank}", context.awayTeam.fifaRanking.toString())
      .replace("{awayElo}", context.awayTeam.eloRating.toString())
      .replace("{awayForm}", context.awayTeam.recentForm)
      .replace("{awayStrengths}", context.awayTeam.strengths.join(", "))
      .replace("{awayWeaknesses}", context.awayTeam.weaknesses.join(", "))
      .replace("{awayKeyPlayer}", context.awayTeam.keyPlayer)
      .replace("{round}", context.matchContext.round)
      .replace("{venue}", context.matchContext.venue)
      .replace("{h2h}", context.matchContext.headToHead)
      .replace("{stakes}", context.matchContext.stakes)
      .replace(/{homeWinProb}/g, context.predictionData.homeWinProb.toString())
      .replace(/{drawProb}/g, context.predictionData.drawProb.toString())
      .replace(/{awayWinProb}/g, context.predictionData.awayWinProb.toString())
      .replace("{predictedScore}", context.predictionData.predictedScore)
      .replace(/{confidence}/g, context.predictionData.confidence.toString());

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) return generateFallbackInsight(context);

    const data = await response.json();
    const text = data.content[0].text;
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        summary: parsed.summary,
        keyFactors: parsed.keyFactors,
        confidence: parsed.confidence,
      };
    }

    return generateFallbackInsight(context);
  } catch {
    return generateFallbackInsight(context);
  }
}

function generateFallbackInsight(context: AIMatchContext): AIInsight {
  const { homeTeam, awayTeam, predictionData } = context;

  const factors: AIInsight["keyFactors"] = [];

  if (homeTeam.eloRating > awayTeam.eloRating + 100) {
    factors.push({
      factor: "Elo Rating Advantage",
      impact: "positive",
      description: `${homeTeam.name} has a significant Elo advantage (${homeTeam.eloRating} vs ${awayTeam.eloRating})`,
    });
  }

  if (homeTeam.fifaRanking < awayTeam.fifaRanking) {
    factors.push({
      factor: "FIFA Ranking",
      impact: "positive",
      description: `${homeTeam.name} ranks higher (#${homeTeam.fifaRanking}) than ${awayTeam.name} (#${awayTeam.fifaRanking})`,
    });
  }

  factors.push({
    factor: "Home Advantage",
    impact: "positive",
    description: `${homeTeam.name} benefits from the home-continent advantage in the Americas`,
  });

  factors.push({
    factor: "Key Player Impact",
    impact: "neutral",
    description: `${homeTeam.keyPlayer} (${homeTeam.name}) vs ${awayTeam.keyPlayer} (${awayTeam.name}) — individual brilliance could decide the match`,
  });

  const summary =
    predictionData.homeWinProb > 0.4
      ? `${homeTeam.name} enters as the favorite with a ${(predictionData.homeWinProb * 100).toFixed(0)}% win probability. ${awayTeam.name} will need a disciplined defensive performance to overcome the odds.`
      : predictionData.awayWinProb > 0.4
      ? `${awayTeam.name} has the edge in this matchup. ${homeTeam.name} will rely on their key players to turn the tide.`
      : `This is a closely contested matchup. Both teams have realistic paths to victory in what promises to be an evenly matched encounter.`;

  return {
    summary,
    keyFactors: factors,
    confidence: predictionData.confidence,
  };
}
