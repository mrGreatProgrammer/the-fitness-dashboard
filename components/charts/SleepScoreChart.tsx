// "use client";

// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const sleepData = [
//   { stage: "Awake", minutes: 30 },
//   { stage: "REM", minutes: 90 },
//   { stage: "Light", minutes: 200 },
//   { stage: "Deep", minutes: 100 },
// ];

// export function SleepScoreChart() {
//   return (
//     <ResponsiveContainer width="100%" height={200}>
//       <AreaChart data={sleepData}>
//         <XAxis dataKey="stage" stroke="#888" />
//         <YAxis stroke="#888" />
//         <Tooltip />
//         <Area
//           type="monotone"
//           dataKey="minutes"
//           stroke="#f97316"
//           fill="#f97316"
//           fillOpacity={0.3}
//         />
//       </AreaChart>
//     </ResponsiveContainer>
//   );
// }


"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Sun", score: 72 },
  { day: "Mon", score: 78 },
  { day: "Tue", score: 80 },
  { day: "Wed", score: 68 },
  { day: "Thu", score: 74 },
  { day: "Fri", score: 76 },
  { day: "Sat", score: 82 },
];

export function SleepScoreChart() {
  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Sleep Score</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="day" tick={{ fill: "#a1a1aa" }} axisLine={false} />
            <YAxis domain={[60, 100]} hide />
            <Tooltip
              contentStyle={{ backgroundColor: "#18181b", border: "none" }}
              labelStyle={{ color: "#f97316" }}
              itemStyle={{ color: "#fff" }}
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3, fill: "#f97316" }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-sm text-zinc-400 mt-4">
          Average sleep score: <span className="text-white font-medium">75</span>
        </p>
      </CardContent>
    </Card>
  );
}
