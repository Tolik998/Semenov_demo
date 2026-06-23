"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cheeses } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08 },
  }),
};

export default function CheeseDairy() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="cheese" className="py-28 lg:py-36 bg-[#151A20] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[rgba(11,50,72,0.25)] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[rgba(200,167,107,0.04)] blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
              Собственное производство
            </span>
            <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[42px] sm:text-[58px] lg:text-[68px] font-light leading-[1.05] text-white mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Сырная лавка
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#BFC5CC] text-lg font-light max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            Каждый день наши мастера-сыроделы создают уникальные сыры из отборного молока. 
            Традиционные рецепты Италии — в самом сердце Казахстана.
          </motion.p>
        </div>

        {/* Process strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-0 mb-20 border border-[rgba(200,167,107,0.15)]"
        >
          {[
            { step: "01", label: "Отбор молока", desc: "Только свежее" },
            { step: "02", label: "Пастеризация", desc: "Контроль качества" },
            { step: "03", label: "Заквашивание", desc: "Натуральные культуры" },
            { step: "04", label: "Вытяжка", desc: "Ручная работа" },
            { step: "05", label: "Созревание", desc: "От часов до месяцев" },
          ].map((item, i) => (
            <div
              key={item.step}
              className="flex-1 min-w-[140px] p-6 border-r border-[rgba(200,167,107,0.15)] last:border-r-0 text-center group hover:bg-[rgba(200,167,107,0.04)] transition-colors duration-300"
            >
              <div className="text-[11px] tracking-[0.2em] text-[#C8A76B]/60 mb-2">{item.step}</div>
              <div className="text-white text-sm font-light mb-1">{item.label}</div>
              <div className="text-[11px] text-[#BFC5CC]/50">{item.desc}</div>
            </div>
          ))}
        </motion.div>

        {/* Cheese grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cheeses.map((cheese, i) => (
            <motion.div
              key={cheese.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="group relative border border-[rgba(200,167,107,0.12)] bg-[#1C2229] hover:border-[rgba(200,167,107,0.35)] transition-all duration-500 overflow-hidden"
            >
              {/* Top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-[#C8A76B] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="p-7">
                <div className="text-[9px] tracking-[0.22em] uppercase text-[#C8A76B]/70 mb-3">
                  {cheese.type}
                </div>
                <h3
                  className="text-xl text-white font-light mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {cheese.name}
                </h3>
                <div
                  className="text-[13px] text-[#BFC5CC]/60 italic mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {cheese.nameEn}
                </div>
                <p className="text-[13px] text-[#BFC5CC]/80 leading-relaxed mb-5 font-light">
                  {cheese.description}
                </p>
                <div className="pt-4 border-t border-[rgba(200,167,107,0.1)]">
                  <span
                    className="text-[#C8A76B] text-base"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {cheese.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-[#BFC5CC]/60 text-sm font-light">
            Все сыры доступны для покупки в нашей Сырной лавке
          </p>
          <a
            href="#menu"
            className="inline-flex mt-4 text-[11px] tracking-[0.2em] uppercase text-[#C8A76B] border-b border-[rgba(200,167,107,0.35)] pb-0.5 hover:border-[#C8A76B] transition-colors duration-300"
          >
            Смотреть полное меню сыров
          </a>
        </motion.div>
      </div>
    </section>
  );
}
