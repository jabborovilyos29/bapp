"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Separator } from "@heroui/react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const router = useRouter();
  const { lines, total, count, setQuantity, removeItem } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">
          Корзина пуста
        </h1>
        <p className="mt-2 text-zinc-500">
          Загляните в каталог и добавьте свежие продукты.
        </p>
        <Button
          variant="primary"
          size="lg"
          className="mt-6"
          onPress={() => router.push("/catalog")}
        >
          В каталог
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl">
        Корзина
      </h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Список товаров */}
        <div className="flex flex-col gap-3">
          {lines.map(({ product, quantity }) => (
            <Card key={product.id}>
              <Card.Content className="flex items-center gap-4 p-3">
                <Link
                  href={`/product/${product.id}`}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-emerald-50 to-teal-50 text-3xl"
                >
                  {product.emoji}
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${product.id}`}
                    className="block truncate font-medium text-zinc-900 hover:text-emerald-600"
                  >
                    {product.name}
                  </Link>
                  <span className="text-sm text-zinc-400">
                    {formatPrice(product.price)} / {product.unit}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    isIconOnly
                    size="sm"
                    variant="outline"
                    aria-label="Уменьшить"
                    onPress={() => setQuantity(product.id, quantity - 1)}
                  >
                    <Minus className="size-4" />
                  </Button>
                  <span className="min-w-8 text-center font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="outline"
                    aria-label="Увеличить"
                    onPress={() => setQuantity(product.id, quantity + 1)}
                  >
                    <Plus className="size-4" />
                  </Button>
                </div>

                <div className="hidden w-24 text-right font-semibold tabular-nums sm:block">
                  {formatPrice(product.price * quantity)}
                </div>

                <Button
                  isIconOnly
                  size="sm"
                  variant="ghost"
                  aria-label="Удалить"
                  onPress={() => removeItem(product.id)}
                >
                  <Trash2 className="size-4 text-red-500" />
                </Button>
              </Card.Content>
            </Card>
          ))}
        </div>

        {/* Итого */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <Card.Header>
              <Card.Title>Итого</Card.Title>
            </Card.Header>
            <Card.Content className="flex flex-col gap-2 p-4 pt-0">
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Товаров</span>
                <span className="tabular-nums">{count} шт</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Доставка</span>
                <span className="text-emerald-600">Бесплатно</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-lg font-bold text-zinc-900">
                <span>К оплате</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                className="mt-3"
                onPress={() => router.push("/checkout")}
              >
                Оформить заказ
              </Button>
              <Button
                variant="ghost"
                fullWidth
                onPress={() => router.push("/catalog")}
              >
                Продолжить покупки
              </Button>
            </Card.Content>
          </Card>
        </div>
      </div>
    </div>
  );
}
