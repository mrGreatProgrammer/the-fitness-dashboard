// 'use client'

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer
// } from 'recharts';

// const heartRateData = [
//   { time: '10AM', bpm: 78 },
//   { time: '11AM', bpm: 85 },
//   { time: '12PM', bpm: 90 },
//   { time: '1PM', bpm: 88 },
//   { time: '2PM', bpm: 94 },
// ];

// export function HeartRateChart() {
//   return (
//     <ResponsiveContainer width="100%" height={200}>
//       <LineChart data={heartRateData}>
//         <XAxis dataKey="time" stroke="#888" />
//         <YAxis stroke="#888" />
//         <Tooltip />
//         <Line type="monotone" dataKey="bpm" stroke="#f97316" strokeWidth={2} />
//       </LineChart>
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
  { time: "6:00", bpm: 72 },
  { time: "9:00", bpm: 78 },
  { time: "12:00", bpm: 85 },
  { time: "15:00", bpm: 90 },
  { time: "18:00", bpm: 87 },
  { time: "21:00", bpm: 80 },
  { time: "00:00", bpm: 70 },
];

export function HeartRateChart() {
  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5">
        <h3 className="text-lg font-semibold mb-4 text-white">Heart Rate</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={data}>
            <XAxis dataKey="time" tick={{ fill: "#a1a1aa" }} axisLine={false} />
            <YAxis hide domain={[60, 100]} />
            <Tooltip
              contentStyle={{ backgroundColor: "#18181b", border: "none" }}
              labelStyle={{ color: "#f97316" }}
              itemStyle={{ color: "#fff" }}
            />
            <Line
              type="monotone"
              dataKey="bpm"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3, fill: "#f97316" }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-sm text-zinc-400 mt-4">
          Average: <span className="text-white font-medium">81 bpm</span>
        </p>
      </CardContent>
    </Card>
  );
}
