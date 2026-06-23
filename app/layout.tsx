import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "СЕМЁНОВ | Ресторан и Сырная лавка — Петропавловск",
    template: "%s | СЕМЁНОВ",
  },
  description:
    "СЕМЁНОВ — премиальный ресторан и сырная лавка в Петропавловске. Собственное сыроделие, дровяная печь, итальянская и авторская кухня, семейные завтраки с игристым. Лучший ресторан Петропавловска.",
  keywords: [
    "ресторан Петропавловск",
    "сырная лавка Петропавловск",
    "итальянский ресторан Петропавловск",
    "лучший ресторан Петропавловск",
    "семейный ресторан Петропавловск",
    "СЕМЁНОВ ресторан",
    "завтраки Петропавловск",
    "пицца дровяная печь Петропавловск",
    "сыроварня Петропавловск",
  ],
  authors: [{ name: "Ресторан СЕМЁНОВ" }],
  creator: "Ресторан СЕМЁНОВ",
  publisher: "Ресторан СЕМЁНОВ",
  metadataBase: new URL("https://semenov.kz"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    url: "https://semenov.kz",
    siteName: "СЕМЁНОВ",
    title: "СЕМЁНОВ | Ресторан и Сырная лавка — Петропавловск",
    description:
      "Премиальный ресторан с собственной сыроварней и дровяной печью в самом сердце Петропавловска. Авторская итальянская кухня, свежие сыры, артизанская пекарня.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "СЕМЁНОВ — Ресторан и Сырная лавка",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "СЕМЁНОВ | Ресторан и Сырная лавка — Петропавловск",
    description:
      "Премиальный ресторан с собственной сыроварней и дровяной печью. Итальянская кухня, свежие сыры, артизанская пекарня.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "СЕМЁНОВ",
  alternateName: "Ресторан и Сырная лавка СЕМЁНОВ",
  description:
    "Премиальный ресторан с собственной сыроварней и дровяной печью в Петропавловске. Авторская итальянская кухня, свежие сыры, артизанская пекарня.",
  url: "https://semenov.kz",
  logo: "https://semenov.kz/images/logo.jpg",
  image: "https://semenov.kz/images/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Петропавловск",
    addressCountry: "KZ",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 54.8754,
    longitude: 69.1567,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "00:00",
    },
  ],
  servesCuisine: ["Italian", "European", "Asian", "Continental"],
  priceRange: "₸₸₸",
  currenciesAccepted: "KZT",
  paymentAccepted: "Cash, Credit Card",
  menu: "https://semenov.kz/#menu",
  hasMap: "https://maps.google.com/?q=Петропавловск+Казахстан",
  sameAs: [
    "https://www.instagram.com/semenov.restaurant",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#0D1117] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
