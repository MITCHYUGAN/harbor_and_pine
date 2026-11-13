import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about placing an order, payment methods, Lagos and Nigeria delivery times, order processing after 2 PM, and the FocusTask Ergonomic Chair warranty.",
  alternates: {
    canonical: "/faqs",
  },
};

export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath="/faqs" />

      <main className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        {/* Page Intro */}
        <section className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
          <div className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
            <p className="text-sm font-medium text-[#1F3A2E]">Customer Information</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D] [text-wrap:balance] sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4742]">
              Clear answers on how to place an order with Harbor &amp; Pine, accepted payment methods, delivery timelines across Nigeria, order processing cut-offs, and warranty coverage.
            </p>
          </div>
        </section>

        {/* Visible FAQ List (no accordions, tabs, or hidden content) */}
        <section aria-labelledby="faq-list-heading" className="bg-[#FCFBF8]">
          <div className="mx-auto max-w-4xl px-6 py-14 lg:py-16">
            <h2 id="faq-list-heading" className="sr-only">
              All Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {FAQS.map((faq, index) => (
                <article
                  key={faq.id}
                  id={faq.id}
                  className="rounded-xl border border-[#E2DDD3] bg-white p-6 sm:p-8"
                >
                  <p className="text-xs font-medium text-[#5C5852]">
                    0{index + 1}. {faq.topic}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#1E201D]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4A4742]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>

            {/* Bottom Navigation Prompt */}
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E2DDD3] bg-[#EFECE4] p-7 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  Need more help with a product or order question?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4742]">
                  Visit our Contact page to try the inquiry form, or return to the product catalog.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F3A2E] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22]"
                >
                  <span>Go to Contact Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1E201D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F7F5F0]"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
