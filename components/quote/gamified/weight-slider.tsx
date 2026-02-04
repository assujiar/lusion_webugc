"use client";

import { useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Package, Scale } from "lucide-react";
import { useUIStore } from "@/lib/stores/ui-store";
import { useGamificationEnabled } from "@/lib/stores/quote-gamification-store";
import { cn } from "@/lib/utils";

interface WeightSliderProps {
  value: string;
  unit: "kg" | "ton";
  onChange: (value: string) => void;
  onUnitChange: (unit: "kg" | "ton") => void;
  locale: string;
}

// Max values for slider
const MAX_KG = 5000;
const MAX_TON = 50;

export function WeightSlider({ value, unit, onChange, onUnitChange, locale }: WeightSliderProps) {
  const { prefersReducedMotion, isMobile } = useUIStore();
  const { sliders, visualFeedback } = useGamificationEnabled();

  const [isDragging, setIsDragging] = useState(false);

  const maxValue = unit === "kg" ? MAX_KG : MAX_TON;

  // Calculate slider value from prop (derived state, no effect needed)
  const sliderValue = Math.min(parseFloat(value) || 0, maxValue);

  // Spring animation for container scale
  const containerScale = useSpring(1, { stiffness: 300, damping: 25 });

  // Calculate container visual scale based on weight (0.5 to 1.5)
  const visualScale = useTransform(
    useSpring(sliderValue / maxValue, { stiffness: 100, damping: 20 }),
    [0, 1],
    [0.6, 1.2]
  );

  // Calculate gradient color based on weight (amber to red-orange)
  const getGradientColor = (percentage: number) => {
    // From amber (#FF9F1C) to red-orange (#FF4600)
    const r = 255;
    const g = Math.round(159 - percentage * 89); // 159 to 70
    const b = Math.round(28 - percentage * 28); // 28 to 0
    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    onChange(newValue.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    onChange(inputValue);
  };

  // If sliders disabled or reduced motion, show simple input
  if (!sliders || prefersReducedMotion || isMobile) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium">{locale === "id" ? "Berat" : "Weight"}</label>
        <div className="flex gap-2">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="0"
            value={value}
            onChange={handleInputChange}
          />
          <select
            className="input-field w-20"
            value={unit}
            onChange={(e) => onUnitChange(e.target.value as "kg" | "ton")}
          >
            <option value="kg">kg</option>
            <option value="ton">ton</option>
          </select>
        </div>
      </div>
    );
  }

  const percentage = sliderValue / maxValue;
  const gradientColor = getGradientColor(percentage);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium flex items-center gap-2">
          <Scale className="h-4 w-4 text-[var(--brand-primary)]" />
          {locale === "id" ? "Berat Estimasi" : "Estimated Weight"}
        </label>
        <select
          className="input-field w-20 text-sm"
          value={unit}
          onChange={(e) => onUnitChange(e.target.value as "kg" | "ton")}
        >
          <option value="kg">kg</option>
          <option value="ton">ton</option>
        </select>
      </div>

      <div className="flex gap-6 items-center">
        {/* Slider Section */}
        <div className="flex-1 space-y-3">
          {/* Custom Slider */}
          <div className="relative">
            {/* Track Background */}
            <div className="h-3 rounded-full bg-[var(--border-default)] overflow-hidden">
              {/* Filled Track */}
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${percentage * 100}%`,
                  background: `linear-gradient(90deg, var(--brand-accent), ${gradientColor})`,
                }}
                initial={{ width: 0 }}
                animate={{ width: `${percentage * 100}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
              />
            </div>

            {/* Native Input (invisible, for accessibility) */}
            <input
              type="range"
              min="0"
              max={maxValue}
              step={unit === "kg" ? "10" : "0.5"}
              value={sliderValue}
              onChange={handleSliderChange}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            {/* Custom Handle */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
              style={{ left: `${percentage * 100}%` }}
              animate={{
                scale: isDragging ? 1.2 : 1,
              }}
            >
              <div
                className={cn(
                  "w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center",
                  "transition-shadow duration-200"
                )}
                style={{
                  backgroundColor: gradientColor,
                  boxShadow: isDragging ? `0 0 20px ${gradientColor}` : `0 2px 8px rgba(0,0,0,0.2)`,
                }}
              >
                {/* Tooltip on drag */}
                {isDragging && (
                  <motion.div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[var(--bg)] rounded-md shadow-lg border border-[var(--border-default)] whitespace-nowrap"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="text-sm font-bold" style={{ color: gradientColor }}>
                      {sliderValue.toLocaleString()} {unit}
                    </span>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Scale Labels */}
          <div className="flex justify-between text-xs text-[var(--text-muted)]">
            <span>0 {unit}</span>
            <span>
              {(maxValue / 2).toLocaleString()} {unit}
            </span>
            <span>
              {maxValue.toLocaleString()}+ {unit}
            </span>
          </div>
        </div>

        {/* Visual Container Indicator */}
        {visualFeedback && (
          <motion.div
            className="relative w-20 h-20 flex items-center justify-center"
            style={{ scale: containerScale }}
          >
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ scale: visualScale }}
            >
              {/* Container Box */}
              <div
                className="w-full h-full rounded-lg border-2 flex items-center justify-center transition-all duration-300"
                style={{
                  borderColor: gradientColor,
                  backgroundColor: `${gradientColor}20`,
                }}
              >
                <Package className="w-8 h-8" style={{ color: gradientColor }} />
              </div>
            </motion.div>

            {/* Weight Badge */}
            <motion.div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-white text-xs font-bold"
              style={{ backgroundColor: gradientColor }}
              initial={{ scale: 0 }}
              animate={{ scale: sliderValue > 0 ? 1 : 0 }}
            >
              {sliderValue > 0 ? `${sliderValue.toLocaleString()}` : "0"}
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Manual Input */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-[var(--text-muted)]">
          {locale === "id" ? "atau masukkan manual:" : "or enter manually:"}
        </span>
        <input
          type="number"
          className="input-field w-24 text-sm py-1"
          placeholder="0"
          value={value}
          onChange={handleInputChange}
        />
        <span className="text-[var(--text-muted)]">{unit}</span>
      </div>
    </div>
  );
}

export default WeightSlider;
