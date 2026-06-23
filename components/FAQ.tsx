"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { faqItems } from "@/lib/data";

function FAQItem({ question, answer, index, inView }: {
  question: string;
  answer: string;
  index: number;
  inView: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`border-b border-[rgba(200,167,107,0.12)] transition-colors duration-300 ${open ? "bg-[rgba(200,167,107,0.03)]" : ""}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 px-0 text-left group"
        aria-expanded={open}
      >
        <span
          className="text-white text-[17px] font-light group-hover:text-[#C8A76B] transition-colors duration-300 pr-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {question}
        </span>
        <span className={`shrink-0 w-7 h-7 border border-[rgba(200,167,107,0.3)] flex items-center justify-center text-[#C8A76B] transition-all duration-300 ${open ? "bg-[rgba(200,167,107,0.12)] rotate-45" : ""}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1.2" />
            <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[#BFC5CC]/75 text-[14px] leading-relaxed font-light pb-6 pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="py-28 lg:py-36 bg-[#0D1117]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                Вопросы
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[42px] sm:text-[52px] font-light leading-[1.05] text-white mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Часто
              <br />
              <span className="italic text-[#C8A76B]">задают</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#BFC5CC]/60 text-sm font-light leading-relaxed mb-8"
            >
              Если у вас остались вопросы — напишите нам в Instagram или позвоните. Мы всегда рады помочь.
            </motion.p>

            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              href="#contact"
              className="inline-flex text-[11px] tracking-[0.2em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.3)] px-6 py-3 hover:bg-[rgba(200,167,107,0.06)] hover:border-[rgba(200,167,107,0.6)] transition-all duration-300"
            >
              Связаться с нами
            </motion.a>
          </div>

          {/* FAQ list */}
          <div>
            {faqItems.map((item, i) => (
              <FAQItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
