"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { breakfastItems } from "@/lib/data";
import Image from "next/image";

export default function Breakfasts() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="breakfasts" className="py-28 lg:py-36 bg-[#151A20] relative overflow-hidden" ref={ref}>
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[rgba(200,167,107,0.03)] blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                С 10:00 до 14:00
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[42px] sm:text-[58px] font-light leading-[1.05] text-white mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Завтраки
              <br />
              <span className="italic text-[#C8A76B]">с бокалом игристого</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#BFC5CC] text-base leading-relaxed font-light mb-6"
            >
              Каждый завтрак у нас начинается с комплиментарного бокала игристого. Мы верим, что утро заслуживает праздника — каждый день.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[#BFC5CC]/70 text-sm font-light"
            >
              Яйца на любой вкус, хлеб из нашей печи, свежие сыры, авторские блюда шефа — итальянская беззаботность и казахстанская щедрость за одним столом.
            </motion.p>
          </div>

          {/* Feature card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/breakfast.jpg"
                alt="Завтраки в СЕМЁНОВ"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151A20]/60 to-transparent" />
            </div>
            {/* Champagne badge */}
            <div className="absolute bottom-6 right-6 bg-[rgba(200,167,107,0.12)] backdrop-blur-sm border border-[rgba(200,167,107,0.35)] p-5 text-center">
              <div
                className="text-[#C8A76B] text-3xl font-light mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Бокал игристого
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#BFC5CC]/70">
                в подарок каждому гостю
              </div>
            </div>
          </motion.div>
        </div>

        {/* Breakfast menu */}
        {breakfastItems.map((category, ci) => (
          <div key={category.category} className="mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: ci * 0.1 }}
              className="flex items-center gap-4 mb-8"
            >
              <h3
                className="text-2xl text-white font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {category.category}
              </h3>
              <div className="flex-1 h-px bg-[rgba(200,167,107,0.15)]" />
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-0">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: ci * 0.1 + i * 0.05 }}
                  className="group flex items-start justify-between gap-4 p-5 border-b border-[rgba(200,167,107,0.1)] hover:bg-[rgba(200,167,107,0.03)] transition-colors duration-300"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white text-[15px] font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {item.name}
                      </span>
                      {"tag" in item && item.tag && (
                        <span className="text-[8px] tracking-[0.15em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.35)] px-2 py-0.5">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-[#BFC5CC]/55 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div
                    className="shrink-0 text-[#C8A76B] text-[15px] font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.price}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
