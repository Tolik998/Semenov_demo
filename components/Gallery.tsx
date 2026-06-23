"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const galleryItems = [
  {
    src: "/images/gallery-cheese.jpg",
    alt: "Сыры ручного производства СЕМЁНОВ",
    label: "Сырная лавка",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/gallery-pizza.jpg",
    alt: "Пицца из дровяной печи",
    label: "Дровяная печь",
    span: "col-span-1",
  },
  {
    src: "/images/gallery-breakfast.jpg",
    alt: "Авторские завтраки СЕМЁНОВ",
    label: "Завтраки",
    span: "col-span-1",
  },
  {
    src: "/images/gallery-interior.jpg",
    alt: "Интерьер ресторана СЕМЁНОВ",
    label: "Интерьер",
    span: "col-span-2",
  },
  {
    src: "/images/gallery-steak.jpg",
    alt: "Стейк Рибай",
    label: "Мясо на огне",
    span: "col-span-1",
  },
  {
    src: "/images/gallery-pasta.jpg",
    alt: "Домашняя паста",
    label: "Паста",
    span: "col-span-1",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="gallery" className="py-28 lg:py-36 bg-[#0D1117]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                Галерея
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[42px] sm:text-[58px] font-light leading-[1.05] text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Жизнь
              <span className="italic text-[#C8A76B]"> в деталях</span>
            </motion.h2>
          </div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            href="https://instagram.com/semenov.restaurant"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-[0.2em] uppercase text-[#BFC5CC] border-b border-[rgba(191,197,204,0.3)] pb-0.5 hover:text-[#C8A76B] hover:border-[rgba(200,167,107,0.5)] transition-all duration-300 self-start lg:self-end"
          >
            Instagram
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden bg-[#1C2229] ${
                i === 0 ? "row-span-2" : ""
              } ${i === 3 ? "col-span-2 lg:col-span-2" : ""}`}
              style={{
                aspectRatio: i === 0 ? "3/4" : i === 3 ? "16/7" : "4/3",
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,17,23,0.7)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#C8A76B]">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-[#BFC5CC]/50 text-sm font-light mb-4">
            Следите за нашей жизнью в Instagram
          </p>
          <a
            href="https://instagram.com/semenov.restaurant"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.3)] px-8 py-3 hover:bg-[rgba(200,167,107,0.06)] hover:border-[rgba(200,167,107,0.6)] transition-all duration-300"
          >
            @semenov.restaurant
          </a>
        </motion.div>
      </div>
    </section>
  );
}
