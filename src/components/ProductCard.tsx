import type { Product } from "@/data/products";
import { SafeImage } from "@/components/SafeImage";

interface ProductCardProps {
  product: Product;
  priorityImage?: boolean;
}

export function ProductCard({ product, priorityImage = false }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2DDD3] bg-white transition-transform duration-200 hover:-translate-y-0.5">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE4]">
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackLabel={product.name}
          loading={priorityImage ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-medium text-[#5C5852]">
            {product.category}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-lg font-semibold leading-snug text-[#1E201D]">
              {product.name}
            </h3>
            <span className="text-base font-semibold text-[#1F3A2E] tabular-nums whitespace-nowrap shrink-0">
              {product.price}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
            {product.description}
          </p>
        </div>
      </div>
    </article>
  );
}
