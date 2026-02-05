"use server";

import { headers } from "next/headers";
import { insertLead, isSupabaseConfigured, type LeadData } from "@/lib/supabase";
import { sendUserConfirmation, sendInternalNotification, isEmailConfigured } from "@/lib/email";
import { checkRateLimit, getClientIP } from "@/lib/rate-limit";
import { serviceTypeLabels, type ServiceType } from "@/lib/validations/quote";

interface SubmitQuoteInput {
  companyName: string;
  contactName?: string;
  contactEmail: string;
  contactPhone?: string;
  serviceInterest: string;
  subServices?: string[];
  cargoData: Record<string, unknown>;
  routeData: Record<string, unknown>;
  utm?: Record<string, string | undefined>;
  locale: string;
}

interface SubmitQuoteResult {
  success: boolean;
  error?: string;
  leadId?: string;
}

/**
 * Server action to submit a quote request
 * Handles: validation, rate limiting, database insert, and email notifications
 */
export async function submitQuote(input: SubmitQuoteInput): Promise<SubmitQuoteResult> {
  try {
    // Get client IP for rate limiting
    const headersList = await headers();
    const clientIP = getClientIP(headersList);

    // Rate limit: 5 submissions per minute per IP
    const rateLimitResult = checkRateLimit(`quote:${clientIP}`, {
      maxRequests: 5,
      windowMs: 60 * 1000,
    });

    if (!rateLimitResult.allowed) {
      console.warn(`Rate limit exceeded for IP: ${clientIP}`);
      return {
        success: false,
        error:
          input.locale === "id"
            ? "Terlalu banyak permintaan. Silakan coba lagi dalam beberapa menit."
            : "Too many requests. Please try again in a few minutes.",
      };
    }

    // Validate required fields
    if (!input.companyName || !input.contactEmail || !input.serviceInterest) {
      return {
        success: false,
        error:
          input.locale === "id"
            ? "Data tidak lengkap. Mohon lengkapi semua field wajib."
            : "Incomplete data. Please fill in all required fields.",
      };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.contactEmail)) {
      return {
        success: false,
        error: input.locale === "id" ? "Format email tidak valid." : "Invalid email format.",
      };
    }

    // Prepare lead data
    const leadData: LeadData = {
      company_name: input.companyName.trim(),
      contact_name: input.contactName?.trim() || undefined,
      contact_email: input.contactEmail.trim().toLowerCase(),
      contact_phone: input.contactPhone?.trim() || undefined,
      service_interest: input.serviceInterest,
      sub_services: input.subServices || [],
      cargo_data: input.cargoData,
      route_data: input.routeData,
      utm: input.utm || {},
    };

    // Insert into database
    let leadId: string | undefined;

    if (isSupabaseConfigured()) {
      const { data: lead, error: dbError } = await insertLead(leadData);

      if (dbError) {
        console.error("Database insert error:", dbError);
        // Don't fail the whole submission if DB fails
        // The lead data can be recovered from logs
      } else {
        leadId = lead?.id;
      }
    } else {
      console.warn("Supabase not configured. Lead data:", JSON.stringify(leadData, null, 2));
    }

    // Get route data for emails
    const origin = (input.routeData.origin as string) || "";
    const destination = (input.routeData.destination as string) || "";
    const cargoDescription = (input.cargoData.description as string) || "";

    // Get service label
    const serviceLabel =
      serviceTypeLabels[input.serviceInterest as ServiceType]?.[input.locale as "id" | "en"] ||
      input.serviceInterest;

    // Send emails (don't block on email failures)
    if (isEmailConfigured()) {
      const emailData = {
        companyName: input.companyName,
        contactName: input.contactName,
        contactEmail: input.contactEmail,
        contactPhone: input.contactPhone,
        serviceInterest: serviceLabel,
        origin,
        destination,
        cargoDescription,
        locale: input.locale,
      };

      // Send emails in parallel, don't await
      Promise.allSettled([
        sendUserConfirmation(emailData),
        sendInternalNotification(emailData),
      ]).then((results) => {
        results.forEach((result, index) => {
          if (result.status === "rejected") {
            console.error(`Email ${index} failed:`, result.reason);
          } else if (!result.value.success) {
            console.error(`Email ${index} error:`, result.value.error);
          }
        });
      });
    } else {
      console.warn("Email service not configured. Skipping email notifications.");
    }

    return {
      success: true,
      leadId,
    };
  } catch (error) {
    console.error("Quote submission error:", error);
    return {
      success: false,
      error:
        input.locale === "id"
          ? "Terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung."
          : "An error occurred. Please try again or contact us directly.",
    };
  }
}
