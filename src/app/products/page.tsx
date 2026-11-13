import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { getBaseUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Harbor & Pine home-office furniture and workspace accessories in Nigerian Naira (₦), including desks, ergonomic chairs, cable organisers, desk lamps, laptop stands, and desk mats.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  const baseUrl = getBaseUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Harbor & Pine Product Catalog",
    url: `${baseUrl}/products`,
    itemListElement: PRODUCTS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: `${baseUrl}${product.image}`,
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price: product.numericPrice,
        },
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader currentPath="/products" />

      <main className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Page Intro */}
        <section className="border-b border-[#E2DDD3] bg-[#F7F5F0]">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
            <p className="text-sm font-medium text-[#1F3A2E]">Product Catalog</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1E201D] [text-wrap:balance] sm:text-4xl">
              Home-office furniture &amp; workspace accessories
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4742]">
              Every item in the Harbor &amp; Pine collection is chosen to help individuals, remote workers, students, and professionals create a more comfortable, organised, and productive workspace. All prices are listed in Nigerian Naira (₦).
            </p>
          </div>
        </section>

        {/* Product Grid */}
        <section aria-labelledby="catalog-grid-heading" className="bg-[#FCFBF8]">
          <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E2DDD3] pb-4">
              <h2
                id="catalog-grid-heading"
                className="font-display text-xl font-semibold text-[#1E201D]"
              >
                All Products
              </h2>
              <p className="text-sm text-[#5C5852] tabular-nums">
                Showing {PRODUCTS.length} items · Currency: Nigerian Naira (₦)
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priorityImage={index < 3}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Ordering & Delivery Overview */}
        <section
          aria-labelledby="ordering-guide-heading"
          className="border-t border-[#E2DDD3] bg-[#F7F5F0]"
        >
          <div className="mx-auto max-w-6xl px-6 py-14">
            <div className="grid grid-cols-1 gap-8 rounded-xl border border-[#E2DDD3] bg-white p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2
                  id="ordering-guide-heading"
                  className="font-display text-2xl font-semibold text-[#1E201D]"
                >
                  Ordering, payment &amp; delivery overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                  To place an order, select a product, choose an available option, add it to your cart, enter your delivery details, and complete checkout using a debit card or bank transfer. Payment on delivery is available only for eligible addresses in Lagos when offered at checkout. Delivery typically takes 2–4 business days within Lagos and 4–8 business days in other supported locations in Nigeria.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/faqs"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1F3A2E] px-5 py-2.5 text-sm font-medium text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172B22]"
                >
                  <span>Read Ordering FAQs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center rounded-lg border border-[#D4CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1E201D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFECE4]"
                >
                  Contact Us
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
