"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const dishes = [
  {
    name: "Тартар из мраморной телятины",
    subtitle: "на бриоши с трюфельным айоли",
    price: "5 600 ₸",
    tag: "Шефское",
    image: "/images/dish-tartar.jpg",
    description: "Мраморная телятина ручной рубки, каперсы, желток перепела, трюфельный айоли — на хрустящем бриоше из нашей пекарни.",
  },
  {
    name: "Каре ягнёнка",
    subtitle: "с луком-пореем и шпинатом из печи",
    price: "15 000 ₸",
    tag: "Шефское",
    image: "/images/dish-lamb.jpg",
    description: "Молодой ягнёнок на кости, запечённый в дровяной печи с луком-пореем, картофелем и нежным шпинатом — эталон мясного блюда.",
  },
  {
    name: "Буррата с томатами",
    subtitle: "и жареным базиликом",
    price: "5 000 ₸",
    tag: "Из сыроварни",
    image: "/images/dish-burrata.jpg",
    description: "Домашняя буррата с тающей страчателлой внутри, томаты конфи, хрустящий базилик и первое холодного отжима оливковое масло.",
  },
  {
    name: "Стейк Рибай прайм",
    subtitle: "300 г, угольный гриль",
    price: "26 000 ₸",
    tag: "Премиум",
    image: "/images/dish-ribeye.jpg",
    description: "Говядина категории Prime, выдержка 28 дней. Угольный гриль, соль флёр-де-сель, масло с травами — ничего лишнего.",
  },
];

export default function SignatureDishes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-[#0D1117]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                Фирменные блюда
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[42px] sm:text-[58px] font-light leading-[1.05] text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Авторская кухня
              <br />
              <span className="italic text-[#C8A76B]">шефа ресторана</span>
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            href="#menu"
            className="text-[11px] tracking-[0.2em] uppercase text-[#BFC5CC] border-b border-[rgba(191,197,204,0.3)] pb-0.5 hover:text-[#C8A76B] hover:border-[rgba(200,167,107,0.5)] transition-all duration-300 self-start lg:self-end"
          >
            Полное меню
          </motion.a>
        </div>

        {/* Dishes grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#1C2229]">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[rgba(13,17,23,0.4)] to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-[#C8A76B] bg-[rgba(13,17,23,0.75)] px-3 py-1.5 backdrop-blur-sm border border-[rgba(200,167,107,0.25)]">
                    {dish.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3
                    className="text-white text-lg font-light leading-tight mb-1"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {dish.name}
                  </h3>
                  <p
                    className="text-[#BFC5CC]/70 text-sm italic mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {dish.subtitle}
                  </p>
                  <p className="text-[12px] text-[#BFC5CC]/60 leading-relaxed mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-light">
                    {dish.description}
                  </p>
                  <div
                    className="text-[#C8A76B] text-base"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {dish.price}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
