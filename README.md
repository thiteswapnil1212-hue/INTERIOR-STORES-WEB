# Mauli Interior — Furnishing Store Website

Website for **Mauli Interior**, the family furnishing business in Moshi, Pune — products, past projects, an interactive 3D studio, and WhatsApp contact.

**Live:** https://mauliinterior-stores-web.vercel.app/

**Shop:** Shop no. 3, Gat no. 122, Rohidas Complex, Dhamanwasti, Moshi, Pune 411070
**Workshop:** Godown Chowk, Alankapuram Road, Bhosari, Pune
**Phone:** +91 99212 60926 · +91 82088 11046
**Since 2009** — serving Pune, Pimpri-Chinchwad, Bhosari & Moshi

## What it looks like

![Home hero — burgundy curtains, "Interiors made for your home"](public/images/home/hero.jpg)

![Featured sofa](public/images/home/featured-sofa.jpg)

![Featured curtains](public/images/home/featured-curtains.jpg)

## What it does

- **Product catalog** — sofas and furnishing products with detail pages (`/products`)
- **Projects gallery** — completed interiors with photos (`/projects`, `/project`)
- **3D Studio** — interactive 3D furniture configurator (`/3d-studio`)
- **Services** — what the shop makes and fits (`/services`)
- **Picks** — curated "Shop our picks" affiliate products (`/picks`)
- **About & Contact** — business info and WhatsApp contact (`/about`, `/contact`)
- **SEO built in** — sitemap, robots, per-page metadata, canonical URLs, Open Graph, JSON-LD breadcrumbs
- **PWA** — installable manifest (`public/manifest.webmanifest`)

## How a customer uses it

1. **Browse** products and past projects.
2. **Design** in the 3D Studio — pick a furniture type, a size, and a fabric.
3. **Send the design on WhatsApp** — the chosen type, size and fabric go as a prefilled message to the shop.
4. **Get a quote, then a home visit** — everything is made to measure in the Bhosari workshop and fitted at home.

There is no cart, checkout or online payment — quotes and orders happen on WhatsApp, on the phone, or at the shop.

## 3D Studio

The configurator (`/3d-studio`, Three.js) lets a visitor design before they enquire:

- **Furniture type** — Sofa, Bed, Curtains, Wall Panel
- **Configuration** — 2 Seater, 3 Seater, L-Shape, Custom Size (typical 3-seater: 6.5 ft wide × 3 ft deep)
- **Fabric colour** — 12 swatches: Beige, Stone, Ivory, Greige, Charcoal, Olive, Sage, Dusty Blue, Terracotta, Mustard, Blush, Forest
- **Preview** — drag to rotate, scroll to zoom
- **Send design on WhatsApp** — one tap sends the design summary as a prefilled WhatsApp message

## Product range

Five ranges, made to measure in the Bhosari workshop:

- Custom Sofas · Curtains · Beds & Mattresses · Wall & Bed Panels · Cushions

**Shop our picks** (`/picks`) — 12 Amazon.in affiliate recommendations for furnishing care and accessories (cushion inserts, curtain rods, upholstery cleaner, throw blankets, fabric shaver, sofa organizer, mattress protector, furniture sliders, adhesive wall hooks, fabric storage boxes, door draft stopper, bedside caddy).

## How it works (data flow)

```mermaid
flowchart LR
    Visitor([Visitor]) --> Pages["Next.js App Router<br/>src/app — pages"]
    Pages --> Comp["React components<br/>home · products · projects<br/>sofa · studio · three"]
    Comp --> Viewer["Three.js viewer<br/>@react-three/fiber + drei<br/>drag rotate · scroll zoom"]
    Comp --> WA["WhatsApp<br/>wa.me prefilled message<br/>design + enquiry"]
    Comp --> SEO["SEO<br/>sitemap · robots · metadata<br/>canonical · OG · JSON-LD"]
    Pages --> Static["public/images<br/>real product photos"]
    Comp --> Contact["src/lib/contact.ts<br/>single source of truth<br/>phones + WhatsApp number"]
```

There is **no backend and no database** — all content (products, projects, picks) lives in the code, and every page, the navbar, the footer, the 3D studio and the structured data read the contact details from `src/lib/contact.ts`.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.3.1 (App Router) · React 19.2.8 · TypeScript 7 |
| Styling | Tailwind CSS v4 · lenis smooth scroll · lucide-react |
| 3D | Three.js 0.185.1 · `@react-three/fiber` 9.7.0 · `@react-three/drei` 10.7.8 |
| Contact | WhatsApp (`wa.me`) — no form backend |
| SEO / PWA | sitemap · robots · per-page metadata · JSON-LD · installable manifest |

## Project structure

```text
src/app/            Pages (home, products, projects, project, 3d-studio, services, picks, about, contact)
src/components/     home, layout, motion, products, projects, seo, sofa, studio, three
src/lib/            affiliate (picks), contact (phones + WhatsApp), motion
public/            images (home, products, project, services, sofas, seo), icons, favicon, PWA manifest
```

## Honest limits

- No cart, checkout or online payment — the site takes enquiries, not orders.
- No backend, database or admin panel — content changes mean code changes.
- No test suite — `npm run lint` only.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```
