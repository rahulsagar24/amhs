import { ImageIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// CSS stand-in until real school photos arrive. Drop this component and swap in <Image>.
export function PhotoPlaceholder({
  label,
  className,
  iconClassName,
}: {
  label: string;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label} — placeholder for school photograph`}
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-primary to-primary-foreground/20 text-primary-foreground",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <div className="relative flex flex-col items-center gap-3 p-6 text-center">
        <ImageIcon className={cn("size-10", iconClassName)} aria-hidden />
        <p className="max-w-[22ch] text-xs font-medium tracking-wide">
          {label}
        </p>
        <Badge
          variant="outline"
          className="border-background/30 text-[10px] text-background/80"
        >
          Photo placeholder — coming soon
        </Badge>
      </div>
    </div>
  );
}
