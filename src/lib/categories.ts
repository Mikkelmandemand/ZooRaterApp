export const RATING_CATEGORIES = [
  { key: "animals", label: "Dyrene", emoji: "🐾" },
  { key: "parkExperience", label: "Parkoplevelse", emoji: "🎡" },
  { key: "catering", label: "Forplejning", emoji: "🍽️" },
] as const;

export type RatingCategoryKey = (typeof RATING_CATEGORIES)[number]["key"];

export const MAX_FAVORITE_ANIMALS = 5;

export function averageRating(rating: Record<RatingCategoryKey, number>) {
  const values = RATING_CATEGORIES.map((c) => rating[c.key]);
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}
