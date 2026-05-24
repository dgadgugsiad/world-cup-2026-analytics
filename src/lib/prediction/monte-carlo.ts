/**
 * Monte Carlo Simulation for Tournament Outcomes
 *
 * Simulates the entire tournament bracket N times to produce
 * probability distributions for each team's progression.
 */

import { eloPrediction, getKFactor } from "./elo";
import type { TeamStaticData } from "@/config/teams";
import { teams } from "@/config/teams";
import { groups } from "@/config/groups";

interface SimMatch {
  homeTeam: TeamStaticData;
  awayTeam: TeamStaticData;
  round: string;
}

interface TeamSimState {
  code: string;
  elo: number;
  groupPoints: number;
  groupGD: number;
}

export interface MonteCarloResult {
  simulations: number;
  championProbs: Record<string, number>;
  finalProbs: Record<string, number>;
  semifinalProbs: Record<string, number>;
  quarterfinalProbs: Record<string, number>;
  roundOf16Probs: Record<string, number>;
}

function simulateMatchScore(homeElo: number, awayElo: number): { homeGoals: number; awayGoals: number } {
  const { winProbA, drawProb } = eloPrediction(homeElo, awayElo);

  const rand = Math.random();
  let result: "home" | "draw" | "away";

  if (rand < winProbA) result = "home";
  else if (rand < winProbA + drawProb) result = "draw";
  else result = "away";

  const baseLambda = 1.4;
  const eloDiff = (homeElo - awayElo) / 400;

  const homeLambda = baseLambda * Math.pow(10, eloDiff / 2);
  const awayLambda = baseLambda * Math.pow(10, -eloDiff / 2);

  let homeGoals = poissonRandom(homeLambda);
  let awayGoals = poissonRandom(awayLambda);

  if (result === "home" && homeGoals <= awayGoals) homeGoals = awayGoals + 1;
  else if (result === "away" && awayGoals <= homeGoals) awayGoals = homeGoals + 1;
  else if (result === "draw" && homeGoals !== awayGoals) {
    const avg = Math.round((homeGoals + awayGoals) / 2);
    homeGoals = avg;
    awayGoals = avg;
  }

  return { homeGoals, awayGoals };
}

function poissonRandom(lambda: number): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L);
  return k - 1;
}

function getGroupWinners(): { winners: TeamStaticData[]; runnersUp: TeamStaticData[] } {
  const winners: TeamStaticData[] = [];
  const runnersUp: TeamStaticData[] = [];

  for (const group of groups) {
    const groupTeams = teams
      .filter((t) => group.teams.includes(t.code))
      .map((t) => ({ ...t }));

    // Simulate group stage
    const states = new Map<string, TeamSimState>();
    for (const team of groupTeams) {
      states.set(team.code, { code: team.code, elo: team.eloRating, groupPoints: 0, groupGD: 0 });
    }

    const matches = [
      [0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2],
    ];

    for (const [i, j] of matches) {
      const teamA = groupTeams[i];
      const teamB = groupTeams[j];
      const { homeGoals, awayGoals } = simulateMatchScore(teamA.eloRating, teamB.eloRating);

      const stateA = states.get(teamA.code)!;
      const stateB = states.get(teamB.code)!;

      if (homeGoals > awayGoals) { stateA.groupPoints += 3; }
      else if (homeGoals < awayGoals) { stateB.groupPoints += 3; }
      else { stateA.groupPoints += 1; stateB.groupPoints += 1; }

      stateA.groupGD += homeGoals - awayGoals;
      stateB.groupGD += awayGoals - homeGoals;
    }

    const sorted = [...states.values()].sort((a, b) => {
      if (b.groupPoints !== a.groupPoints) return b.groupPoints - a.groupPoints;
      return b.groupGD - a.groupGD;
    });

    winners.push(groupTeams.find((t) => t.code === sorted[0].code)!);
    runnersUp.push(groupTeams.find((t) => t.code === sorted[1].code)!);
  }

  return { winners, runnersUp };
}

