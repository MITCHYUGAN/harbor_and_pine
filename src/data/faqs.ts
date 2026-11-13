export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
  featuredOnHome: boolean;
}

export const FAQS: FaqItem[] = [
  {
    id: "place-an-order",
    topic: "Ordering",
    question: "How can I place an order?",
    answer:
      "Customers select a product, choose an available option, add it to their cart, enter their delivery details, and complete checkout.",
    featuredOnHome: true,
  },
  {
    id: "payment-methods",
    topic: "Payment",
    question: "What payment methods can I use?",
    answer:
      "Customers can pay using debit cards or bank transfer through the checkout payment provider. Payment on delivery is available only for eligible addresses in Lagos when offered at checkout.",
    featuredOnHome: true,
  },
  {
    id: "delivery-timeline",
    topic: "Delivery",
    question: "How long does delivery take?",
    answer:
      "Delivery typically takes 2–4 business days within Lagos and 4–8 business days in other supported locations in Nigeria.",
    featuredOnHome: true,
  },
  {
    id: "orders-after-2pm",
    topic: "Processing",
    question: "What happens if I place an order after 2 PM?",
    answer:
      "Orders placed after 2 PM may begin processing on the next business day.",
    featuredOnHome: false,
  },
  {
    id: "focustask-warranty",
    topic: "Warranty",
    question: "What is the warranty period for the FocusTask Ergonomic Chair?",
    answer:
      "The chair has a six-month warranty covering manufacturing defects under normal use. Accidental damage, misuse, normal wear, unauthorised modifications, and failure to follow care instructions are excluded.",
    featuredOnHome: false,
  },
];
