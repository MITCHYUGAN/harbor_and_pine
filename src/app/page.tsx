import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Package, ShieldCheck, Truck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { SafeImage } from "@/components/SafeImage";
import { PRODUCTS } from "@/data/products";
import { FAQS } from "@/data/faqs";
import { SITE_INFO } from "@/data/site";
import { getBaseUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Harbor & Pine — Create a Workspace That Works for You",
  description:
    "Harbor & Pine is a Nigerian home-office furniture and workspace accessories retailer offering desks, ergonomic chairs, cable organisers, desk lamps, laptop stands, and desk mats.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const previewFaqs = FAQS.filter((faq) => faq.featuredOnHome);
  const baseUrl = getBaseUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE_INFO.name,
    description: SITE_INFO.description,
    url: baseUrl,
    currenciesAccepted: "NGN",
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath="/" />

      <main className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Hero Section */}
        <section className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#1F3A2E]">
                Harbor &amp; Pine · Nigerian Home-Office Furniture &amp; Accessories
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#1E201D] [text-wrap:balance] sm:text-5xl">
                Create a workspace that works for you.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A4742] sm:text-lg">
                {SITE_INFO.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F3A2E] px-6 py-3 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A2E]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center rounded-lg border border-[#D4CEC2] bg-white px-6 py-3 text-sm font-medium text-[#1E201D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFECE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A2E]"
                >
                  About Harbor &amp; Pine
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-[#E2DDD3] bg-[#EFECE4]">
                <SafeImage
                  src="/images/hero-workspace.jpg"
                  alt="Calm home-office workspace featuring a wooden desk, dark ergonomic chair, task lamp, laptop stand, and desk mat"
                  fallbackLabel="Harbor & Pine Workspace"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section
          aria-labelledby="featured-products-heading"
          className="border-b border-[#E2DDD3] bg-[#FCFBF8]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#1F3A2E]">Featured Collection</p>
                <h2
                  id="featured-products-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D]"
                >
                  Essentials for daily focus
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#1F3A2E] underline underline-offset-4 transition-colors hover:text-[#172B22]"
              >
                <span>View all six products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Harbor & Pine Section */}
        <section
          aria-labelledby="why-choose-heading"
          className="border-b border-[#E2DDD3] bg-[#F7F5F0]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1F3A2E]">Why Harbor &amp; Pine</p>
              <h2
                id="why-choose-heading"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D] [text-wrap:balance]"
              >
                Practical furniture and accessories built around everyday work
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <Package className="h-6 w-6 text-[#1F3A2E]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-[#1E201D]">
                  Focused Workspace Range
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742]">
                  Our catalog brings together desks, ergonomic chairs, cable organisers, desk lamps, laptop stands, and desk mats suited for individuals, remote workers, students, and professionals.
                </p>
              </article>

              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <Truck className="h-6 w-6 text-[#1F3A2E]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-[#1E201D]">
                  Nigeria-Wide Delivery Windows
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742]">
                  Orders typically arrive within 2–4 business days in Lagos and 4–8 business days in other supported locations in Nigeria, with transparent cut-off times after 2 PM.
                </p>
              </article>

              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <ShieldCheck className="h-6 w-6 text-[#1F3A2E]" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-[#1E201D]">
                  Clear Payment &amp; Warranty Terms
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742]">
                  Pay with debit cards or bank transfer at checkout, with payment on delivery for eligible Lagos addresses when offered. Our FocusTask Ergonomic Chair includes a six-month warranty against manufacturing defects under normal use.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ Preview Section */}
        <section
          aria-labelledby="faq-preview-heading"
          className="bg-[#FCFBF8]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#1F3A2E]">Common Questions</p>
                <h2
                  id="faq-preview-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D]"
                >
                  Ordering, payment &amp; delivery
                </h2>
              </div>
              <Link
                href="/faqs"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#1F3A2E] underline underline-offset-4 transition-colors hover:text-[#172B22]"
              >
                <span>Read all FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {previewFaqs.map((faq) => (
                <article
                  key={faq.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2DDD3] bg-white p-6"
                >
                  <div>
                    <p className="text-xs font-medium text-[#5C5852]">{faq.topic}</p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#1E201D]">
                      {faq.question}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                      {faq.answer}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2DDD3] bg-[#EFECE4] px-6 py-5">
              <div className="flex items-center gap-3 text-sm text-[#1E201D]">
                <Check className="h-4 w-4 shrink-0 text-[#1F3A2E]" aria-hidden="true" />
                <span>
                  Looking for details on orders placed after 2 PM or the FocusTask Ergonomic Chair warranty?
                </span>
              </div>
              <Link
                href="/faqs"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1F3A2E] px-4 py-2 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22]"
              >
                <span>View Full FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
