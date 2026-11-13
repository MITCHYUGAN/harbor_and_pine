"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  const emailTrimmed = values.email.trim();
  if (!emailTrimmed) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject for your message.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters so your inquiry is clear.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDemo, setSubmittedDemo] = useState<FormValues | null>(null);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDemo(null);
      return;
    }

    setErrors({});
    setSubmittedDemo({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedDemo(null);
  }

  return (
    <div className="rounded-xl border border-[#E2DDD3] bg-white p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#E2DDD3] bg-[#F7F5F0] p-4 text-sm text-[#4A4742]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1F3A2E]" aria-hidden="true" />
        <p>
          This contact form is a frontend demonstration. Validation runs in your browser, and submitting the form displays a demo confirmation without sending data to a backend server.
        </p>
      </div>

      {submittedDemo ? (
        <div
          role="status"
          aria-live="polite"
          className="space-y-5 rounded-lg border border-[#1F3A2E]/25 bg-[#F4F7F5] p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1F3A2E]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1E201D]">
                Frontend Demonstration Notice
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#4A4742]">
                Your inquiry passed frontend validation. Because this website does not use a backend server, no message was actually sent or stored.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-3 border-t border-[#1F3A2E]/15 pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-[#5C5852]">Name</dt>
              <dd className="mt-0.5 font-medium text-[#1E201D]">{submittedDemo.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#5C5852]">Email</dt>
              <dd className="mt-0.5 font-medium text-[#1E201D]">{submittedDemo.email}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-[#5C5852]">Subject</dt>
              <dd className="mt-0.5 font-medium text-[#1E201D]">{submittedDemo.subject}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-[#5C5852]">Message</dt>
              <dd className="mt-0.5 whitespace-pre-wrap text-[#4A4742]">{submittedDemo.message}</dd>
            </div>
          </dl>

          <div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#D4CEC2] bg-white px-4 py-2 text-sm font-medium text-[#1E201D] transition-colors duration-150 hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A2E]"
            >
              Clear and try another message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-[#1E201D]"
              >
                Full name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                placeholder="Your name"
                className="mt-2 block w-full rounded-lg border border-[#D4CEC2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#1E201D] placeholder:text-[#8A857C] focus:border-[#1F3A2E] focus:outline-none focus:ring-2 focus:ring-[#1F3A2E]/20"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#8C2D19]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[#1E201D]"
              >
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => handleChange("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                placeholder="you@example.com"
                className="mt-2 block w-full rounded-lg border border-[#D4CEC2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#1E201D] placeholder:text-[#8A857C] focus:border-[#1F3A2E] focus:outline-none focus:ring-2 focus:ring-[#1F3A2E]/20"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#8C2D19]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-medium text-[#1E201D]"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={values.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              placeholder="Product question, delivery inquiry, or general feedback"
              className="mt-2 block w-full rounded-lg border border-[#D4CEC2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#1E201D] placeholder:text-[#8A857C] focus:border-[#1F3A2E] focus:outline-none focus:ring-2 focus:ring-[#1F3A2E]/20"
            />
            {errors.subject && (
              <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-[#8C2D19]">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[#1E201D]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(e) => handleChange("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              placeholder="Tell us how we can help with your workspace setup."
              className="mt-2 block w-full rounded-lg border border-[#D4CEC2] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#1E201D] placeholder:text-[#8A857C] focus:border-[#1F3A2E] focus:outline-none focus:ring-2 focus:ring-[#1F3A2E]/20"
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#8C2D19]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-1">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F3A2E] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] transition-colors duration-150 hover:bg-[#172B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A2E]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
