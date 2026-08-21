"use client";

import Image from "next/image";
import { useState } from "react";

import { PhotoPlaceholder } from "@/components/site/placeholder";
import { cn } from "@/lib/utils";

// ponytail: fixed remote images keep the site asset-free; fallback protects against CDN failures.
export function Photo({
  src,
  alt,
  className,
  placeholderLabel,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: Readonly<{
  src: string;
  alt: string;
  className?: string;
  placeholderLabel?: string;
  sizes?: string;
}>) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <PhotoPlaceholder label={placeholderLabel ?? alt} className={className} />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
