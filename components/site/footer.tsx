import { Logo } from "@/components/site/logo";
import { navLinks, site } from "@/lib/site";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

// lucide dropped brand icons; inline SVGs, swap for real logo links later
function InstagramGlyph({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookGlyph({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: site.instagram, icon: InstagramGlyph },
  { label: "Facebook", href: site.facebook, icon: FacebookGlyph },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo inverted />
            <span className="font-heading text-sm font-semibold tracking-wide">
              Alpha Model High School
            </span>
          </div>
          <p className="mt-4 font-heading text-sm tracking-wide text-primary-foreground/80 italic">
            “{site.tagline}”
          </p>
          <p className="mt-4 text-xs/relaxed text-primary-foreground/60">
            Educating the children of Karmanghat, Hyderabad since{" "}
            {site.established}.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Alpha Model High School on ${social.label}`}
                className="grid size-9 place-items-center ring-1 ring-primary-foreground/25 transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                <social.icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-[11px] font-semibold tracking-[0.2em] text-primary-foreground/50 uppercase">
            Quick links
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs text-primary-foreground/75 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.2em] text-primary-foreground/50 uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-xs/relaxed text-primary-foreground/75">
            <li className="flex gap-2.5">
              <MapPinIcon
                className="mt-0.5 size-3.5 shrink-0 text-primary-foreground/50"
                aria-hidden
              />
              {site.address}
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="flex gap-2.5 hover:text-primary-foreground"
              >
                <PhoneIcon
                  className="mt-0.5 size-3.5 shrink-0 text-primary-foreground/50"
                  aria-hidden
                />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex gap-2.5 break-all hover:text-primary-foreground"
              >
                <MailIcon
                  className="mt-0.5 size-3.5 shrink-0 text-primary-foreground/50"
                  aria-hidden
                />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.2em] text-primary-foreground/50 uppercase">
            Office hours
          </h3>
          <p className="mt-4 flex items-center gap-2.5 text-xs text-primary-foreground/75">
            <ClockIcon
              className="size-3.5 text-primary-foreground/50"
              aria-hidden
            />
            {site.hours}
          </p>
          <p className="mt-1.5 text-xs/relaxed text-primary-foreground/60">
            Monday to Sunday — walk in for admissions and enquiries.
          </p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-primary-foreground/60 sm:flex-row sm:px-6">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Established {site.established} · SSC Board · Nursery to Class X</p>
        </div>
      </div>
    </footer>
  );
}
