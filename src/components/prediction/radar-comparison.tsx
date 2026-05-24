"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface RadarComparisonProps {
  homeTeam: { name: string; color?: string };
  awayTeam: { name: string; color?: string };
  data: { attribute: string; home: number; away: number }[];
}

export function RadarComparison({
  homeTeam,
  awayTeam,
  data,
}: RadarComparisonProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="#2a2a3e" />
        <PolarAngleAxis
          dataKey="attribute"
          tick={{ fill: "#73738a", fontSize: 11 }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fill: "#73738a", fontSize: 10 }}
        />
        <Radar
          name={homeTeam.name}
          dataKey="home"
          stroke={homeTeam.color || "#10b981"}
          fill={homeTeam.color || "#10b981"}
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Radar
          name={awayTeam.name}
          dataKey="away"
          stroke={awayTeam.color || "#3b82f6"}
          fill={awayTeam.color || "#3b82f6"}
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Legend
          wrapperStyle={{ fontSize: "12px", color: "#eaeaea" }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
