# Implementation prompt: Vertex Home Page

## Goal

Implement the Vertex marketing home page at `/` from `design/vertex-home.png`, reusing the existing design-system components and Tailwind tokens. The page is presentational: hero, three featured course cards, and a footer banner. Course data is static sample data for this visual build.

## Skills and docs read

- `AGENTS.md` — §3 (reproduce the reference image exactly), §5 (web workspace, presentational page), §7 (no custom player, no chatbox), §13 (checks), §14 (keep it small).
- `node_modules/next/dist/docs/01-app/01-getting-started/07-loading-data.md` — server components can be async; this page does not fetch yet.
- `node_modules/next/dist/docs/01-app/01-getting-started/03-pages.md` — `page.tsx` at the app root is `/`.

## Code inspected

- `app/page.tsx` — current Create-Next-App boilerplate; will be replaced.
- `app/layout.tsx` — already loads Inter + Playfair Display as CSS variables; body is `min-h-screen`.
- `app/globals.css` — design tokens and type utilities are already in place.
- `components/brand/logo.tsx` — orange triangle mark + "Vertex" wordmark.
- `components/nav/navbar.tsx` — logo left, Courses / My Learning links, active state.
- `components/ui/button.tsx` — primary/secondary/tertiary/text variants.
- `components/ui/search-input.tsx` — search icon, input, ⌘K chip.
- `components/cards/course-card.tsx` — square dark logo tile, title, description, meta row.
- `components/ui/card.tsx` — Card/Header/Content/Footer primitives used by CourseCard.
- `lib/utils.ts` — `cn()` helper.
- `package.json` — Next 16.3.2, React 19.2.8, Tailwind v4, lucide-react.

## Decisions and assumptions

1. **Static sample data.** The image shows three specific courses (Next.js for Production, Docker Essentials, TypeScript Deep Dive). Those three are hardcoded in the page so the visual output matches the reference pixel-for-pixel. A later prompt will replace them with a Sanity fetch.
2. **No auth state.** The header shows a notification bell and a user avatar. These are presentational only; Clerk wiring is out of scope here. The avatar is a generic placeholder with initials.
3. **Header composition.** The existing `Navbar` is extended to add a right-hand slot for the bell + avatar, keeping the left logo + nav links. This matches the single-row header in the image.
4. **CourseCard logo slot.** The card currently renders a dark square with a single letter. It gets a new optional `logo` prop (a `ReactNode`) that overrides `logoInitial`. The three sample cards pass small SVG logo illustrations so the tiles match the image (Next.js "N", Docker whale, TypeScript "TS").
5. **Hero search input.** `SearchInput` gets a `size="lg"` prop that makes it 56px tall with `rounded-lg` and a larger search icon, matching the hero bar. The default `md` size stays unchanged for other uses.
6. **Hero CTA.** The "Explore Courses" button uses the existing primary `Button` with a right arrow icon from `lucide-react`.
7. **Decorative chart.** The orange bar-chart silhouette at the bottom is a small inline SVG component (`components/home/chart-decoration.tsx`) so it is resolution-independent and uses the primary token.
8. **Section heading.** "All Courses" uses `text-display-2` (Playfair Display, 36/44 bold) per the existing type scale; "View all courses →" is a primary-500 text link.
9. **Footer banner.** A centred row with a star icon and "New courses and lessons added every week." sits above the decorative chart.
10. **Responsive.** Desktop is the source of truth. Below `md` the nav collapses to a hamburger-free simplified row (links remain visible but avatar/bell stay), the hero text stays centred, the search bar goes full width, and the course grid drops to one column.
11. **Background.** The page background is `bg-white`; the hero area sits on the same white background as in the image (no contrasting band).

## Token values (already in `globals.css`)

Use only tokens: `primary-500` `#F97316` for CTA and links, `neutral-900` for headings, `neutral-700` for body, `neutral-500` for meta, `neutral-200` for borders, `neutral-50` for the ⌘K chip, `radius-lg` `16px`, `radius-md` `12px`, `shadow-sm`, `font-display` (Playfair), `font-sans` (Inter).

## Files to create or change

```
app/page.tsx                              rewrite: full home page
components/nav/navbar.tsx                 add right slot for bell + avatar
components/ui/search-input.tsx            add size="lg" variant
components/cards/course-card.tsx          add optional logo ReactNode prop
components/home/chart-decoration.tsx      new: orange bar-chart SVG footer
public/                                   no new image assets; logos are inline SVGs
```

