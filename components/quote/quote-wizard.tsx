"use client";

import { useState, useTransition } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Loader2, Package, MapPin, Box, User } from "lucide-react";
import { getUTMForSubmission } from "@/lib/utm";
import { submitQuote } from "@/app/[locale]/quote/actions";
import { Step1Service } from "./steps/step1-service";
import { Step2Route } from "./steps/step2-route";
import { Step3Cargo } from "./steps/step3-cargo";
import { Step4Contact } from "./steps/step4-contact";
import { QuoteSuccess } from "./quote-success";
import { AnimatedProgressBar, QuoteSuccessEnhanced } from "./gamified";
import { useGamificationEnabled } from "@/lib/stores/quote-gamification-store";
import { useUIStore } from "@/lib/stores/ui-store";
import {
  step1Schema,
  step2Schema,
  cargoBaseSchema,
  step4Schema,
  type ServiceType,
  calculateEstimate,
} from "@/lib/validations/quote";

interface QuoteWizardProps {
  locale: string;
  dictionary: {
    quote: {
      title: string;
      subtitle: string;
      steps: {
        service: string;
        route: string;
        cargo: string;
        contact: string;
      };
      buttons: {
        next: string;
        back: string;
        submit: string;
        submitting: string;
      };
      success: {
        title: string;
        message: string;
        cta: string;
      };
      error: {
        title: string;
        message: string;
        retry: string;
      };
    };
  };
}

// Combined form schema
const formSchema = z.object({
  serviceType: step1Schema.shape.serviceType,
  subServices: z.array(z.string()),
  origin: step2Schema.shape.origin,
  destination: step2Schema.shape.destination,
  estimatedDate: z.string().optional(),
  isRecurring: z.boolean(),
  frequency: z.string().optional(),
  description: cargoBaseSchema.shape.description,
  weight: z.string().optional(),
  weightUnit: z.enum(["kg", "ton"]),
  dimensions: z.string().optional(),
  quantity: z.string().optional(),
  value: z.string().optional(),
  specialRequirements: z.array(z.string()),
  notes: z.string().optional(),
  companyName: step4Schema.shape.companyName,
  contactName: z.string().optional(),
  contactEmail: step4Schema.shape.contactEmail,
  contactPhone: z.string().optional(),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  additionalNotes: z.string().optional(),
  website: z.string().optional(), // Honeypot
});

type FormData = z.infer<typeof formSchema>;

const TOTAL_STEPS = 4;

const stepIcons = [Package, MapPin, Box, User];

