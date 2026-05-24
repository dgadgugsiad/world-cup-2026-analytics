"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlagEmoji } from "@/lib/utils/flags";
import { teams } from "@/config/teams";
import { MatchFilters } from "@/components/match/match-filters";
import Link from "next/link";
import { Swords } from "lucide-react";

const allMatches = [
  { id: "1", home: "MEX", away: "RSA", date: "2026-06-11T20:00:00Z", venue: "Estadio Azteca", group: "A", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "2", home: "KOR", away: "CZE", date: "2026-06-12T17:00:00Z", venue: "MetLife Stadium", group: "A", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "3", home: "CAN", away: "BIH", date: "2026-06-12T20:00:00Z", venue: "SoFi Stadium", group: "B", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "4", home: "QAT", away: "SUI", date: "2026-06-13T15:00:00Z", venue: "AT&T Stadium", group: "B", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "5", home: "BRA", away: "MAR", date: "2026-06-13T21:00:00Z", venue: "Arrowhead Stadium", group: "C", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "6", home: "HAI", away: "SCO", date: "2026-06-13T18:00:00Z", venue: "NRG Stadium", group: "C", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "7", home: "USA", away: "PAR", date: "2026-06-14T20:00:00Z", venue: "Mercedes-Benz Stadium", group: "D", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "8", home: "AUS", away: "TUR", date: "2026-06-14T17:00:00Z", venue: "Lincoln Financial Field", group: "D", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "9", home: "GER", away: "CUW", date: "2026-06-15T20:00:00Z", venue: "Gillette Stadium", group: "E", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "10", home: "CIV", away: "ECU", date: "2026-06-15T17:00:00Z", venue: "Estadio Azteca", group: "E", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "11", home: "NED", away: "JPN", date: "2026-06-16T15:00:00Z", venue: "Levi's Stadium", group: "F", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "12", home: "SWE", away: "TUN", date: "2026-06-16T20:00:00Z", venue: "SoFi Stadium", group: "F", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "13", home: "BEL", away: "EGY", date: "2026-06-17T17:00:00Z", venue: "BC Place", group: "G", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "14", home: "IRN", away: "NZL", date: "2026-06-17T20:00:00Z", venue: "AT&T Stadium", group: "G", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "15", home: "ESP", away: "CPV", date: "2026-06-18T17:00:00Z", venue: "MetLife Stadium", group: "H", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "16", home: "KSA", away: "URU", date: "2026-06-18T20:00:00Z", venue: "Arrowhead Stadium", group: "H", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "17", home: "FRA", away: "SEN", date: "2026-06-19T15:00:00Z", venue: "NRG Stadium", group: "I", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "18", home: "IRQ", away: "NOR", date: "2026-06-19T20:00:00Z", venue: "Gillette Stadium", group: "I", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "19", home: "ARG", away: "ALG", date: "2026-06-20T17:00:00Z", venue: "Mercedes-Benz Stadium", group: "J", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "20", home: "AUT", away: "JOR", date: "2026-06-20T20:00:00Z", venue: "Lincoln Financial Field", group: "J", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "21", home: "POR", away: "COD", date: "2026-06-21T17:00:00Z", venue: "Levi's Stadium", group: "K", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "22", home: "UZB", away: "COL", date: "2026-06-21T20:00:00Z", venue: "BC Place", group: "K", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "23", home: "ENG", away: "CRO", date: "2026-06-22T17:00:00Z", venue: "AT&T Stadium", group: "L", status: "upcoming" as const, homeScore: null, awayScore: null },
  { id: "24", home: "GHA", away: "PAN", date: "2026-06-22T20:00:00Z", venue: "Estadio Azteca", group: "L", status: "upcoming" as const, homeScore: null, awayScore: null },
];

export default function MatchesPage() {
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const filtered = allMatches.filter((m) => {
    if (selectedGroup !== "all" && m.group !== selectedGroup) return false;
    if (selectedStatus !== "all" && m.status !== selectedStatus) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
          <Swords className="w-7 h-7 text-emerald-400" /> Matches
        </h1>
        <span className="text-xs text-muted-foreground">
          Showing {filtered.length} of {allMatches.length} matches
        </span>
      </div>

      <MatchFilters
        selectedGroup={selectedGroup}
        selectedStatus={selectedStatus}
        onGroupChange={setSelectedGroup}
        onStatusChange={setSelectedStatus}
      />

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          No matches found for the selected filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((match) => {
            const home = teams.find((t) => t.code === match.home)!;
            const away = teams.find((t) => t.code === match.away)!;
            return (
              <Link key={match.id} href={`/matches/${match.id}`}>
                <Card className="match-card-hover h-full">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline">
                        {match.date.split("T")[0]}
                      </Badge>
                      <span className="text-xs text-muted-foreground">Group {match.group}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <span className="text-xl">{getFlagEmoji(home.countryCode)}</span>
                        <span className="text-sm font-medium text-center">{home.name}</span>
                      </div>
                      <div className="text-2xl font-bold px-3">
                        {match.homeScore !== null ? `${match.homeScore} - ${match.awayScore}` : "vs"}
                      </div>
                      <div className="flex flex-col items-center gap-1 flex-1">
                        <span className="text-xl">{getFlagEmoji(away.countryCode)}</span>
                        <span className="text-sm font-medium text-center">{away.name}</span>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground text-center">{match.venue}</div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
