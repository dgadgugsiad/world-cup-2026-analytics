export interface GroupData {
  id: string;
  name: string;
  teams: string[];
}

export const groups: GroupData[] = [
  { id: "A", name: "Group A", teams: ["MEX", "RSA", "KOR", "CZE"] },
  { id: "B", name: "Group B", teams: ["CAN", "BIH", "QAT", "SUI"] },
  { id: "C", name: "Group C", teams: ["BRA", "MAR", "HAI", "SCO"] },
  { id: "D", name: "Group D", teams: ["USA", "PAR", "AUS", "TUR"] },
  { id: "E", name: "Group E", teams: ["GER", "CUW", "CIV", "ECU"] },
  { id: "F", name: "Group F", teams: ["NED", "JPN", "SWE", "TUN"] },
  { id: "G", name: "Group G", teams: ["BEL", "EGY", "IRN", "NZL"] },
  { id: "H", name: "Group H", teams: ["ESP", "CPV", "KSA", "URU"] },
  { id: "I", name: "Group I", teams: ["FRA", "SEN", "IRQ", "NOR"] },
  { id: "J", name: "Group J", teams: ["ARG", "ALG", "AUT", "JOR"] },
  { id: "K", name: "Group K", teams: ["POR", "COD", "UZB", "COL"] },
  { id: "L", name: "Group L", teams: ["ENG", "CRO", "GHA", "PAN"] },
];

export function getGroupByTeam(teamCode: string): GroupData | undefined {
  return groups.find((g) => g.teams.includes(teamCode));
}
