"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { USER_COOKIE } from "@/lib/constants";
import {
  RATING_CATEGORIES,
  MAX_FAVORITE_ANIMALS,
  type RatingCategoryKey,
} from "@/lib/categories";

const ONE_YEAR = 60 * 60 * 24 * 365;

export async function selectUser(formData: FormData) {
  const userId = String(formData.get("userId") ?? "");
  if (!userId) return;

  const cookieStore = await cookies();
  cookieStore.set(USER_COOKIE, userId, { maxAge: ONE_YEAR, path: "/" });
  redirect("/");
}

export async function createUser(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const emoji = String(formData.get("emoji") ?? "🦁");
  if (!name) return;

  const user = await prisma.user.upsert({
    where: { name },
    update: {},
    create: { name, emoji },
  });

  const cookieStore = await cookies();
  cookieStore.set(USER_COOKIE, user.id, { maxAge: ONE_YEAR, path: "/" });
  redirect("/");
}

export async function switchUser() {
  const cookieStore = await cookies();
  cookieStore.delete(USER_COOKIE);
  redirect("/welcome");
}

export async function createZoo(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const ticketPriceRaw = String(formData.get("ticketPrice") ?? "").trim();
  const ticketPrice = ticketPriceRaw ? Number(ticketPriceRaw) : null;

  if (!name) {
    redirect("/?fejl=navn-mangler");
  }

  const existing = await prisma.zoo.findFirst({
    where: { name: { equals: name, mode: "insensitive" } },
  });
  if (existing) {
    redirect("/?fejl=findes-allerede");
  }

  await prisma.zoo.create({
    data: {
      name,
      location: location || null,
      ticketPrice:
        ticketPrice !== null && !Number.isNaN(ticketPrice) ? ticketPrice : null,
    },
  });

  revalidatePath("/");
  redirect("/");
}

export async function deleteZoo(formData: FormData) {
  const zooId = String(formData.get("zooId") ?? "").trim();
  if (!zooId) return;

  await prisma.zoo.delete({ where: { id: zooId } });

  revalidatePath("/");
  revalidatePath("/me");
  redirect("/");
}

export async function submitRating(formData: FormData) {
  const cookieStore = await cookies();
  const userId = cookieStore.get(USER_COOKIE)?.value;
  if (!userId) redirect("/welcome");

  const zooId = String(formData.get("zooId") ?? "").trim();
  if (!zooId) redirect("/");

  const ratingValues = Object.fromEntries(
    RATING_CATEGORIES.map((c) => [
      c.key,
      Math.min(10, Math.max(1, Number(formData.get(c.key)) || 5)),
    ])
  ) as Record<RatingCategoryKey, number>;

  const favoriteAnimals = String(formData.get("favoriteAnimals") ?? "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean)
    .slice(0, MAX_FAVORITE_ANIMALS);

  const comment = String(formData.get("comment") ?? "").trim();
  const visitDateRaw = String(formData.get("visitDate") ?? "");
  const visitDate = visitDateRaw ? new Date(visitDateRaw) : new Date();

  await prisma.rating.upsert({
    where: { userId_zooId: { userId: userId as string, zooId } },
    update: {
      ...ratingValues,
      favoriteAnimals,
      comment: comment || null,
      visitDate,
    },
    create: {
      userId: userId as string,
      zooId,
      ...ratingValues,
      favoriteAnimals,
      comment: comment || null,
      visitDate,
    },
  });

  revalidatePath("/");
  revalidatePath(`/zoos/${zooId}`);
  revalidatePath("/me");
  redirect(`/zoos/${zooId}`);
}
