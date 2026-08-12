"use client";

import { motion } from "motion/react";

import { Counter, Stagger, staggerItem } from "@/components/site/motion";

const stats = [
  { display: <Counter to={1997} />, label: "Established" },
  { display: "Nursery–X", label: "Classes Offered" },
  { display: "SSC", label: "Board Affiliation" },
  { display: <Counter to={25} suffix="+" />, label: "Years of Excellence" },
];

export function Stats() {
  return (
    <section id="stats" className="border-b border-border bg-background">
      <Stagger
        className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border lg:grid-cols-4"
        stagger={0.12}
      >
        {stats.map((stat) => (
          <motion.li
            key={stat.label}
            variants={staggerItem}
            className="flex flex-col items-center gap-2 px-4 py-10 text-center"
          >
            <span className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {stat.display}
            </span>
            <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              {stat.label}
            </span>
          </motion.li>
        ))}
      </Stagger>
    </section>
  );
}
