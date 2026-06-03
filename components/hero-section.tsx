"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

/** Декоративные плавающие продукты (фото) с параллаксом и лёгким покачиванием */
const FLOATERS = [
  // левая часть
  { img: "/img/apple.webp", className: "left-[3%] top-[16%]", depth: 90, delay: 0 },
  { img: "/img/pear.webp", className: "left-[8%] bottom-[12%]", depth: 60, delay: 1.1 },
  { img: "/img/banana.webp", className: "left-[1%] top-[48%]", depth: 70, delay: 0.4 },
  { img: "/img/cucumber.webp", className: "left-[38%] top-[4%]", depth: 200, delay: 0.9 },
  // правая часть (больше)
  { img: "/img/green-cabbage.webp", className: "right-[5%] top-[8%]", depth: 150, delay: 0.6 },
  { img: "/img/grapes.webp", className: "right-[8%] bottom-[14%]", depth: 120, delay: 0.3 },
  { img: "/img/orange.webp", className: "right-[30%] bottom-[6%]", depth: 100, delay: 1.4 },
  { img: "/img/raspberry.webp", className: "right-[2%] top-[44%]", depth: 130, delay: 1.7 },
  { img: "/img/lemon.webp", className: "right-[20%] top-[16%]", depth: 170, delay: 0.8 },
  { img: "/img/pineapple.webp", className: "right-[14%] top-[58%]", depth: 90, delay: 0.5 },
  { img: "/img/cherry.webp", className: "right-[34%] top-[34%]", depth: 150, delay: 1.0 },
  { img: "/img/tomato.webp", className: "right-[26%] bottom-[24%]", depth: 110, delay: 1.3 },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Контент уезжает вверх и слегка тает при скролле — эффект глубины
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-500 to-teal-600 px-6 py-16 text-white sm:px-12 sm:py-24"
    >
      {/* Параллакс-слой с продуктами */}
      {FLOATERS.map((f, i) => (
        <Floater key={i} {...f} progress={scrollYProgress} />
      ))}

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-xl"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur"
        >
          🚀 Доставим за 30 минут
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-4xl font-bold leading-tight sm:text-6xl"
        >
          Свежие продукты
          <br />с доставкой на дом
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 max-w-md text-base text-emerald-50 sm:text-lg"
        >
          Более 30 наименований фруктов, овощей, молочных продуктов и не только.
          Закажите прямо сейчас — привезём бесплатно.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            href="/catalog"
            className="inline-flex items-center rounded-xl bg-white px-6 py-3 text-base font-semibold text-emerald-700 shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105"
          >
            Перейти в каталог →
          </Link>
        </motion.div>
      </motion.div>

      {/* Подсказка о скролле */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}

function Floater({
  img,
  className,
  depth,
  delay,
  progress,
}: {
  img: string;
  className: string;
  depth: number;
  delay: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Чем больше depth, тем сильнее параллакс при скролле
  const y = useTransform(progress, [0, 1], [0, depth]);

  return (
    <motion.span
      style={{ y }}
      className={`pointer-events-none absolute select-none opacity-90 ${className}`}
    >
      <motion.span
        className="block"
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <Image
          src={img}
          alt=""
          width={160}
          height={160}
          priority
          className="h-16 w-16 object-contain drop-shadow-xl sm:h-28 sm:w-28"
        />
      </motion.span>
    </motion.span>
  );
}
