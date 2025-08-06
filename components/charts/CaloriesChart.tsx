// 'use client'

// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer
// } from 'recharts';

// const caloriesData = [
//   { name: 'Protein', consumed: 120, goal: 150 },
//   { name: 'Fat', consumed: 80, goal: 100 },
//   { name: 'Carbs', consumed: 200, goal: 250 },
// ];

// export function CaloriesChart() {
//   return (
//     <ResponsiveContainer width="100%" height={200}>
//       <BarChart data={caloriesData}>
//         <XAxis dataKey="name" stroke="#888" />
//         <YAxis stroke="#888" />
//         <Tooltip />
//         <Bar dataKey="consumed" fill="#f97316" />
//         <Bar dataKey="goal" fill="#888" />
//       </BarChart>
//     </ResponsiveContainer>
//   );
// }
import { Card, CardContent } from "@/components/ui/card";

export function CaloriesChart() {
  const macros = [
    { name: "Protein", value: 60, target: 100, color: "bg-green-500" },
    { name: "Carbs", value: 130, target: 200, color: "bg-blue-500" },
    { name: "Fat", value: 40, target: 70, color: "bg-yellow-400" },
  ];

  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5">
        <h3 className="text-lg font-semibold mb-4 text-white">Calories Analysis</h3>

        {macros.map((macro) => {
          const percent = Math.min((macro.value / macro.target) * 100, 100);
          return (
            <div key={macro.name} className="mb-4">
              <div className="flex justify-between mb-1 text-sm text-zinc-300">
                <span>{macro.name}</span>
                <span>
                  {macro.value}g / {macro.target}g
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-zinc-700 overflow-hidden">
                <div
                  className={`${macro.color} h-3 transition-all`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
