"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Card,
  Input,
  Label,
  ListBox,
  Select,
  Separator,
  Spinner,
  TextArea,
  TextField,
} from "@heroui/react";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import type { Order, PaymentMethod, User } from "@/lib/types";

const DELIVERY_SLOTS = [
  { id: "asap", label: "Как можно скорее (30–60 мин)" },
  { id: "today-evening", label: "Сегодня, 18:00–20:00" },
  { id: "tomorrow-morning", label: "Завтра, 10:00–12:00" },
  { id: "tomorrow-evening", label: "Завтра, 18:00–20:00" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user, ready } = useAuth();
  const { lines } = useCart();

  // Ждём загрузку авторизации из localStorage
  if (!ready) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  // Требуется авторизация
  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-6xl">🔐</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">
          Войдите, чтобы оформить заказ
        </h1>
        <p className="mt-2 text-zinc-500">
          Авторизация нужна, чтобы сохранить заказ и историю покупок.
        </p>
        <Button
          variant="primary"
          size="lg"
          className="mt-6"
          onPress={() => router.push("/login?redirect=/checkout")}
        >
          Войти или зарегистрироваться
        </Button>
      </div>
    );
  }

  // Пустая корзина
  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">Корзина пуста</h1>
        <Button
          variant="primary"
          className="mt-6"
          onPress={() => router.push("/catalog")}
        >
          В каталог
        </Button>
      </div>
    );
  }

  return <CheckoutForm user={user} />;
}

/** Форма оформления. Монтируется только когда пользователь авторизован,
 *  поэтому поля префиллятся из профиля прямо в useState — без эффектов. */
function CheckoutForm({ user }: { user: User }) {
  const router = useRouter();
  const { addOrder } = useAuth();
  const { lines, total, count, clear } = useCart();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState("");
  const [slot, setSlot] = useState<string>("asap");
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);

  // Экран успешного оформления
  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-6xl">✅</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">Заказ оформлен!</h1>
        <p className="mt-2 text-zinc-500">
          Заказ № {placed.id} принят. Мы свяжемся с вами для подтверждения.
        </p>
        <p className="mt-1 text-lg font-semibold text-zinc-900">
          Сумма: {formatPrice(placed.total)}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="primary" onPress={() => router.push("/profile")}>
            Мои заказы
          </Button>
          <Button variant="outline" onPress={() => router.push("/catalog")}>
            В каталог
          </Button>
        </div>
      </div>
    );
  }

  function handlePlaceOrder() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Заполните имя, телефон и адрес доставки.");
      return;
    }
    const slotLabel = DELIVERY_SLOTS.find((s) => s.id === slot)?.label ?? slot;
    const order: Order = {
      id: String(Date.now()).slice(-8),
      createdAt: new Date().toISOString(),
      items: lines.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        emoji: product.emoji,
        unit: product.unit,
        price: product.price,
        quantity,
      })),
      total,
      address: address.trim(),
      deliveryTime: slotLabel,
      payment,
      comment: comment.trim() || undefined,
    };
    addOrder(order);
    clear();
    setPlaced(order);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 sm:text-3xl">
        Оформление заказа
      </h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Форма */}
        <Card>
          <Card.Content className="flex flex-col gap-5 p-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField value={name} onChange={setName} isRequired>
                <Label>Имя</Label>
                <Input placeholder="Иван Иванов" />
              </TextField>
              <TextField
                value={phone}
                onChange={setPhone}
                type="tel"
                isRequired
              >
                <Label>Телефон</Label>
                <Input placeholder="+992 00 000 00 00" />
              </TextField>
            </div>

            <TextField value={address} onChange={setAddress} isRequired>
              <Label>Адрес доставки</Label>
              <Input placeholder="Улица, дом, квартира" />
            </TextField>

            <Select
              placeholder="Выберите время"
              value={slot}
              onChange={(value) => setSlot(String(value))}
            >
              <Label>Время доставки</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  {DELIVERY_SLOTS.map((s) => (
                    <ListBox.Item key={s.id} id={s.id} textValue={s.label}>
                      {s.label}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>

            <div>
              <span className="mb-2 block text-sm font-medium text-zinc-700">
                Способ оплаты
              </span>
              <div className="flex gap-2">
                <Button
                  variant={payment === "cash" ? "primary" : "outline"}
                  onPress={() => setPayment("cash")}
                >
                  💵 Наличными
                </Button>
                <Button
                  variant={payment === "card" ? "primary" : "outline"}
                  onPress={() => setPayment("card")}
                >
                  💳 Картой курьеру
                </Button>
              </div>
            </div>

            <TextField value={comment} onChange={setComment}>
              <Label>Комментарий к заказу</Label>
              <TextArea placeholder="Например: позвонить за час, код домофона…" />
            </TextField>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}
          </Card.Content>
        </Card>

        {/* Сводка заказа */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <Card.Header>
              <Card.Title>Ваш заказ</Card.Title>
            </Card.Header>
            <Card.Content className="flex flex-col gap-2 p-4 pt-0">
              <ul className="flex flex-col gap-1 text-sm">
                {lines.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex justify-between gap-2 text-zinc-600"
                  >
                    <span className="truncate">
                      {product.emoji} {product.name} × {quantity}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {formatPrice(product.price * quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <Separator className="my-2" />
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Товаров</span>
                <span className="tabular-nums">{count} шт</span>
              </div>
              <div className="flex justify-between text-sm text-zinc-500">
                <span>Доставка</span>
                <span className="text-emerald-600">Бесплатно</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-zinc-900">
                <span>К оплате</span>
                <span className="tabular-nums">{formatPrice(total)}</span>
              </div>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                className="mt-3"
                onPress={handlePlaceOrder}
              >
                Подтвердить заказ
              </Button>
              <Button
                variant="ghost"
                fullWidth
                onPress={() => router.push("/cart")}
              >
                Вернуться в корзину
              </Button>
            </Card.Content>
          </Card>
        </div>
      </div>
    </div>
  );
}
