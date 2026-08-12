"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { ChevronDownIcon } from "lucide-react";

const headline = ["LIFE", "IS", "WHAT,", "WE", "MAKE", "IT."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduced ? "0%" : "30%"],
  );
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-4 py-24 text-primary"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.46_0.09_107/0.55),transparent_70%)]"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-secondary/10 blur-3xl"
        animate={reduced ? undefined : { y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ y, opacity }}
        className="flex w-full max-w-3xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Logo inverted className="size-16 bg-primary/10" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-[11px] font-medium tracking-[0.35em] text-primary/70 uppercase"
        >
          Established {site.established} · SSC Board · Nursery to Class X
        </motion.p>

        <h1 className="mt-6 font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          {headline.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3 + i * 0.09,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {word}
              {i < headline.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-6 max-w-xl text-sm/relaxed text-primary/75 sm:text-base/relaxed"
        >
          Guiding young minds in Karmanghat, Hyderabad since {site.established}{" "}
          — a caring, structured education from the first day of nursery to the
          final year of SSC.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            render={<a href="#about" />}
            size="lg"
            className="h-12 bg-primary-foreground px-7 text-sm text-primary hover:bg-primary-foreground/90"
          >
            Explore Our School
          </Button>
          <Button
            render={<a href="#contact" />}
            size="lg"
            variant="outline"
            className="h-12 border-primary-foreground/40 px-7 text-sm text-primary hover:border-primary-foreground hover:bg-primary-foreground/10"
          >
            Contact Us
          </Button>
        </motion.div>
      </motion.div>

      <motion.a
        href="#stats"
        aria-label="Scroll to statistics"
        className="absolute bottom-6 text-primary/60 transition-colors hover:text-primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <motion.span
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDownIcon className="size-6" />
        </motion.span>
      </motion.a>
    </section>
  );
}
