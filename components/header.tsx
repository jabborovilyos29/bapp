"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Badge, Button } from "@heroui/react";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { useSplashPhase } from "@/lib/splash-context";

export function Header() {
  const router = useRouter();
  const { count } = useCart();
  const { user, ready, logout } = useAuth();
  const phase = useSplashPhase();

  // Лого в шапке появляется после заставки (в фазах flying/settled).
  // Во время полёта поднимаем z-index шапки выше оверлея заставки.
  const showLogo = phase === "flying" || phase === "settled";

  return (
    <header
      className={`sticky top-0 border-b border-zinc-200 bg-white/90 backdrop-blur ${
        phase === "flying" ? "z-130" : "z-50"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        {showLogo ? (
          <Link
            href="/"
            aria-label="На главную"
            className="flex shrink-0 items-center"
          >
            <motion.div
              layoutId="brand-logo"
              className="flex items-center gap-2 font-bold"
            >
              <span className="text-2xl">🥬</span>
              <span className="text-xl tracking-tight text-emerald-600">
                Свежо
              </span>
            </motion.div>
          </Link>
        ) : (
          // Заглушка резервирует место, пока лого на заставке
          <div className="h-8 w-28 shrink-0" aria-hidden />
        )}

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink href="/">Главная</NavLink>
          <NavLink href="/catalog">Каталог</NavLink>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <Badge.Anchor>
            <Button
              isIconOnly
              variant="ghost"
              aria-label="Корзина"
              onPress={() => router.push("/cart")}
            >
              <ShoppingCart className="size-5" />
            </Button>
            {count > 0 && (
              <Badge color="danger" size="sm">
                {count}
              </Badge>
            )}
          </Badge.Anchor>

          {ready && user ? (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                onPress={() => router.push("/profile")}
                className="max-w-32"
              >
                <User className="size-4 shrink-0" />
                <span className="truncate">{user.name.split(" ")[0]}</span>
              </Button>
              <Button
                isIconOnly
                variant="ghost"
                aria-label="Выйти"
                onPress={logout}
              >
                <LogOut className="size-5" />
              </Button>
            </div>
          ) : (
            <Button variant="primary" onPress={() => router.push("/login")}>
              Войти
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-emerald-600"
    >
      {children}
    </Link>
  );
}
