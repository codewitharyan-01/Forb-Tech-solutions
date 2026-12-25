"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "./FormField";
import { CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { z } from "zod";

const quoteSchema = z.object({
  fullName: z.string().min(2, "Please enter your name (at least 2 characters)"),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit Indian phone / WhatsApp number")
    .regex(/^[0-9+ -]{10,14}$/, "Please enter a valid phone number"),
  businessType: z.string().min(1, "Please select or type your business type"),
  service: z.string().min(1, "Please select the service you need"),
  budget: z.string().optional(),
  message: z.string().optional(),
  honeypot: z.string().max(0, "Bot detected"),
});

export type QuoteFormData = z.infer<typeof quoteSchema>;

interface QuoteFormProps {
  initialService?: string;
  initialPackage?: string;
  className?: string;
}

export function QuoteForm({ initialService = "", initialPackage = "", className = "" }: QuoteFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: "",
    phone: "",
    businessType: "",
    service: initialService || initialPackage || "website-development",
    budget: "₹10,000 - ₹25,000",
    message: "",
    honeypot: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const result = quoteSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as string] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    if (formData.honeypot) return;

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Unable to submit form. Please chat directly on WhatsApp.");
      }

      setIsSuccess(true);
      router.push(`/thank-you?name=${encodeURIComponent(formData.fullName)}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Submission failed";
      setServerError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="glass-card-opaque p-8 sm:p-10 text-center">
        <div className="w-12 h-12 rounded-full bg-[#0fa37c]/12 text-[#0fa37c] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0d1220] mb-2 tracking-[-0.03em]">
          Request Received
        </h3>
        <p className="text-[0.9rem] text-[#374157] leading-[1.58]">
          Aryan will review your requirements and reply with a fixed quote within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`glass-card-strong p-6 sm:p-8 ${className}`}
    >
      <div className="mb-6">
        <span className="lg-kicker mb-1.5">Request a Quote</span>
        <h3 className="text-[1.45rem] font-extrabold text-[#0d1220] tracking-[-0.032em]">
          Get your fixed blueprint in 24 hours.
        </h3>
      </div>

      {serverError && (
        <div className="p-3.5 mb-5 rounded-[16px] bg-[#e11d48]/10 border border-[#e11d48]/20 text-[#be123c] text-[0.78rem] font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="hp-field">Leave this field blank</label>
        <input
          id="hp-field"
          type="text"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FormField
            label="Your Name"
            name="fullName"
            placeholder="Dr. Rajesh Patel"
            required
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
          />
          <FormField
            label="WhatsApp / Phone"
            name="phone"
            type="tel"
            placeholder="98765 43210"
            required
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FormField
            label="Business Type"
            name="businessType"
            placeholder="Dental Clinic, Cafe, Gym"
            required
            value={formData.businessType}
            onChange={handleChange}
            error={errors.businessType}
          />

          <FormField
            label="Service"
            name="service"
            type="select"
            required
            value={formData.service}
            onChange={handleChange}
            error={errors.service}
            options={[
              { value: "website-development", label: "Business Website" },
              { value: "google-business-profile", label: "Google Maps & SEO" },
              { value: "ai-automation", label: "AI Agents & Automation" },
              { value: "ecommerce", label: "WhatsApp Store / Catalog" },
              { value: "app-development", label: "Custom App / Portal" },
              { value: "it-support", label: "Business Email & Cloud IT" },
              { value: "ui-ux-design", label: "UI / UX Design" },
            ]}
          />
        </div>

        <FormField
          label="Budget Expectation"
          name="budget"
          type="select"
          value={formData.budget}
          onChange={handleChange}
          options={[
            { value: "Under ₹10,000", label: "Starter (Under ₹10,000)" },
            { value: "₹10,000 - ₹25,000", label: "Growth (₹10,000 - ₹25,000)" },
            { value: "₹25,000 - ₹50,000", label: "Advanced (₹25,000 - ₹50,000)" },
            { value: "Above ₹50,000", label: "Custom Application (₹50,000+)" },
          ]}
        />

        <FormField
          label="Notes (Optional)"
          name="message"
          type="textarea"
          rows={3}
          placeholder="Current website (if any), your city, or specific requirements..."
          value={formData.message}
          onChange={handleChange}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="lg-tap group w-full min-h-[48px] px-6 rounded-full glass-pill-accent text-white font-semibold text-[0.88rem] inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <span>{isSubmitting ? "Submitting..." : "Send Free Quote Request"}</span>
          {!isSubmitting && <ArrowRight className="w-4 h-4 lg-arrow" aria-hidden="true" />}
        </button>

        <p className="text-center text-[0.72rem] text-[#606d85]">
          100% confidential. No spam. Fixed price scope within 24 hours.
        </p>
      </div>
    </form>
  );
}
