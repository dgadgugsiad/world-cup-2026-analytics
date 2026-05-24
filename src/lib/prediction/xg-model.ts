/**
 * Expected Goals (xG) Model
 *
 * Simplified xG model based on shot characteristics.
 * In production, this would use a trained ML model with more features.
 */

export interface ShotData {
  x: number;        // Shot location X (0-100, 50 = center)
  y: number;        // Shot location Y (0-100, 50 = center)
  bodyPart: "left_foot" | "right_foot" | "head" | "other";
  situation: "open_play" | "set_piece" | "penalty" | "counter_attack" | "free_kick";
  assistType: "through_ball" | "cross" | "pass" | "none";
  isFirstTime: boolean;
}

const PENALTY_XG = 0.79;

function distanceToGoal(x: number, y: number): number {
  const goalX = 50;
  const goalY1 = 30;
  const goalY2 = 70;
  const closestY = Math.max(goalY1, Math.min(goalY2, y));
  return Math.sqrt(Math.pow(x - goalX, 2) + Math.pow(closestY - y, 2));
}

function angleToGoal(x: number, y: number): number {
  const goalX = 50;
  const goalY1 = 30;
  const goalY2 = 70;
  const angle1 = Math.atan2(goalY1 - y, goalX - x);
  const angle2 = Math.atan2(goalY2 - y, goalX - x);
  return Math.abs(angle2 - angle1);
}

export function calculateXG(shot: ShotData): number {
  if (shot.situation === "penalty") return PENALTY_XG;

  const distance = distanceToGoal(shot.x, shot.y);
  const angle = angleToGoal(shot.x, shot.y);

  // Base xG from distance
  let xg = Math.exp(-0.15 * distance) * 0.25;

  // Angle multiplier
  xg *= Math.min(angle / 0.5, 1.5);

  // Body part adjustment
  switch (shot.bodyPart) {
    case "head": xg *= 0.7; break;
    case "left_foot": case "right_foot": xg *= 1.0; break;
    default: xg *= 0.5;
  }

  // Situation adjustment
  switch (shot.situation) {
    case "counter_attack": xg *= 1.3; break;
    case "set_piece": xg *= 1.15; break;
    case "free_kick": xg *= 0.65; break;
  }

  // Assist type
  switch (shot.assistType) {
    case "through_ball": xg *= 1.25; break;
    case "cross": xg *= 0.9; break;
    case "pass": xg *= 0.95; break;
  }

  // First-time shots
  if (shot.isFirstTime) xg *= 0.85;

  return Math.min(xg, 0.95);
}

export function calculateTeamXG(shots: ShotData[]): number {
  return shots.reduce((sum, shot) => sum + calculateXG(shot), 0);
}
