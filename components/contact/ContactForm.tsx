"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactFormProps {
  accessKey?: string;
  initialInterest?: string;
}

const INTEREST_OPTIONS = [
  "Starter Package",
  "Professional Package",
  "Enterprise Package",
  "Custom Product Demo",
  "General Inquiry",
];

export function ContactForm({
  accessKey = "",
  initialInterest = "",
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    company: "",
    interest: initialInterest || "Professional Package",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = "Please share at least 10 characters about your project.";
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const endpoint = accessKey
        ? "https://api.web3forms.com/submit"
        : "/api/contact";

      const payload = accessKey
        ? {
            access_key: accessKey,
            subject: `New Project Inquiry: ${values.interest}`,
            from_name: values.name.trim(),
            name: values.name.trim(),
            email: values.email.trim(),
            company: values.company.trim() || "Not provided",
            interest: values.interest,
            message: values.message.trim(),
          }
        : values;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let data: { success?: boolean; error?: string; message?: string } = {};
      try {
        data = JSON.parse(rawText) as typeof data;
      } catch {
        data = {};
      }

      if (!response.ok || !data.success) {
        setServerError(
          data.error ??
            data.message ??
            "Something went wrong while sending your message. Please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      setValues({
        name: "",
        email: "",
        company: "",
        interest: "Professional Package",
        message: "",
      });
    } catch {
      setServerError("Network error. Please check your connection and retry.");
      setStatus("error");
    }
  }

  return (
    <Card variant="light" className="p-7 sm:p-9">
      <h2 className="text-2xl font-bold text-[#03103D]">Send Us a Message</h2>
      <p className="mt-2 text-sm text-[#5B6785]">
        Fill out the form below. Frontend validation is active and ready for
        backend API connection.
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Inquiry sent successfully</p>
            <p className="mt-0.5 text-emerald-800">
              Thank you for reaching out. We have received your message and will
              respond shortly.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (Object.keys(errors).length > 0 || serverError) && (
        <div
          role="alert"
          className="mt-6 rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <p className="text-sm font-medium">
            {serverError ??
              "Please fix the highlighted fields below before submitting."}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-[#03103D] mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={values.name}
              onChange={(e) => {
                setValues({ ...values, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="Jane Doe"
              className={cn(
                "w-full rounded-xl border px-4 py-3 text-sm text-[#03103D] bg-white focus:outline-none focus:ring-2",
                errors.name
                  ? "border-red-400 focus:ring-red-200"
                  : "border-[#DCE3F2] focus:border-[#0047FF] focus:ring-[#0047FF]/20"
              )}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-[#03103D] mb-1.5"
            >
              Work Email *
            </label>
            <input
              id="contact-email"
              type="email"
              value={values.email}
              onChange={(e) => {
                setValues({ ...values, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder="jane@company.com"
              className={cn(
                "w-full rounded-xl border px-4 py-3 text-sm text-[#03103D] bg-white focus:outline-none focus:ring-2",
                errors.email
                  ? "border-red-400 focus:ring-red-200"
                  : "border-[#DCE3F2] focus:border-[#0047FF] focus:ring-[#0047FF]/20"
              )}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm font-semibold text-[#03103D] mb-1.5"
            >
              Company / Organization
            </label>
            <input
              id="contact-company"
              type="text"
              value={values.company}
              onChange={(e) =>
                setValues({ ...values, company: e.target.value })
              }
              placeholder="Optional"
              className="w-full rounded-xl border border-[#DCE3F2] px-4 py-3 text-sm text-[#03103D] bg-white focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/20"
            />
          </div>

          <div>
            <label
              htmlFor="contact-interest"
              className="block text-sm font-semibold text-[#03103D] mb-1.5"
            >
              Package or Product Interest
            </label>
            <select
              id="contact-interest"
              value={values.interest}
              onChange={(e) =>
                setValues({ ...values, interest: e.target.value })
              }
              className="w-full rounded-xl border border-[#DCE3F2] px-4 py-3 text-sm text-[#03103D] bg-white focus:outline-none focus:border-[#0047FF] focus:ring-2 focus:ring-[#0047FF]/20"
            >
              {initialInterest &&
                !INTEREST_OPTIONS.includes(initialInterest) && (
                  <option value={initialInterest}>{initialInterest}</option>
                )}
              {INTEREST_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#050B25] mb-1.5"
          >
            Project Details *
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={values.message}
            onChange={(e) => {
              setValues({ ...values, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            placeholder="Tell us about your timeline, goals, and key pages or features..."
            className={cn(
              "w-full rounded-xl border px-4 py-3 text-sm text-[#050B25] bg-white focus:outline-none focus:ring-2",
              errors.message
                ? "border-red-400 focus:ring-red-200"
                : "border-[#E4E7EE] focus:border-[#FF6B1A] focus:ring-[#FF6B1A]/20"
            )}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending..." : "Submit Project Inquiry"}
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
