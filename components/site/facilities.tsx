"use client";

import { Stagger, staggerItem } from "@/components/site/motion";
import { Photo } from "@/components/site/photo";
import { SectionHeading } from "@/components/site/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "motion/react";

const experiences = [
  {
    title: "Classrooms built for learning",
    text: "Simple, orderly classrooms where attention stays on the teacher and the lesson.",
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=85",
    photo: "Students learning in a classroom",
  },
  {
    title: "Outdoor time, every day",
    text: "Open space for play, assembly and sport that is part of the school day.",
    src: "https://images.unsplash.com/photo-1569074187119-c87815b476da?auto=format&fit=crop&w=1000&q=85",
    photo: "Students outdoors at school",
  },
  {
    title: "Art, craft and assembly",
    text: "Drawing, craft work, songs and school assemblies that balance the timetable.",
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
    photo: "Students creating art",
  },
  {
    title: "A school that knows your child",
    text: "Small enough that teachers and parents talk often, and nothing slips by.",
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    photo: "A teacher with students",
  },
];

export function Facilities() {
  return (
    <section id="facilities" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="School experience"
          title="What a day at Alpha Model looks like"
          description="A visual impression of the day-to-day rhythm of school — learning, creativity, movement and community."
          className="mx-auto text-center"
        />
        <Stagger
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {experiences.map((item) => (
            <motion.div key={item.title} variants={staggerItem}>
              <Card className="h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-foreground/5 pt-0">
                <Photo
                  src={item.src}
                  alt={item.photo}
                  placeholderLabel={item.photo}
                  className="aspect-video"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <CardHeader>
                  <CardTitle className="text-sm font-semibold">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs/relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
