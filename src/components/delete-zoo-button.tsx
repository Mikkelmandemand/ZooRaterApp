"use client";

export function DeleteZooButton({ zooName }: { zooName: string }) {
  return (
    <button
      type="submit"
      title={`Slet ${zooName}`}
      onClick={(e) => {
        if (!confirm(`Er du sikker på, at du vil slette "${zooName}"? Alle bedømmelser for zooen forsvinder også.`)) {
          e.preventDefault();
        }
      }}
      className="rounded-lg border-2 border-stone-900 px-2 py-1 text-sm hover:bg-red-100"
    >
      🗑️
    </button>
  );
}
