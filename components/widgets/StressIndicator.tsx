"use client";

import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { PieChart, Pie, Cell } from "recharts";

const LEVEL = 65; // уровень стресса от 0 до 100
const COLORS = ["#f97316", "#27272a"];

export function StressIndicator() {
  const data = React.useMemo(
    () => [
      { name: "Stress", value: LEVEL },
      { name: "Remaining", value: 100 - LEVEL },
    ],
    []
  );

  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5 text-center">
        <h3 className="text-lg font-semibold text-white mb-4">Stress Level</h3>

        <div className="relative w-full flex justify-center">
          <PieChart width={180} height={90}>
            <Pie
              data={data}
              startAngle={180}
              endAngle={0}
              innerRadius={50}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
          <div className="absolute bottom-6 text-center text-2xl font-bold text-white">
            {LEVEL}%
          </div>
        </div>

        <p className="text-sm text-zinc-400 mt-2">Moderate stress</p>
      </CardContent>
    </Card>
  );
}
