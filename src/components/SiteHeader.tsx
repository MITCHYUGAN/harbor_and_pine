import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NAV_ROUTES, SITE_INFO } from "@/data/site";

interface SiteHeaderProps {
  currentPath?: string;
}

export function SiteHeader({ currentPath }: SiteHeaderProps) {
  return (
    <header className="border-b border-[#E2DDD3] bg-[#F7F5F0]/95 md:sticky md:top-0 md:z-40 md:backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-[#1E201D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3A2E]"
        >
          {SITE_INFO.name}
        </Link>

        {/* Zone 2: Primary Navigation Links (always present in SSR HTML for crawler & mobile accessibility) */}
        <nav
          aria-label="Primary navigation"
          className="order-3 flex w-full items-center gap-6 overflow-x-auto border-t border-[#E2DDD3]/70 pt-3 text-sm font-medium text-[#4A4742] md:order-2 md:w-auto md:border-t-0 md:pt-0"
        >
          {NAV_ROUTES.map((route) => {
            const isActive = currentPath === route.href;
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-10 items-center whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3A2E] ${
                  isActive
                    ? "text-[#1F3A2E] underline decoration-[#1F3A2E] decoration-2 underline-offset-8"
                    : "text-[#4A4742] hover:text-[#1E201D] hover:underline hover:decoration-[#C9C1B2] hover:underline-offset-8"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="order-2 shrink-0 md:order-3">
          <Link
            href="/products"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#1F3A2E] px-4 py-2 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A2E]"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
