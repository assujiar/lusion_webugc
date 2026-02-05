import { Globe, Truck, Wrench, AlertTriangle, Heart } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * UGC Logistics Services Configuration
 * Services and sub-services for quote wizard and forms
 */

export type ServiceTypeKey = "international" | "domestic" | "project" | "b3" | "medical";

export interface SubService {
  id: string;
  labelEn: string;
  labelId: string;
}

export interface ServiceConfig {
  key: ServiceTypeKey;
  icon: LucideIcon;
  labelEn: string;
  labelId: string;
  descriptionEn: string;
  descriptionId: string;
  subServices: SubService[];
}

export const servicesConfig: ServiceConfig[] = [
  {
    key: "international",
    icon: Globe,
    labelEn: "International Shipping",
    labelId: "Pengiriman Internasional",
    descriptionEn: "Overseas shipping via air, sea, or land",
    descriptionId: "Pengiriman ke luar negeri via udara, laut, atau darat",
    subServices: [
      { id: "air-freight", labelEn: "Air Freight", labelId: "Pengiriman Udara" },
      { id: "sea-freight-fcl", labelEn: "Sea Freight (FCL)", labelId: "Pengiriman Laut (FCL)" },
      { id: "sea-freight-lcl", labelEn: "Sea Freight (LCL)", labelId: "Pengiriman Laut (LCL)" },
      { id: "cross-border", labelEn: "Cross Border Trucking", labelId: "Trucking Lintas Batas" },
      { id: "customs-clearance", labelEn: "Customs Clearance", labelId: "Kepabeanan" },
      { id: "door-to-door", labelEn: "Door to Door", labelId: "Door to Door" },
      { id: "consolidation", labelEn: "Consolidation Service", labelId: "Layanan Konsolidasi" },
    ],
  },
  {
    key: "domestic",
    icon: Truck,
    labelEn: "Domestic Shipping",
    labelId: "Pengiriman Domestik",
    descriptionEn: "Domestic shipping across Indonesia",
    descriptionId: "Pengiriman dalam negeri ke seluruh Indonesia",
    subServices: [
      { id: "trucking", labelEn: "Land Trucking", labelId: "Trucking Darat" },
      { id: "inter-island", labelEn: "Inter-Island Shipping", labelId: "Pengiriman Antar Pulau" },
      { id: "domestic-air", labelEn: "Domestic Air Cargo", labelId: "Kargo Udara Domestik" },
      { id: "express-delivery", labelEn: "Express Delivery", labelId: "Pengiriman Express" },
      { id: "distribution", labelEn: "Distribution Service", labelId: "Layanan Distribusi" },
      { id: "last-mile", labelEn: "Last Mile Delivery", labelId: "Last Mile Delivery" },
    ],
  },
  {
    key: "project",
    icon: Wrench,
    labelEn: "Project / Special Cargo",
    labelId: "Proyek / Kargo Khusus",
    descriptionEn: "Large, heavy, or special handling cargo",
    descriptionId: "Kargo besar, berat, atau membutuhkan penanganan khusus",
    subServices: [
      { id: "heavy-lift", labelEn: "Heavy Lift", labelId: "Pengangkatan Berat" },
      { id: "oversized-cargo", labelEn: "Oversized Cargo", labelId: "Kargo Berukuran Besar" },
      { id: "breakbulk", labelEn: "Breakbulk Cargo", labelId: "Kargo Breakbulk" },
      { id: "ro-ro", labelEn: "RO-RO (Roll-on/Roll-off)", labelId: "RO-RO" },
      { id: "crane-service", labelEn: "Crane Service", labelId: "Layanan Crane" },
      { id: "rigging", labelEn: "Rigging & Lashing", labelId: "Rigging & Lashing" },
      { id: "route-survey", labelEn: "Route Survey", labelId: "Survei Rute" },
      { id: "escort-service", labelEn: "Police/Escort Service", labelId: "Layanan Pengawalan" },
    ],
  },
  {
    key: "b3",
    icon: AlertTriangle,
    labelEn: "Hazardous Materials (B3)",
    labelId: "Bahan Berbahaya (B3)",
    descriptionEn: "Hazardous materials with special documentation and handling",
    descriptionId: "Bahan berbahaya dengan dokumen dan penanganan khusus",
    subServices: [
      {
        id: "class-1-explosives",
        labelEn: "Class 1 - Explosives",
        labelId: "Kelas 1 - Bahan Peledak",
      },
      { id: "class-2-gases", labelEn: "Class 2 - Gases", labelId: "Kelas 2 - Gas" },
      {
        id: "class-3-flammable",
        labelEn: "Class 3 - Flammable Liquids",
        labelId: "Kelas 3 - Cairan Mudah Terbakar",
      },
      {
        id: "class-4-solids",
        labelEn: "Class 4 - Flammable Solids",
        labelId: "Kelas 4 - Padatan Mudah Terbakar",
      },
      { id: "class-5-oxidizers", labelEn: "Class 5 - Oxidizers", labelId: "Kelas 5 - Oksidator" },
      {
        id: "class-6-toxic",
        labelEn: "Class 6 - Toxic Substances",
        labelId: "Kelas 6 - Bahan Beracun",
      },
      {
        id: "class-7-radioactive",
        labelEn: "Class 7 - Radioactive",
        labelId: "Kelas 7 - Radioaktif",
      },
      { id: "class-8-corrosive", labelEn: "Class 8 - Corrosives", labelId: "Kelas 8 - Korosif" },
      { id: "class-9-misc", labelEn: "Class 9 - Miscellaneous", labelId: "Kelas 9 - Lain-lain" },
      { id: "b3-documentation", labelEn: "B3 Documentation", labelId: "Dokumentasi B3" },
      { id: "b3-storage", labelEn: "B3 Storage", labelId: "Penyimpanan B3" },
    ],
  },
  {
    key: "medical",
    icon: Heart,
    labelEn: "Medical / Pharmaceutical",
    labelId: "Medis / Farmasi",
    descriptionEn: "Medical, pharmaceutical, and cold chain products",
    descriptionId: "Produk medis, farmasi, dan cold chain",
    subServices: [
      { id: "cold-chain-2-8", labelEn: "Cold Chain (2-8°C)", labelId: "Cold Chain (2-8°C)" },
      { id: "cold-chain-frozen", labelEn: "Deep Freeze (-20°C)", labelId: "Deep Freeze (-20°C)" },
      { id: "cold-chain-ultra", labelEn: "Ultra Cold (-70°C)", labelId: "Ultra Cold (-70°C)" },
      {
        id: "ambient-controlled",
        labelEn: "Ambient Controlled (15-25°C)",
        labelId: "Suhu Ruangan Terkontrol (15-25°C)",
      },
      { id: "vaccine-logistics", labelEn: "Vaccine Logistics", labelId: "Logistik Vaksin" },
      { id: "medical-devices", labelEn: "Medical Devices", labelId: "Alat Kesehatan" },
      { id: "pharmaceutical", labelEn: "Pharmaceutical Products", labelId: "Produk Farmasi" },
      { id: "lab-samples", labelEn: "Lab Samples", labelId: "Sampel Laboratorium" },
      {
        id: "gdp-compliant",
        labelEn: "GDP Compliant Transport",
        labelId: "Transportasi Sesuai GDP",
      },
    ],
  },
];

/**
 * Get service config by key
 */
export function getServiceConfig(key: ServiceTypeKey): ServiceConfig | undefined {
  return servicesConfig.find((s) => s.key === key);
}

/**
 * Get all service keys
 */
export function getAllServiceKeys(): ServiceTypeKey[] {
  return servicesConfig.map((s) => s.key);
}

/**
 * Get service label by key and locale
 */
export function getServiceLabel(key: ServiceTypeKey, locale: string): string {
  const config = getServiceConfig(key);
  if (!config) return key;
  return locale === "id" ? config.labelId : config.labelEn;
}

/**
 * Get sub-service label by service key, sub-service id, and locale
 */
export function getSubServiceLabel(
  serviceKey: ServiceTypeKey,
  subServiceId: string,
  locale: string
): string {
  const config = getServiceConfig(serviceKey);
  if (!config) return subServiceId;
  const subService = config.subServices.find((s) => s.id === subServiceId);
  if (!subService) return subServiceId;
  return locale === "id" ? subService.labelId : subService.labelEn;
}
