"use client";

import { useState } from "react";

import { Photo } from "@/components/site/photo";
import { Stagger, staggerItem } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/section";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "motion/react";

const photos = [
  {
    label: "Morning assembly",
    span: "aspect-[3/4]",
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Classroom learning",
    span: "aspect-square",
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "School campus",
    span: "aspect-[4/3]",
    src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Students at play",
    span: "aspect-[3/4]",
    src: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=85",
  },
  {
    label: "Creative learning",
    span: "aspect-square",
    src: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1000&q=85",
  },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="bg-primary py-20 text-primary-foreground sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Gallery"
          title="Moments from the school day"
          description="A cinematic collection of school-inspired moments — classrooms, creativity, campus life and community. Tap any tile to view it larger."
          className="mx-auto text-center"
        />

        <Stagger
          className="mt-14 columns-2 gap-4 space-y-4 md:columns-3 *:break-inside-avoid"
          stagger={0.06}
        >
          {photos.map((photo, i) => (
            <motion.button
              key={photo.label}
              variants={staggerItem}
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full cursor-zoom-in overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`View ${photo.label} photo`}
            >
              <Photo
                src={photo.src}
                alt={photo.label}
                placeholderLabel={photo.label}
                className={`${photo.span} transition-transform duration-500 group-hover:scale-105`}
                sizes="(min-width: 768px) 33vw, 50vw"
              />
            </motion.button>
          ))}
        </Stagger>

        <Dialog
          open={active !== null}
          onOpenChange={(open) => !open && setActive(null)}
        >
          <DialogContent className="max-w-3xl p-0 ring-1 ring-foreground/15">
            {active !== null && (
              <>
                <Photo
                  src={photos[active].src}
                  alt={photos[active].label}
                  placeholderLabel={photos[active].label}
                  className="aspect-4/3"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="px-4 pb-4">
                  <DialogTitle className="font-heading text-base">
                    {photos[active].label}
                  </DialogTitle>
                  <DialogDescription className="mt-1">
                    School photograph from the Instagram feed.
                  </DialogDescription>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
