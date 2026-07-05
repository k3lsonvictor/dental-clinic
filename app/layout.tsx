import type { Metadata } from "next";
import { Inria_Serif, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const inriaSerif = Inria_Serif({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-inria-serif",
  display: "swap",
});

const siteUrl = "https://sorrisoecuidado.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sorriso e Cuidado | Clínica Odontológica Premium",
  description:
    "Clínica odontológica especializada em estética dental, implantes, ortodontia e atendimento humanizado.",
  keywords: [
    "dentista",
    "clínica odontológica",
    "implantes dentários",
    "clareamento dental",
    "lentes de contato dental",
    "ortodontia",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sorriso e Cuidado | Clínica Odontológica Premium",
    description:
      "Tecnologia, estética dental e atendimento humanizado para transformar seu sorriso com segurança.",
    url: "/",
    siteName: "Sorriso e Cuidado",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Dentista atendendo paciente em clínica odontológica premium.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sorriso e Cuidado | Clínica Odontológica Premium",
    description:
      "Estética dental, implantes, ortodontia e cuidado humanizado em uma clínica acolhedora.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${inriaSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
