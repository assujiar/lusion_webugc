"use client";

import { useFormContext } from "react-hook-form";
import { Calculator, Mail, Phone, MessageCircle } from "lucide-react";
import {
  type ServiceType,
  calculateEstimate,
  formatCurrency,
  serviceTypeLabels,
} from "@/lib/validations/quote";

interface Step4ContactProps {
  locale: string;
  serviceType?: ServiceType;
}

export function Step4Contact({ locale, serviceType }: Step4ContactProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const origin = watch("origin");
  const destination = watch("destination");
  const description = watch("description");
  const specialRequirements = watch("specialRequirements") || [];

  // Calculate estimate if we have enough data
  const estimate =
    serviceType && origin && destination
      ? calculateEstimate(
          serviceType,
          { origin, destination, isRecurring: false },
          { description, weightUnit: "kg", specialRequirements: specialRequirements || [] }
        )
      : null;

  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold sm:text-2xl">
        {locale === "id" ? "Informasi Kontak" : "Contact Information"}
      </h2>
      <p className="mb-6 text-[var(--text-muted)]">
        {locale === "id"
          ? "Lengkapi data kontak Anda untuk menerima penawaran"
          : "Complete your contact details to receive a quote"}
      </p>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Contact Form */}
        <div className="lg:col-span-3 space-y-5">
          {/* Company & Contact Name */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                {locale === "id" ? "Nama Perusahaan" : "Company Name"} *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder={locale === "id" ? "PT Contoh Indonesia" : "Example Corp."}
                {...register("companyName")}
              />
              {errors.companyName && (
                <p className="mt-1 text-sm text-red-500">
                  {locale === "id" ? "Nama perusahaan wajib diisi" : "Company name is required"}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {locale === "id" ? "Nama Kontak" : "Contact Person"}
              </label>
              <input
                type="text"
                className="input-field"
                placeholder={locale === "id" ? "Budi Santoso" : "John Doe"}
                {...register("contactName")}
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                {locale === "id" ? "Email" : "Email"} *
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="email@company.com"
                {...register("contactEmail")}
              />
              {errors.contactEmail && (
                <p className="mt-1 text-sm text-red-500">
                  {locale === "id" ? "Email valid wajib diisi" : "Valid email is required"}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                {locale === "id" ? "Nomor Telepon" : "Phone Number"}
              </label>
              <input
                type="tel"
                className="input-field"
                placeholder="+62 812 3456 7890"
                {...register("contactPhone")}
              />
            </div>
          </div>

          {/* Preferred Contact Method */}
          <div>
            <label className="mb-3 block text-sm font-medium">
              {locale === "id" ? "Preferensi Kontak" : "Preferred Contact Method"}
            </label>
            <div className="flex flex-wrap gap-3">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  value="email"
                  className="h-4 w-4 border-[var(--border-default)] text-[var(--brand-primary)]"
                  {...register("preferredContact")}
                />
                <Mail className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="text-sm">Email</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  value="phone"
                  className="h-4 w-4 border-[var(--border-default)] text-[var(--brand-primary)]"
                  {...register("preferredContact")}
                />
                <Phone className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="text-sm">{locale === "id" ? "Telepon" : "Phone"}</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  value="whatsapp"
                  className="h-4 w-4 border-[var(--border-default)] text-[var(--brand-primary)]"
                  {...register("preferredContact")}
                />
                <MessageCircle className="h-4 w-4 text-[var(--text-muted)]" />
                <span className="text-sm">WhatsApp</span>
              </label>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Pesan Tambahan" : "Additional Message"}
            </label>
            <textarea
              className="input-field min-h-[80px] resize-y"
              placeholder={
                locale === "id"
                  ? "Ada pertanyaan atau informasi tambahan?"
                  : "Any questions or additional information?"
              }
              {...register("additionalNotes")}
            />
          </div>
        </div>

        {/* Estimate Card */}
        <div className="lg:col-span-2">
          <div className="surface-glass sticky top-24 p-6">
            <div className="mb-4 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-[var(--brand-primary)]" />
              <h3 className="font-display text-lg font-bold">
                {locale === "id" ? "Estimasi Harga" : "Price Estimate"}
              </h3>
            </div>

            {estimate ? (
              <>
                {/* Service Type */}
                <div className="mb-4 rounded-lg bg-[var(--brand-primary)]/5 p-3">
                  <p className="text-xs text-[var(--text-muted)]">
                    {locale === "id" ? "Jenis Layanan" : "Service Type"}
                  </p>
                  <p className="font-semibold text-[var(--brand-primary)]">
                    {serviceTypeLabels[serviceType!][locale as "id" | "en"]}
                  </p>
                </div>

                {/* Route */}
                <div className="mb-4 text-sm">
                  <p className="text-[var(--text-muted)]">
                    {locale === "id" ? "Rute" : "Route"}
                  </p>
                  <p className="font-medium">
                    {origin} → {destination}
                  </p>
                </div>

                {/* Price Range */}
                <div className="mb-4">
                  <p className="text-xs text-[var(--text-muted)]">
                    {locale === "id" ? "Perkiraan Biaya" : "Estimated Cost"}
                  </p>
                  <div className="text-2xl font-display font-black text-[var(--brand-primary)]">
                    {formatCurrency(estimate.min, locale)} - {formatCurrency(estimate.max, locale)}
                  </div>
                </div>

                {/* Notes */}
                <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                  {estimate.notes.map((note, index) => (
                    <li key={index} className="flex items-start gap-1">
                      <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--text-muted)]" />
                      {note}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-sm text-[var(--text-muted)]">
                {locale === "id"
                  ? "Lengkapi data sebelumnya untuk melihat estimasi"
                  : "Complete previous steps to see estimate"}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
