# Virendra Ghoghari — Laravel Developer Portfolio

Personal developer portfolio for **Virendra Ghoghari**, Laravel Developer based in Surat, Gujarat, India.

Live target URL: `https://ghogharivirendra.github.io/`

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS** (dark graphite/charcoal primary theme + light mode toggle)
- **Framer Motion** (accessible motion respecting `prefers-reduced-motion`)
- **Lucide React** icons
- **SEO & Structured Data** (Open Graph, Twitter/X cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, custom `404.html`)

## Project Structure

```text
├── .github/workflows/deploy.yml       # Automated GitHub Pages deployment
├── public/
│   ├── 404.html                       # Custom 404 page for GitHub Pages
│   ├── favicon.svg                    # Vector VG monogram favicon
│   ├── og-image.png                   # Open Graph / Twitter share card (1200x630)
│   ├── robots.txt                     # Search crawler directives
│   ├── sitemap.xml                    # XML sitemap for https://ghogharivirendra.github.io/
│   └── Virendra-Ghoghari-Resume.pdf   # Placeholder resume summary PDF
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── ConsentBanner.jsx          # Privacy-conscious GA4 consent (inactive until GA ID set)
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.jsx
│   │   ├── Skills.jsx
│   │   └── WhatsAppFloatingButton.jsx
│   ├── data/
│   │   └── portfolioData.js           # Single source of truth for portfolio content
│   ├── utils/
│   │   └── analytics.js               # Privacy-conscious GA4 loader placeholder
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Before Publishing — Replace Placeholders

1. **Email Address**: Update `PERSONAL_INFO.email` in `src/data/portfolioData.js` (currently `virendra.ghoghari@example.com`, marked as placeholder).
2. **LinkedIn Profile**: Update `PERSONAL_INFO.linkedin` in `src/data/portfolioData.js` with your real LinkedIn profile URL and set `isPlaceholder: false`.
3. **Resume PDF**: Replace `public/Virendra-Ghoghari-Resume.pdf` with your official PDF resume (keep the filename or update `PERSONAL_INFO.resume` in `src/data/portfolioData.js`).
4. **Featured Project Media & Links**: Update `FEATURED_PROJECT.placeholders` in `src/components/FeaturedProject.jsx` / `src/data/portfolioData.js` if you add real screenshots or repository links.
5. **Google Search Console Verification**: Replace `REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_VERIFICATION_TOKEN` in `index.html`.
6. **Google Analytics (Optional)**: Set `VITE_GA_MEASUREMENT_ID` (e.g. via GitHub Actions repository variables) or replace `G-XXXXXXXXXX` in `src/utils/analytics.js`.

## Local Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

## GitHub Pages Deployment

1. Push this repository to `https://github.com/ghogharivirendra/ghogharivirendra.github.io` on the `main` branch.
2. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` triggers `.github/workflows/deploy.yml`, builds `dist/`, and publishes to `https://ghogharivirendra.github.io/`.

## Submitting Your Sitemap to Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and add property `https://ghogharivirendra.github.io/` (URL prefix).
2. Choose **HTML tag** verification, copy the verification token, paste it into `index.html` (`google-site-verification`), commit, and push to `main`.
3. Click **Verify** in Google Search Console once the live page updates.
4. Open **Sitemaps** in the left menu, enter `sitemap.xml`, and click **Submit**.
5. Optionally use **URL Inspection** on `https://ghogharivirendra.github.io/` and click **Request Indexing**.

*Note: Search engine crawling, indexing, and ranking take time and depend on Google's algorithms and site authority; indexing speed or search position cannot be guaranteed.*
