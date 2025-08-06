// 'use client'

// import { Progress } from "@/components/ui/progress";

// export function WaterIntake() {
//   return (
//     <div className="bg-[#1e1e1e] rounded-2xl p-4 shadow-md">
//       <h2 className="text-lg font-semibold mb-2">Water Intake</h2>
//       <p className="text-xl font-medium text-white mb-2">1.5 Liters</p>
//       <Progress value={75} className="h-2 bg-gray-700" />
//     </div>
//   );
// }

import { Card, CardContent } from "@/components/ui/card";

export function WaterIntake() {
  const totalGlasses = 8;
  const filled = 5; // сколько выпито
  const glasses = Array.from({ length: totalGlasses });

  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5 text-center">
        <h3 className="text-lg font-semibold text-white mb-4">Water Intake</h3>

        <div className="flex items-end justify-center gap-1 h-32">
          {glasses.map((_, index) => (
            <div
              key={index}
              className={`w-4 sm:w-5 h-full rounded-sm ${
                index < filled ? "bg-blue-500" : "bg-zinc-700"
              }`}
              style={{
                height: `${(index + 1) * 10 + 20}px`,
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>

        <p className="text-sm text-zinc-400 mt-4">
          {filled * 250} ml of {totalGlasses * 250} ml
        </p>
      </CardContent>
    </Card>
  );
}
