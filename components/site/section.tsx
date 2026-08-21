import { Reveal } from "@/components/site/motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  dark = false,
}: Readonly<{
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  dark?: boolean;
}>) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Reveal>
        <Badge variant={dark ? "outline" : "secondary"}>{eyebrow}</Badge>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-4 text-sm/relaxed sm:text-base/relaxed",
              dark ? "text-background/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
