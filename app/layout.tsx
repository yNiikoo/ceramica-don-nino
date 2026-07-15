import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ceramicadonnino.com"),
  title: {
    default: "CERAMICA DON NINO | Cerámicos, porcelanatos y baños en Buenos Aires",
    template: "%s | CERAMICA DON NINO"
  },
  description:
    "Cerámica y materiales para baño en 9 de Abril, Buenos Aires. Cerámicos, porcelanatos, griferías, sanitarios, revestimientos y asesoramiento profesional.",
  keywords: [
    "cerámica",
    "porcelanatos",
    "griferías",
    "sanitarios",
    "materiales de construcción",
    "baños",
    "Buenos Aires",
    "9 de Abril"
  ],
  openGraph: {
    title: "CERAMICA DON NINO",
    description: "Creamos espacios que inspiran con calidad, atención y precios.",
    url: "https://ceramicadonnino.com",
    siteName: "CERAMICA DON NINO",
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=82",
        width: 1600,
        height: 900,
        alt: "Baño moderno con materiales premium"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CERAMICA DON NINO",
    description: "Cerámicos, porcelanatos y materiales para baño en Buenos Aires."
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "CERAMICA DON NINO",
  image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=82",
  telephone: "+54 11 6643-7026",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Camino de Cintura 5921",
    addressLocality: "9 de Abril",
    addressRegion: "Buenos Aires",
    addressCountry: "AR"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "270"
  },
  areaServed: "Buenos Aires",
  priceRange: "$$"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body className={inter.variable + " " + jakarta.variable + " antialiased"}>
        {children}
        <div className="noise" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
