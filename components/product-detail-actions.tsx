"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, NumberField, Label, toast } from "@heroui/react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";

export function ProductDetailActions({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  function handleAdd() {
    addItem(product.id, quantity);
    toast.success("Добавлено в корзину", {
      description: `${product.emoji} ${product.name} × ${quantity}`,
      actionProps: {
        children: "В корзину",
        onPress: () => router.push("/cart"),
      },
    });
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
      <NumberField
        value={quantity}
        onChange={(v) => setQuantity(v ?? 1)}
        minValue={1}
        maxValue={99}
        className="w-full sm:w-auto"
      >
        <Label>Количество</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input className="w-20 text-center" />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>

      <Button size="lg" variant="primary" onPress={handleAdd}>
        Добавить в корзину
      </Button>
    </div>
  );
}
