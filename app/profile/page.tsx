"use client";

import { useRouter } from "next/navigation";
import { Button, Card, Chip, Separator, Spinner } from "@heroui/react";
import { useAuth } from "@/lib/auth-context";
import { formatPrice } from "@/lib/format";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, ready, orders, logout } = useAuth();

  if (!ready) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="text-6xl">🔐</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">
          Вы не авторизованы
        </h1>
        <p className="mt-2 text-zinc-500">
          Войдите, чтобы увидеть профиль и историю заказов.
        </p>
        <Button
          variant="primary"
          size="lg"
          className="mt-6"
          onPress={() => router.push("/login?redirect=/profile")}
        >
          Войти
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Профиль */}
      <Card className="mb-8">
        <Card.Content className="flex flex-wrap items-center gap-4 p-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
            👤
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold text-zinc-900">{user.name}</h1>
            <p className="text-sm text-zinc-500">{user.email}</p>
            <p className="text-sm text-zinc-500">{user.phone}</p>
          </div>
          <Button variant="outline" onPress={logout}>
            Выйти
          </Button>
        </Card.Content>
      </Card>

      {/* История заказов */}
      <h2 className="mb-4 text-xl font-bold text-zinc-900">История заказов</h2>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 py-16 text-center">
          <p className="text-4xl">📦</p>
          <p className="mt-3 text-zinc-500">У вас пока нет заказов.</p>
          <Button
            variant="primary"
            className="mt-4"
            onPress={() => router.push("/catalog")}
          >
            Сделать первый заказ
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <Card.Header className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Card.Title>Заказ № {order.id}</Card.Title>
                  <Card.Description>{formatDate(order.createdAt)}</Card.Description>
                </div>
                <Chip color="success" variant="soft">
                  Принят
                </Chip>
              </Card.Header>
              <Card.Content className="p-4 pt-0">
                <ul className="flex flex-col gap-1 text-sm text-zinc-600">
                  {order.items.map((item) => (
                    <li
                      key={item.productId}
                      className="flex justify-between gap-2"
                    >
                      <span className="truncate">
                        {item.emoji} {item.name} × {item.quantity}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <Separator className="my-3" />
                <div className="flex flex-col gap-1 text-sm text-zinc-500">
                  <div className="flex justify-between">
                    <span>Адрес</span>
                    <span className="text-right text-zinc-700">
                      {order.address}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Доставка</span>
                    <span className="text-zinc-700">{order.deliveryTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Оплата</span>
                    <span className="text-zinc-700">
                      {order.payment === "cash"
                        ? "Наличными"
                        : "Картой курьеру"}
                    </span>
                  </div>
                  {order.comment && (
                    <div className="flex justify-between">
                      <span>Комментарий</span>
                      <span className="text-right text-zinc-700">
                        {order.comment}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex justify-between text-base font-bold text-zinc-900">
                  <span>Итого</span>
                  <span className="tabular-nums">{formatPrice(order.total)}</span>
                </div>
              </Card.Content>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
