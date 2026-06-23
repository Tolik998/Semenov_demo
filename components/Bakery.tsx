"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { bakeryItems } from "@/lib/data";
import Image from "next/image";

export default function Bakery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="bakery" className="py-28 lg:py-36 bg-[#0D1117] relative overflow-hidden" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/bakery.jpg"
                alt="Пекарня СЕМЁНОВ"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/50 to-transparent" />
            </div>
            {/* Gold corner */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-[rgba(200,167,107,0.3)]" />
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px w-10 bg-[#C8A76B]" />
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#C8A76B]">
                Артизанская пекарня
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="text-[42px] sm:text-[54px] font-light leading-[1.05] text-white mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Хлеб рождается
              <br />
              <span className="italic text-[#C8A76B]">каждое утро</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#BFC5CC] text-base leading-relaxed mb-6 font-light"
            >
              Наша пекарня работает с раннего утра. Тесто созревает на натуральной закваске, хлеб выпекается в дровяной печи при 450°C. Никаких консервантов, никаких улучшителей — только мука, вода, соль и время.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[#BFC5CC]/70 text-sm font-light mb-10"
            >
              Бородинский, чиабатта, фокачча, гриссини — весь хлеб подаётся с ароматным цитрусовым маслом собственного производства.
            </motion.p>

            {/* Items */}
            <div className="space-y-0">
              {bakeryItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.06 }}
                  className="group flex items-center justify-between py-4 border-b border-[rgba(200,167,107,0.1)] hover:bg-[rgba(200,167,107,0.03)] transition-colors duration-300 px-2"
                >
                  <div>
                    <div className="text-white text-[15px] font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {item.name}
                    </div>
                    <div className="text-[12px] text-[#BFC5CC]/50 font-light">
                      {item.description}
                    </div>
                  </div>
                  <div
                    className="text-[#C8A76B] text-[15px] font-light shrink-0 ml-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.price}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-8 text-[11px] tracking-[0.12em] text-[#BFC5CC]/40 uppercase"
            >
              Весь хлеб подаётся с цитрусовым маслом
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
