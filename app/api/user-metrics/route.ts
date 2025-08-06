import { NextResponse } from "next/server";

export async function GET() {
  // Replace this with real data fetching logic
  const data = {
    heartRate: [70, 75, 72, 68, 80],
    steps: [1200, 3000, 4500, 8000, 9000],
    calories: [220, 310, 180, 400, 500],
    sleepScore: [80, 78, 90, 85, 92],
    stressLevel: 30,
    waterIntake: 2.5,
  };

  return NextResponse.json(data);
}
