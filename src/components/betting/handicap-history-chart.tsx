"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface HandicapHistoryProps {
  teamName: string;
  data: { line: number; label: string; coverRate: number; total: number }[];
  className?: string;
}

export function HandicapHistoryChart({ teamName, data, className }: HandicapHistoryProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
          <XAxis
            dataKey="label"
            tick={{ fill: "#73738a", fontSize: 10 }}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#73738a", fontSize: 10 }}
            tickFormatter={(v: number) => `${v}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#14141f",
              border: "1px solid #2a2a3e",
              borderRadius: "8px",
              color: "#eaeaea",
              fontSize: "12px",
            }}
            formatter={(value) => [`${Number(value).toFixed(0)}%`, "赢盘率"]}
          />
          <Bar dataKey="coverRate" name="赢盘率" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.coverRate >= 55 ? "#10b981" : entry.coverRate >= 45 ? "#f59e0b" : "#ef4444"}
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="text-center text-[10px] text-muted-foreground mt-1">
        历史让球赢盘率（近10场 / 模拟数据）
      </div>
    </div>
  );
}
