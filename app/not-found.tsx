import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-primary px-4 py-24 text-center text-primary-foreground">
      <Logo inverted className="size-16 bg-primary-foreground/10" />
      <p className="text-[11px] font-medium tracking-[0.35em] text-primary-foreground/70 uppercase">
        Error 404
      </p>
      <h1 className="max-w-xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        This page isn&apos;t in our timetable.
      </h1>
      <p className="max-w-md text-sm/relaxed text-primary-foreground/75">
        The page you are looking for has been moved or never existed. Let&apos;s
        get you back to school.
      </p>
      <Button
        render={<Link href="/" />}
        size="lg"
        className="h-12 bg-primary-foreground px-7 text-sm text-primary hover:bg-primary-foreground/90"
      >
        Back to {site.shortName}
      </Button>
    </div>
  );
}
