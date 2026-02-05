import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "@/components/fonts/lufga";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Utama Globalindo Cargo",
    template: "%s | Utama Globalindo Cargo",
  },
  description:
    "Jasa pengiriman dan logistik terpercaya untuk kebutuhan bisnis dan personal Anda.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${fontVariables} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
