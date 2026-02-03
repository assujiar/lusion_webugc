import { Resend } from "resend";

/**
 * Email Service using Resend
 *
 * Environment variables required:
 * - RESEND_API_KEY: Resend API key
 * - INTERNAL_NOTIFICATION_EMAIL: Email(s) for internal notifications (comma-separated)
 * - EMAIL_FROM_ADDRESS: From address for outgoing emails
 */

const resendApiKey = process.env.RESEND_API_KEY;
const internalEmails = process.env.INTERNAL_NOTIFICATION_EMAIL?.split(",").map((e) => e.trim()) || [];
const fromAddress = process.env.EMAIL_FROM_ADDRESS || "noreply@ugcargo.co.id";

let resend: Resend | null = null;

if (resendApiKey) {
  resend = new Resend(resendApiKey);
} else {
  console.warn("RESEND_API_KEY not configured. Email notifications will be disabled.");
}

export interface QuoteEmailData {
  companyName: string;
  contactName?: string;
  contactEmail: string;
  contactPhone?: string;
  serviceInterest: string;
  origin: string;
  destination: string;
  cargoDescription?: string;
  locale: string;
}

/**
 * Check if email service is configured
 */
export function isEmailConfigured(): boolean {
  return Boolean(resend);
}

/**
 * Send confirmation email to the user who submitted the quote
 */
