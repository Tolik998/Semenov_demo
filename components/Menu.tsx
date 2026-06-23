"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { menuItems, menuCategories } from "@/lib/data";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Закуски");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const currentItems = menuItems[activeCategory] || [];

  return (
    <section id="menu" className="py-28 lg:py-36 bg-[#0D1117]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
              Основное меню
            </span>
            <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[42px] sm:text-[58px] font-light text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Меню
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#BFC5CC]/70 mt-4 text-sm"
          >
            Все цены указаны в тенге. Доступны блюда без глютена и вегетарианские варианты.
          </motion.p>
        </div>

        {/* Category tabs — scrollable on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex gap-2 flex-wrap justify-center mb-14"
        >
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] tracking-[0.15em] uppercase px-4 py-2.5 border transition-all duration-300 font-light ${
                activeCategory === cat
                  ? "border-[#C8A76B] text-[#C8A76B] bg-[rgba(200,167,107,0.08)]"
                  : "border-[rgba(200,167,107,0.18)] text-[#BFC5CC]/70 hover:border-[rgba(200,167,107,0.4)] hover:text-[#BFC5CC]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 gap-0"
          >
            {currentItems.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="group flex items-start gap-4 p-5 border-b border-[rgba(200,167,107,0.1)] hover:bg-[rgba(200,167,107,0.03)] transition-colors duration-300"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white text-[15px] font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="text-[8px] tracking-[0.18em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.35)] px-2 py-0.5 shrink-0">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-[12px] text-[#BFC5CC]/55 leading-relaxed font-light">
                      {item.description}
                    </p>
                  )}
                </div>
                <div
                  className="shrink-0 text-[#C8A76B] text-[15px] font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.price}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <div className="mt-12 pt-8 border-t border-[rgba(200,167,107,0.1)] text-center">
          <p className="text-[11px] tracking-[0.12em] text-[#BFC5CC]/40 uppercase">
            Сообщите официанту об аллергиях и диетических предпочтениях
          </p>
        </div>
      </div>
    </section>
  );
}
