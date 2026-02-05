import { z } from "zod";

/**
 * Quote Wizard Validation Schemas
 */

// Service types
export const serviceTypes = ["international", "domestic", "project", "b3", "medical"] as const;

export type ServiceType = (typeof serviceTypes)[number];

// Step 1: Service Selection (with sub-services)
export const step1Schema = z.object({
  serviceType: z.enum(serviceTypes, {
    message: "Please select a service type",
  }),
  subServices: z.array(z.string()).default([]),
});

// Step 2: Route Information
export const step2Schema = z.object({
  origin: z.string().min(2, "Origin is required"),
  destination: z.string().min(2, "Destination is required"),
  estimatedDate: z.string().optional(),
  isRecurring: z.boolean().default(false),
  frequency: z.string().optional(),
});

// Step 3: Cargo Details (dynamic based on service type)
export const cargoBaseSchema = z.object({
  description: z.string().min(3, "Cargo description is required"),
  weight: z.string().optional(),
  weightUnit: z.enum(["kg", "ton"]).default("kg"),
  dimensions: z.string().optional(),
  quantity: z.string().optional(),
  value: z.string().optional(),
  specialRequirements: z.array(z.string()).default([]),
  notes: z.string().optional(),
});

// B3 (Hazardous) specific fields
export const cargoB3Schema = cargoBaseSchema.extend({
  unNumber: z.string().optional(),
  hazardClass: z.string().optional(),
  packingGroup: z.string().optional(),
  msdsAvailable: z.boolean().default(false),
});

// Medical specific fields
export const cargoMedicalSchema = cargoBaseSchema.extend({
  temperatureControlled: z.boolean().default(false),
  temperatureRange: z.string().optional(),
  sterileRequired: z.boolean().default(false),
  expiryDate: z.string().optional(),
});

// Project/Special cargo fields
export const cargoProjectSchema = cargoBaseSchema.extend({
  isOversized: z.boolean().default(false),
  requiresCrane: z.boolean().default(false),
  requiresEscort: z.boolean().default(false),
  projectTimeline: z.string().optional(),
});

// Step 4: Contact Information
export const step4Schema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().optional(),
  contactEmail: z.string().email("Valid email is required"),
  contactPhone: z.string().optional(),
  preferredContact: z.enum(["email", "phone", "whatsapp"]).default("email"),
  additionalNotes: z.string().optional(),
  // Honeypot field - should always be empty
  website: z.string().max(0, "Invalid submission").optional(),
});

// Combined schema for the full wizard
export const quoteWizardSchema = z.object({
  // Step 1
  serviceType: step1Schema.shape.serviceType,
  subServices: step1Schema.shape.subServices,
  // Step 2
  route: step2Schema,
  // Step 3 - cargo data varies by type
  cargo: cargoBaseSchema,
  // Step 4
  contact: step4Schema,
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type CargoData = z.infer<typeof cargoBaseSchema>;
export type CargoB3Data = z.infer<typeof cargoB3Schema>;
export type CargoMedicalData = z.infer<typeof cargoMedicalSchema>;
export type CargoProjectData = z.infer<typeof cargoProjectSchema>;
export type Step4Data = z.infer<typeof step4Schema>;
export type QuoteWizardData = z.infer<typeof quoteWizardSchema>;

// Service type labels (bilingual)
export const serviceTypeLabels: Record<ServiceType, { id: string; en: string }> = {
  international: { id: "Pengiriman Internasional", en: "International Shipping" },
  domestic: { id: "Pengiriman Domestik", en: "Domestic Shipping" },
  project: { id: "Proyek / Kargo Khusus", en: "Project / Special Cargo" },
  b3: { id: "Bahan Berbahaya (B3)", en: "Hazardous Materials (B3)" },
  medical: { id: "Medis / Farmasi", en: "Medical / Pharmaceutical" },
};

// Estimate calculation (dummy rules)
export function calculateEstimate(
  serviceType: ServiceType,
  route: Step2Data,
  cargo: CargoData
): { min: number; max: number; currency: string; notes: string[] } {
  // Base rates by service type (IDR)
  const baseRates: Record<ServiceType, { min: number; max: number }> = {
    international: { min: 5000000, max: 50000000 },
    domestic: { min: 500000, max: 10000000 },
    project: { min: 10000000, max: 100000000 },
    b3: { min: 8000000, max: 80000000 },
    medical: { min: 3000000, max: 30000000 },
  };

  const base = baseRates[serviceType];
  const notes: string[] = [];

  // Add notes based on conditions
  if (serviceType === "b3") {
    notes.push("Harga termasuk pengurusan dokumen B3");
  }
  if (serviceType === "medical") {
    notes.push("Harga termasuk cold chain handling jika diperlukan");
  }
  if (cargo.specialRequirements?.length > 0) {
    notes.push("Biaya tambahan mungkin berlaku untuk persyaratan khusus");
  }

  notes.push("Estimasi ini bersifat indikatif. Tim kami akan menghubungi untuk penawaran detail.");

  return {
    min: base.min,
    max: base.max,
    currency: "IDR",
    notes,
  };
}

// Format currency for display
export function formatCurrency(amount: number, locale: string = "id"): string {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
