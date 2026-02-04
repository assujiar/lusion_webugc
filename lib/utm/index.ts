"use client";

/**
 * UTM Parameter Capture & Persistence
 *
 * Captures UTM parameters from URL and persists them in localStorage
 * for 30 days. Also captures gclid (Google) and fbclid (Facebook).
 */

export interface UTMParams {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  gclid?: string;
  fbclid?: string;
  captured_at?: string;
}

const UTM_STORAGE_KEY = "ugc_utm_params";
const UTM_EXPIRY_DAYS = 30;

/**
 * Get UTM parameters from current URL
 */
export function getUTMFromURL(): UTMParams {
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);

  const utm: UTMParams = {};

  if (params.get("utm_source")) utm.source = params.get("utm_source") || undefined;
  if (params.get("utm_medium")) utm.medium = params.get("utm_medium") || undefined;
  if (params.get("utm_campaign")) utm.campaign = params.get("utm_campaign") || undefined;
  if (params.get("utm_content")) utm.content = params.get("utm_content") || undefined;
  if (params.get("utm_term")) utm.term = params.get("utm_term") || undefined;
  if (params.get("gclid")) utm.gclid = params.get("gclid") || undefined;
  if (params.get("fbclid")) utm.fbclid = params.get("fbclid") || undefined;

  return utm;
}

/**
 * Check if UTM params exist (any field has a value)
 */
function hasUTMParams(utm: UTMParams): boolean {
  return Object.values(utm).some((v) => v !== undefined && v !== "");
}

/**
 * Save UTM parameters to localStorage with expiry
 */
export function saveUTM(utm: UTMParams): void {
  if (typeof window === "undefined") return;
  if (!hasUTMParams(utm)) return;

  try {
    const data = {
      ...utm,
      captured_at: new Date().toISOString(),
    };
    localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Failed to save UTM params:", error);
  }
}

/**
 * Get stored UTM parameters (returns empty object if expired or not found)
 */
export function getStoredUTM(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const stored = localStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return {};

    const data: UTMParams = JSON.parse(stored);

    // Check expiry
    if (data.captured_at) {
      const capturedDate = new Date(data.captured_at);
      const expiryDate = new Date(capturedDate);
      expiryDate.setDate(expiryDate.getDate() + UTM_EXPIRY_DAYS);

      if (new Date() > expiryDate) {
        // Expired, clear storage
        localStorage.removeItem(UTM_STORAGE_KEY);
        return {};
      }
    }

    // Remove internal fields before returning
    const { captured_at: _, ...utmParams } = data;
    return utmParams;
  } catch (error) {
    console.warn("Failed to get stored UTM params:", error);
    return {};
  }
}

/**
 * Capture and persist UTM parameters
 * Call this on page load to capture UTM from URL if present
 * New UTM params will override existing ones
 */
export function captureUTM(): UTMParams {
  if (typeof window === "undefined") return {};

  const urlUTM = getUTMFromURL();

  // If URL has UTM params, save them (overrides existing)
  if (hasUTMParams(urlUTM)) {
    saveUTM(urlUTM);
    return urlUTM;
  }

  // Otherwise, return stored params
  return getStoredUTM();
}

/**
 * Get final UTM params for form submission
 * Merges URL params (priority) with stored params
 */
export function getUTMForSubmission(): UTMParams {
  if (typeof window === "undefined") return {};

  const urlUTM = getUTMFromURL();
  const storedUTM = getStoredUTM();

  // URL params take priority
  return {
    ...storedUTM,
    ...urlUTM,
  };
}

/**
 * Clear stored UTM params
 */
export function clearUTM(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(UTM_STORAGE_KEY);
  } catch (error) {
    console.warn("Failed to clear UTM params:", error);
  }
}
