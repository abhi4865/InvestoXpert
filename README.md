# InvestoXpert Homepage

Responsive homepage built from the provided design with Next.js (App Router) and TypeScript.

## Setup

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

## Structure

```
src/
  app/                  layout, page (Server Component), global styles
  components/sections/  one component + CSS Module per homepage section
  components/ui/        ArticleCard, Carousel, Icon
  data/content.ts       all copy and data
  lib/projects.ts       URL parameter validation, filtering and sorting
public/images/          image assets
```

## Approach

- **Components:** each section is self-contained. Repeated UI (article cards, carousel, icons) is shared.
- **Styling:** CSS Modules, no UI library. Desktop sizes are in `rem` and the root font size scales with the viewport, so proportions match the design from laptop to large screens.
- **Responsive:** fluid desktop (1200px and up), two-column tablet layouts, single-column mobile.
- **Images and fonts:** `next/image` for lazy loading and sizing; Poppins is self-hosted through `@fontsource`.
- **Accessibility:** semantic landmarks and headings, labelled controls, visible focus, native `<details>` FAQ, reduced-motion support.

## Server-side rendering and the App Router

**App Router.** Routes come from folders inside `src/app`. `layout.tsx` wraps every page and `page.tsx` is the `/` route. Components are Server Components by default.

**SSR.** `page.tsx` is an async Server Component that reads `searchParams`. That makes the route dynamic (shown as `ƒ /` in the build output): HTML is rendered on the server for each request.

Flow for `/?filter=roi`:

1. The server validates the parameters (`parseSearch`).
2. It filters and sorts the projects (`getFeaturedProjects`).
3. It returns HTML that already contains the results.
4. The browser hydrates only the interactive parts.

The filter tabs are links and the search box is a GET form, so results can be shared by URL.

**Server vs Client Components.** Only `SearchPanel`, `Carousel` and `Testimonials` use `"use client"`, because they need state or DOM access. Carousel slides are rendered on the server and passed in as `children`.

**When I would use something else.** With content that rarely changes, static generation or `revalidate` (ISR) would be cheaper than rendering every request. SSR is used here because the output depends on the request URL.

"# InvestoXpert" 
