"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ChampionshipBarChartProps {
  data: { code: string; name: string; probability: number; flagEmoji: string }[];
  className?: string;
}

export function ChampionshipBarChart({ data, className }: ChampionshipBarChartProps) {
  const chartData = data.map((d) => ({
    name: d.name,
    probability: +(d.probability * 100).toFixed(1),
    flagEmoji: d.flagEmoji,
  }));

  return (
    <div className={className} style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity={1} />
            </linearGradient>
          </defs>
          <XAxis
            type="number"
            tick={{ fill: "#6b7280", fontSize: 11 }}
            axisLine={{ stroke: "#1a1a2e" }}
            tickLine={false}
            unit="%"
          />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            tick={{ fill: "#eaeaea", fontSize: 12 }}
            axisLine={{ stroke: "#1a1a2e" }}
            tickLine={false}
            tickFormatter={(value: string, index: number) =>
              `${chartData[index]?.flagEmoji ?? ""} ${value}`
            }
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0d0d1a",
              border: "1px solid #1a1a2e",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#eaeaea",
            }}
            formatter={(value) => [`${Number(value).toFixed(1)}%`, "Win Probability"]}
          />
          <Bar dataKey="probability" radius={[0, 4, 4, 0]} barSize={20}>
            {chartData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={index === 0 ? "#00d4ff" : index < 3 ? "#10b981" : "#374151"}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
