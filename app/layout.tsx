import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utama Globalindo Cargo - Jasa Pengiriman & Logistik Terpercaya",
  description:
    "Utama Globalindo Cargo menyediakan layanan pengiriman dan logistik terpercaya untuk kebutuhan bisnis dan personal Anda.",
  keywords: ["cargo", "pengiriman", "logistik", "ekspedisi", "Indonesia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