export async function sendUserConfirmation(data: QuoteEmailData): Promise<{ success: boolean; error?: string }> {
  if (!resend) {
    console.warn("Resend not configured. Skipping user confirmation email.");
    return { success: true };
  }

  const isIndonesian = data.locale === "id";

  const subject = isIndonesian
    ? "Permintaan Penawaran Anda Telah Diterima - UGC Cargo"
    : "Your Quote Request Has Been Received - UGC Cargo";

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background-color: #f8f9fa;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <div style="background: white; border-radius: 12px; padding: 40px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="font-size: 32px; font-weight: 900; color: #FF4600;">UGC</div>
            <div style="font-size: 14px; color: #6c757d;">Utama Globalindo Cargo</div>
          </div>

          <!-- Content -->
          <h1 style="font-size: 24px; font-weight: 700; color: #0B1220; margin-bottom: 16px;">
            ${isIndonesian ? "Terima Kasih atas Permintaan Anda!" : "Thank You for Your Request!"}
          </h1>

          <p style="font-size: 16px; color: #495057; line-height: 1.6; margin-bottom: 24px;">
            ${isIndonesian
              ? `Halo ${data.contactName || data.companyName},`
              : `Hello ${data.contactName || data.companyName},`}
          </p>

          <p style="font-size: 16px; color: #495057; line-height: 1.6; margin-bottom: 24px;">
            ${isIndonesian
              ? "Kami telah menerima permintaan penawaran Anda. Tim kami akan segera meninjau dan menghubungi Anda dalam 1-2 jam kerja."
              : "We have received your quote request. Our team will review it and contact you within 1-2 business hours."}
          </p>

          <!-- Summary Box -->
          <div style="background: #f8f9fa; border-radius: 8px; padding: 24px; margin-bottom: 24px;">
            <h3 style="font-size: 14px; font-weight: 600; color: #6c757d; margin: 0 0 16px 0; text-transform: uppercase;">
              ${isIndonesian ? "Ringkasan Permintaan" : "Request Summary"}
            </h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #6c757d; font-size: 14px;">${isIndonesian ? "Layanan" : "Service"}</td>
                <td style="padding: 8px 0; color: #0B1220; font-size: 14px; font-weight: 500;">${data.serviceInterest}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6c757d; font-size: 14px;">${isIndonesian ? "Rute" : "Route"}</td>
                <td style="padding: 8px 0; color: #0B1220; font-size: 14px; font-weight: 500;">${data.origin} → ${data.destination}</td>
              </tr>
              ${data.cargoDescription ? `
              <tr>
                <td style="padding: 8px 0; color: #6c757d; font-size: 14px;">${isIndonesian ? "Kargo" : "Cargo"}</td>
                <td style="padding: 8px 0; color: #0B1220; font-size: 14px; font-weight: 500;">${data.cargoDescription}</td>
              </tr>
              ` : ""}
            </table>
          </div>

          <p style="font-size: 14px; color: #6c757d; line-height: 1.6;">
            ${isIndonesian
              ? "Jika Anda memiliki pertanyaan mendesak, silakan hubungi kami via WhatsApp di +62 812 3456 7890."
              : "If you have any urgent questions, please contact us via WhatsApp at +62 812 3456 7890."}
          </p>

          <!-- Footer -->
          <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #e9ecef; text-align: center;">
            <p style="font-size: 12px; color: #6c757d; margin: 0;">
              © ${new Date().getFullYear()} Utama Globalindo Cargo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    await resend.emails.send({
      from: fromAddress,
      to: data.contactEmail,
      subject,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send user confirmation email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Send internal notification to sales/marketing team
 */
export async function sendInternalNotification(data: QuoteEmailData): Promise<{ success: boolean; error?: string }> {
  if (!resend) {
    console.warn("Resend not configured. Skipping internal notification email.");
    return { success: true };
  }

  if (internalEmails.length === 0) {
    console.warn("INTERNAL_NOTIFICATION_EMAIL not configured. Skipping internal notification.");
    return { success: true };
  }

  const subject = `🔔 New Quote Request: ${data.companyName} - ${data.serviceInterest}`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background-color: #f8f9fa;">
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; padding: 32px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        <h1 style="font-size: 20px; font-weight: 700; color: #0B1220; margin: 0 0 24px 0;">
          📦 New Quote Request
        </h1>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr>
            <td style="padding: 12px; background: #f8f9fa; border-radius: 8px 8px 0 0; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600;">Company</td>
            <td style="padding: 12px; background: #f8f9fa; border-radius: 8px 8px 0 0; color: #0B1220; font-weight: 600;">${data.companyName}</td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid #e9ecef;">Contact</td>
            <td style="padding: 12px; color: #0B1220; border-bottom: 1px solid #e9ecef;">${data.contactName || "-"}</td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid #e9ecef;">Email</td>
            <td style="padding: 12px; border-bottom: 1px solid #e9ecef;"><a href="mailto:${data.contactEmail}" style="color: #FF4600;">${data.contactEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid #e9ecef;">Phone</td>
            <td style="padding: 12px; border-bottom: 1px solid #e9ecef;">${data.contactPhone || "-"}</td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid #e9ecef;">Service</td>
            <td style="padding: 12px; border-bottom: 1px solid #e9ecef;"><span style="background: #FF4600; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">${data.serviceInterest}</span></td>
          </tr>
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid #e9ecef;">Route</td>
            <td style="padding: 12px; color: #0B1220; font-weight: 500; border-bottom: 1px solid #e9ecef;">${data.origin} → ${data.destination}</td>
          </tr>
          ${data.cargoDescription ? `
          <tr>
            <td style="padding: 12px; color: #6c757d; font-size: 12px; text-transform: uppercase; font-weight: 600;">Cargo</td>
            <td style="padding: 12px; color: #0B1220;">${data.cargoDescription}</td>
          </tr>
          ` : ""}
        </table>

        <div style="padding: 16px; background: #FFF4E5; border-radius: 8px; border-left: 4px solid #FF4600;">
          <p style="margin: 0; font-size: 14px; color: #0B1220;">
            ⏰ Please respond within 1-2 business hours.
          </p>
        </div>

        <p style="margin-top: 24px; font-size: 12px; color: #6c757d;">
          Submitted at: ${new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })} WIB
        </p>
      </div>
    </body>
    </html>
  `;

  try {
    await resend.emails.send({
      from: fromAddress,
      to: internalEmails,
      subject,
      html,
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send internal notification email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
