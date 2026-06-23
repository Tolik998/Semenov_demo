"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cocktails } from "@/lib/data";
import Image from "next/image";

const wineHighlights = [
  { region: "Франция", detail: "Бордо, Бургундия, Шампань — классика европейского виноделия" },
  { region: "Италия", detail: "Бароло, Кьянти, Просекко — душа итальянского стола" },
  { region: "Испания", detail: "Рьоха, Рибера дель Дуэро — характер и глубина" },
  { region: "Казахстан", detail: "Отечественные вина — неожиданно прекрасны" },
];

export default function BarSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="bar" className="py-28 lg:py-36 bg-[#151A20] relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-full">
          <Image
            src="/images/bar-bg.jpg"
            alt=""
            fill
            className="object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151A20] via-[rgba(21,26,32,0.7)] to-transparent" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px w-10 bg-[#C8A76B]" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
              Вино &amp; Бар
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[42px] sm:text-[58px] font-light leading-[1.05] text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Культура вина
            <br />
            <span className="italic text-[#C8A76B]">и авторских коктейлей</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#BFC5CC]/70 text-base font-light max-w-xl"
          >
            Наша винная карта — путешествие по лучшим терруарам мира. Более 50 позиций от 13 000 ₸ за бутылку. Вина по бокалам от 2 900 ₸.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Cocktails */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-2xl text-white font-light mb-8 flex items-center gap-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Коктейли
              <div className="flex-1 h-px bg-[rgba(200,167,107,0.15)]" />
            </motion.h3>

            <div className="space-y-0">
              {cocktails.map((cocktail, i) => (
                <motion.div
                  key={cocktail.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.07 }}
                  className="group flex items-center justify-between py-5 border-b border-[rgba(200,167,107,0.1)] hover:bg-[rgba(200,167,107,0.03)] transition-colors duration-300 px-2"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-white text-[16px] font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {cocktail.name}
                      </span>
                      {cocktail.tag && (
                        <span className="text-[8px] tracking-[0.15em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.35)] px-2 py-0.5">
                          {cocktail.tag}
                        </span>
                      )}
                    </div>
                    <div className="text-[12px] text-[#BFC5CC]/50 font-light">
                      {cocktail.description}
                    </div>
                  </div>
                  <div
                    className="text-[#C8A76B] text-[16px] font-light ml-4 shrink-0"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {cocktail.price}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Wine regions */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-2xl text-white font-light mb-8 flex items-center gap-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Винная карта
              <div className="flex-1 h-px bg-[rgba(200,167,107,0.15)]" />
            </motion.h3>

            <div className="space-y-4 mb-8">
              {wineHighlights.map((wine, i) => (
                <motion.div
                  key={wine.region}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-4 p-4 border border-[rgba(200,167,107,0.12)] hover:border-[rgba(200,167,107,0.3)] transition-colors duration-300"
                >
                  <div className="h-px w-6 bg-[#C8A76B] mt-3 shrink-0" />
                  <div>
                    <div className="text-white text-[15px] font-light mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {wine.region}
                    </div>
                    <div className="text-[12px] text-[#BFC5CC]/60 font-light">
                      {wine.detail}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Beer section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="p-6 bg-[rgba(200,167,107,0.05)] border border-[rgba(200,167,107,0.15)]"
            >
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#C8A76B] mb-2">Фирменное пиво</div>
              <div
                className="text-white text-xl font-light mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Пиво «Семёнов»
              </div>
              <div className="text-[#BFC5CC]/60 text-sm font-light mb-3">
                Собственная марка разливного пива
              </div>
              <div className="flex gap-6">
                <div>
                  <div className="text-[#C8A76B] text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>1 800 ₸</div>
                  <div className="text-[11px] text-[#BFC5CC]/50">0.25 л</div>
                </div>
                <div>
                  <div className="text-[#C8A76B] text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>2 700 ₸</div>
                  <div className="text-[11px] text-[#BFC5CC]/50">0.5 л</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
