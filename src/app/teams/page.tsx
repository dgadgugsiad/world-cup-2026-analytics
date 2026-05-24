import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getFlagEmoji } from "@/lib/utils/flags";
import { teams, getTeamsByGroup } from "@/config/teams";
import { groups } from "@/config/groups";
import { Shield, Search } from "lucide-react";
import Link from "next/link";

export default function TeamsPage() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
        <Shield className="w-7 h-7 text-emerald-400" /> Teams
      </h1>

      {groups.map((group) => {
        const groupTeams = getTeamsByGroup(group.id);
        return (
          <section key={group.id}>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Badge variant="secondary">{group.name}</Badge>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {groupTeams.map((team) => (
                <Link key={team.code} href={`/teams/${team.code}`}>
                  <Card className="match-card-hover h-full">
                    <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
                      <span className="text-3xl">{getFlagEmoji(team.countryCode)}</span>
                      <div>
                        <div className="text-sm font-semibold">{team.name}</div>
                        <div className="text-xs text-muted-foreground">#{team.fifaRanking} FIFA</div>
                      </div>
                      <Badge variant="outline" className="text-[10px]">ELO {team.eloRating}</Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
