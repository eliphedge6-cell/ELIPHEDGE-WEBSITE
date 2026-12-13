# EliphEdge — Digital Solutions, Design, Accounting & Education

Official multi-page website and portfolio for **EliphEdge**, founded by **Adeyinka Elijah**.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (`react-router-dom`)
- **Motion** (`motion/react`) with `prefers-reduced-motion` accessibility support
- **Lucide React** (`lucide-react`)

## Local Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (port 3000)
npm run dev

# 3. Type-check
npm run lint

# 4. Build production bundle
npm run build
```

## Project Structure

- `public/assets/aistudio/` — Official founder portrait (`elijah-adeyinka-cutout_ebc119f9.png`) and all portfolio artwork files.
- `public/robots.txt` & `public/sitemap.xml` — Search engine indexing configuration.
- `src/data/siteConfig.ts` — Central editable configuration (brand details, contact phone/WhatsApp, email, configurable statistics, and client testimonials).
- `src/data/portfolio.ts` — Structured portfolio catalog referencing assets in `/assets/aistudio/...`.
- `src/data/services.ts` — Full details for all 6 EliphEdge service pillars.
- `src/data/insights.ts` — Blog / Insights articles and categories.
- `src/data/about.ts` — Brand story, vision, mission, core values, and milestones.
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `FounderPortraitCard`, `LightboxModal`, `ContactCtaBanner`, `SafeImage`, `MotionPrimitives`).
- `src/pages/` — All multi-page routes (`HomePage`, `AboutPage`, `ServicesPage`, `ServiceDetailPage`, `PortfolioPage`, `ProjectDetailPage`, `InsightsPage`, `InsightDetailPage`, `ContactPage`, `GetStartedPage`).

## How to Customize Without Touching UI Code

### 1. Update Email, Phone, Stats, or Testimonials
Open `src/data/siteConfig.ts`:
- Edit `contact.email` (currently set to `eliphedge@gmail.come` as requested) or `contact.phoneDisplay` / `contact.whatsappInternational`.
- Update numbers or text inside `stats` (`Completed Projects`, `Services Offered`, `Professional Experience`, `Client Satisfaction`).
- Add real client reviews inside `testimonials` as objects matching `TestimonialItem`.

### 2. Add a New Portfolio Project
1. Place your project image(s) inside `public/assets/portfolio/` (e.g., `my-project.jpg`).
2. Open `src/data/portfolio.ts` and append a new object to `PORTFOLIO_PROJECTS` referencing `mainImage: '/assets/portfolio/my-project.jpg'` and `gallery: [{ src: '/assets/portfolio/my-project.jpg', caption: '...' }]`.
3. Set `featured: true` if you want it featured on the Homepage.

### 3. Publish a New Insights Article
Open `src/data/insights.ts` and add a new `InsightArticle` entry to `INSIGHTS_ARTICLES`. It will automatically appear on `/insights`, in category filters, and in search results.
