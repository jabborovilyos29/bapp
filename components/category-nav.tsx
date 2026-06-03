import Link from "next/link";
import { categories } from "@/lib/data/categories";

/** Сетка категорий для главной страницы */
export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/catalog?category=${category.id}`}
          className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
            {category.emoji}
          </span>
          <span className="text-sm font-medium text-zinc-800">
            {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
