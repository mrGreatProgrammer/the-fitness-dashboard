import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // const user = 


  // const user = await prisma.user.upsert({
  //   where: { email: 'test@example.com' },
  //   update: {},
  //   create: {
  //     email: 'test@example.com',
  //     name: 'Test User',
  //     metrics: {
  //       createMany: {
  //         data: [
  //           { heartRate: 72, steps: 3000, calories: 220, sleepScore: 85, stressLevel: 30, waterIntake: 2.5 },
  //           { heartRate: 76, steps: 4500, calories: 280, sleepScore: 88, stressLevel: 25, waterIntake: 3.0 },
  //           // Add more if needed
  //         ],
  //       },
  //     },
  //   },
  // })
}

main().finally(() => prisma.$disconnect())
