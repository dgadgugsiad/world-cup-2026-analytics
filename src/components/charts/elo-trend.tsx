"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface EloTrendProps {
  data: {
    date: string;
    [key: string]: number | string;
  }[];
  teams: { code: string; name: string; color: string }[];
}

export function EloTrend({ data, teams }: EloTrendProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
        <XAxis dataKey="date" tick={{ fill: "#73738a", fontSize: 11 }} />
        <YAxis tick={{ fill: "#73738a", fontSize: 11 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: "#14141f",
            border: "1px solid #2a2a3e",
            borderRadius: "8px",
            color: "#eaeaea",
          }}
        />
        <Legend wrapperStyle={{ fontSize: "12px" }} />
        {teams.map((team) => (
          <Line
            key={team.code}
            type="monotone"
            dataKey={team.code}
            stroke={team.color}
            name={team.name}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
