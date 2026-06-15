# Hamza Awais — Graphic Designer Portfolio

A personal portfolio website built for **Muhammad Hamza Awais**, a Graphic Designer based in Kot Mithan, Rajanpur, Pakistan. Showcases two years of branding, poster design, social media graphics, and identity work across student societies, advocacy media, and international Fiverr clients.

Designed and developed by **Mobashra Saeed**.

---

## ✦ Features

- **Animated hero section** with kinetic typography, scrolling marquee, and a live "available for work" badge
- **Count-up statistics** that animate in as the user scrolls into view (78+ designs · 20+ students trained · 2 years · 4+ organizations)
- **Featured projects** layout on the home page with alternating left/right compositions for visual rhythm
- **Dedicated `/projects` archive page** with sticky filter pills — All / Branding / Cabinet Series / Menus / Events / Certificates
- **Responsive across mobile, tablet, and desktop** — tested down to 380px width
- **Dark theme** with ambient emerald-and-violet radial glows and gradient typography
- **Contact form** with mailto fallback and direct links to Fiverr, Instagram, email, and phone

## ✦ Tech Stack

- **[Next.js 16](https://nextjs.org/)** — App Router architecture
- **[React 19](https://react.dev/)** — client components for interactive sections
- **[Tailwind CSS v4](https://tailwindcss.com/)** — via PostCSS, with custom keyframe animations
- **JavaScript (JSX)** — no TypeScript overhead
- **Custom IntersectionObserver** — for the count-up stat animations (no external animation library)

## ✦ Project Structure

```
hamza-portfolio/
├── public/
│   └── images/              # 86 design assets across 9 categories
├── src/
│   └── app/
│       ├── components/
│       │   ├── Hero.jsx           # Landing section with portrait + stats
│       │   ├── Experience.jsx     # Timeline of roles + animated counters
│       │   ├── Portfolio.jsx      # 3 featured projects, home-page only
│       │   ├── Certificates.jsx   # Credentials grid
│       │   ├── Contact.jsx        # Form + social channels
│       │   ├── LogoShowcase.jsx
│       │   └── ProjectCategory.jsx
│       ├── projects/
│       │   └── page.jsx           # Full archive with category filters
│       ├── layout.jsx
│       ├── page.jsx               # Home
│       └── globals.css
├── package.json
└── next.config.js
```

## ✦ Run Locally

Requires Node.js 20+ and npm.

```bash
# Clone the repo
git clone https://github.com/Mobashra-Saeed/its_hamza.git
cd its_hamza

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## ✦ Build for Production

```bash
npm run build
npm run start
```

The site is fully statically rendered — both routes (`/` and `/projects`) prerender as static content, making it ideal for deployment on Vercel, Netlify, or any static host.

## ✦ Credits

- **Designer**: Muhammad Hamza Awais — [Instagram](https://www.instagram.com/hamzaawais03) · [Fiverr](https://www.fiverr.com/s/xX1Kjkq)
- **Developer**: Mobashra Saeed
- **Design assets**: All graphic work shown on the site is the original work of Muhammad Hamza Awais

## ✦ License

This repository is shared for portfolio purposes. All design assets in `public/images/` remain the intellectual property of Muhammad Hamza Awais and may not be reused or reproduced without permission.

---

*Built with care in Pakistan.*
