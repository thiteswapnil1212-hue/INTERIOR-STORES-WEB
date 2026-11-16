# Mauli Interior — Furnishing Store Website

Website for **Mauli Interior**, the family furnishing business in Moshi, Pune — products, past projects, an interactive 3D studio, and WhatsApp contact.

**Live:** https://mauliinterior-stores-web.vercel.app/

**Shop:** Shop no. 3, Gat no. 122, Rohidas Complex, Dhamanwasti, Moshi, Pune 411070

## What it does

- **Product catalog** — sofas and furnishing products with detail pages (`/products`)
- **Projects gallery** — completed interiors with photos (`/projects`, `/project`)
- **3D Studio** — interactive 3D sofa viewer (`/3d-studio`)
- **Services** — what the shop makes and fits (`/services`)
- **Picks** — curated "Shop our picks" affiliate products (`/picks`)
- **About & Contact** — business info and WhatsApp contact (`/about`, `/contact`)
- **SEO built in** — sitemap, robots, and per-page metadata
- **PWA** — installable manifest (`public/manifest.webmanifest`)

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Three.js (`@react-three/fiber` + `@react-three/drei`) · lenis smooth scroll · lucide-react

## Architecture

```mermaid
flowchart LR
    Visitor([Visitor]) --> App["Next.js App Router<br/>src/app"]
    App --> Pages["Pages<br/>home · products · projects<br/>3D studio · services · picks · contact"]
    Pages --> Comp["Components<br/>home · products · projects<br/>sofa · studio · three"]
    Comp --> Three["Three.js<br/>interactive 3D sofa viewer"]
    App --> Lib["src/lib<br/>affiliate · contact · motion"]
    App --> SEO["SEO<br/>sitemap · robots · metadata"]
    App --> Static["public/<br/>images · icons · PWA manifest"]
```

## Project structure

```text
src/app/            Pages (home, products, projects, 3d-studio, services, picks, about, contact)
src/components/     home, layout, motion, products, projects, seo, sofa, studio, three
src/lib/            affiliate, contact, motion
public/            images, icons, favicon, PWA manifest
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```
