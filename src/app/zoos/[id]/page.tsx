import Link from "next/link";
import { notFound } from "next/navigation";
import { getZooDetail } from "@/lib/data";
import { RATING_CATEGORIES } from "@/lib/categories";

export default async function ZooDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const zoo = await getZooDetail(id);
  if (!zoo) notFound();

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">{zoo.name}</h1>
          <p className="text-stone-600">
            {zoo.location}
            {zoo.location && zoo.ticketPrice !== null && " · "}
            {zoo.ticketPrice !== null && `${zoo.ticketPrice} kr`}
          </p>
        </div>
        <Link
          href={`/me/rate?zooId=${zoo.id}`}
          className="shrink-0 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-amber-50 hover:bg-stone-700"
        >
          Bedøm denne zoo
        </Link>
      </div>

      {zoo.ratings.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-stone-400 p-6 text-center text-stone-600">
          Ingen bedømmelser endnu — vær den første!
        </p>
      ) : (
        <div className="space-y-4">
          {zoo.ratings.map((rating) => (
            <div
              key={rating.id}
              className="rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[3px_3px_0_0_rgba(28,25,23,1)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">
                  {rating.user.emoji} {rating.user.name}
                </span>
                <span className="text-sm text-stone-500">
                  {rating.visitDate.toLocaleDateString("da-DK")}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                {RATING_CATEGORIES.map((c) => (
                  <span key={c.key}>
                    {c.emoji} {c.label}: <strong>{rating[c.key]}</strong>/10
                  </span>
                ))}
              </div>
              {rating.favoriteAnimals.length > 0 && (
                <p className="mt-2 text-sm">
                  🌟 Yndlingsdyr:{" "}
                  <span className="font-medium">
                    {rating.favoriteAnimals.join(", ")}
                  </span>
                </p>
              )}
              {rating.comment && (
                <p className="mt-2 text-sm italic text-stone-700">
                  &ldquo;{rating.comment}&rdquo;
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
