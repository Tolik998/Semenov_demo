import Image from "next/image";

const footerLinks = {
  "Меню": [
    { label: "Закуски и салаты", href: "#menu" },
    { label: "Горячие блюда", href: "#menu" },
    { label: "Пицца из печи", href: "#menu" },
    { label: "Домашняя паста", href: "#menu" },
    { label: "Сырная лавка", href: "#cheese" },
    { label: "Десерты", href: "#menu" },
  ],
  "Ресторан": [
    { label: "О нас", href: "#about" },
    { label: "Завтраки", href: "#breakfasts" },
    { label: "Пекарня", href: "#bakery" },
    { label: "Вино и бар", href: "#bar" },
    { label: "Галерея", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
  ],
  "Контакты": [
    { label: "Забронировать стол", href: "#contact" },
    { label: "Instagram", href: "https://instagram.com/semenov.restaurant", external: true },
    { label: "Пн — Пт: 10:00 — 23:00", href: "#" },
    { label: "Сб — Вс: 10:00 — 00:00", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0B1219] border-t border-[rgba(200,167,107,0.1)]">
      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-1 ring-[rgba(200,167,107,0.3)]">
                <Image
                  src="/images/logo.jpg"
                  alt="СЕМЁНОВ"
                  width={48}
                  height={48}
                  className="object-cover"
                />
              </div>
              <div>
                <div
                  className="text-white tracking-[0.18em] text-lg font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  СЕМЁНОВ
                </div>
                <div className="text-[9px] tracking-[0.2em] text-[#C8A76B] uppercase">
                  Restaurant & Cheese Dairy
                </div>
              </div>
            </div>

            <p className="text-[#BFC5CC]/50 text-sm font-light leading-relaxed mb-8 max-w-xs">
              Премиальный ресторан с собственной сыроварней и дровяной печью в Петропавловске. Итальянская кухня, свежие сыры, артизанская пекарня.
            </p>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-[#C8A76B]/30 to-transparent mb-8" />

            {/* Social */}
            <a
              href="https://instagram.com/semenov.restaurant"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[#BFC5CC]/60 hover:text-[#C8A76B] transition-colors duration-300"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              @semenov.restaurant
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[#C8A76B] mb-6">
                {title}
              </div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                      className="text-[13px] text-[#BFC5CC]/50 hover:text-[#BFC5CC] transition-colors duration-300 font-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Signature bar */}
      <div className="border-t border-[rgba(200,167,107,0.08)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-[#BFC5CC]/25 font-light tracking-wide">
            © {new Date().getFullYear()} СЕМЁНОВ. Все права защищены.
          </div>

          <div
            className="text-[#C8A76B]/25 text-sm font-light italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Петропавловск, Казахстан
          </div>
        </div>
      </div>
    </footer>
  );
}
