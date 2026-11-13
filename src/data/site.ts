export interface NavRoute {
  label: string;
  href: string;
  description: string;
}

export const SITE_INFO = {
  name: "Harbor & Pine",
  tagline: "Create a workspace that works for you.",
  type: "Nigerian home-office furniture and workspace accessories retailer",
  description:
    "Harbor & Pine offers furniture and accessories designed to make home offices and workspaces more comfortable, organised, and productive. Its products include desks, ergonomic chairs, cable organisers, desk lamps, laptop stands, and desk mats.",
  audience:
    "Individuals, remote workers, students, and professionals looking to improve their home or office workspace.",
  currency: "NGN",
  currencySymbol: "₦",
} as const;

export const NAV_ROUTES: NavRoute[] = [
  {
    label: "Home",
    href: "/",
    description: "Welcome to Harbor & Pine",
  },
  {
    label: "Products",
    href: "/products",
    description: "Home-office furniture and workspace accessories",
  },
  {
    label: "About Us",
    href: "/about",
    description: "Who we serve and what we offer",
  },
  {
    label: "FAQs",
    href: "/faqs",
    description: "Ordering, payment, delivery, and warranty answers",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Send an inquiry to Harbor & Pine",
  },
];
