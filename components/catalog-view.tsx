"use client";

import { useMemo, useState } from "react";
import { Button, SearchField } from "@heroui/react";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { ProductCard } from "@/components/product-card";

interface CatalogViewProps {
  initialQuery: string;
  initialCategory: string;
}

export function CatalogView({
  initialQuery,
  initialCategory,
}: CatalogViewProps) {
  const [term, setTerm] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const filtered = useMemo(() => {
    const t = term.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory && p.categoryId !== activeCategory) return false;
      if (
        t &&
        !p.name.toLowerCase().includes(t) &&
        !p.description.toLowerCase().includes(t)
      ) {
        return false;
      }
      return true;
    });
  }, [term, activeCategory]);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">Каталог</h1>
        <SearchField
          aria-label="Поиск в каталоге"
          value={term}
          onChange={setTerm}
          className="w-full max-w-xs"
        >
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Найти товар…" />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
      </div>

      {/* Фильтр по категориям */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={activeCategory === "" ? "primary" : "outline"}
          onPress={() => setActiveCategory("")}
        >
          Все
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            size="sm"
            variant={activeCategory === category.id ? "primary" : "outline"}
            onPress={() => setActiveCategory(category.id)}
          >
            {category.emoji} {category.name}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 py-20 text-center">
          <p className="text-4xl">🔍</p>
          <p className="mt-3 text-zinc-500">
            Ничего не найдено. Попробуйте изменить запрос или категорию.
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-zinc-500">
            Найдено товаров: {filtered.length}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
