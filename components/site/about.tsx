import { Photo } from "@/components/site/photo";
import { Reveal } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import {
  GraduationCapIcon,
  HeartHandshakeIcon,
  LandmarkIcon,
  UsersIcon,
} from "lucide-react";

const values = [
  {
    icon: GraduationCapIcon,
    title: "Learning since 1997",
    text: "A quarter century of steady, unhurried teaching in Karmanghat — one generation at a time.",
  },
  {
    icon: UsersIcon,
    title: "Every child, every stage",
    text: "From a child's first classroom to their Class X board year, students grow up inside our school.",
  },
  {
    icon: LandmarkIcon,
    title: "Rooted in the community",
    text: "A neighbourhood school families know by name, trusted across the local community.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Care first, always",
    text: "Discipline with warmth — we believe a child who feels safe learns fearlessly.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div
            className="absolute -top-4 -left-4 hidden h-full w-full border border-primary/30 lg:block"
            aria-hidden
          />
          <Photo
            src="https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=1200&q=85"
            alt="Students learning together in a bright school classroom"
            placeholderLabel="School community"
            className="aspect-[4/3]"
          />
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About the school"
            title="A neighbourhood school with twenty-five years of history"
            description="Alpha Model High School opened its doors in 1997 in Old Village, Karmanghat, Hyderabad, and has taught without interruption ever since. What started as a small school has grown into a steady part of daily life for families in the area — known for its SSC Board curriculum, its calm discipline, and its belief that every child deserves attention."
          />
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-sm/relaxed text-muted-foreground sm:text-base/relaxed">
              Our teachers focus on the fundamentals — reading, writing,
              numbers, and character — built patiently over Nursery to Class X.
              We keep classes personal, keep parents informed, and keep our
              promise of quality education that families can afford to trust.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={0.08 * i}>
                <div className="group flex gap-3">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center bg-secondary text-secondary-foreground ring-1 ring-foreground/10 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <value.icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-semibold">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-xs/relaxed text-muted-foreground">
                      {value.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
