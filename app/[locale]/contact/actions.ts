"use server";

import { headers } from "next/headers";
import { insertLead, isSupabaseConfigured, type LeadData } from "@/lib/supabase";
import { sendUserConfirmation, sendInternalNotification, isEmailConfigured } from "@/lib/email";
import { checkRateLimit, getClientIP } from "@/lib/rate-limit";

interface SubmitContactInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  locale: string;
  utm?: Record<string, string | undefined>;
}

interface SubmitContactResult {
  success: boolean;
  error?: string;
  leadId?: string;
}

/**
 * Server action to submit a contact form
 * Handles: validation, rate limiting, database insert, and email notifications
 */
export async function submitContact(input: SubmitContactInput): Promise<SubmitContactResult> {
  try {
    // Get client IP for rate limiting
    const headersList = await headers();
    const clientIP = getClientIP(headersList);

    // Rate limit: 5 submissions per minute per IP
    const rateLimitResult = checkRateLimit(`contact:${clientIP}`, {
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
    if (!input.name || !input.email || !input.subject || !input.message) {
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
    if (!emailRegex.test(input.email)) {
      return {
        success: false,
        error: input.locale === "id" ? "Format email tidak valid." : "Invalid email format.",
      };
    }

    // Map subject to service interest
    const subjectToService: Record<string, string> = {
      quote: "domestic",
      support: "international",
      partnership: "import-dtd",
      careers: "charter",
      other: "warehouse",
    };

    // Prepare lead data
    const leadData: LeadData = {
      company_name: input.company?.trim() || input.name.trim(),
      contact_name: input.name.trim(),
      contact_email: input.email.trim().toLowerCase(),
      contact_phone: input.phone?.trim() || undefined,
      service_interest: subjectToService[input.subject] || "other",
      cargo_data: {
        source: "contact_form",
        subject: input.subject,
        message: input.message,
      },
      route_data: {},
      utm: input.utm || {},
    };

    // Insert into database
    let leadId: string | undefined;

    if (isSupabaseConfigured()) {
      const { data: lead, error: dbError } = await insertLead(leadData);

      if (dbError) {
        console.error("Database insert error:", dbError);
        // Don't fail the whole submission if DB fails
      } else {
        leadId = lead?.id;
      }
    } else {
      console.warn("Supabase not configured. Contact data:", JSON.stringify(leadData, null, 2));
    }

    // Send emails (don't block on email failures)
    if (isEmailConfigured()) {
      const emailData = {
        companyName: input.company || input.name,
        contactName: input.name,
        contactEmail: input.email,
        contactPhone: input.phone,
        serviceInterest: input.subject,
        origin: "",
        destination: "",
        cargoDescription: input.message,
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
    console.error("Contact submission error:", error);
    return {
      success: false,
      error:
        input.locale === "id"
          ? "Terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung."
          : "An error occurred. Please try again or contact us directly.",
    };
  }
}
