import type { Category } from "@/lib/types";

export const categories: Category[] = [
  { id: "fruits", slug: "fruits", name: "Фрукты и овощи", emoji: "🥬" },
  { id: "dairy", slug: "dairy", name: "Молочные продукты", emoji: "🥛" },
  { id: "bakery", slug: "bakery", name: "Хлеб и выпечка", emoji: "🍞" },
  { id: "meat", slug: "meat", name: "Мясо и рыба", emoji: "🥩" },
  { id: "drinks", slug: "drinks", name: "Напитки", emoji: "🥤" },
  { id: "grocery", slug: "grocery", name: "Бакалея", emoji: "🛒" },
  { id: "sweets", slug: "sweets", name: "Снеки и сладости", emoji: "🍫" },
];

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
