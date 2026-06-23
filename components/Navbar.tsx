"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { label: "О нас", href: "#about" },
  { label: "Сырная лавка", href: "#cheese" },
  { label: "Меню", href: "#menu" },
  { label: "Завтраки", href: "#breakfasts" },
  { label: "Пекарня", href: "#bakery" },
  { label: "Бар", href: "#bar" },
  { label: "Галерея", href: "#gallery" },
  { label: "Контакты", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0D1117]/95 backdrop-blur-md border-b border-[rgba(200,167,107,0.12)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-[rgba(200,167,107,0.3)] transition-all duration-300 group-hover:ring-[rgba(200,167,107,0.7)]">
              <Image
                src="/images/logo.jpg"
                alt="СЕМЁНОВ"
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
            <div>
              <span
                className="block text-white tracking-[0.18em] text-sm font-light"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                СЕМЁНОВ
              </span>
              <span className="block text-[10px] tracking-[0.2em] text-[#C8A76B] uppercase font-light" style={{ fontSize: "9px" }}>
                Restaurant & Cheese Dairy
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[11px] tracking-[0.15em] uppercase text-[#BFC5CC] hover:text-[#C8A76B] transition-colors duration-300 font-light"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.35)] px-5 py-2.5 hover:bg-[rgba(200,167,107,0.08)] hover:border-[rgba(200,167,107,0.65)] transition-all duration-300"
          >
            Бронь стола
          </a>

          {/* Burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Меню"
          >
            <span
              className={`block h-px w-6 bg-[#C8A76B] transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
              className={`block h-px w-6 bg-[#C8A76B] transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-6 bg-[#C8A76B] transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0D1117]/98 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl tracking-[0.12em] text-white hover:text-[#C8A76B] transition-colors duration-300"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06, duration: 0.4 }}
              >
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex text-[12px] tracking-[0.18em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.35)] px-8 py-3"
                >
                  Забронировать стол
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
