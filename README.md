# Alpha Model High School

Marketing website for **ALPHA MODEL HIGH SCHOOL**, Karmanghat, Hyderabad.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui base-lyra components
- Motion for animations
- Lucide icons

## Requirements

- Node.js 20+
- Bun 1.3+

## Development

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
bun run build
bun start
```

## Project Structure

```text
app/                 App Router pages, metadata, styles, favicon
components/site/     School page sections and shared site components
components/ui/       shadcn/ui components
lib/site.ts          Official school information and navigation data
public/              Static assets
```

## Content

Official school details are centralized in `lib/site.ts`:

- Established: 1997
- SSC Board
- Nursery to Class X
- Old Village, Karmanghat, Hyderabad-500079, T.G
- Phone: +91 92929 20070
- Email: amhs.teach1997@gmail.com

Update that file when contact details or social links change.

## Images

The site currently uses curated Unsplash images through `images.unsplash.com`.
Remote image access is configured in `next.config.ts`. Replace the URLs in the
site section files when approved school photography becomes available.

## Notes

- The admissions form is client-side only and does not submit to a backend.
- The form clearly directs families to contact the school directly.
- Animations respect `prefers-reduced-motion`.
- The placeholder logo can be replaced at `public/logo.svg`.
