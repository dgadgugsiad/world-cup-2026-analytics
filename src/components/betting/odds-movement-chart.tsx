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
  ReferenceLine,
} from "recharts";

interface OddsMovementProps {
  data: { timestamp: string; homeOdds: number; awayOdds: number }[];
  line: number;
  className?: string;
}

export function OddsMovementChart({ data, line, className }: OddsMovementProps) {
  // Generate mock movement data if none provided
  const chartData =
    data.length > 0
      ? data
      : generateMockMovement(line);

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
          <XAxis
            dataKey="timestamp"
            tick={{ fill: "#73738a", fontSize: 10 }}
            tickFormatter={(v) => v}
          />
          <YAxis
            domain={["dataMin - 0.05", "dataMax + 0.05"]}
            tick={{ fill: "#73738a", fontSize: 10 }}
            tickFormatter={(v: number) => v.toFixed(2)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#14141f",
              border: "1px solid #2a2a3e",
              borderRadius: "8px",
              color: "#eaeaea",
              fontSize: "12px",
            }}
          />
          <ReferenceLine y={1.90} stroke="#10b981" strokeDasharray="4 4" strokeOpacity={0.4} />
          <Line
            type="monotone"
            dataKey="homeOdds"
            stroke="#10b981"
            name="主队赔率"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#10b981" }}
          />
          <Line
            type="monotone"
            dataKey="awayOdds"
            stroke="#3b82f6"
            name="客队赔率"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#3b82f6" }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="text-center text-[10px] text-muted-foreground mt-1">
        赔率走势（模拟数据，实际部署使用实时 API）
      </div>
    </div>
  );
}

function generateMockMovement(line: number) {
  const now = new Date();
  const points = [];
  let homeOdds = 1.95;
  let awayOdds = 1.95;

  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    homeOdds += (Math.random() - 0.5) * 0.04;
    awayOdds += (Math.random() - 0.5) * 0.04;
    // Ensure odds don't go too crazy
    homeOdds = Math.max(1.5, Math.min(2.5, homeOdds));
    awayOdds = Math.max(1.5, Math.min(2.5, awayOdds));

    points.push({
      timestamp: `${time.getHours().toString().padStart(2, "0")}:00`,
      homeOdds: Math.round(homeOdds * 100) / 100,
      awayOdds: Math.round(awayOdds * 100) / 100,
    });
  }
  return points;
}
