import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYDY Solutions — Jasa Pembuatan Website & Aplikasi Profesional",
  description:
    "SYDY membantu UMKM, klinik, apotek, sekolah, dan perusahaan membangun website serta aplikasi yang modern, cepat, dan mudah dikelola.",
  openGraph: {
    title: "SYDY Solutions — Solusi Digital Profesional untuk Pertumbuhan Bisnis Anda",
    description:
      "Jasa pembuatan website company profile, landing page, aplikasi Point of Sale, dan sistem informasi custom.",
    images: ["/images/og-image.svg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
