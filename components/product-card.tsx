"use client";

import Link from "next/link";
import { Button, Card, toast } from "@heroui/react";
import { Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { lines, addItem, setQuantity } = useCart();
  const inCart = lines.find((l) => l.product.id === product.id);
  const quantity = inCart?.quantity ?? 0;

  function handleAdd() {
    addItem(product.id, 1);
    toast.success("Добавлено в корзину", {
      description: `${product.emoji} ${product.name}`,
    });
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <Link
        href={`/product/${product.id}`}
        className="flex aspect-square items-center justify-center bg-linear-to-br from-emerald-50 to-teal-50 text-6xl transition-transform hover:scale-105"
        aria-label={product.name}
      >
        <span>{product.emoji}</span>
      </Link>

      <Card.Content className="flex flex-1 flex-col gap-1 p-3">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 text-sm font-medium text-zinc-900 hover:text-emerald-600"
        >
          {product.name}
        </Link>
        <span className="text-xs text-zinc-400">за {product.unit}</span>
        <span className="mt-auto pt-1 text-base font-semibold text-zinc-900">
          {formatPrice(product.price)}
        </span>
      </Card.Content>

      <Card.Footer className="p-3 pt-0">
        {quantity === 0 ? (
          <Button fullWidth variant="primary" onPress={handleAdd}>
            В корзину
          </Button>
        ) : (
          <div className="flex w-full items-center justify-between gap-2">
            <Button
              isIconOnly
              variant="outline"
              aria-label="Уменьшить количество"
              onPress={() => setQuantity(product.id, quantity - 1)}
            >
              <Minus className="size-4" />
            </Button>
            <span className="min-w-8 text-center font-semibold tabular-nums">
              {quantity}
            </span>
            <Button
              isIconOnly
              variant="outline"
              aria-label="Увеличить количество"
              onPress={() => setQuantity(product.id, quantity + 1)}
            >
              <Plus className="size-4" />
            </Button>
          </div>
        )}
      </Card.Footer>
    </Card>
  );
}
