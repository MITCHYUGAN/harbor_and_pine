"use client";

import { useState } from "react";
import { Armchair } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  loading = "lazy",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-[#EFECE4] p-6 text-center text-[#5C5852] ${className}`}
      >
        <Armchair className="h-8 w-8 text-[#1F3A2E]/60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-sm font-medium text-[#1E201D]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
