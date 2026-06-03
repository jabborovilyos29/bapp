import Link from "next/link";
import { Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="text-2xl">🥬</span>
            <span className="text-xl text-emerald-600">Свежо</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-zinc-500">
            Доставка свежих продуктов на дом за 30 минут. Качество, которому
            можно доверять.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900">Навигация</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-500">
            <li>
              <Link href="/" className="hover:text-emerald-600">
                Главная
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="hover:text-emerald-600">
                Каталог
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-emerald-600">
                Корзина
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-zinc-900">Контакты</h3>
          <ul className="mt-3 space-y-2 text-sm text-zinc-500">
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-emerald-600" /> +992 (00) 000-00-00
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-emerald-600" /> hello@svezho.tj
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 text-emerald-600" /> Ежедневно с 8:00 до
              23:00
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-zinc-100 py-4 text-center text-xs text-zinc-400">
        © 2026 Свежо. Демо-проект доставки продуктов.
      </div>
    </footer>
  );
}
