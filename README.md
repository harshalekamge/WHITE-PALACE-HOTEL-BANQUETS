# White Palace Hotel & Banquets — Website

A luxury, elegant website for **White Palace Hotel & Banquets** in Weliweriya, Sri Lanka — banquet halls, fine dining and event services. *"Elegance, Luxury, and Unforgettable Moments."* Built by **One Billion Labs**.

- **Address:** 164/3 New Kandy Rd, Weliweriya 11063, Sri Lanka
- **Phone:** 0332 256 560 · 076 281 6560 · 077 441 2050
- **Hours:** Daily 7:00 AM – 10:30 PM
- **Facebook:** https://facebook.com/whitepalacehotel

---

## Table of contents

1. [Pages](#pages)
2. [Tech stack](#tech-stack)
3. [Project structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Run locally](#run-locally)
6. [Available scripts](#available-scripts)
7. [Editing content](#editing-content)
8. [Build and deploy](#build-and-deploy)
9. [Troubleshooting](#troubleshooting)

---

## Pages

| Route | Page | Content |
|---|---|---|
| `/#/` | Home | Hero, highlights, services overview, rating (4.0 from 176 reviews) |
| `/#/about` | About | The hotel's story |
| `/#/banquets` | Banquets | Elegant weddings, birthday parties, corporate functions |
| `/#/dining` | Dining | Restaurant, dine-in and takeaway |
| `/#/gallery` | Gallery | Photos of the halls, rooms and food |
| `/#/reviews` | Reviews | Guest testimonials |
| `/#/contact` | Contact | Address, phone numbers, hours, map |

The site uses `HashRouter`, so it works on any static host without server rewrites.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript 5.8 |
| Routing | React Router 7 (`HashRouter`) |
| Styling | Tailwind CSS (CDN, custom theme in `index.html`) |
| Fonts | Playfair Display (headings), Poppins (body) |
| Icons | Inline SVG icons in `constants.tsx` |
| Build tool | Vite 6 |

No backend and no API keys are needed.

## Project structure

```
WHITE-PALACE-HOTEL-BANQUETS/
├── index.html              # HTML shell, Tailwind CDN + theme, fonts
├── index.tsx               # React entry point
├── App.tsx                 # Router with Header and Footer
├── constants.tsx           # BUSINESS_INFO (name, address, phones, hours, rating) + SVG icons
├── types.ts
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── SectionHeading.tsx
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Banquets.tsx
│   ├── Dining.tsx
│   ├── Gallery.tsx
│   ├── Reviews.tsx
│   └── Contact.tsx
├── metadata.json
├── vite.config.ts          # Dev server on port 3000
├── tsconfig.json
└── package.json
```

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| [Node.js](https://nodejs.org) | 18 or newer (20 LTS recommended) | `node -v` |
| npm | comes with Node.js | `npm -v` |
| Git | any recent version | `git --version` |

Tailwind and fonts load from CDNs, so keep an internet connection while developing.

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/harshalekamge/WHITE-PALACE-HOTEL-BANQUETS.git
cd WHITE-PALACE-HOTEL-BANQUETS

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** (or `http://<your-computer-ip>:3000` from a phone on the same Wi-Fi).

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload on port 3000 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the build at http://localhost:4173 |

## Editing content

Most business details are in one place — `BUSINESS_INFO` in `constants.tsx`:

```ts
export const BUSINESS_INFO = {
  name: "White Palace Hotel & Banquets",
  tagline: "Elegance, Luxury, and Unforgettable Moments",
  address: "164/3 New Kandy Rd, Weliweriya 11063, Sri Lanka",
  phones: ["0332 256 560", "076 281 6560", "077 441 2050"],
  hours: "Daily: 7:00 AM – 10:30 PM",
  facebook: "https://facebook.com/whitepalacehotel",
  rating: 4.0,
  reviewCount: 176
};
```

| What | Where |
|---|---|
| Name, address, phones, hours, rating | `BUSINESS_INFO` in `constants.tsx` |
| Banquet packages | `pages/Banquets.tsx` |
| Menu / dining text | `pages/Dining.tsx` |
| Gallery images | `pages/Gallery.tsx` |
| Reviews | `pages/Reviews.tsx` |
| Colours and fonts | `tailwind.config` in `index.html` |

## Build and deploy

```bash
npm run build      # creates dist/
npm run preview    # test it at http://localhost:4173
```

Deploy `dist/` to any static host:

- **Vercel / Netlify:** framework preset **Vite**, build `npm run build`, output `dist`.
- **Firebase Hosting:**

  ```bash
  npm install -g firebase-tools
  firebase login
  firebase init hosting     # public directory: dist, single-page app: Yes
  npm run build && firebase deploy
  ```

## Troubleshooting

| Problem | Fix |
|---|---|
| Unstyled page | Tailwind CDN failed to load — check the internet connection |
| `Port 3000 is already in use` | `npm run dev -- --port 3001` |
| `npm install` errors | Use Node.js 18+; delete `node_modules` and `package-lock.json` and reinstall |

---

Website by One Billion Labs · © White Palace Hotel & Banquets
