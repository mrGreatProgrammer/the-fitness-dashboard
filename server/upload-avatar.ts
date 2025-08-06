"use server";

import { writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { prisma } from "@/prisma/prisma";
// import { auth } from "@/auth"; // Your auth setup
// import { prisma } from "@/lib/prisma"; // Your prisma client

export async function uploadAvatar(formData: FormData) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;

  if (!user || !user.email) {
    throw new Error("Unauthorized");
  }

  const file: File | null = formData.get("avatar") as unknown as File;
  if (!file) {
    throw new Error("No file uploaded");
  }
    

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = file.name.split(".").pop();
  const fileName = `${user.email}-${Date.now()}.${ext}`;
  const filePath = path.join(process.cwd(), "public", "avatars", fileName);

  await writeFile(filePath, buffer);

  const avatarUrl = `/avatars/${fileName}`;

  await prisma.user.update({
    where: { email: user.email },
    data: { image: avatarUrl },
  });

  revalidatePath("/profile"); // if needed

  return { success: true, avatarUrl };
}