function simulateKnockoutMatch(teamA: TeamStaticData, teamB: TeamStaticData): TeamStaticData {
  const { homeGoals, awayGoals } = simulateMatchScore(teamA.eloRating, teamB.eloRating);

  if (homeGoals > awayGoals) return teamA;
  if (awayGoals > homeGoals) return teamB;

  // Penalty shootout (50/50 simplified)
  return Math.random() < 0.5 ? teamA : teamB;
}

export function runMonteCarlo(simulations = 10000): MonteCarloResult {
  const championCounts: Record<string, number> = {};
  const finalCounts: Record<string, number> = {};
  const semifinalCounts: Record<string, number> = {};
  const quarterfinalCounts: Record<string, number> = {};
  const roundOf16Counts: Record<string, number> = {};

  for (const team of teams) {
    championCounts[team.code] = 0;
    finalCounts[team.code] = 0;
    semifinalCounts[team.code] = 0;
    quarterfinalCounts[team.code] = 0;
    roundOf16Counts[team.code] = 0;
  }

  for (let sim = 0; sim < simulations; sim++) {
    const { winners, runnersUp } = getGroupWinners();

    // Round of 32 (simplified: top 2 from each of 12 groups = 24 teams + 8 best 3rd place)
    // For simplicity, take all group winners + runners up = 24 teams, add next 8 by ELO
    const allOthers = teams.filter(
      (t) => !winners.includes(t) && !runnersUp.includes(t)
    ).sort((a, b) => b.eloRating - a.eloRating).slice(0, 8);

    const roundOf32 = [...winners, ...runnersUp, ...allOthers];

    // Track round of 32
    for (const t of roundOf32) roundOf16Counts[t.code]++;

    // Round of 16 (32 -> 16)
    const roundOf16: TeamStaticData[] = [];
    const shuffled = [...roundOf32].sort(() => Math.random() - 0.5);
    for (let i = 0; i < shuffled.length; i += 2) {
      roundOf16.push(simulateKnockoutMatch(shuffled[i], shuffled[i + 1]));
    }

    // Quarterfinals (16 -> 8)
    const quarterfinalists: TeamStaticData[] = [];
    for (const t of roundOf16) roundOf16Counts[t.code]++;
    const sf = [...roundOf16].sort(() => Math.random() - 0.5);
    for (let i = 0; i < sf.length; i += 2) {
      quarterfinalists.push(simulateKnockoutMatch(sf[i], sf[i + 1]));
    }

    // Semifinals
    const semifinalists: TeamStaticData[] = [];
    for (const t of quarterfinalists) quarterfinalCounts[t.code]++;
    const qf = [...quarterfinalists].sort(() => Math.random() - 0.5);
    for (let i = 0; i < qf.length; i += 2) {
      semifinalists.push(simulateKnockoutMatch(qf[i], qf[i + 1]));
    }

    // Final
    for (const t of semifinalists) semifinalCounts[t.code]++;
    const finalists = [
      simulateKnockoutMatch(semifinalists[0], semifinalists[1]),
      simulateKnockoutMatch(semifinalists[2], semifinalists[3]),
    ];
    for (const t of finalists) finalCounts[t.code]++;

    // Champion
    const champion = simulateKnockoutMatch(finalists[0], finalists[1]);
    championCounts[champion.code]++;
  }

  const toProb = (counts: Record<string, number>) => {
    const result: Record<string, number> = {};
    for (const [code, count] of Object.entries(counts)) {
      result[code] = count / simulations;
    }
    return result;
  };

  return {
    simulations,
    championProbs: toProb(championCounts),
    finalProbs: toProb(finalCounts),
    semifinalProbs: toProb(semifinalCounts),
    quarterfinalProbs: toProb(quarterfinalCounts),
    roundOf16Probs: toProb(roundOf16Counts),
  };
}
