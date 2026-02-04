import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, isValidLocale } from "@/lib/i18n";
import { TrackingPageClient } from "./tracking-client";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://ugcargo.co.id";

  return {
    title: locale === "id" ? "Lacak Pengiriman | UG Cargo" : "Track Shipment | UG Cargo",
    description:
      locale === "id"
        ? "Lacak status pengiriman Anda secara real-time dengan nomor tracking UG Cargo"
        : "Track your shipment status in real-time with your UG Cargo tracking number",
    alternates: {
      canonical: `${baseUrl}/${locale}/tracking`,
      languages: {
        id: `${baseUrl}/id/tracking`,
        en: `${baseUrl}/en/tracking`,
      },
    },
  };
}

export default async function TrackingPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const t = await getDictionary(locale as Locale);

  // Translations for tracking page
  const translations = {
    hero: {
      title: locale === "id" ? "Lacak Pengiriman Anda" : "Track Your Shipment",
      subtitle:
        locale === "id"
          ? "Masukkan nomor tracking untuk melihat status pengiriman Anda secara real-time"
          : "Enter your tracking number to see your shipment status in real-time",
    },
    search: {
      placeholder: locale === "id" ? "Masukkan nomor tracking..." : "Enter tracking number...",
      buttonText: locale === "id" ? "Lacak" : "Track",
      recentSearches: locale === "id" ? "Pencarian Terakhir" : "Recent Searches",
      notFound:
        locale === "id"
          ? "Nomor tracking tidak ditemukan. Periksa kembali nomor Anda."
          : "Tracking number not found. Please check your number.",
    },
    timeline: {
      trackingNumber: locale === "id" ? "Nomor Tracking" : "Tracking Number",
      estimatedDelivery: locale === "id" ? "Estimasi Pengiriman" : "Estimated Delivery",
      origin: locale === "id" ? "Asal" : "Origin",
      destination: locale === "id" ? "Tujuan" : "Destination",
      carrier: locale === "id" ? "Kurir" : "Carrier",
      progress: locale === "id" ? "Progress Pengiriman" : "Shipping Progress",
    },
    statuses: {
      orderReceived: locale === "id" ? "Pesanan Diterima" : "Order Received",
      orderReceivedDesc:
        locale === "id"
          ? "Pesanan Anda telah diterima dan diproses"
          : "Your order has been received and is being processed",
      pickedUp: locale === "id" ? "Barang Diambil" : "Package Picked Up",
      pickedUpDesc:
        locale === "id"
          ? "Barang telah diambil dari pengirim"
          : "Package has been picked up from sender",
      inTransit: locale === "id" ? "Dalam Perjalanan" : "In Transit",
      inTransitDesc:
        locale === "id"
          ? "Barang sedang dalam perjalanan ke tujuan"
          : "Package is on the way to destination",
      atHub: locale === "id" ? "Di Gudang Transit" : "At Transit Hub",
      atHubDesc:
        locale === "id"
          ? "Barang tiba di gudang transit untuk proses selanjutnya"
          : "Package has arrived at transit hub for processing",
      outForDelivery: locale === "id" ? "Sedang Dikirim" : "Out for Delivery",
      outForDeliveryDesc:
        locale === "id"
          ? "Barang sedang dalam proses pengiriman ke alamat tujuan"
          : "Package is being delivered to the destination address",
      delivered: locale === "id" ? "Terkirim" : "Delivered",
      deliveredDesc:
        locale === "id"
          ? "Barang telah diterima di alamat tujuan"
          : "Package has been delivered to the destination",
    },
    cta: {
      requestQuote: t.common.requestQuote,
      contactUs: locale === "id" ? "Hubungi Kami" : "Contact Us",
    },
  };

  return <TrackingPageClient locale={locale} translations={translations} />;
}
