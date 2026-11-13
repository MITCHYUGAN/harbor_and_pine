import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Harbor & Pine regarding home-office furniture, workspace accessories, ordering, or delivery in Nigeria.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath="/contact" />

      <main className="flex-1">
        {/* Page Intro */}
        <section className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
            <p className="text-sm font-medium text-[#1F3A2E]">Contact Harbor &amp; Pine</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D] [text-wrap:balance] sm:text-4xl">
              We would love to hear from you
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4742]">
              Have a question about our desks, ergonomic chairs, or workspace accessories? Use the form below to compose an inquiry for Harbor &amp; Pine.
            </p>
          </div>
        </section>

        {/* Contact Layout */}
        <section className="bg-[#FCFBF8]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-14 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  Before you send a message
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  Many common questions about placing an order, accepted payment methods, delivery windows in Lagos and other supported locations in Nigeria, and the FocusTask Ergonomic Chair warranty are already answered on our FAQs page.
                </p>
                <div className="mt-5">
                  <Link
                    href="/faqs"
                    className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#1F3A2E] underline underline-offset-4 hover:text-[#172B22]"
                  >
                    <span>Visit Frequently Asked Questions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2DDD3] bg-[#EFECE4] p-7">
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  Explore the catalog
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  View all six Harbor &amp; Pine products with pricing in Nigerian Naira (₦), including the H&amp;P Fold Desk, FocusTask Ergonomic Chair, CableNest Organiser Kit, LumiDesk LED Lamp, Rise Laptop Stand, and QuietSpace Desk Mat.
                </p>
                <div className="mt-5">
                  <Link
                    href="/products"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1F3A2E] px-4 py-2 text-sm font-medium text-[#F7F5F0] transition-colors duration-150 hover:bg-[#172B22]"
                  >
                    <span>View Products</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
