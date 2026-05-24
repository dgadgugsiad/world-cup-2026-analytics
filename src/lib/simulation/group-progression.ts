import { groups } from "@/config/groups";
import { teams } from "@/config/teams";
import { eloPrediction } from "@/lib/prediction/elo";

interface TeamSimState {
  code: string;
  points: number;
  gd: number;
}

export interface GroupProgressionOdds {
  groupId: string;
  teams: {
    code: string;
    advanceProb: number;
    winGroupProb: number;
    expectedPoints: number;
    expectedGD: number;
  }[];
}

function simulateGroupStage(groupId: string): { winner: string; runnerUp: string } {
  const group = groups.find((g) => g.id === groupId);
  if (!group) return { winner: "", runnerUp: "" };

  const groupTeams = teams.filter((t) => group.teams.includes(t.code));
  const states = new Map<string, TeamSimState>();

  for (const t of groupTeams) {
    states.set(t.code, { code: t.code, points: 0, gd: 0 });
  }

  const matches = [
    [0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2],
  ];

  for (const [i, j] of matches) {
    const a = groupTeams[i];
    const b = groupTeams[j];
    const { winProbA, drawProb, winProbB } = eloPrediction(a.eloRating, b.eloRating);

    const rand = Math.random();
    let homeGoals: number;
    let awayGoals: number;

    if (rand < winProbA) {
      homeGoals = 1 + Math.floor(Math.random() * 3);
      awayGoals = Math.floor(Math.random() * Math.max(1, homeGoals));
    } else if (rand < winProbA + drawProb) {
      const g = Math.floor(Math.random() * 3);
      homeGoals = g;
      awayGoals = g;
    } else {
      awayGoals = 1 + Math.floor(Math.random() * 3);
      homeGoals = Math.floor(Math.random() * Math.max(1, awayGoals));
    }

    const stateA = states.get(a.code)!;
    const stateB = states.get(b.code)!;

    if (homeGoals > awayGoals) { stateA.points += 3; }
    else if (homeGoals < awayGoals) { stateB.points += 3; }
    else { stateA.points += 1; stateB.points += 1; }

    stateA.gd += homeGoals - awayGoals;
    stateB.gd += awayGoals - homeGoals;
  }

  const sorted = [...states.values()].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.gd - a.gd;
  });

  return { winner: sorted[0].code, runnerUp: sorted[1].code };
}

export function calculateGroupProgressionOdds(
  groupId: string,
  simulations = 5000
): GroupProgressionOdds {
  const group = groups.find((g) => g.id === groupId);
  if (!group) return { groupId, teams: [] };

  const teamCodes = group.teams;
  const advanceCounts: Record<string, number> = {};
  const winGroupCounts: Record<string, number> = {};
  const totalPoints: Record<string, number> = {};
  const totalGD: Record<string, number> = {};

  for (const code of teamCodes) {
    advanceCounts[code] = 0;
    winGroupCounts[code] = 0;
    totalPoints[code] = 0;
    totalGD[code] = 0;
  }

  for (let i = 0; i < simulations; i++) {
    const { winner, runnerUp } = simulateGroupStage(groupId);
    if (winner) {
      advanceCounts[winner]++;
      winGroupCounts[winner]++;
    }
    if (runnerUp) {
      advanceCounts[runnerUp]++;
    }
  }

  return {
    groupId,
    teams: teamCodes.map((code) => ({
      code,
      advanceProb: advanceCounts[code] / simulations,
      winGroupProb: winGroupCounts[code] / simulations,
      expectedPoints: totalPoints[code] / simulations,
      expectedGD: totalGD[code] / simulations,
    })),
  };
}
