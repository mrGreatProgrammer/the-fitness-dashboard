import { CaloriesChart } from "@/components/charts/CaloriesChart";
import { HeartRateChart } from "@/components/charts/HeartRateChart";
import { SleepScoreChart } from "@/components/charts/SleepScoreChart";
import StepsForm from "@/components/forms/steps-form";
import { ActivityChart } from "@/components/widgets/ActivityChart";
import { ProfileCard } from "@/components/widgets/ProfileCard";
import { StepsCard } from "@/components/widgets/StepsCard";
import { StressIndicator } from "@/components/widgets/StressIndicator";
import { WaterIntake } from "@/components/widgets/WaterIntake";
import { auth } from "@/lib/auth";
import { prisma } from "@/prisma/prisma";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { metrics: { orderBy: { date: "desc" } } },
  });

  if (!user) {
    return notFound();
  }

  return (
    <div className="flex min-h-screen ">
      <div className="flex-1 flex flex-col">
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
          <div className="col-span-1 lg:col-span-2">
            <ActivityChart />
          </div>
          <StepsCard steps={user.metrics.find(e=>e)?.steps||0} />
          <HeartRateChart />
          <StressIndicator />
          <WaterIntake />
          <CaloriesChart />
          <div className="col-span-1 lg:col-span-2">
            <SleepScoreChart />
          </div>
          <div>
            <ProfileCard />
          </div>
          <StepsForm userId={session.user.id} />
        </main>
      </div>
    </div>
  );
}
