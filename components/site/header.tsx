"use client";

import { AnimatePresence, motion, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/logo";
import { ThemeDropdown } from "@/components/theme-dropdown";
import { Button } from "@/components/ui/button";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { MenuIcon, PhoneIcon, XIcon } from "lucide-react";

function NavList({ onNavigate }: Readonly<{ onNavigate?: () => void }>) {
  return (
    <>
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className="block py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/90 backdrop-blur-md supports-backdrop-filter:bg-background/80"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link
          href="#home"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <Logo />
          <span className="min-w-0">
            <span className="block truncate font-heading text-sm font-semibold tracking-wide sm:text-base">
              Alpha Model High School
            </span>
            <span className="block text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
              Est. 1997 · Karmanghat
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="mx-auto hidden items-center lg:flex">
          <ul className="flex items-center gap-5">
            <NavList />
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <ThemeDropdown />
          <Button
            render={<a href={site.phoneHref} />}
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            aria-label={`Call ${site.phone}`}
          >
            <PhoneIcon />
          </Button>
          <Button
            render={<a href="#admissions" />}
            className="hidden sm:inline-flex"
          >
            Enquire Now
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <MenuIcon />
          </Button>
        </div>
      </div>

      <motion.div
        className="h-0.5 origin-left bg-primary"
        style={{ scaleX: scrollYProgress }}
        aria-hidden
      />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col gap-6 bg-background p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Logo />
                  <span className="font-heading text-sm font-semibold">
                    Alpha Model High School
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <XIcon />
                </Button>
              </div>
              <nav aria-label="Mobile">
                <ul className="divide-y divide-border space-y-2">
                  <NavList onNavigate={() => setOpen(false)} />
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-2">
                <Button render={<a href={site.phoneHref} />} variant="outline">
                  <PhoneIcon /> {site.phone}
                </Button>
                <Button
                  render={
                    <a href="#admissions" onClick={() => setOpen(false)} />
                  }
                >
                  Enquire Now
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
