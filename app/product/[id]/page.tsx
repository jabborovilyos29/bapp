import Link from "next/link";
import { notFound } from "next/navigation";
import { Chip } from "@heroui/react";
import { getProduct, getProductsByCategory, products } from "@/lib/data/products";
import { getCategory } from "@/lib/data/categories";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/product-card";
import { ProductDetailActions } from "@/components/product-detail-actions";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage(props: PageProps<"/product/[id]">) {
  const { id } = await props.params;
  const product = getProduct(id);
  if (!product) notFound();

  const category = getCategory(product.categoryId);
  const related = getProductsByCategory(product.categoryId)
    .filter((p) => p.id !== product.id)
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Хлебные крошки */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
        <Link href="/" className="hover:text-emerald-600">
          Главная
        </Link>
        <span>/</span>
        <Link
          href={`/catalog?category=${product.categoryId}`}
          className="hover:text-emerald-600"
        >
          {category?.name}
        </Link>
        <span>/</span>
        <span className="text-zinc-700">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-3xl bg-linear-to-br from-emerald-50 to-teal-50 text-[10rem]">
          {product.emoji}
        </div>

        <div className="flex flex-col gap-4">
          {category && (
            <Chip color="success" variant="soft" className="w-fit">
              {category.emoji} {category.name}
            </Chip>
          )}
          <h1 className="text-3xl font-bold text-zinc-900">{product.name}</h1>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-emerald-600">
              {formatPrice(product.price)}
            </span>
            <span className="text-zinc-400">за {product.unit}</span>
          </div>
          <p className="text-zinc-600">{product.description}</p>
          <div className="mt-2">
            <ProductDetailActions product={product} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-4 text-2xl font-bold text-zinc-900">
            Похожие товары
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
