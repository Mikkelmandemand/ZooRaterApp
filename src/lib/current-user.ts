import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { USER_COOKIE } from "@/lib/constants";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(USER_COOKIE)?.value;
  if (!userId) return null;

  return prisma.user.findUnique({ where: { id: userId } });
}
