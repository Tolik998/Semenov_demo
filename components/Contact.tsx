"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, integrate with your booking system
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-[#1C2229] border border-[rgba(200,167,107,0.18)] text-white placeholder-[#BFC5CC]/30 px-4 py-3.5 text-sm font-light focus:outline-none focus:border-[rgba(200,167,107,0.55)] transition-colors duration-300";

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[#151A20]" ref={ref}>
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
              Забронировать стол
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
            Мы ждём вас
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Info blocks */}
            <div className="space-y-8 mb-12">
              {[
                {
                  label: "Адрес",
                  value: "Петропавловск, Казахстан",
                  sub: "Уточните адрес у хостес при бронировании",
                },
                {
                  label: "Часы работы",
                  value: "Пн — Пт: 10:00 — 23:00",
                  sub: "Сб — Вс: 10:00 — 00:00",
                },
                {
                  label: "Завтраки",
                  value: "Ежедневно 10:00 — 14:00",
                  sub: "Бокал игристого каждому гостю",
                },
                {
                  label: "Instagram",
                  value: "@semenov.restaurant",
                  sub: "Пишите нам — отвечаем быстро",
                  link: "https://instagram.com/semenov.restaurant",
                },
              ].map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex gap-6 pb-8 border-b border-[rgba(200,167,107,0.1)] last:border-0"
                >
                  <div className="text-[10px] tracking-[0.2em] uppercase text-[#C8A76B] pt-1 w-24 shrink-0">
                    {info.label}
                  </div>
                  <div>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-base font-light hover:text-[#C8A76B] transition-colors duration-300 block mb-1"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <div
                        className="text-white text-base font-light mb-1"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {info.value}
                      </div>
                    )}
                    <div className="text-[#BFC5CC]/50 text-sm font-light">
                      {info.sub}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative aspect-[4/3] bg-[#1C2229] border border-[rgba(200,167,107,0.15)] overflow-hidden"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <div className="text-[#C8A76B] mb-3">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div
                  className="text-white text-xl font-light mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  СЕМЁНОВ
                </div>
                <div className="text-[#BFC5CC]/50 text-sm font-light mb-5">
                  Петропавловск, Казахстан
                </div>
                <a
                  href="https://maps.google.com/?q=Петропавловск+Казахстан"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] tracking-[0.2em] uppercase text-[#C8A76B] border border-[rgba(200,167,107,0.3)] px-5 py-2.5 hover:bg-[rgba(200,167,107,0.06)] transition-colors duration-300"
                >
                  Открыть в картах
                </a>
              </div>
              {/* Grid lines decoration */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#C8A76B" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </motion.div>
          </motion.div>

          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="border border-[rgba(200,167,107,0.15)] p-8 lg:p-10">
              <div
                className="text-2xl text-white font-light mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Запрос на бронирование
              </div>
              <p className="text-[#BFC5CC]/50 text-sm font-light mb-8">
                Заполните форму, и мы свяжемся с вами в течение часа
              </p>

              {submitted ? (
                <div className="py-16 text-center">
                  <div className="text-[#C8A76B] mb-4">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="mx-auto">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M8 12l3 3 5-5"/>
                    </svg>
                  </div>
                  <div
                    className="text-white text-xl font-light mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Запрос принят
                  </div>
                  <p className="text-[#BFC5CC]/60 text-sm font-light">
                    Мы свяжемся с вами в ближайшее время
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#BFC5CC]/50 mb-2">
                        Ваше имя
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Имя и фамилия"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#BFC5CC]/50 mb-2">
                        Телефон
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+7 (___) ___-__-__"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#BFC5CC]/50 mb-2">
                        Дата и время
                      </label>
                      <input
                        type="datetime-local"
                        required
                        value={formState.date}
                        onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                        className={`${inputClass} [color-scheme:dark]`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.18em] uppercase text-[#BFC5CC]/50 mb-2">
                        Кол-во гостей
                      </label>
                      <select
                        required
                        value={formState.guests}
                        onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>Выберите</option>
                        {["1", "2", "3", "4", "5–6", "7–10", "10+"].map((n) => (
                          <option key={n} value={n}>{n} {n === "1" ? "гость" : "гостей"}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.18em] uppercase text-[#BFC5CC]/50 mb-2">
                      Пожелания
                    </label>
                    <textarea
                      rows={4}
                      placeholder="День рождения, особые пожелания, аллергии..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C8A76B] text-[#0D1117] text-[11px] tracking-[0.22em] uppercase py-4 font-medium hover:bg-[#D4B87A] transition-colors duration-300 mt-2"
                  >
                    Отправить запрос
                  </button>

                  <p className="text-[10px] text-[#BFC5CC]/30 text-center">
                    Также вы можете написать нам в Instagram @semenov.restaurant
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
