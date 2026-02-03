"use client";

import { useFormContext } from "react-hook-form";
import type { ServiceType } from "@/lib/validations/quote";

interface Step3CargoProps {
  locale: string;
  serviceType?: ServiceType;
}

const specialRequirementOptions: Record<string, { id: string; en: string }> = {
  fragile: { id: "Barang Pecah Belah", en: "Fragile" },
  stackable: { id: "Boleh Ditumpuk", en: "Stackable" },
  temperature: { id: "Kontrol Suhu", en: "Temperature Controlled" },
  insurance: { id: "Perlu Asuransi", en: "Insurance Required" },
  express: { id: "Pengiriman Ekspres", en: "Express Delivery" },
  documentation: { id: "Bantuan Dokumen", en: "Documentation Assistance" },
};

export function Step3Cargo({ locale, serviceType }: Step3CargoProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedRequirements = watch("specialRequirements") || [];

  const toggleRequirement = (req: string) => {
    const current = [...selectedRequirements];
    const index = current.indexOf(req);
    if (index === -1) {
      current.push(req);
    } else {
      current.splice(index, 1);
    }
    setValue("specialRequirements", current);
  };

  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold sm:text-2xl">
        {locale === "id" ? "Detail Kargo" : "Cargo Details"}
      </h2>
      <p className="mb-6 text-[var(--text-muted)]">
        {locale === "id"
          ? "Berikan informasi tentang barang yang akan dikirim"
          : "Provide information about the goods to be shipped"}
      </p>

      <div className="space-y-6">
        {/* Cargo Description */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            {locale === "id" ? "Deskripsi Barang" : "Cargo Description"} *
          </label>
          <textarea
            className="input-field min-h-[100px] resize-y"
            placeholder={
              locale === "id"
                ? "Contoh: 100 karton komponen elektronik"
                : "e.g., 100 cartons of electronic components"
            }
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-500">
              {locale === "id" ? "Deskripsi barang wajib diisi" : "Cargo description is required"}
            </p>
          )}
        </div>

        {/* Weight & Dimensions */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Berat" : "Weight"}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                className="input-field flex-1"
                placeholder="0"
                {...register("weight")}
              />
              <select className="input-field w-20" {...register("weightUnit")}>
                <option value="kg">kg</option>
                <option value="ton">ton</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Dimensi (P x L x T)" : "Dimensions (L x W x H)"}
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="100 x 80 x 60 cm"
              {...register("dimensions")}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Jumlah Unit" : "Quantity"}
            </label>
            <input
              type="text"
              className="input-field"
              placeholder="1"
              {...register("quantity")}
            />
          </div>
        </div>

        {/* Estimated Value */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            {locale === "id" ? "Perkiraan Nilai Barang (IDR)" : "Estimated Cargo Value (IDR)"}
          </label>
          <input
            type="text"
            className="input-field max-w-xs"
            placeholder="10,000,000"
            {...register("value")}
          />
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {locale === "id"
              ? "Untuk keperluan asuransi dan penanganan"
              : "For insurance and handling purposes"}
          </p>
        </div>

        {/* B3 Specific Fields */}
        {serviceType === "b3" && (
          <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-4">
            <h3 className="mb-3 font-semibold text-yellow-700 dark:text-yellow-400">
              {locale === "id" ? "Informasi Bahan Berbahaya" : "Hazardous Material Information"}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  {locale === "id" ? "Nomor UN" : "UN Number"}
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="UN1234"
                  {...register("notes")}
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  {locale === "id" ? "Kelas Bahaya" : "Hazard Class"}
                </label>
                <select className="input-field" {...register("notes")}>
                  <option value="">{locale === "id" ? "Pilih kelas" : "Select class"}</option>
                  <option value="1">Class 1 - Explosives</option>
                  <option value="2">Class 2 - Gases</option>
                  <option value="3">Class 3 - Flammable Liquids</option>
                  <option value="4">Class 4 - Flammable Solids</option>
                  <option value="5">Class 5 - Oxidizers</option>
                  <option value="6">Class 6 - Toxic/Infectious</option>
                  <option value="7">Class 7 - Radioactive</option>
                  <option value="8">Class 8 - Corrosives</option>
                  <option value="9">Class 9 - Miscellaneous</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Medical Specific Fields */}
        {serviceType === "medical" && (
          <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
            <h3 className="mb-3 font-semibold text-blue-700 dark:text-blue-400">
              {locale === "id" ? "Informasi Medis/Farmasi" : "Medical/Pharmaceutical Information"}
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[var(--border-default)] text-[var(--brand-primary)]"
                />
                <span className="text-sm">
                  {locale === "id" ? "Membutuhkan kontrol suhu" : "Requires temperature control"}
                </span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[var(--border-default)] text-[var(--brand-primary)]"
                />
                <span className="text-sm">
                  {locale === "id" ? "Produk steril" : "Sterile product"}
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Special Requirements */}
        <div>
          <label className="mb-3 block text-sm font-medium">
            {locale === "id" ? "Persyaratan Khusus" : "Special Requirements"}
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.entries(specialRequirementOptions).map(([key, labels]) => {
              const isSelected = selectedRequirements.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleRequirement(key)}
                  className={`
                    chip transition-all
                    ${isSelected ? "chip-primary" : ""}
                  `}
                >
                  {labels[locale as "id" | "en"]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            {locale === "id" ? "Catatan Tambahan" : "Additional Notes"}
          </label>
          <textarea
            className="input-field min-h-[80px] resize-y"
            placeholder={
              locale === "id"
                ? "Informasi tambahan yang perlu kami ketahui..."
                : "Any additional information we should know..."
            }
            {...register("notes")}
          />
        </div>
      </div>
    </div>
  );
}