## Requirements per region

### Header

- Full-width white bar, `border-b border-neutral-200`, height 64px, `px-6`.
- Left: `Logo` (size 28), then `Courses` and `My Learning` links with the existing active-state logic. Active item defaults to `courses` on the home page.
- Right: `Bell` icon (24px, `neutral-700`) with an `aria-label="Notifications"` button, then a circular avatar placeholder (32px, `bg-neutral-200`, initials "JD" in `text-small font-medium text-neutral-700`).

### Hero

- Vertical stack, centred, `pt-16 pb-12`.
- Eyebrow badge: "INTELLIGENT LEARNING" — uppercase, `text-small font-semibold tracking-[0.15em] text-primary-500`.
- Headline: "Search your learning in plain English." — `text-display-1 text-neutral-900 text-center max-w-2xl` (Playfair Display).
- Subheadline: "Vertex understands what you want to learn and finds the exact lessons across all your courses." — `text-body-lg text-neutral-700 text-center max-w-xl`.
- CTA: `Button variant="primary" size="lg"` with "Explore Courses" and `ArrowRight` icon. The button has `rounded-md`, primary-500 background, white text.
- Search: `SearchInput size="lg" placeholder="Ask anything about your learning..."` with `max-w-2xl w-full mx-auto`. ⌘K chip remains on the right.

### All Courses section

- Container `max-w-6xl mx-auto px-6`.
- Header row: "All Courses" (`text-display-2`) left, "View all courses →" (`text-body font-medium text-primary-500 hover:text-primary-600`) right.
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`.
- Three `CourseCard`s with custom logo SVGs, titles, descriptions, level, duration, module count matching the image:
  1. Next.js for Production — "Build scalable, high-performance web applications with Next.js." — Intermediate — 18h 24m — 12 modules.
  2. Docker Essentials — "Containerize applications and streamline your development workflow." — Beginner — 10h 12m — 8 modules.
  3. TypeScript Deep Dive — "Go beyond the basics and write safer, more expressive code." — Intermediate — 14h 36m — 10 modules.

### Footer banner + decoration

- Banner: centred row with `Star` icon (`text-primary-500`, 16px) and "New courses and lessons added every week." (`text-body text-neutral-700`). `pt-16 pb-8`.
- Chart decoration: full-width inline SVG at the very bottom, height ~120px, showing rounded orange bars of varying heights fading upward, using `primary-500` / `primary-400` / `primary-300`.

## Security considerations

- Presentational only: no data fetch, no env vars, no tokens, no server/client boundary issues.
- The search input is uncontrolled and does not submit anywhere; no XSS surface.
- No `dangerouslySetInnerHTML`.

## Accessibility

- Semantic `<main>` and `<header>` regions.
- Search input keeps its `<label className="sr-only">`.
- Notification bell is a `<button>` with `aria-label`.
- Avatar is decorative `aria-hidden` with visible initials.
- Course cards are links with visible focus rings; the "View all courses" link is underlined on hover/focus via colour change.

## Acceptance criteria

1. `http://localhost:3000/` reproduces `design/vertex-home.png`: header with logo + nav + bell/avatar, centred hero with eyebrow/headline/subheadline/CTA/search, three course cards, footer banner, orange chart decoration.
2. Every colour, spacing value, and font choice uses the existing design tokens (no raw hex outside the logo SVG paths, which use the same orange).
3. The existing `Navbar`, `Button`, `SearchInput`, `CourseCard`, and `Card` components remain reusable and typed; only additive changes are made.
4. The page is responsive from 1440px down to 375px with no horizontal scroll and no overlapping elements.
5. `npx tsc --noEmit`, `npm run lint`, and `npm run build` pass.

## Checks to run

```
npx tsc --noEmit
npm run lint
npm run build
npm run dev
```

## Manual test steps

1. `npm run dev`, open `http://localhost:3000/`.
2. Hold `design/vertex-home.png` next to the browser and compare: header, hero, cards, footer banner, chart decoration.
3. Tab through the page — header links, notification bell, CTA button, search input, course cards, and "View all courses" all show a visible focus ring.
4. Hover the CTA — background darkens to `primary-600`.
5. Resize to 768px and 375px — nav stays usable, hero text remains centred, cards stack to one column, no horizontal scrollbar.
6. Confirm the headline renders in Playfair Display and body in Inter.
