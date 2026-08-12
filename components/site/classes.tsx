"use client";

import { Stagger, staggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";

const classes = [
  {
    name: "Nursery",
    stage: "Early years",
    text: "A gentle first classroom — play, routines and first sounds of language.",
  },
  {
    name: "LKG",
    stage: "Early years",
    text: "Phonics, numbers and picture books, learned at a child's own pace.",
  },
  {
    name: "UKG",
    stage: "Early years",
    text: "Pre-reading and pre-writing skills that make Class 1 feel natural.",
  },
  {
    name: "Class 1",
    stage: "Primary",
    text: "Formal reading, writing and arithmetic take their first firm steps.",
  },
  {
    name: "Class 2",
    stage: "Primary",
    text: "Fluent reading and confidence with tables and word problems.",
  },
  {
    name: "Class 3",
    stage: "Primary",
    text: "Subjects broaden; cursive, comprehension and science basics begin.",
  },
  {
    name: "Class 4",
    stage: "Primary",
    text: "Independent study habits and a first taste of exams and projects.",
  },
  {
    name: "Class 5",
    stage: "Primary",
    text: "The bridge year — grammar deepens, and maths turns more abstract.",
  },
  {
    name: "Class 6",
    stage: "Middle",
    text: "Separate sciences and social studies start in earnest.",
  },
  {
    name: "Class 7",
    stage: "Middle",
    text: "Bigger syllabus, written examinations, growing self-discipline.",
  },
  {
    name: "Class 8",
    stage: "Middle",
    text: "Senior-school habits form; concepts link across subjects.",
  },
  {
    name: "Class 9",
    stage: "Secondary",
    text: "The SSC syllabus begins in full — seriousness sets in.",
  },
  {
    name: "Class 10",
    stage: "Secondary",
    text: "The board year — focused revision and SSC examination preparation.",
  },
];

export function Classes() {
  return (
    <section id="classes" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Classes offered"
          title="Nursery to Class X — every year, one school"
          description="Thirteen learning years under one roof. Choose any class below to see the kind of learning that happens there."
          className="mx-auto text-center"
        />
        <Stagger
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          stagger={0.05}
        >
          {classes.map((cls) => (
            <motion.div key={cls.name} variants={staggerItem}>
              <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-foreground/5">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base font-semibold">
                      {cls.name}
                    </CardTitle>
                    <span className="rounded-none bg-secondary px-2 py-0.5 text-[10px] font-medium tracking-wider text-secondary-foreground uppercase">
                      {cls.stage}
                    </span>
                  </div>
                  <p className="text-xs/relaxed text-muted-foreground">
                    {cls.text}
                  </p>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </Stagger>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Descriptions reflect the standard SSC curriculum at each level.
        </p>
      </div>
    </section>
  );
}
