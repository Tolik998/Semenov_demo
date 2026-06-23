"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 scale-110" style={{ y }}>
        <Image
          src="/images/hero-bg.jpg"
          alt="СЕМЁНОВ — Ресторан и Сырная лавка"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,17,23,0.35)] via-[rgba(13,17,23,0.45)] to-[rgba(13,17,23,0.88)]" />
        {/* Navy color tint */}
        <div className="absolute inset-0 bg-[rgba(11,50,72,0.18)]" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8 flex items-center gap-4"
        >
          <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
          <span className="text-[10px] tracking-[0.32em] uppercase text-[#C8A76B] font-light">
            Петропавловск, Казахстан
          </span>
          <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-white mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <span className="block text-[72px] sm:text-[100px] lg:text-[130px] font-light leading-none tracking-[0.08em]">
            СЕМЁНОВ
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="text-[#BFC5CC] text-base sm:text-lg font-light tracking-[0.12em] mb-4 max-w-xl"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
        >
          Где живёт вкус — в каждом кусочке сыра, в каждом листе теста, в каждом языке пламени
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B] mb-12"
        >
          Restaurant &amp; Cheese Dairy
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#menu"
            className="px-10 py-4 bg-[#C8A76B] text-[#0D1117] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#D4B87A] transition-colors duration-300"
          >
            Смотреть меню
          </a>
          <a
            href="#contact"
            className="px-10 py-4 border border-[rgba(255,255,255,0.3)] text-white text-[11px] tracking-[0.2em] uppercase font-light hover:border-[rgba(200,167,107,0.6)] hover:text-[#C8A76B] transition-all duration-300"
          >
            Забронировать стол
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.25em] uppercase text-[#BFC5CC]/60">
            Прокрутите вниз
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-[#C8A76B]/60 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
