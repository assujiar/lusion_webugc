"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { submitContact } from "@/app/[locale]/contact/actions";
import { getUTMForSubmission } from "@/lib/utm";

const contactSchema = z.object({
  name: z.string().min(1, "required"),
  email: z.string().email("emailInvalid"),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(1, "required"),
  message: z.string().min(1, "required"),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormProps {
  locale: string;
  translations: {
    title: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    subject: string;
    message: string;
    submit: string;
    subjects: {
      quote: string;
      support: string;
      partnership: string;
      careers: string;
      other: string;
    };
    success: string;
    successBody?: string;
    error: string;
    validation?: {
      required: string;
      emailInvalid: string;
      phoneInvalid: string;
    };
  };
}

export function ContactForm({ locale, translations: t }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const getValidationMessage = (errorType: string | undefined) => {
    if (!errorType) return "";
    if (errorType === "required") return t.validation?.required || "This field is required";
    if (errorType === "emailInvalid") return t.validation?.emailInvalid || "Invalid email";
    return errorType;
  };

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      // Get UTM params for tracking
      const utm = getUTMForSubmission();

      const result = await submitContact({
        ...data,
        locale,
        utm: utm as Record<string, string | undefined>,
      });

      if (result.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
        setErrorMessage(result.error || t.error);
      }
    } catch {
      setStatus("error");
      setErrorMessage(t.error);
    }
  };

  if (status === "success") {
    return (
      <div className="surface-card p-8 text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="font-display text-xl font-bold mb-2">{t.success}</h3>
        {t.successBody && <p className="text-[var(--text-muted)]">{t.successBody}</p>}
        <button onClick={() => setStatus("idle")} className="btn btn-secondary btn-md mt-6">
          {locale === "id" ? "Kirim Lagi" : "Send Another"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {status === "error" && (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm">{errorMessage}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">{t.name}</label>
          <input
            type="text"
            className={`input-field ${errors.name ? "border-red-500" : ""}`}
            placeholder={t.name}
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{getValidationMessage(errors.name.message)}</p>
          )}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">{t.email}</label>
          <input
            type="email"
            className={`input-field ${errors.email ? "border-red-500" : ""}`}
            placeholder={t.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">
              {getValidationMessage(errors.email.message)}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">{t.phone}</label>
          <input type="tel" className="input-field" placeholder={t.phone} {...register("phone")} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">{t.company}</label>
          <input
            type="text"
            className="input-field"
            placeholder={t.company}
            {...register("company")}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{t.subject}</label>
        <select
          className={`input-field ${errors.subject ? "border-red-500" : ""}`}
          {...register("subject")}
        >
          <option value="">{t.subject}</option>
          <option value="quote">{t.subjects.quote}</option>
          <option value="support">{t.subjects.support}</option>
          <option value="partnership">{t.subjects.partnership}</option>
          <option value="careers">{t.subjects.careers}</option>
          <option value="other">{t.subjects.other}</option>
        </select>
        {errors.subject && (
          <p className="mt-1 text-xs text-red-500">
            {getValidationMessage(errors.subject.message)}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">{t.message}</label>
        <textarea
          className={`input-field min-h-[150px] resize-y ${errors.message ? "border-red-500" : ""}`}
          placeholder={t.message}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-500">
            {getValidationMessage(errors.message.message)}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary btn-lg w-full sm:w-auto disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {locale === "id" ? "Mengirim..." : "Sending..."}
          </>
        ) : (
          t.submit
        )}
      </button>
    </form>
  );
}
