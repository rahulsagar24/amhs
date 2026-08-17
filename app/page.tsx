import { Academics } from "@/components/site/academics";
import { About } from "@/components/site/about";
import { Admissions } from "@/components/site/admissions";
import { Contact } from "@/components/site/contact";
import { Facilities } from "@/components/site/facilities";
import { Gallery } from "@/components/site/gallery";
import { Hero } from "@/components/site/hero";
import { Stats } from "@/components/site/stats";
import { Why } from "@/components/site/why";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Academics />
      <Why />
      <Facilities />
      <Gallery />
      <Admissions />
      <Contact />
    </>
  );
}
