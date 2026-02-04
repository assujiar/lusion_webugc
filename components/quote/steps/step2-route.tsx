"use client";

import { useFormContext } from "react-hook-form";

interface Step2RouteProps {
  locale: string;
}

export function Step2Route({ locale }: Step2RouteProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const isRecurring = watch("isRecurring");

  return (
    <div>
      <h2 className="mb-2 font-display text-xl font-bold sm:text-2xl">
        {locale === "id" ? "Informasi Rute" : "Route Information"}
      </h2>
      <p className="mb-6 text-[var(--text-muted)]">
        {locale === "id"
          ? "Beritahu kami dari mana dan ke mana pengiriman Anda"
          : "Tell us where your shipment is coming from and going to"}
      </p>

      <div className="space-y-6">
        {/* Origin & Destination */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Kota/Lokasi Asal" : "Origin City/Location"} *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder={locale === "id" ? "Contoh: Jakarta, Indonesia" : "e.g., Jakarta, Indonesia"}
              {...register("origin")}
            />
            {errors.origin && (
              <p className="mt-1 text-sm text-red-500">
                {locale === "id" ? "Lokasi asal wajib diisi" : "Origin is required"}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              {locale === "id" ? "Kota/Lokasi Tujuan" : "Destination City/Location"} *
            </label>
            <input
              type="text"
              className="input-field"
              placeholder={locale === "id" ? "Contoh: Singapore" : "e.g., Singapore"}
              {...register("destination")}
            />
            {errors.destination && (
              <p className="mt-1 text-sm text-red-500">
                {locale === "id" ? "Lokasi tujuan wajib diisi" : "Destination is required"}
              </p>
            )}
          </div>
        </div>

        {/* Estimated Date */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            {locale === "id" ? "Perkiraan Tanggal Kirim" : "Estimated Shipping Date"}
          </label>
          <input
            type="date"
            className="input-field max-w-xs"
            min={new Date().toISOString().split("T")[0]}
            {...register("estimatedDate")}
          />
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {locale === "id" ? "Opsional - bisa diatur nanti" : "Optional - can be arranged later"}
          </p>
        </div>

        {/* Recurring Shipment */}
        <div className="rounded-lg bg-[var(--bg-subtle)] p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-[var(--border-default)] text-[var(--brand-primary)] focus:ring-[var(--brand-primary)]"
              {...register("isRecurring")}
            />
            <div>
              <span className="font-medium">
                {locale === "id" ? "Pengiriman Berkala" : "Recurring Shipment"}
              </span>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {locale === "id"
                  ? "Centang jika ini pengiriman rutin (mingguan, bulanan, dll)"
                  : "Check if this is a regular shipment (weekly, monthly, etc)"}
              </p>
            </div>
          </label>

          {isRecurring && (
            <div className="mt-4 pl-7">
              <label className="mb-2 block text-sm font-medium">
                {locale === "id" ? "Frekuensi" : "Frequency"}
              </label>
              <select className="input-field max-w-xs" {...register("frequency")}>
                <option value="">{locale === "id" ? "Pilih frekuensi" : "Select frequency"}</option>
                <option value="daily">{locale === "id" ? "Harian" : "Daily"}</option>
                <option value="weekly">{locale === "id" ? "Mingguan" : "Weekly"}</option>
                <option value="biweekly">{locale === "id" ? "2 Minggu Sekali" : "Bi-weekly"}</option>
                <option value="monthly">{locale === "id" ? "Bulanan" : "Monthly"}</option>
                <option value="quarterly">{locale === "id" ? "Per Kuartal" : "Quarterly"}</option>
              </select>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
