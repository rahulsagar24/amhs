"use client";

import { motion } from "motion/react";

import { Stagger, staggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BackpackIcon,
  BookOpenTextIcon,
  PencilRulerIcon,
  PuzzleIcon,
} from "lucide-react";

const stages = [
  {
    icon: PuzzleIcon,
    title: "Foundational",
    range: "Nursery – UKG",
    blurb: "Learning through play, routine and curiosity.",
    details: [
      "Alphabets, numbers and phonics through play and song",
      "Motor skills, drawing and early writing practice",
      "Listening, sharing and classroom routines",
    ],
  },
  {
    icon: BackpackIcon,
    title: "Primary",
    range: "Class 1 – 5",
    blurb: "Building strong foundations in core subjects.",
    details: [
      "English, Telugu, Hindi and Mathematics",
      "Science and Social Studies introduced step by step",
      "Homework habits, reading fluency and mental arithmetic",
    ],
  },
  {
    icon: PencilRulerIcon,
    title: "Middle",
    range: "Class 6 – 8",
    blurb: "Deeper subjects, wider thinking, growing independence.",
    details: [
      "Full SSC subject set with separate sciences and social sciences",
      "Lab-based science learning and written examinations",
      "Projects, group work and responsibility building",
    ],
  },
  {
    icon: BookOpenTextIcon,
    title: "Secondary",
    range: "Class 9 – 10",
    blurb: "Focused preparation for the SSC board examination.",
    details: [
      "Rigorous revision cycles and board pattern practice",
      "Board examination conduct under SSC regulations",
      "Individual attention in the classes that need it most",
    ],
  },
];

export function Academics() {
  return (
    <section id="academics" className="bg-muted py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academics"
          title="One clear path, from first steps to board year"
          description="We follow the SSC (Secondary School Certificate) Board curriculum. Learning is organised in four stages so that each year builds quietly on the last — the same class teacher families trust, the same school, all the way from nursery to Class X."
          className="mx-auto text-center"
        />

        <Stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {stages.map((stage) => (
            <StageCard key={stage.title} stage={stage} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function StageCard({ stage }: Readonly<{ stage: (typeof stages)[number] }>) {
  return (
    <motion.div variants={staggerItem}>
      <Card className="h-full transition-shadow hover:shadow-lg hover:shadow-foreground/5">
        <CardHeader>
          <span className="grid size-10 place-items-center bg-primary text-primary-foreground">
            <stage.icon className="size-5" aria-hidden />
          </span>
          <CardTitle className="mt-3 text-base font-semibold">
            {stage.title}
          </CardTitle>
          <p className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            {stage.range}
          </p>
          <p className="text-sm font-medium text-foreground/80">
            {stage.blurb}
          </p>
        </CardHeader>
        <CardContent>
          <Accordion className="w-full">
            <AccordionItem value="details">
              <AccordionTrigger className="text-xs font-medium">
                What learning looks like
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-1.5 pl-4">
                  {stage.details.map((detail) => (
                    <li key={detail} className="text-muted-foreground">
                      {detail}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </motion.div>
  );
}
