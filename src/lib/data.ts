import { prisma } from "@/lib/prisma";
import { averageRating } from "@/lib/categories";

function average(values: number[]) {
  if (values.length === 0) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export async function getUsers() {
  return prisma.user.findMany({ orderBy: { createdAt: "asc" } });
}

export async function getOverview() {
  const zoos = await prisma.zoo.findMany({
    include: { ratings: true },
  });

  const withAverages = zoos.map((zoo) => ({
    id: zoo.id,
    name: zoo.name,
    location: zoo.location,
    ticketPrice: zoo.ticketPrice,
    raterCount: zoo.ratings.length,
    overallScore: average(zoo.ratings.map((r) => averageRating(r))),
  }));

  return withAverages.sort(
    (a, b) => (b.overallScore ?? -1) - (a.overallScore ?? -1)
  );
}

export async function getZooDetail(zooId: string) {
  return prisma.zoo.findUnique({
    where: { id: zooId },
    include: {
      ratings: {
        include: { user: true },
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export async function getMyRatings(userId: string) {
  return prisma.rating.findMany({
    where: { userId },
    include: { zoo: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getRatingForEdit(userId: string, zooId: string) {
  return prisma.rating.findUnique({
    where: { userId_zooId: { userId, zooId } },
  });
}
