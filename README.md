# Pinnacle Roofing Manchester — Next.js 14 Website

A production-ready roofing company website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — utility-first styling with custom design tokens
- **Framer Motion** — scroll-triggered animations, page transitions, parallax
- **React Icons** — icon library
- **React CountUp** — animated number counters
- **React Intersection Observer** — scroll detection

## Quick Start

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services |
| `/gallery` | Gallery (Before/After) |
| `/about` | About |
| `/free-inspection` | Free Roof Inspection |
| `/emergency` | Emergency Roof Repair |
| `/contact` | Contact |

## Design System

| Token | Value |
|-------|-------|
| Primary (Slate Grey) | `#4A5568` |
| Secondary (Brick Red) | `#8B2635` |
| Accent (Warm White) | `#F7F5F0` |
| Dark Background | `#1C1C1C` |
| Highlight (Deep Rust) | `#C0392B` |
| Trust Gold | `#D4A843` |

## Customisation

1. **Business name**: Search-replace `Pinnacle Roofing` across all files
2. **City**: Replace `Manchester` with your city
3. **Phone**: Replace `0161 123 4567` and `01611234567`
4. **Email**: Replace `info@pinnacleroofingmanchester.co.uk`
5. **Address**: Update in `app/layout.tsx` (JSON-LD schema) and `components/Footer.tsx`

## Production Build

```bash
npm run build
npm start
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values.
