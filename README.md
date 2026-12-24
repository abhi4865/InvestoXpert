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
# InvestoXpert Homepage

This is my solution for the InvestoXpert homepage assignment. I built the homepage from the given design using **Next.js (App Router)** and **TypeScript**. It works on desktop, tablet and mobile.

## Live demo

**Deployed link:** https://investo-xpert-pi.vercel.app/

## How to run the project

You need **Node.js 20.9 or newer**.

```bash
git clone <repository-url>
cd <repository-folder>
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Runs the production build (run `build` first) |
| `npm run lint` | Checks the code with ESLint |
| `npm run typecheck` | Checks TypeScript types |

No environment variables or database are needed.

## Tech stack

- Next.js with the App Router
- React and TypeScript
- CSS Modules for styling (I did not use any UI library)
- `next/image` for images
- Poppins font, installed through `@fontsource`

## Folder structure

```
src/
  app/
    layout.tsx        common wrapper, fonts and page metadata
    page.tsx          the homepage (Server Component)
    globals.css       colours, spacing and shared classes
  components/
    sections/         one component and one CSS file for each section
    ui/               reusable parts: ArticleCard, Carousel, Icon
  data/content.ts     text and data shown on the page
  lib/projects.ts     search, filter and sort logic
public/images/        images
```

## How I built it

1. **Divided the design into sections.** Hero, developers, featured projects, markets, insights, awards and so on. Each section is its own component, so it is easy to read and change.
2. **Made reusable components.** Insights and awards use the same `ArticleCard`. Insights and events use the same `Carousel`.
3. **Separated data from UI.** Repeated content such as projects, cities and offices is in `data/content.ts`. To add a new office, I only add one item there.
4. **Styled each section with CSS Modules.** Class names stay local to the component, so styles do not clash.
5. **Added responsiveness.** Then I adjusted each section for smaller screens.

## Responsiveness

| Screen | Layout |
| --- | --- |
| Desktop (1200px and above) | Same layout as the design. Sizes are in `rem` and scale with the screen width. |
| Tablet | Grids change to two or three columns and large sections stack. |
| Mobile | Mostly one column. The hero text moves below the photo and carousels can be swiped. |

## My understanding of SSR and the App Router

**App Router:** In Next.js, folders inside `src/app` decide the routes. `page.tsx` is the page for a route and `layout.tsx` wraps it. All components are **Server Components** by default. They run on the server, and their code is not sent to the browser.

**Server-side rendering (SSR):** The server creates the HTML for each request and sends a ready page to the browser. The user sees the content early, and search engines can read it. After that, React makes the interactive parts work. This step is called **hydration**.

**How I used it:** `page.tsx` reads `searchParams` from the URL. Because the output depends on the request, Next.js renders this page on the server every time. In the build output it is shown as `ƒ (Dynamic)`.

For example, when you open `/?filter=roi`:

1. The server reads and validates the URL value.
2. It sorts the projects by score.
3. It sends HTML that already has the sorted projects.

The filter buttons are links and the search box is a normal GET form, so a search result can be shared using its URL.

**Client Components:** I used `"use client"` only where state or browser access is needed: `SearchPanel`, `Carousel` and `Testimonials`.

**SSR or static?** If the content changes rarely and does not depend on the request, static generation or ISR is a better choice because it is faster and cheaper. I used SSR here because of the search and filters.

## Code quality

- TypeScript in strict mode
- ESLint with the Next.js rules
- URL values are checked before they are used
- Semantic HTML, image alt text, keyboard focus styles and labels on form fields
- The FAQ uses the native `<details>` element, so it needs no JavaScript

## Changes from the design and limitations

- FAQ answers, videos and most testimonial quotes were not available, so they are placeholders or left out.
- The "Rent" and "AI" tabs and the city arrow are only visual.
- There is no backend. The data is static, so some filters such as "Ready To Move" show an empty result message.

## Next improvements

- Connect the data to an API or CMS
- Add project detail pages
- Add tests for the search and filter logic
"# InvestoXpert" 
