export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  numericPrice: number;
  description: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "hp-fold-desk",
    name: "H&P Fold Desk",
    category: "Desks",
    price: "₦85,000",
    numericPrice: 85000,
    description:
      "A practical home-office desk designed to give you a stable, dedicated work surface that fits smoothly into everyday rooms and study areas.",
    image: "/images/product-fold-desk.jpg",
    imageAlt:
      "H&P Fold Desk in a minimalist studio setting with natural wood-toned tabletop and dark legs",
    featured: true,
  },
  {
    id: "focustask-ergonomic-chair",
    name: "FocusTask Ergonomic Chair",
    category: "Ergonomic Chairs",
    price: "₦145,000",
    numericPrice: 145000,
    description:
      "An ergonomic task chair built to support comfortable posture during focused work and study sessions. Covered by a six-month warranty against manufacturing defects under normal use.",
    image: "/images/product-ergonomic-chair.jpg",
    imageAlt:
      "FocusTask Ergonomic Chair in deep charcoal on a neutral studio background",
    featured: true,
  },
  {
    id: "cablenest-organiser-kit",
    name: "CableNest Organiser Kit",
    category: "Cable Organisers",
    price: "₦12,500",
    numericPrice: 12500,
    description:
      "A workspace cable organiser kit to keep power cords, chargers, and everyday cables tidy and out of the way.",
    image: "/images/product-cablenest-kit.jpg",
    imageAlt:
      "CableNest Organiser Kit featuring a dark under-desk tray, clips, and cord ties",
    featured: false,
  },
  {
    id: "lumidesk-led-lamp",
    name: "LumiDesk LED Lamp",
    category: "Desk Lamps",
    price: "₦28,000",
    numericPrice: 28000,
    description:
      "A clean, focused desk lamp that provides comfortable lighting for reading, writing, and late-evening desk work.",
    image: "/images/product-lumidesk-lamp.jpg",
    imageAlt:
      "LumiDesk LED Lamp in matte charcoal casting warm task lighting on a neutral surface",
    featured: true,
  },
  {
    id: "rise-laptop-stand",
    name: "Rise Laptop Stand",
    category: "Laptop Stands",
    price: "₦19,500",
    numericPrice: 19500,
    description:
      "An elevated laptop stand created to raise your screen to a more comfortable viewing height and free up desk space.",
    image: "/images/product-rise-laptop-stand.jpg",
    imageAlt:
      "Rise Laptop Stand holding a laptop at an ergonomic viewing angle on a calm desk",
    featured: false,
  },
  {
    id: "quietspace-desk-mat",
    name: "QuietSpace Desk Mat",
    category: "Desk Mats",
    price: "₦9,000",
    numericPrice: 9000,
    description:
      "A soft, generous desk mat that defines your main working zone while keeping your keyboard, mouse, and notebook neatly anchored.",
    image: "/images/product-quietspace-mat.jpg",
    imageAlt:
      "QuietSpace Desk Mat in muted warm grey beneath a laptop, notebook, and mouse",
    featured: false,
  },
];
