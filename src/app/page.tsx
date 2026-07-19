import Link from "next/link";
import { getOverview } from "@/lib/data";
import { createZoo, deleteZoo } from "@/lib/actions";
import { DeleteZooButton } from "@/components/delete-zoo-button";

function formatScore(score: number | null) {
  return score === null ? "—" : score.toFixed(1);
}

const ERROR_MESSAGES: Record<string, string> = {
  "navn-mangler": "Zooen skal have et navn.",
  "findes-allerede": "Den zoo findes allerede.",
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ fejl?: string }>;
}) {
  const [zoos, { fejl }] = await Promise.all([getOverview(), searchParams]);
  const errorMessage = fejl ? ERROR_MESSAGES[fejl] : undefined;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black">🏆 Ranglisten</h1>
        <p className="text-stone-600">Rangeret efter gennemsnitlig samlet bedømmelse.</p>
      </div>

      {errorMessage && (
        <p className="rounded-lg border-2 border-red-700 bg-red-50 px-4 py-2 text-red-800">
          {errorMessage}
        </p>
      )}

      <div className="rounded-xl border-2 border-dashed border-stone-400 p-4">
        <h2 className="mb-3 font-bold">Tilføj en zoo</h2>
        <form action={createZoo} className="flex flex-wrap gap-3">
          <input
            type="text"
            name="name"
            required
            placeholder="Navn på zoo"
            className="min-w-0 flex-1 rounded-lg border-2 border-stone-900 px-3 py-2"
          />
          <input
            type="text"
            name="location"
            placeholder="Sted (valgfrit)"
            className="min-w-0 flex-1 rounded-lg border-2 border-stone-900 px-3 py-2"
          />
          <input
            type="number"
            name="ticketPrice"
            min={0}
            placeholder="Pris (kr)"
            className="w-32 min-w-0 rounded-lg border-2 border-stone-900 px-3 py-2"
          />
          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 font-semibold text-amber-50 hover:bg-stone-700"
          >
            Tilføj
          </button>
        </form>
      </div>

      {zoos.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-stone-400 p-6 text-center text-stone-600">
          Ingen zoologiske haver endnu — tilføj den første ovenfor.
        </p>
      ) : (
        <div className="space-y-3">
          {zoos.map((zoo, index) => (
            <div
              key={zoo.id}
              className="flex items-center justify-between gap-4 rounded-xl border-2 border-stone-900 bg-white p-4 shadow-[3px_3px_0_0_rgba(28,25,23,1)]"
            >
              <Link href={`/zoos/${zoo.id}`} className="min-w-0 flex-1 hover:underline">
                <span className="mr-2 text-stone-400">#{index + 1}</span>
                <span className="text-lg font-bold">{zoo.name}</span>
                {zoo.location && (
                  <span className="ml-2 text-sm text-stone-500">
                    {zoo.location}
                  </span>
                )}
                {zoo.ticketPrice !== null && (
                  <span className="ml-2 text-sm text-stone-500">
                    · {zoo.ticketPrice} kr
                  </span>
                )}
              </Link>
              <div className="text-right">
                <div className="text-2xl font-black">
                  {formatScore(zoo.overallScore)}
                  <span className="text-sm font-normal text-stone-500">/10</span>
                </div>
                <div className="text-xs text-stone-500">
                  {zoo.raterCount} bedømmelse{zoo.raterCount === 1 ? "" : "r"}
                </div>
              </div>
              <form action={deleteZoo}>
                <input type="hidden" name="zooId" value={zoo.id} />
                <DeleteZooButton zooName={zoo.name} />
              </form>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
