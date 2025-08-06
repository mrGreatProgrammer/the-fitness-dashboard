"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Sun", value: 12 },
  { day: "Mon", value: 20 },
  { day: "Tue", value: 25 },
  { day: "Wed", value: 18 },
  { day: "Thu", value: 30 },
  { day: "Fri", value: 24 },
  { day: "Sat", value: 14 },
];

export function ActivityChart() {
  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5">
        <div className="mb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Activities</h3>
            <span className="text-sm text-orange-400">Week</span>
          </div>
          <p className="text-sm text-zinc-400">You're on a roll with your streak</p>
        </div>

        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data}>
            <XAxis dataKey="day" axisLine={false} tick={{ fill: "#a1a1aa" }} />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.05)" }}
              contentStyle={{ backgroundColor: "#18181b", border: "none" }}
              labelStyle={{ color: "#f97316" }}
              itemStyle={{ color: "#fff" }}
            />
            <Bar dataKey="value" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div className="text-sm text-zinc-400 mt-4">
          <span className="text-white">Today:</span> 1 activity / bike ride · <span className="text-white">28.50 km</span>
        </div>
      </CardContent>
    </Card>
  );
}
