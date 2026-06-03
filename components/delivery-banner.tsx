"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Truck, ShoppingCart } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";

// Один набор продуктов (фото из /public/img): появляются вдоль пути машины →
// разлетаются → дрейфуют вниз → слетаются в корзину. road.left — старт,
// scatter — точка разлёта (% от карточки), scale — финальный размер.
const PRODUCTS = [
  { img: "/img/apple.webp", road: "8%", scatter: { left: "10%", top: "30%" }, scale: 1.4 },
  { img: "/img/green-cabbage.webp", road: "16%", scatter: { left: "5%", top: "46%" }, scale: 1.0 },
  { img: "/img/banana.webp", road: "24%", scatter: { left: "22%", top: "26%" }, scale: 0.9 },
  { img: "/img/pear.webp", road: "32%", scatter: { left: "33%", top: "50%" }, scale: 1.3 },
  { img: "/img/grapes.webp", road: "40%", scatter: { left: "44%", top: "30%" }, scale: 1.0 },
  { img: "/img/cucumber.webp", road: "48%", scatter: { left: "50%", top: "52%" }, scale: 1.5 },
  { img: "/img/orange.webp", road: "56%", scatter: { left: "61%", top: "28%" }, scale: 0.95 },
  { img: "/img/lemon.webp", road: "64%", scatter: { left: "72%", top: "48%" }, scale: 1.3 },
  { img: "/img/raspberry.webp", road: "72%", scatter: { left: "82%", top: "32%" }, scale: 1.0 },
  { img: "/img/tomato.webp", road: "80%", scatter: { left: "90%", top: "50%" }, scale: 1.45 },
];

