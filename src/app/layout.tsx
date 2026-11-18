import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_INFO } from "@/data/site";
import { getBaseUrl } from "@/lib/site-url";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${SITE_INFO.name} — Home-Office Furniture & Workspace Accessories`,
    template: `%s | ${SITE_INFO.name}`,
  },
  description: SITE_INFO.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_INFO.name,
    title: `${SITE_INFO.name} — Home-Office Furniture & Workspace Accessories`,
    description: SITE_INFO.description,
    url: "/",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} — Home-Office Furniture & Workspace Accessories`,
    description: SITE_INFO.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-[#F7F5F0] text-[#1E201D] antialiased selection:bg-[#1F3A2E] selection:text-[#F7F5F0]">
        {children}
      </body>
      <script async src="https://informly.app/widget/informly-chat-widget.js" data-informly-widget-key="wgt_DcUqFJ3DD5t08egvuvZUz5xb1BgQUCWB"></script>
    </html>
  );
}
