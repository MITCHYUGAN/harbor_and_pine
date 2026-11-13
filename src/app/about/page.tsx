import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SafeImage } from "@/components/SafeImage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Harbor & Pine, a Nigerian retailer of home-office furniture and workspace accessories helping individuals, remote workers, students, and professionals build comfortable, organised workspaces.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath="/about" />

      <main className="flex-1">
        {/* Intro Split */}
        <section className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#1F3A2E]">About Harbor &amp; Pine</p>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-[#1E201D] [text-wrap:balance] sm:text-4xl">
                Helping people build calmer, more organised workspaces
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#4A4742]">
                Harbor &amp; Pine is a Nigerian home-office furniture and workspace accessories retailer. We offer thoughtfully selected pieces designed to make everyday workspaces more comfortable, organised, and productive.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4A4742]">
                Whether you are setting up a dedicated study corner at home or refining an existing office desk, our focus is on practical furniture and workspace essentials that support steady daily work without unnecessary clutter.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-[#E2DDD3] bg-[#EFECE4]">
                <SafeImage
                  src="/images/about-workspace.jpg"
                  alt="Sunlit home workspace corner with natural wood desk and tidy desk accessories"
                  fallbackLabel="Harbor & Pine Studio Aesthetic"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer & Who We Serve */}
        <section className="border-b border-[#E2DDD3] bg-[#FCFBF8]">
          <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  What We Do
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  We curate and retail home-office furniture and desk accessories tailored for everyday work and study across Nigeria, with clear pricing in Nigerian Naira (₦) and straightforward checkout and delivery options.
                </p>
              </article>

              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  Products We Sell
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  Our catalog spans core workspace categories: desks, ergonomic chairs, cable organisers, desk lamps, laptop stands, and desk mats—each chosen to keep your setup supportive and uncluttered.
                </p>
              </article>

              <article className="rounded-xl border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  Who We Serve
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  Harbor &amp; Pine serves individuals, remote workers, students, and professionals looking to improve their home or office workspace with reliable, functional essentials.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Next Steps CTA */}
        <section className="bg-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-6 py-14">
            <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E2DDD3] bg-white p-8 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1E201D]">
                  Explore our workspace collection
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A4742]">
                  View our full range of desks, chairs, lighting, and desk accessories, or read our FAQs for ordering and delivery information.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F3A2E] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/faqs"
                  className="inline-flex min-h-11 items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1E201D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFECE4]"
                >
                  Read FAQs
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
