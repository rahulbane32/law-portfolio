# Jonathan Mercer – Law Portfolio Website

A premium, production-grade Angular 18 portfolio website for an attorney, featuring lazy-loaded routes, Reactive Forms, responsive design, and a refined dark-navy + gold design system.

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Angular 18 (Standalone Components) |
| Styling     | SCSS with design-token variables  |
| Forms       | Angular Reactive Forms             |
| Routing     | Angular Router with lazy loading  |
| Animations  | CSS + Angular View Transitions    |
| Fonts       | Cormorant Garamond + DM Sans      |

---

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   └── components/
│   │       ├── navbar/          # Responsive navbar with hamburger
│   │       └── footer/          # Full-featured footer
│   ├── features/
│   │   ├── home/                # Hero, stats, services preview, testimonials, CTA
│   │   ├── about/               # Bio, timeline, education, skills
│   │   ├── services/            # Practice area cards, process steps
│   │   └── contact/             # Reactive form with validation
│   ├── shared/                  # (reserved for shared components)
│   ├── app.component.ts
│   ├── app.config.ts            # provideRouter with lazy loading
│   └── app.routes.ts
├── styles/
│   ├── _variables.scss          # Design tokens
│   └── _mixins.scss             # Responsive mixins, helpers
└── styles.scss                  # Global styles, resets, utilities
```

---

## Step 1 — Create the Project (Angular CLI)

```bash
# Install Angular CLI globally (if needed)
npm install -g @angular/cli@18

# Create the project with SCSS and no standalone flag (uses defaults for v18)
ng new law-portfolio \
  --style=scss \
  --routing=true \
  --standalone \
  --skip-tests

cd law-portfolio
```

---

## Step 2 — Generate Components (Angular CLI Commands)

```bash
# Core components
ng g c core/components/navbar --standalone --style=scss
ng g c core/components/footer --standalone --style=scss

# Feature components (lazy-loaded via routing)
ng g c features/home    --standalone --style=scss
ng g c features/about   --standalone --style=scss
ng g c features/services --standalone --style=scss
ng g c features/contact  --standalone --style=scss
```

---

## Step 3 — Install and Run

```bash
# Install dependencies
npm install

# Start dev server
ng serve --open
# → http://localhost:4200

# Build for production
ng build --configuration production
```

---

## Step 4 — Git Setup & Branch Strategy

```bash
# Initialize Git repository
git init

# Create .gitignore (already included in project root)

# Initial commit
git add .
git commit -m "chore: initial Angular 18 project scaffold"

# Branch strategy
git checkout -b dev
git checkout -b feature/navbar        # Work on navbar
git checkout dev
git merge feature/navbar
git branch -d feature/navbar

# Feature branch pattern
git checkout -b feature/home-page
git checkout -b feature/about-page
git checkout -b feature/services-page
git checkout -b feature/contact-form
git checkout -b feature/styling-design-system

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/law-portfolio.git
git push -u origin main
git push origin dev
```

### Recommended Commit Convention

```bash
git commit -m "feat(home): add hero section with animated text"
git commit -m "feat(contact): add reactive form with validation"
git commit -m "feat(navbar): add hamburger menu with mobile overlay"
git commit -m "style(global): add SCSS design token system"
git commit -m "fix(contact): correct email validator error message"
git commit -m "chore(routing): configure lazy loading for all routes"
```

---

## Step 5 — Deployment

### Option A — GitHub Pages

```bash
# Install angular-cli-ghpages
npm install -g angular-cli-ghpages

# Build with base-href set to your repo name
ng build --configuration production --base-href "https://YOUR_USERNAME.github.io/law-portfolio/"

# Deploy
npx angular-cli-ghpages --dir=dist/law-portfolio/browser
```

### Option B — Netlify

```bash
# Build the project
ng build --configuration production

# Option 1: Netlify CLI
npm install -g netlify-cli
netlify login
netlify deploy --dir=dist/law-portfolio/browser --prod

# Option 2: Netlify UI
# 1. Go to https://app.netlify.com
# 2. "Add new site" → "Import an existing project"
# 3. Connect GitHub repo
# 4. Build command:  ng build --configuration production
# 5. Publish directory: dist/law-portfolio/browser
# 6. Deploy!
```

Create `netlify.toml` in project root for SPA routing:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option C — Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Framework: Other
# - Build command: ng build --configuration production
# - Output directory: dist/law-portfolio/browser
```

Create `vercel.json` in project root:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## Design System

### Color Palette
| Token              | Value     | Usage                    |
|--------------------|-----------|--------------------------|
| `$color-navy`      | `#0a1628` | Primary background       |
| `$color-gold`      | `#c9a84c` | Accent, CTA, highlights  |
| `$color-gold-light`| `#e2c47a` | Gradient end, hover      |
| `$color-white`     | `#ffffff` | Text on dark backgrounds |
| `$color-off-white` | `#f8f6f1` | Alternating sections     |

### Typography
| Role     | Font                  | Weight     |
|----------|-----------------------|------------|
| Display  | Cormorant Garamond    | 300–700    |
| Body     | DM Sans               | 300–600    |

---

## Pages Overview

| Page     | Route      | Key Sections                                  |
|----------|------------|-----------------------------------------------|
| Home     | `/`        | Hero, Stats Bar, Services, Why Us, Testimonials, CTA |
| About    | `/about`   | Bio, Experience Timeline, Education, Skills   |
| Services | `/services`| Practice Area Cards (6), Process, CTA        |
| Contact  | `/contact` | Info Panel, Reactive Form, Success State      |

---

## License

This project is provided for educational and portfolio use.