export function DeliveryBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Машина едет вправо (0→0.14), затем полностью уезжает и исчезает к 0.24
  const carLeft = useTransform(scrollYProgress, [0, 0.14, 0.2], ["3%", "88%", "115%"]);
  const carBob = useTransform(
    scrollYProgress,
    [0, 0.04, 0.08, 0.12, 0.14],
    [0, -6, 0, -6, 0],
  );
  const carOpacity = useTransform(scrollYProgress, [0, 0.18, 0.24], [1, 1, 0]);
  const dustOpacity = useTransform(
    scrollYProgress,
    [0.02, 0.07, 0.13, 0.2],
    [0, 0.8, 0.8, 0],
  );

  // Слоган проявляется слева направо при проезде машины
  const revealRight = useTransform(scrollYProgress, [0.02, 0.13], [100, 0]);
  const clipPath = useMotionTemplate`inset(0% ${revealRight}% 0% 0%)`;
  // CTA проявляется ТЕМ ЖЕ clip-эффектом слева направо, после ухода машины
  const ctaRevealRight = useTransform(scrollYProgress, [0.3, 0.42], [100, 0]);
  const ctaClip = useMotionTemplate`inset(0% ${ctaRevealRight}% 0% 0%)`;
  // Весь блок держится до 0.5, потом гаснет и уезжает вверх
  const phase1Opacity = useTransform(scrollYProgress, [0.5, 0.56], [1, 0]);
  const phase1Y = useTransform(scrollYProgress, [0.5, 0.56], [0, -40]);

  // Корзина появляется после ухода слогана, ловит продукты, едет вправо и ДЕРЖИТСЯ до конца
  const cartOpacity = useTransform(scrollYProgress, [0.57, 0.63, 1], [0, 1, 1]);
  const cartLeft = useTransform(
    scrollYProgress,
    [0, 0.66, 0.74, 1],
    ["50%", "50%", "72%", "72%"],
  );
  const cartScale = useTransform(
    scrollYProgress,
    [0.57, 0.64, 0.66, 0.74, 1],
    [0.6, 1, 1, 1.4, 1.4],
  );
  const cartBob = useTransform(
    scrollYProgress,
    [0.63, 0.68, 0.72, 0.76],
    [0, -14, -6, 0],
  );

  // Левый блок «огромный выбор» + кнопки — появляется к 0.8 и держится до конца
  const textOpacity = useTransform(scrollYProgress, [0.72, 0.8, 1], [0, 1, 1]);
  const textX = useTransform(scrollYProgress, [0.72, 0.8], [-40, 0]);

  // Слоган+CTA размонтируется только после полного ухода (надёжнее opacity), на реверсе возвращается
  const [showIntro, setShowIntro] = useState(true);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShowIntro(v < 0.58);
  });

  return (
    <section ref={ref} className="relative my-16 h-[440vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="relative h-[90vh] w-full overflow-hidden rounded-3xl bg-linear-to-b from-sky-50 to-emerald-50">
          {/* Слоган + CTA: гаснет к 0.44 и размонтируется к 0.46; на реверсе возвращается */}
          {showIntro && (
          <motion.div
            style={{ opacity: phase1Opacity, y: phase1Y }}
            className="absolute left-1/2 top-[12%] z-20 w-full max-w-3xl -translate-x-1/2 px-6 text-center"
          >
            <div className="relative">
              <h2
                aria-hidden
                className="text-3xl font-bold text-transparent sm:text-5xl"
              >
                Доставляем быстро и бесплатно
              </h2>
              <motion.h2
                style={{ clipPath }}
                className="absolute inset-0 text-3xl font-bold text-zinc-900 sm:text-5xl"
              >
                Доставляем <span className="text-emerald-600">быстро</span> и
                бесплатно
              </motion.h2>
            </div>
            <motion.div style={{ clipPath: ctaClip }}>
              <p className="mt-4 text-base text-zinc-500 sm:text-lg">
                Свежие продукты у двери за 30 минут
              </p>
              <Link
                href="/catalog"
                className="mt-6 inline-flex items-center rounded-xl bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105"
              >
                Заказать прямо сейчас →
              </Link>
            </motion.div>
          </motion.div>
          )}

          {/* Финал: левый блок «огромный выбор» + кнопки (уровень корзины) */}
          <motion.div
            style={{ opacity: textOpacity, x: textX }}
            className="absolute left-[6%] top-1/2 z-20 max-w-sm -translate-y-1/2"
          >
            <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl">
              У нас <span className="text-emerald-600">огромный выбор</span>
            </h2>
            <p className="mt-3 text-base text-zinc-500 sm:text-lg">
              Сотни свежих товаров — фрукты, овощи, молочное, выпечка и не
              только. Собирайте заказ в пару кликов.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#categories"
                className="inline-flex items-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105"
              >
                Категории
              </a>
              <Link
                href="/catalog"
                className="inline-flex items-center rounded-xl border border-emerald-300 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                Посмотреть все продукты
              </Link>
            </div>
          </motion.div>

          {/* Продукты (фото): появление → разлёт → дрейф → сбор в корзину */}
          {PRODUCTS.map((p, i) => (
            <SceneProduct
              key={p.img}
              progress={scrollYProgress}
              index={i}
              {...p}
            />
          ))}

          {/* Корзина: появляется после слогана, на уровне текста, держится */}
          <motion.div
            style={{ left: cartLeft, opacity: cartOpacity }}
            className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <motion.span
              style={{ scale: cartScale, y: cartBob }}
              className="block text-emerald-600"
            >
              <ShoppingCart className="size-20 sm:size-28" strokeWidth={1.5} />
            </motion.span>
          </motion.div>

          {/* Машина */}
          <motion.div
            style={{ left: carLeft, opacity: carOpacity }}
            className="absolute top-[55%] z-10 -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <motion.div style={{ y: carBob }} className="relative">
              <motion.span
                style={{ opacity: dustOpacity }}
                className="absolute -left-8 bottom-1 text-2xl"
              >
                💨
              </motion.span>
              {/* Грузовик-доставка (lucide), смотрит вправо по умолчанию */}
              <Truck className="size-16 text-emerald-600 sm:size-20" strokeWidth={1.5} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SceneProduct({
  progress,
  index,
  img,
  road,
  scatter,
  scale,
}: {
  progress: MotionValue<number>;
  index: number;
  img: string;
  road: string;
  scatter: { left: string; top: string };
  scale: number;
}) {
  const appearStart = 0.0 + index * 0.012;
  const scatterStart = appearStart + 0.02;
  const scatterEnd = scatterStart + 0.05;
  // Сбор после ухода слогана (≥0.56), у каждого своя скорость → финиш вразнобой
  const gatherStart = 0.54;
  const gatherEnd = 0.62 + index * 0.013;
  // Точка ниже исходного разлёта — продукты плавно сползают вниз
  const driftTop = `${parseFloat(scatter.top) + 20}%`;

  const left = useTransform(
    progress,
    [scatterStart, scatterEnd, gatherStart, gatherEnd],
    [road, scatter.left, scatter.left, "50%"],
  );
  const top = useTransform(
    progress,
    [scatterStart, scatterEnd, gatherStart, gatherEnd],
    ["55%", scatter.top, driftTop, "50%"],
  );
  const opacity = useTransform(
    progress,
    [appearStart, appearStart + 0.04, gatherEnd - 0.04, gatherEnd],
    [0, 1, 1, 0],
  );
  const s = useTransform(
    progress,
    [appearStart, appearStart + 0.05, gatherStart, gatherEnd],
    [0.4, scale, scale, 0],
  );

  return (
    <motion.span
      style={{ left, top, opacity }}
      className="absolute z-15 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.span style={{ scale: s }} className="block">
        <motion.span
          className="block"
          animate={{ y: [0, -8, 0], rotate: [0, 6, -6, 0] }}
          transition={{
            duration: 3 + (index % 3),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.18,
          }}
        >
          <Image
            src={img}
            alt=""
            width={80}
            height={80}
            className="h-14 w-14 object-contain drop-shadow-md sm:h-20 sm:w-20"
          />
        </motion.span>
      </motion.span>
    </motion.span>
  );
}
