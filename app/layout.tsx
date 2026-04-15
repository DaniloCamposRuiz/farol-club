import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farol Va'a Club | Canoa Havaiana em Santos",
  description:
    "Aulas, passeios e eventos de canoa havaiana em Santos, SP. Pet friendly, para todas as idades. Conheça o mar de Santos de um jeito único com o Farol Va'a Club.",
  keywords: [
    "canoa havaiana",
    "va'a",
    "Santos",
    "aulas de canoa",
    "passeios de canoa",
    "esportes aquáticos Santos",
    "Farol Va'a Club",
    "paddling Santos",
    "pet friendly",
  ],
  authors: [{ name: "Farol Va'a Club" }],
  creator: "Farol Va'a Club",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://farolclub.com.br",
    title: "Farol Va'a Club | Canoa Havaiana em Santos",
    description:
      "Aulas, passeios e eventos de canoa havaiana em Santos, SP. Pet friendly, para todas as idades.",
    siteName: "Farol Va'a Club",
    images: [
      {
        url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Farol Va'a Club - Canoa Havaiana em Santos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farol Va'a Club | Canoa Havaiana em Santos",
    description:
      "Aulas, passeios e eventos de canoa havaiana em Santos, SP. Pet friendly, para todas as idades.",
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsClub",
  name: "Farol Va'a Club",
  description:
    "Escola de canoa havaiana em Santos, SP. Aulas, passeios e eventos pet friendly para todas as idades.",
  url: "https://farolclub.com.br",
  telephone: "+55 13 99670-0777",
  email: "contato@farolclub.com.br",
  image:
    "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80",
  priceRange: "R$90 - R$200",
  currenciesAccepted: "BRL",
  paymentAccepted: "Pix, Cartão de Crédito, Transferência",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Cel. Joaquim Montenegro, 34",
    addressLocality: "Santos",
    addressRegion: "SP",
    postalCode: "11035-000",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -23.9618,
    longitude: -46.3322,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Wednesday", "Friday"],
      opens: "06:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "06:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/farolclub",
    "https://wa.me/5513996700777",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-offwhite dark:bg-gray-950`}>
        {children}
      </body>
    </html>
  );
}
