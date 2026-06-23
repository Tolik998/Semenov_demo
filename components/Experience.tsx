"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  cheese: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 17.5 C2 19 3.5 20 5 20 L19 20 C20.5 20 22 19 22 17.5 L22 12 C22 12 18 6 12 4 C6 6 2 12 2 12 Z" />
      <circle cx="8" cy="13" r="1.5" />
    </svg>
  ),
  fire: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14c0 3 1.5 5 3.5 5s3.5-2 3.5-5c0-2-1-3.5-2-5-1 1.5-2 3-2 3s-1-1-1-3c-2 1.5-2 3.5-2 5z" />
      <path d="M12 3c0 0 3 4 3 8 0 2-1 4-3 4S9 13 9 11c0-4 3-8 3-8z" />
    </svg>
  ),
  bread: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11C3 7.7 6.5 5 12 5s9 2.7 9 6c0 2.5-1.5 4.5-4 5.5V20H7v-3.5C4.5 15.5 3 13.5 3 11z" />
    </svg>
  ),
  champagne: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2l1.5 8h5L16 2H8z" />
      <path d="M9.5 10L12 20l2.5-10" />
      <line x1="9" y1="20" x2="15" y2="20" />
      <circle cx="17" cy="5" r="1" fill="currentColor" />
      <circle cx="19" cy="3" r="0.7" fill="currentColor" />
    </svg>
  ),
  pasta: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 C4 20 6 10 12 10 C18 10 20 20 20 20" />
      <path d="M6 15 C6 15 8 12 12 12 C16 12 18 15 18 15" />
      <line x1="12" y1="4" x2="12" y2="10" />
      <line x1="9" y1="5" x2="9" y2="10" />
      <line x1="15" y1="5" x2="15" y2="10" />
    </svg>
  ),
  family: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7" r="2.5" />
      <circle cx="15" cy="7" r="2.5" />
      <path d="M2 20c0-4 3-7 7-7" />
      <path d="M22 20c0-4-3-7-7-7" />
      <path d="M9 13c0 0 1.5-1 3-1s3 1 3 1" />
      <path d="M9 20v-7" strokeOpacity="0" />
    </svg>
  ),
};

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-28 lg:py-36 bg-[#151A20]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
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
              Наш мир
            </span>
            <div className="h-px w-12 bg-[#C8A76B] opacity-60" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[42px] sm:text-[58px] font-light leading-[1.05] text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Опыт СЕМЁНОВ
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#BFC5CC]/70 mt-4 text-base font-light max-w-xl mx-auto"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            Шесть причин, по которым СЕМЁНОВ — это не просто ресторан
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative p-8 border border-[rgba(200,167,107,0.1)] hover:border-[rgba(200,167,107,0.3)] transition-all duration-500 bg-[#1C2229]"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C8A76B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="text-[#C8A76B] mb-5 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                {iconMap[exp.icon]}
              </div>

              {/* Content */}
              <h3
                className="text-white text-xl font-light mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {exp.title}
              </h3>
              <p className="text-[#BFC5CC]/65 text-[13px] leading-relaxed font-light">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
