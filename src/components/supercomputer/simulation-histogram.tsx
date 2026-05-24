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

interface SimulationHistogramProps {
  data: { name: string; flagEmoji: string; probability: number }[];
  className?: string;
}

export function SimulationHistogram({ data, className }: SimulationHistogramProps) {
  return (
    <div className={className} style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <defs>
            <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="histGradAlt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6b35" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#ff6b35" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <XAxis
            type="category"
            dataKey="flagEmoji"
            tick={{ fill: "#6b7280", fontSize: 16 }}
            axisLine={{ stroke: "rgba(0,212,255,0.1)" }}
            tickLine={false}
            interval={0}
          />
          <YAxis
            type="number"
            tick={{ fill: "#6b7280", fontSize: 10 }}
            axisLine={{ stroke: "rgba(0,212,255,0.1)" }}
            tickLine={false}
            unit="%"
            domain={[0, "dataMax + 2"]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#02040a",
              border: "1px solid rgba(0,212,255,0.2)",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#eaeaea",
            }}
            formatter={(value: unknown) => [`${Number(value).toFixed(2)}%`, "Win Probability"]}
          />
          <Bar dataKey="probability" radius={[3, 3, 0, 0]} barSize={28}>
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={index === 0 ? "url(#histGrad)" : index < 3 ? "url(#histGrad)" : "url(#histGradAlt)"}
                fillOpacity={index < 3 ? 0.9 : 0.5}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
