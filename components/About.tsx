"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-28 lg:py-36 bg-[#0D1117]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text column */}
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                О ресторане
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[42px] sm:text-[52px] lg:text-[58px] font-light leading-[1.1] text-white mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Место, где ремесло
              <br />
              <span className="italic text-[#C8A76B]">превращается в искусство</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#BFC5CC] text-base leading-relaxed mb-6 font-light"
            >
              СЕМЁНОВ — это не просто ресторан. Это живая экосистема вкуса: собственная сыроварня, где каждый день рождаются свежие сыры; дровяная печь, в которой хлеб и пицца приобретают характер; пекарня, где тесто созревает по часам, а не по расписанию.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[#BFC5CC] text-base leading-relaxed mb-10 font-light"
            >
              Мы объединяем итальянскую кулинарную традицию, паназиатские акценты и северный казахстанский характер — создавая кухню, которая рассказывает историю. Каждое блюдо — результат уважения к продукту и мастерству, которое не имеет компромиссов.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-[rgba(200,167,107,0.15)]"
            >
              {[
                { num: "20+", label: "Видов сыра" },
                { num: "450°", label: "Дровяная печь" },
                { num: "100%", label: "Свежие продукты" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-3xl text-[#C8A76B] mb-1 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {stat.num}
                  </div>
                  <div className="text-[10px] tracking-[0.15em] uppercase text-[#BFC5CC]/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/about-restaurant.jpg"
                alt="Интерьер ресторана СЕМЁНОВ"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/40 to-transparent" />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-[#151A20] border border-[rgba(200,167,107,0.18)] p-6 max-w-[220px]">
              <div
                className="text-[#C8A76B] text-3xl font-light mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Пн — Пт
              </div>
              <div className="text-white text-sm mb-3">10:00 — 23:00</div>
              <div className="h-px bg-[rgba(200,167,107,0.2)] mb-3" />
              <div
                className="text-[#C8A76B] text-3xl font-light mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Сб — Вс
              </div>
              <div className="text-white text-sm">10:00 — 00:00</div>
            </div>

            {/* Gold accent line */}
            <div className="absolute -top-4 -right-4 w-px h-24 bg-gradient-to-b from-[#C8A76B] to-transparent" />
            <div className="absolute -top-4 -right-4 w-24 h-px bg-gradient-to-r from-[#C8A76B] to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
