import { redirect, notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/current-user";
import { getZooDetail, getRatingForEdit } from "@/lib/data";
import { submitRating } from "@/lib/actions";
import { RATING_CATEGORIES, MAX_FAVORITE_ANIMALS } from "@/lib/categories";

function toDateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default async function RateZooPage({
  searchParams,
}: {
  searchParams: Promise<{ zooId?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/welcome");

  const { zooId } = await searchParams;
  if (!zooId) redirect("/");

  const [zoo, existingRating] = await Promise.all([
    getZooDetail(zooId),
    getRatingForEdit(user.id, zooId),
  ]);
  if (!zoo) notFound();

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-2xl font-black">Bedøm {zoo.name}</h1>

      <form action={submitRating} className="space-y-5">
        <input type="hidden" name="zooId" value={zoo.id} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {RATING_CATEGORIES.map((c) => (
            <div key={c.key}>
              <label className="mb-1 block text-sm font-semibold">
                {c.emoji} {c.label}
              </label>
              <input
                type="number"
                name={c.key}
                min={1}
                max={10}
                required
                defaultValue={existingRating ? existingRating[c.key] : 5}
                className="w-full rounded-lg border-2 border-stone-900 px-3 py-2"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">
            🌟 Yndlingsdyr
          </label>
          <input
            type="text"
            name="favoriteAnimals"
            defaultValue={existingRating?.favoriteAnimals.join(", ") ?? ""}
            placeholder="fx Giraf, Elefant, Løve"
            className="w-full rounded-lg border-2 border-stone-900 px-3 py-2"
          />
          <p className="mt-1 text-xs text-stone-500">
            Adskil med komma, maks. {MAX_FAVORITE_ANIMALS}.
          </p>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Kommentar</label>
          <textarea
            name="comment"
            defaultValue={existingRating?.comment ?? ""}
            rows={3}
            placeholder="Noget værd at huske?"
            className="w-full rounded-lg border-2 border-stone-900 px-3 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">
            Besøgsdato
          </label>
          <input
            type="date"
            name="visitDate"
            defaultValue={toDateInputValue(
              existingRating?.visitDate ?? new Date()
            )}
            className="w-full rounded-lg border-2 border-stone-900 px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-stone-900 px-4 py-3 font-semibold text-amber-50 hover:bg-stone-700"
        >
          {existingRating ? "Opdatér bedømmelse" : "Gem bedømmelse"}
        </button>
      </form>
    </div>
  );
}
