'use client'
import { Card, CardContent } from "@/components/ui/card";
import { Circle } from "rc-progress";

export function StepsCard({steps=0}:{steps:number}) {
  const goal = 10000;
  const percent = Math.min((steps / goal) * 100, 100);

  return (
    <Card className="dark:bg-zinc-900 dark:border-zinc-800">
      <CardContent className="p-5 flex flex-col items-center justify-center text-center">
        <h3 className="text-lg font-semibold mb-4 text-white">Steps</h3>
        <div className="relative w-28 h-28 mb-4">
          <Circle
            percent={percent}
            strokeWidth={8}
            strokeColor="#f97316"
            trailWidth={8}
            trailColor="#27272a"
          />
          <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
            {steps}
          </div>
        </div>
        <p className="text-sm text-zinc-400">of 10,000 steps</p>
      </CardContent>
    </Card>
  );
}
