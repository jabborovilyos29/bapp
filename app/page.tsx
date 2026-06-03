import Link from "next/link";
import { CategoryGrid } from "@/components/category-nav";
import { ProductCard } from "@/components/product-card";
import { HeroSection } from "@/components/hero-section";
import { DeliveryBanner } from "@/components/delivery-banner";
import { Reveal } from "@/components/motion/reveal";
import { getPopularProducts } from "@/lib/data/products";

export default function Home() {
  const popular = getPopularProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <HeroSection />

      {/* Анимация доставки: машина → разлёт продуктов → сбор в корзину */}
      <DeliveryBanner />

      {/* Категории */}
      <section id="categories" className="mt-16 scroll-mt-20">
        <Reveal>
          <h2 className="mb-4 text-2xl font-bold text-zinc-900">Категории</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <CategoryGrid />
        </Reveal>
      </section>

      {/* Популярные товары */}
      <section className="mt-16">
        <Reveal>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-zinc-900">Популярное</h2>
            <Link
              href="/catalog"
              className="text-sm font-medium text-emerald-600 hover:underline"
            >
              Смотреть все →
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {popular.map((product, i) => (
            <Reveal key={product.id} delay={(i % 5) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Промо-блок «Как это работает» */}
      <section className="mt-16">
        <Reveal>
          <h2 className="mb-6 text-2xl font-bold text-zinc-900">
            Как это работает
          </h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: "🛍️", title: "Выберите товары", text: "Соберите корзину из свежих продуктов каталога." },
            { icon: "📍", title: "Укажите адрес", text: "Оформите заказ и выберите удобное время доставки." },
            { icon: "⚡", title: "Получите за 30 минут", text: "Курьер привезёт заказ быстро и бесплатно." },
          ].map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="text-4xl">{step.icon}</div>
                <h3 className="mt-3 font-semibold text-zinc-900">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-500">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
