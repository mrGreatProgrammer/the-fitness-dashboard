'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const stepsData = [
  { day: 'Sun', steps: 2800 },
  { day: 'Mon', steps: 3200 },
  { day: 'Tue', steps: 4500 },
  { day: 'Wed', steps: 5000 },
  { day: 'Thu', steps: 4700 },
  { day: 'Fri', steps: 4300 },
  { day: 'Sat', steps: 3000 },
];

export function StepsChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={stepsData}>
        <XAxis dataKey="day" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip />
        <Bar dataKey="steps" fill="#f97316" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
