"use client";

import { useFormContext } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { serviceTypes, type ServiceType } from "@/lib/validations/quote";
import { servicesConfig } from "@/lib/data/services-config";

interface Step1ServiceProps {
  locale: string;
}

export function Step1Service({ locale }: Step1ServiceProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedService = watch("serviceType") as ServiceType | undefined;
  const selectedSubServices = (watch("subServices") as string[]) || [];

  // Get the config for the selected service
  const selectedServiceConfig = selectedService
    ? servicesConfig.find((s) => s.key === selectedService)
    : undefined;

  const handleSubServiceToggle = (subServiceId: string) => {
    const current = selectedSubServices || [];
    if (current.includes(subServiceId)) {
      setValue(
        "subServices",
        current.filter((id: string) => id !== subServiceId)
      );
    } else {
      setValue("subServices", [...current, subServiceId]);
    }
  };

  const handleServiceSelect = (type: ServiceType) => {
    setValue("serviceType", type);
    // Clear sub-services when changing service type
    setValue("subServices", []);
  };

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

      {/* Service Type Selection Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {serviceTypes.map((type) => {
          const config = servicesConfig.find((s) => s.key === type);
          if (!config) return null;

          const Icon = config.icon;
          const isSelected = selectedService === type;
          const label = locale === "id" ? config.labelId : config.labelEn;
          const description = locale === "id" ? config.descriptionId : config.descriptionEn;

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
                onChange={() => handleServiceSelect(type)}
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

      {/* Sub-Services Section */}
      <AnimatePresence mode="wait">
        {selectedServiceConfig && selectedServiceConfig.subServices.length > 0 && (
          <motion.div
            key={selectedService}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-6 pt-6 border-t border-[var(--border-default)]">
              <h3 className="mb-2 font-semibold">
                {locale === "id"
                  ? "Pilih Sub-Layanan (Opsional)"
                  : "Select Sub-Services (Optional)"}
              </h3>
              <p className="mb-4 text-sm text-[var(--text-muted)]">
                {locale === "id"
                  ? "Pilih layanan spesifik yang Anda butuhkan"
                  : "Select specific services you need"}
              </p>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {selectedServiceConfig.subServices.map((subService) => {
                  const isChecked = selectedSubServices.includes(subService.id);
                  const subLabel = locale === "id" ? subService.labelId : subService.labelEn;

                  return (
                    <label
                      key={subService.id}
                      className={`
                        flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all
                        ${
                          isChecked
                            ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/5"
                            : "border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
                        }
                      `}
                    >
                      <div
                        className={`
                          flex h-5 w-5 items-center justify-center rounded border-2 transition-colors
                          ${
                            isChecked
                              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                              : "border-[var(--border-strong)]"
                          }
                        `}
                      >
                        {isChecked && <Check className="h-3 w-3" />}
                      </div>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleSubServiceToggle(subService.id)}
                        className="sr-only"
                      />
                      <span className="text-sm font-medium">{subLabel}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
