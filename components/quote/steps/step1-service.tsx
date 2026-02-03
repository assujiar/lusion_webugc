"use client";

import { useFormContext } from "react-hook-form";
import { Globe, Truck, Wrench, AlertTriangle, Heart } from "lucide-react";
import { serviceTypes, serviceTypeLabels, type ServiceType } from "@/lib/validations/quote";

interface Step1ServiceProps {
  locale: string;
}

const serviceIcons: Record<ServiceType, typeof Globe> = {
  international: Globe,
  domestic: Truck,
  project: Wrench,
  b3: AlertTriangle,
  medical: Heart,
};

const serviceDescriptions: Record<ServiceType, { id: string; en: string }> = {
  international: {
    id: "Pengiriman ke luar negeri via udara, laut, atau darat",
    en: "Overseas shipping via air, sea, or land",
  },
  domestic: {
    id: "Pengiriman dalam negeri ke seluruh Indonesia",
    en: "Domestic shipping across Indonesia",
  },
  project: {
    id: "Kargo besar, berat, atau membutuhkan penanganan khusus",
    en: "Large, heavy, or special handling cargo",
  },
  b3: {
    id: "Bahan berbahaya dengan dokumen dan penanganan khusus",
    en: "Hazardous materials with special documentation and handling",
  },
  medical: {
    id: "Produk medis, farmasi, dan cold chain",
    en: "Medical, pharmaceutical, and cold chain products",
  },
};

export function Step1Service({ locale }: Step1ServiceProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedService = watch("serviceType");

  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold sm:text-2xl">
        {locale === "id" ? "Pilih Jenis Layanan" : "Select Service Type"}
      </h2>
      <p className="mb-6 text-[var(--text-muted)]">
        {locale === "id"
          ? "Pilih layanan yang sesuai dengan kebutuhan pengiriman Anda"
          : "Choose the service that matches your shipping needs"}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {serviceTypes.map((type) => {
          const Icon = serviceIcons[type];
          const isSelected = selectedService === type;
          const label = serviceTypeLabels[type][locale as "id" | "en"];
          const description = serviceDescriptions[type][locale as "id" | "en"];

          return (
            <label
              key={type}
              className={`
                surface-card cursor-pointer p-4 transition-all duration-200
                ${
                  isSelected
                    ? "ring-2 ring-[var(--brand-primary)] border-[var(--brand-primary)]"
                    : "hover:border-[var(--border-strong)]"
                }
              `}
            >
              <input
                type="radio"
                value={type}
                className="sr-only"
                {...register("serviceType")}
                onChange={() => setValue("serviceType", type)}
              />
              <div className="flex items-start gap-3">
                <div
                  className={`
                    flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg transition-colors
                    ${
                      isSelected
                        ? "bg-[var(--brand-primary)] text-white"
                        : "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]"
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{label}</p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p>
                </div>
              </div>
            </label>
          );
        })}
      </div>

      {errors.serviceType && (
        <p className="mt-4 text-sm text-red-500">
          {locale === "id" ? "Pilih jenis layanan" : "Please select a service type"}
        </p>
      )}
    </div>
  );
}
