import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/current-user";
import { getMyRatings } from "@/lib/data";
import { averageRating } from "@/lib/categories";

export default async function MyRatingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/welcome");

  const ratings = await getMyRatings(user.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">
            {user.emoji} {user.name}s bedømmelser
          </h1>
          <p className="text-stone-600">
            {ratings.length} zoo{ratings.length === 1 ? "" : "er"} bedømt indtil videre.
          </p>
        </div>
        <Link
          href="/"
          className="shrink-0 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-amber-50 hover:bg-stone-700"
        >
          Bedøm en zoo
        </Link>
      </div>

      {ratings.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-stone-400 p-6 text-center text-stone-600">
          Du har ikke bedømt nogen zoologiske haver endnu.
        </p>
      ) : (
        <div className="space-y-3">
          {ratings.map((rating) => (
            <Link
              key={rating.id}
              href={`/me/rate?zooId=${rating.zooId}`}
              className="flex items-center justify-between rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[3px_3px_0_0_rgba(28,25,23,1)] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_rgba(28,25,23,1)]"
            >
              <div>
                <div className="font-bold">{rating.zoo.name}</div>
                {rating.zoo.location && (
                  <div className="text-sm text-stone-500">
                    {rating.zoo.location}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="text-xl font-black">
                  {averageRating(rating).toFixed(1)}
                  <span className="text-sm font-normal text-stone-500">
                    /10
                  </span>
                </div>
                <div className="text-xs text-stone-500">redigér</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
