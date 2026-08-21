import Image from "next/image";

import { cn } from "@/lib/utils";

// placeholder monogram. Replace public/logo.png with the real school logo when available.
export function Logo({
  className,
  inverted = false,
}: Readonly<{
  className?: string;
  inverted?: boolean;
}>) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center overflow-hidden ring-1 ring-foreground/20",
        inverted && "ring-background/30",
        className,
      )}
    >
      <Image
        src="/logo.png"
        alt="Alpha Model High School logo"
        width={40}
        height={40}
        className="size-full object-contain"
      />
    </span>
  );
}
