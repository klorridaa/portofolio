# Portofolio Fachri Ahsani

Portofolio pribadi Fachri Ahsani — cyber security, CTF, dan web. Dibangun dengan Astro statis, tanpa framework UI dan tanpa JavaScript runtime.

[**Live**](https://klorridaa.cc.cd/) · [GitHub](https://github.com/klorridaa/portofolio)

## Fitur

- **Astro statis** — HTML + satu berkas CSS, nol JavaScript runtime.
- **Blog MDX** — konten blog dengan syntax highlighting Shiki saat build.
- **Ringan** — dua font self-hosted (Bricolage Grotesque, JetBrains Mono), gambar dikompres, gambar non-hero lazy load.
- **SEO** — metadata, Open Graph/Twitter card, canonical URL, JSON-LD, sitemap, robots.txt.
- **Cloudflare Pages** — build statis (`dist/`) dengan security headers via `public/_headers`.

## Stack

- [Astro](https://astro.build)
- [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/)
- [pnpm](https://pnpm.io)

## Development

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Jalankan dev server (`localhost:4321`) |
| `pnpm build` | Build produksi ke `dist/` |
| `pnpm preview` | Preview hasil build lokal |
| `pnpm check` | Cek tipe dan file Astro |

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
├── components/       # Komponen Astro bersama (header, footer, daftar blog)
├── content/blog/     # Post blog (MDX)
├── data/             # Data profil & konfigurasi situs
├── layouts/          # Layout Astro
├── lib/              # Util blog dan markdown sebaris
├── pages/            # Routing halaman
└── styles/           # Global CSS
public/               # Aset statis (gambar, font, favicon, robots, _headers)
```

## Lisensi

[MIT](LICENSE)