export function QuoteWizard({ locale, dictionary }: QuoteWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const t = dictionary.quote;
  const stepLabels = [t.steps.service, t.steps.route, t.steps.cargo, t.steps.contact];

  // Gamification settings
  const gamification = useGamificationEnabled();
  const { prefersReducedMotion } = useUIStore();

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceType: undefined,
      subServices: [],
      origin: "",
      destination: "",
      estimatedDate: "",
      isRecurring: false,
      frequency: "",
      description: "",
      weight: "",
      weightUnit: "kg",
      dimensions: "",
      quantity: "",
      value: "",
      specialRequirements: [],
      notes: "",
      companyName: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      preferredContact: "email",
      additionalNotes: "",
      website: "", // Honeypot
    },
    mode: "onChange",
  });

  const { handleSubmit, trigger, watch } = methods;
  // eslint-disable-next-line react-hooks/incompatible-library
  const serviceType = watch("serviceType") as ServiceType | undefined;

  // Validate current step before proceeding
  const validateStep = async (step: number): Promise<boolean> => {
    switch (step) {
      case 1:
        return await trigger("serviceType");
      case 2:
        return await trigger(["origin", "destination"]);
      case 3:
        return await trigger("description");
      case 4:
        return await trigger(["companyName", "contactEmail"]);
      default:
        return true;
    }
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid && currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = handleSubmit((data) => {
    // Check honeypot
    if (data.website) {
      // Bot detected, silently reject
      setIsSuccess(true);
      return;
    }

    setError(null);

    startTransition(async () => {
      try {
        const utm = getUTMForSubmission();

        // Calculate estimate for reference
        const estimate = serviceType
          ? calculateEstimate(
              serviceType,
              {
                origin: data.origin,
                destination: data.destination,
                estimatedDate: data.estimatedDate,
                isRecurring: data.isRecurring,
                frequency: data.frequency,
              },
              {
                description: data.description,
                weight: data.weight,
                weightUnit: data.weightUnit,
                dimensions: data.dimensions,
                quantity: data.quantity,
                value: data.value,
                specialRequirements: data.specialRequirements,
                notes: data.notes,
              }
            )
          : null;

        const result = await submitQuote({
          companyName: data.companyName,
          contactName: data.contactName,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone,
          serviceInterest: data.serviceType,
          subServices: data.subServices,
          cargoData: {
            description: data.description,
            weight: data.weight,
            weightUnit: data.weightUnit,
            dimensions: data.dimensions,
            quantity: data.quantity,
            value: data.value,
            specialRequirements: data.specialRequirements,
            notes: data.notes,
            estimate,
          },
          routeData: {
            origin: data.origin,
            destination: data.destination,
            estimatedDate: data.estimatedDate,
            isRecurring: data.isRecurring,
            frequency: data.frequency,
          },
          utm: utm as Record<string, string | undefined>,
          locale,
        });

        if (result.success) {
          setIsSuccess(true);
        } else {
          setError(result.error || "An error occurred");
        }
      } catch (err) {
        console.error("Quote submission error:", err);
        setError("An unexpected error occurred. Please try again.");
      }
    });
  });

  if (isSuccess) {
    // Use enhanced success screen if gamification is enabled
    if (gamification.gamification) {
      return <QuoteSuccessEnhanced locale={locale} dictionary={dictionary} />;
    }
    return <QuoteSuccess locale={locale} dictionary={dictionary} />;
  }

  // Step transition animation variants
  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 20 : -20,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 20 : -20,
      opacity: 0,
    }),
  };

  return (
    <div className="w-full">
      {/* Animated Progress Bar (gamified) or default stepper */}
      {gamification.gamification ? (
        <AnimatedProgressBar
          currentStep={currentStep}
          totalSteps={TOTAL_STEPS}
          labels={stepLabels}
          locale={locale}
        />
      ) : (
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {stepLabels.map((label, index) => {
              const stepNumber = index + 1;
              const isActive = stepNumber === currentStep;
              const isCompleted = stepNumber < currentStep;
              const Icon = stepIcons[index];

              return (
                <div key={index} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`
                        relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300
                        ${
                          isCompleted
                            ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                            : isActive
                              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]"
                              : "border-[var(--border-default)] bg-[var(--bg)] text-[var(--text-muted)]"
                        }
                      `}
                    >
                      {isCompleted ? (
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>
                    <span
                      className={`
                        mt-2 text-xs font-medium
                        ${isActive ? "text-[var(--brand-primary)]" : "text-[var(--text-muted)]"}
                      `}
                    >
                      <span className="hidden sm:inline">{label}</span>
                      <span className="sm:hidden">{stepNumber}</span>
                    </span>
                  </div>

                  {index < stepLabels.length - 1 && (
                    <div
                      className={`
                        mx-2 h-0.5 flex-1 transition-all duration-300
                        ${isCompleted ? "bg-[var(--brand-primary)]" : "bg-[var(--border-default)]"}
                      `}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Form Container */}
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <div className="surface-card p-6 sm:p-8">
            {/* Step Content with Animation */}
            <div className="min-h-[300px] overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentStep}
                  variants={!prefersReducedMotion ? stepVariants : undefined}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  custom={1}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: "easeInOut",
                  }}
                >
                  {currentStep === 1 && <Step1Service locale={locale} />}
                  {currentStep === 2 && <Step2Route locale={locale} />}
                  {currentStep === 3 && <Step3Cargo locale={locale} serviceType={serviceType} />}
                  {currentStep === 4 && <Step4Contact locale={locale} serviceType={serviceType} />}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 rounded-lg bg-red-500/10 p-4 text-red-600 dark:text-red-400">
                <p className="font-medium">{t.error.title}</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between border-t border-[var(--border-default)] pt-6">
              <motion.button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`
                  btn btn-secondary btn-md
                  ${currentStep === 1 ? "invisible" : ""}
                `}
                whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
                whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
              >
                <ChevronLeft className="h-4 w-4" />
                {t.buttons.back}
              </motion.button>

              {currentStep < TOTAL_STEPS ? (
                <motion.button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-primary btn-md"
                  whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
                  whileTap={!prefersReducedMotion ? { scale: 0.98 } : undefined}
                >
                  {t.buttons.next}
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              ) : (
                <motion.button
                  type="submit"
                  disabled={isPending}
                  className="btn btn-primary btn-md"
                  whileHover={!prefersReducedMotion && !isPending ? { scale: 1.02 } : undefined}
                  whileTap={!prefersReducedMotion && !isPending ? { scale: 0.98 } : undefined}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t.buttons.submitting}
                    </>
                  ) : (
                    t.buttons.submit
                  )}
                </motion.button>
              )}
            </div>
          </div>

          {/* Honeypot field - hidden from users */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            {...methods.register("website")}
          />
        </form>
      </FormProvider>
    </div>
  );
}
