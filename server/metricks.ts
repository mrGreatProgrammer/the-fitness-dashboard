"use server";

import { prisma } from "@/prisma/prisma";

export const addTodaySteps = async (steps: number, userId: string) => {
  try {
    const user = await prisma.user.findFirst({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    await prisma.metric.create({
      data: {
        userId,
        steps,
        calories: 0,
        heartRate: 0,
        sleepScore: 0,
        stressLevel: 0,
        waterIntake: 0,
      },
    });

    return {
      success: true,
      message: "successfully.",
    };
  } catch (error) {
    const err = error as Error;

    return {
      success: false,
      message: err.message || "An unknown error occured.",
    };
  }
};
