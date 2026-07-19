# Toufik N'sabi — Software Engineering Portfolio

A recruiter-focused portfolio for presenting full-stack engineering work, architecture decisions, and product thinking. The site intentionally uses a restrained visual system so the projects—not decorative effects—remain the focus.

![Portfolio home page](docs/screenshots/portfolio-home-desktop.png)

## Technology

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4 toolchain with a custom CSS design system
- React Router with lazy-loaded page boundaries
- Lucide icons
- Vercel-compatible SPA routing

## Structure

```text
src/
├── app/          Application router and root composition
├── components/   Reusable layout, project, and UI components
├── data/         Typed portfolio content
├── pages/        Route-level pages
├── sections/     Landing-page sections
├── seo/          Route metadata helper
├── styles/       Design system and responsive rules
└── types/        Shared content contracts
```

Portfolio copy is stored separately from presentation components. Project case studies share one typed page template so new work can be added without duplicating page structure.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

## Quality checks

```powershell
npm.cmd run lint
npm.cmd run build
```

GitHub Actions runs both checks on pushes to `main` and on pull requests.

## Deployment

Import the repository into Vercel and keep the default Vite build settings:

- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` rewrites deep links to the SPA entry point so project case-study URLs work when opened directly.

After the final production domain is known, add that domain to canonical metadata and generate a domain-specific sitemap.

## Content accuracy

Fleet Control Tower and AI Reporting Assistant are labeled as built projects with links to their public repositories and authentic product screenshots. Operations KPI SaaS remains explicitly labeled as a planned concept so the portfolio never presents unbuilt work as shipped software.
