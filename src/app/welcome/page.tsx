import { getUsers } from "@/lib/data";
import { selectUser, createUser } from "@/lib/actions";

const EMOJI_OPTIONS = [
  "🦁", "🐯", "🐼", "🦒", "🐘", "🐵", "🦊", "🐨", "🐧", "🦋", "🐢", "🦓",
];

export default async function WelcomePage() {
  const users = await getUsers();

  return (
    <div className="mx-auto max-w-md space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-black">Hvem bedømmer i dag?</h1>
        <p className="mt-1 text-stone-600">Vælg dit navn for at komme i gang.</p>
      </div>

      {users.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {users.map((u) => (
            <form key={u.id} action={selectUser}>
              <input type="hidden" name="userId" value={u.id} />
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-xl border-2 border-stone-900 bg-white px-4 py-3 text-left font-semibold shadow-[3px_3px_0_0_rgba(28,25,23,1)] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_rgba(28,25,23,1)]"
              >
                <span className="text-2xl">{u.emoji}</span>
                <span>{u.name}</span>
              </button>
            </form>
          ))}
        </div>
      )}

      <div className="rounded-xl border-2 border-dashed border-stone-400 p-4">
        <h2 className="mb-3 font-bold">Tilføj et familiemedlem</h2>
        <form action={createUser} className="space-y-3">
          <input
            type="text"
            name="name"
            required
            placeholder="Navn"
            className="w-full rounded-lg border-2 border-stone-900 px-3 py-2"
          />
          <div className="flex flex-wrap gap-2">
            {EMOJI_OPTIONS.map((emoji, i) => (
              <label key={emoji} className="cursor-pointer">
                <input
                  type="radio"
                  name="emoji"
                  value={emoji}
                  defaultChecked={i === 0}
                  className="peer sr-only"
                />
                <span className="block rounded-lg border-2 border-stone-300 px-2 py-1 text-xl peer-checked:border-stone-900 peer-checked:bg-amber-100">
                  {emoji}
                </span>
              </label>
            ))}
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-stone-900 px-4 py-2 font-semibold text-amber-50 hover:bg-stone-700"
          >
            Vær med
          </button>
        </form>
      </div>
    </div>
  );
}
