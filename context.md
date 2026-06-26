# Vignesh Portfolio Context

## Project Overview

This is a personal AI engineering portfolio for Vignesh N built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. The site is a single-page portfolio with section anchor navigation, animated visual effects, centralized portfolio data, and static public assets.

Primary user-facing flow:

1. The visitor lands on the animated hero section.
2. The fixed header provides anchor navigation to Home, About Me, Skills, and Projects.
3. The hero presents the name, rotating designation text, profile visual, project CTA, and resume view CTA.
4. Content sections introduce background, skills, experience, projects, and contact options.
5. The contact section includes direct contact links, a mailto form flow, and the downloadable resume access.

## Technology Stack

- Framework: Next.js 15.3.5 with App Router.
- UI runtime: React 19.1.0.
- Language: TypeScript.
- Styling: Tailwind CSS 3.4.17.
- Animation: Framer Motion.
- Icons: Lucide React and React Icons.
- Utility styling helpers: clsx, tailwind-merge, class-variance-authority.
- Component slotting: Radix UI Slot for polymorphic button rendering.

## Project Structure

```text
D:\VIGNESH.portfolio
|-- app
|   |-- globals.css
|   |-- icon.svg
|   |-- layout.tsx
|   `-- page.tsx
|-- components
|   |-- animated-counter.tsx
|   |-- animated-section.tsx
|   |-- background-effects.tsx
|   |-- magnetic-button.tsx
|   |-- mouse-glow.tsx
|   |-- page-transition.tsx
|   |-- section-heading.tsx
|   |-- site-header.tsx
|   |-- sections
|   |   |-- about.tsx
|   |   |-- contact.tsx
|   |   |-- experience.tsx
|   |   |-- footer.tsx
|   |   |-- hero.tsx
|   |   |-- projects.tsx
|   |   `-- skills.tsx
|   `-- ui
|       |-- badge.tsx
|       |-- button.tsx
|       |-- input.tsx
|       `-- textarea.tsx
|-- data
|   `-- portfolio.ts
|-- lib
|   `-- utils.ts
|-- public
|   |-- Vignesh.RESUME.pdf
|   `-- images
|       `-- vignesh-blazer.png
|-- next-env.d.ts
|-- next.config.ts
|-- package-lock.json
|-- package.json
|-- postcss.config.mjs
|-- tailwind.config.ts
|-- tsconfig.json
`-- tsconfig.tsbuildinfo
```

Generated or dependency folders that should not be manually edited:

- `.next/`: Next.js build and dev output.
- `node_modules/`: installed npm packages.
- `.git/`: repository metadata.
- `.agents/`: local agent/tooling metadata.

## Application Entry Flow

### `app/layout.tsx`

Defines the root HTML shell and global metadata.

- Loads Inter and Manrope using `next/font/google`.
- Applies font CSS variables to the body.
- Sets SEO metadata such as title, description, keywords, author, creator, and Open Graph fields.
- Imports `app/globals.css`.

### `app/page.tsx`

Composes the full single-page site.

Render order:

1. JSON-LD structured data for the person and projects.
2. `BackgroundEffects`
3. `MouseGlow`
4. `SiteHeader`
5. `PageTransition`
6. Main page sections:
   - `Hero`
   - `About`
   - `Skills`
   - `Experience`
   - `Projects`
   - `Contact`
7. `Footer`

The page imports `contact` and `projects` from `data/portfolio.ts` to generate structured data.

## Data Workflow

All portfolio content is centralized in `data/portfolio.ts`.

Important exports:

- `contact`: Name, email, location, GitHub, LinkedIn, and resume path.
- `navItems`: Header anchor links.
- `designations`: Rotating hero designation text.
- `heroStats`: Stats used by the portfolio.
- `aboutHighlights`: About section highlight text.
- `education`: Education timeline content.
- `skillCategories`: Skill cards and category groups.
- `experiences`: Internship and experience content.
- `projects`: Project cards, descriptions, tech stacks, links, and visual types.

To update portfolio content, prefer editing `data/portfolio.ts` first. Section components should stay mostly presentational and read from this centralized data file.

## Section Responsibilities

### `components/sections/hero.tsx`

Handles the first viewport hero experience.

- Displays AI Portfolio badge.
- Shows greeting and single-line `Vignesh N` heading.
- Rotates designation text with a typing/deleting effect.
- Shows hero description.
- Provides `View Projects` and `View Resume` CTAs.
- Shows GitHub, LinkedIn, and email icon links.
- Renders the hanging ID card visual with the profile image from `public/images/vignesh-blazer.png`.
- Resume action opens `/Vignesh.RESUME.pdf` in a new tab, without forcing a download.

### `components/sections/about.tsx`

Introduces the portfolio owner and uses the shared section heading pattern. Uses content from `data/portfolio.ts` for education and highlight-style content.

### `components/sections/skills.tsx`

Renders skill categories from `skillCategories`. Uses visual category cards and Tailwind-driven styling.

### `components/sections/experience.tsx`

Renders work and internship entries from `experiences`.

### `components/sections/projects.tsx`

Renders project cards from `projects`.

- Uses project `visual` values to choose or render project-specific visual treatments.
- Provides GitHub and live/contact CTAs.

### `components/sections/contact.tsx`

Handles the contact details and contact form.

- Contact links include email, GitHub, LinkedIn, and location.
- The form uses `mailto:` with a generated subject and body.
- The resume button in this section intentionally has the `download` attribute and is the downloadable resume access point.

### `components/sections/footer.tsx`

Renders footer-level contact/social links.

## Shared Component Responsibilities

### `components/site-header.tsx`

Fixed header with desktop and mobile navigation.

- Reads navigation links from `navItems`.
- Reads resume path from `contact.resume`.
- Tracks scroll state to adjust header glass/shadow styling.
- Has a mobile menu controlled by local React state.
- Resume links open the PDF in a new tab and do not use the `download` attribute.

### `components/animated-section.tsx`

Reusable section wrapper using Framer Motion.

- Supports `direction` values: `up`, `left`, and `right`.
- Respects reduced-motion preferences.
- Adds consistent section padding and scroll offset.

### `components/page-transition.tsx`

Wraps the page content with a transition animation.

### `components/background-effects.tsx`

Renders fixed background visual effects.

### `components/mouse-glow.tsx`

Creates pointer-following ambient glow behavior.

### `components/magnetic-button.tsx`

Adds subtle magnetic hover behavior around wrapped buttons.

### `components/section-heading.tsx`

Standard section heading pattern with eyebrow, title, and description.

### `components/animated-counter.tsx`

Reusable animated number counter.

## UI Primitives

### `components/ui/button.tsx`

Central button primitive using `class-variance-authority`.

Variants:

- `default`
- `glass`
- `outline`
- `ghost`

Sizes:

- `default`
- `sm`
- `lg`
- `icon`

Supports `asChild`, allowing buttons to render links through Radix Slot.

### `components/ui/input.tsx`

Reusable input field styling.

### `components/ui/textarea.tsx`

Reusable textarea styling.

### `components/ui/badge.tsx`

Reusable badge styling.

## Styling Workflow

### Global CSS

`app/globals.css`:

- Imports Tailwind base, components, and utilities.
- Defines root colors.
- Sets body defaults, fonts, background, text rendering, and overflow behavior.
- Sets heading font family and letter spacing.
- Styles selection and scrollbars.
- Applies reduced-motion overrides.

### Tailwind Theme

`tailwind.config.ts`:

- Scans `app`, `components`, `data`, and `lib`.
- Extends colors:
  - `surface`
  - `ink`
  - `muted`
  - `line`
  - `glass`
  - `indigo.accent`
- Extends shadows:
  - `glass`
  - `lift`
  - `soft`
- Defines custom keyframes:
  - `mesh`
  - `float`
  - `shimmer`
  - `particle`
- Defines matching animation utilities.

### Class Merging

`lib/utils.ts` exports `cn`, which combines `clsx` and `tailwind-merge`. Use `cn` for conditional class names and variant composition.

## Asset Workflow

Public assets live in `public/` and are served from the site root.

- Resume file: `public/Vignesh.RESUME.pdf`
  - URL path: `/Vignesh.RESUME.pdf`
  - Header and hero links display/open it.
  - Contact button downloads it.
- Profile image: `public/images/vignesh-blazer.png`
  - URL path: `/images/vignesh-blazer.png`
  - Used in the hero ID card through `next/image`.
- App icon: `app/icon.svg`
  - Used by Next.js as the app icon.

## Resume Behavior

Resume interactions are intentionally split:

- Header resume action:
  - Opens `/Vignesh.RESUME.pdf` in a new tab.
  - Does not use `download`.
- Hero resume action:
  - Label: `View Resume`.
  - Opens `/Vignesh.RESUME.pdf` in a new tab.
  - Does not use `download`.
- Contact section resume action:
  - Label: `Resume Download`.
  - Uses the `download` attribute.
  - This is the dedicated downloadable access point.

## Development Workflow

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Default local URL:

```text
http://localhost:3000
```

To use a different port:

```bash
npm run dev -- -p 3001
```

### Type-check the project

On Windows PowerShell, `npm` may be blocked by execution policy. Use `npm.cmd` when needed:

```bash
npm.cmd run typecheck
```

Equivalent script:

```bash
tsc --noEmit
```

### Build for production

```bash
npm.cmd run build
```

Equivalent script:

```bash
next build
```

### Run the production build locally

```bash
npm.cmd run start
```

To use a different port:

```bash
npm.cmd run start -- -p 3002
```

### Linting

Configured script:

```bash
npm run lint
```

Note: this project uses Next.js 15.3.5 and ESLint 9. If lint tooling changes, keep the script aligned with the installed Next/ESLint versions.

## Common Change Workflows

### Update name, email, social links, location, or resume path

Edit:

```text
data/portfolio.ts
```

Update the `contact` object.

### Update navigation

Edit:

```text
data/portfolio.ts
```

Update `navItems`. Make sure each `href` matches a section `id`.

### Update rotating hero titles

Edit:

```text
data/portfolio.ts
```

Update `designations`.

### Update skills

Edit:

```text
data/portfolio.ts
```

Update `skillCategories`.

### Update projects

Edit:

```text
data/portfolio.ts
```

Update `projects`.

Each project supports:

- `title`
- `category`
- `description`
- `tech`
- `highlights`
- `github`
- `live`
- `visual`

### Update experience

Edit:

```text
data/portfolio.ts
```

Update `experiences`.

### Update section layout or visuals

Edit the relevant file in:

```text
components/sections/
```

Keep content in `data/portfolio.ts` where possible and keep section components focused on presentation.

### Update shared button styles

Edit:

```text
components/ui/button.tsx
```

Use this when a button style change should apply consistently across the project.

### Update global colors, shadows, or animations

Edit:

```text
tailwind.config.ts
```

Use `app/globals.css` only for true global browser/body/reset behavior.

## Accessibility and UX Notes

- The app uses semantic sections with anchor IDs.
- Header navigation uses anchors for smooth scrolling.
- Motion components respect reduced-motion preferences in shared wrappers.
- Social icons include `aria-label` values where they are icon-only.
- Buttons use visible focus rings through the shared button primitive.
- The page avoids horizontal overflow with global `overflow-x: hidden` and responsive hero sizing.

## SEO Notes

- Metadata lives in `app/layout.tsx`.
- Person/project structured data lives in `app/page.tsx`.
- If major portfolio identity, role, or project data changes, update both `data/portfolio.ts` and metadata/structured data if needed.

## Verification Checklist

After making changes, run:

```bash
npm.cmd run typecheck
npm.cmd run build
```

For UI changes, also verify:

- The hero name stays on one line at desktop widths.
- There is no horizontal overflow.
- Mobile menu opens and closes.
- Header links scroll to the correct sections.
- Hero resume opens the PDF instead of downloading it.
- Contact resume still downloads the PDF.
- Contact form opens the email client with subject and body.
- Images load from `public/`.

## Maintenance Guidelines

- Keep portfolio content centralized in `data/portfolio.ts`.
- Keep reusable visual primitives in `components/ui/` or shared `components/`.
- Keep page sections in `components/sections/`.
- Avoid editing generated files inside `.next/`.
- Avoid committing dependency folders such as `node_modules/`.
- Prefer existing Tailwind tokens and the `cn` utility for class composition.
- Prefer Lucide icons for UI actions when an appropriate icon exists.
