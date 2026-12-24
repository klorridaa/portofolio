<div align="center">

# Portofolio Fachri Ahsani

Portofolio pribadi Fachri Ahsani — dibangun dengan Astro v6, React, Tailwind CSS v4, shadcn/ui, dan MDX.

[![Astro](https://img.shields.io/badge/Astro-v6-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white)](https://ui.shadcn.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[**Live Demo**](https://klorridaa.cc.cd/) · [GitHub](https://github.com/klorridaa/portofolio)

</div>

## Fitur

- **Astro v6 (static output)** — HTML statis untuk konten utama, island React untuk interaktivitas.
- **Tailwind CSS v4 + shadcn/ui** — styling dan komponen UI.
- **Light/Dark mode** — mengikuti preferensi sistem dengan toggle manual.
- **Blog MDX** — konten blog dengan syntax highlighting.
- **SEO dasar** — metadata, Open Graph/Twitter card, canonical URL, sitemap, robots.txt.
- **Cloudflare Pages-ready** — build statis (`dist/`) dengan security headers via `public/_headers`.

## Stack

- [Astro](https://astro.build)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [pnpm](https://pnpm.io)

## Development

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Jalankan dev server (`localhost:4321`) |
| `pnpm build` | Build produksi ke `dist/` |
| `pnpm preview` | Preview hasil build lokal |

## Deployment (Cloudflare Pages)

Project ini dikonfigurasi untuk **static output** (`output: "static"`) dengan domain kanonik `https://klorridaa.cc.cd/`.

### Opsi A — Cloudflare Pages (Git integration)
- Framework preset: **Astro**
- Build command: `pnpm build`
- Build output directory: `dist`
- Node version: `22`

### Opsi B — GitHub Actions (workflow)
Workflow `.github/workflows/deploy.yml` melakukan build dan deploy ke Cloudflare Pages menggunakan Wrangler Action.

Siapkan GitHub Secrets berikut:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Pastikan nama project Cloudflare Pages sesuai (`portofolio`) atau sesuaikan command deploy di workflow.

## Struktur Proyek

```text
src/
├── components/       # Komponen UI/React islands
├── content/blog/     # Post blog (MDX)
├── data/             # Data profil & konfigurasi situs
├── layouts/          # Layout Astro
├── pages/            # Routing halaman
└── styles/           # Global CSS
public/               # Aset statis (gambar, favicon, robots, _headers)
```

## Lisensi

[MIT](LICENSE)
