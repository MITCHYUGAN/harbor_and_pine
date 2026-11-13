import Link from "next/link";
import { NAV_ROUTES, SITE_INFO } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E2DDD3] bg-[#EFECE4]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-tight text-[#1E201D]"
            >
              {SITE_INFO.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4A4742]">
              {SITE_INFO.description}
            </p>
            <p className="mt-4 text-xs font-medium text-[#5C5852]">
              Nigerian home-office furniture &amp; workspace accessories · Prices in Nigerian Naira (₦)
            </p>
          </div>

          {/* All Website Pages */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#1E201D]">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4">
              <ul className="space-y-2.5 text-sm">
                {NAV_ROUTES.map((route) => (
                  <li key={route.href}>
                    <Link
                      href={route.href}
                      className="inline-flex min-h-8 items-center text-[#4A4742] transition-colors duration-150 hover:text-[#1F3A2E] hover:underline hover:underline-offset-4"
                    >
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Ordering & Delivery Information */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#1E201D]">
              Ordering &amp; Delivery
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#4A4742]">
              <li>
                Delivery typically takes 2–4 business days within Lagos and 4–8 business days in other supported locations in Nigeria.
              </li>
              <li>
                Debit cards and bank transfer accepted at checkout; payment on delivery is available for eligible Lagos addresses when offered.
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="font-medium text-[#1F3A2E] underline underline-offset-4 hover:text-[#172B22]"
                >
                  Read all ordering and warranty FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DED8CC] pt-6 text-xs text-[#5C5852] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
          <p>Designed for comfortable, organised workspaces.</p>
        </div>
      </div>
    </footer>
  );
}
