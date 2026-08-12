"use client";

import { Reveal, Stagger, staggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  NavigationIcon,
  PhoneIcon,
  SendIcon,
} from "lucide-react";
import { motion } from "motion/react";

const details = [
  {
    icon: MapPinIcon,
    title: "Address",
    lines: [site.address],
    action: { label: "Get directions", href: site.mapsUrl, external: true },
  },
  {
    icon: PhoneIcon,
    title: "Phone & WhatsApp",
    lines: [site.phone],
    action: { label: "Call now", href: site.phoneHref },
  },
  {
    icon: MailIcon,
    title: "Email",
    lines: [site.email],
    action: { label: "Send email", href: site.emailHref },
  },
  {
    icon: ClockIcon,
    title: "Office hours",
    lines: [site.hours, "Monday to Sunday"],
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Come visit us in Karmanghat"
          description="The office is open through the school day — walk in, call, or message us on WhatsApp and we will be glad to help."
          className="mx-auto text-center"
        />

        <Stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {details.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <div className="flex h-full flex-col gap-3 border border-border bg-background p-5">
                <span className="grid size-10 place-items-center bg-primary text-primary-foreground">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-semibold">
                    {item.title}
                  </h3>
                  {item.lines.map((line) => (
                    <p
                      key={line}
                      className="mt-0.5 text-xs/relaxed text-muted-foreground"
                    >
                      {line}
                    </p>
                  ))}
                </div>
                {item.action && (
                  <Button
                    render={
                      <a
                        href={item.action.href}
                        {...(item.action.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      />
                    }
                    variant="link"
                    className="mt-auto h-auto justify-start px-0 text-xs"
                  >
                    {item.action.label}
                    {item.action.external ? (
                      <NavigationIcon className="size-3" aria-hidden />
                    ) : (
                      <SendIcon className="size-3" aria-hidden />
                    )}
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-10">
          <div className="grid gap-0 border border-border bg-background lg:grid-cols-[1.2fr_1fr]">
            <div className="relative flex min-h-64 flex-col items-center justify-center gap-4 overflow-hidden bg-primary p-8 text-center text-primary-foreground">
              <div
                aria-hidden
                className="absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:40px_40px]"
              />
              <MapPinIcon className="size-8" aria-hidden />
              <p className="max-w-xs text-sm/relaxed text-primary-foreground/80">
                Old Village, Karmanghat, Hyderabad-500079
              </p>
              <p className="text-[11px] tracking-widest text-primary-foreground/60 uppercase">
                Open on Google Maps
              </p>
              <Button
                render={
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                size="lg"
                className="h-11 relative z-10 bg-primary-foreground px-6 text-sm text-primary hover:bg-primary-foreground/90"
              >
                <NavigationIcon /> Open in Google Maps
              </Button>
            </div>

            <div className="flex flex-col justify-center gap-4 p-8">
              <h3 className="font-heading text-lg font-semibold">
                Reach us directly
              </h3>
              <Button
                render={<a href={site.phoneHref} />}
                size="lg"
                className="h-11 text-sm"
              >
                <PhoneIcon /> Call {site.phone}
              </Button>
              <Button
                render={
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                size="lg"
                className="h-11 text-sm"
              >
                <SendIcon /> WhatsApp us
              </Button>
              <Button
                render={<a href={site.emailHref} />}
                variant="outline"
                size="lg"
                className="h-11 text-sm"
              >
                <MailIcon /> {site.email}
              </Button>
              <p className="text-xs/relaxed text-muted-foreground">
                The school is located in Old Village, Karmanghat — follow the
                map link above for exact directions.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
