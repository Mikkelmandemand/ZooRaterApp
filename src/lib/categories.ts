export const RATING_CATEGORIES = [
  { key: "animals", label: "Dyr", emoji: "🐾" },
  { key: "facilities", label: "Faciliteter", emoji: "🧼" },
  { key: "food", label: "Mad", emoji: "🍟" },
  { key: "price", label: "Pris/Værdi", emoji: "💰" },
  { key: "kidFriendly", label: "Børnevenlighed", emoji: "🧒" },
  { key: "overall", label: "Samlet", emoji: "⭐" },
] as const;

export type RatingCategoryKey = (typeof RATING_CATEGORIES)[number]["key"];
