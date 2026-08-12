"use client";

import { Stagger, staggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { CheckIcon } from "lucide-react";

const reasons = [
  {
    title: "A quarter century of teaching",
    text: "Since 1997, Alpha Model High School has taught without interruption — experience that no new school can promise.",
  },
  {
    title: "SSC Board curriculum",
    text: "We follow the recognised Secondary School Certificate (SSC) Board programme, from the early years to the Class X board examination.",
  },
  {
    title: "Nursery to Class X under one roof",
    text: "Your child can spend their entire school life here — no mid-journey moves, no unfamiliar settings at exam time.",
  },
  {
    title: "Education that puts students first",
    text: "A school sized for personal attention, where teachers know every child by name and parents know who to speak to.",
  },
  {
    title: "An established presence in Karmanghat",
    text: "A familiar, dependable part of the Old Village community that families return to, year after year.",
  },
];

export function Why() {
  return (
    <section className="bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why choose us"
          title="Why families choose Alpha Model High School"
          description="We let our record speak — no rankings, no prizes, no tall claims. Just a long, honest history of teaching children well."
          className="mx-auto text-center"
        />
        <Stagger className="mx-auto mt-14 max-w-3xl" stagger={0.1}>
          <ul className="divide-y divide-border rounded-none border border-border bg-background">
            {reasons.map((reason, i) => (
              <motion.li
                key={reason.title}
                variants={staggerItem}
                className="flex gap-4 p-5 sm:p-6"
              >
                <span className="grid size-8 shrink-0 place-items-center bg-primary text-primary-foreground">
                  <CheckIcon className="size-4" aria-hidden />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-heading text-base font-semibold">
                      {reason.title}
                    </h3>
                    <Badge variant="secondary" className="text-[10px]">
                      {String(i + 1).padStart(2, "0")}
                    </Badge>
                  </div>
                  <p className="mt-1.5 max-w-xl text-xs/relaxed text-muted-foreground sm:text-sm/relaxed">
                    {reason.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </Stagger>
      </div>
    </section>
  );
}
