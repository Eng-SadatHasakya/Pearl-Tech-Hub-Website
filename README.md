<div align="center">
<img src="docs/assets/banner.svg" alt="Pearl Tech Hub — the company website, engineered in Kampala" width="100%">
<br>

[![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threedotjs&logoColor=white)](https://threejs.org)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-0AE448?logo=greensock&logoColor=white)](https://gsap.com)
[![PHP](https://img.shields.io/badge/PHP-form%20endpoint-777BB4?logo=php&logoColor=white)](public/api/contact.php)
[![Cloudflare](https://img.shields.io/badge/Cloudflare-Turnstile-F38020?logo=cloudflare&logoColor=white)](https://www.cloudflare.com/products/turnstile/)

[![Launch checklist](https://img.shields.io/badge/launch-12--point%20checklist-ffad5c)](#launch-standard)
[![Privacy](https://img.shields.io/badge/privacy-consent%20first-5fe6de)](#security-model)
[![3D](https://img.shields.io/badge/3D-loads%20after%20first%20paint-b26bff)](#architecture)
[![License](https://img.shields.io/badge/license-proprietary-lightgrey)](#license)

**[Live site](https://www.pearltechhub.com)** · **[Quick start](#quick-start)** · **[What's inside](#whats-inside)** · **[Architecture](#architecture)** · **[Security model](#security-model)** · **[Launch standard](#launch-standard)**
</div>

---

# Pearl Tech Hub website

The company website of Pearl Tech Hub, live at **[www.pearltechhub.com](https://www.pearltechhub.com)**. It presents
the company's **software and AI services**, its **products** (Pearl Schools, the Pearl Virtual Lab, Robotics Explorer,
Pearl Verify), the **Pearl Academy** (seven professional programmes and children's coding and robotics), case studies
and insights. It replaced a WordPress site in December 2026: **56 static pages**, no database, no plugins.

```text
content in src/data/*.ts -> Astro builds static pages -> uploaded over FTPS -> served by Apache, forms by one PHP file
```

> **Every page is plain HTML first.**
> Text is readable before any script runs; motion, 3D and translation are layered on top and switched off for
> reduced-motion visitors, slow connections and browsers without WebGL.

<div align="center"><img src="docs/assets/home.jpg" alt="The home page: a tracked live feed telling Learn, Build, Show, Run, with a 3D camera drone" width="88%"></div>

---

## Why a coded site

| Without it (the old WordPress theme) | With this code base |
| --- | --- |
| Theme demo text and sample claims | Every fact comes from `src/data/*.ts`, nothing invented |
| Plugins to update, a database to defend | Static files; the only server code is one form endpoint |
| Generic template look | A dark, motion-led design built for a tech company |
| Slow pages full of builder markup | Inlined CSS, 3D loaded only after the first paint |
| Contact form spam | Cloudflare Turnstile checked on the server, plus a honeypot |

## Who uses it

| Visitor | Lands on | Can do |
| --- | --- | --- |
| `client` | Home, Services, Work | Read case studies, see live systems' status, start a project |
| `learner` / `parent` | Academy, Learn online | Compare programmes and children's tracks, enrol |
| `school` | Solutions, For schools | Explore Pearl Schools and the Virtual Lab, request a demo |
| `staff` | App launcher | Jump to Pearl Schools, the staff portal and other Pearl apps |

---

## What's inside

| Area | What you get |
| --- | --- |
| **Home hero** | A "live feed" story in four chapters (Learn, Build, Show, Run) with real footage and facts, and a 3D camera drone drawn in code (`src/scripts/drone3d.ts`) that aims its gimbal at the feed |
| **Navigation** | Glass header, mega menus with a picture per item, Google-style app launcher, search over every page |
| **Promotions** | A Microsoft-style announcement ribbon and paced pop-up cards from `src/data/promos.ts` (dates, drafts) |
| **Languages** | English plus Chinese, Korean, Japanese, Arabic and French through Google Translate, loaded only when chosen; product names stay in English |
| **Themes** | Dark by default, light theme with its own logo, remembered per visitor |
| **Academy** | Programme pages with modules, outcomes, tools and projects, generated from data |
| **Services** | One landing page per service, titled "&lt;Service&gt; in Kampala, Uganda", with Service schema |
| **Lab Planner** | `/services/computer-labs/planner/`: schools design a computer lab (3D lab where every part can be clicked for what it is, its specs and why it is there; floor plan to scale; network) and send it for a quotation. A separate app, opened in its own tab; `tools/planner.py` copies in its public build, which carries no prices |
| **Contact** | Validated form, Turnstile, enquiries stored outside the web root and emailed (Brevo or PHP mail) |
| **SEO** | Sitemap, robots.txt, canonical URLs, Open Graph, Organization + ProfessionalService JSON-LD, redirects from every old WordPress address |

---

## Built for Uganda

| Detail | How it is handled |
| --- | --- |
| Location | Kampala address, opening hours and area served in structured data, matching the Google Business Profile |
| Data protection | Privacy policy with a section on children's personal data (Data Protection and Privacy Act 2019, s.8) |
| Connections | Videos load only when played; on phones the hero is just the feed (no 3D); save-data mode skips 3D |
| Contact | Phone, WhatsApp and email everywhere; forms work without third-party trackers |
| Schools | Children's programmes from age 4, school partnerships and the Virtual Lab |

---

## Quick start

**Requirements:** Node.js 22 or newer, npm. Python 3 with Playwright only for the browser checks.

```bash
# 1. install
npm install
# 2. develop with hot reload on http://localhost:4321
npm run dev
# 3. type-check and build the static site into dist/
npm run build
# 4. serve the build
npm run preview
```

> [!NOTE]
> Photos, videos and logos (`public/media/`) are not in this public repository: many show learners, including
> children. Pages build without them; images simply do not load. Add your own files at the same paths to see them.

<details><summary><b>Configuration (.env, all optional)</b></summary>

| Variable | Effect when set |
| --- | --- |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Adds the Google Search Console meta tag (not needed with DNS verification) |
| `PUBLIC_BING_SITE_VERIFICATION` | Adds the `msvalidate.01` meta tag |
| `PUBLIC_CLARITY_ID` | Turns on Microsoft Clarity, loaded only after the visitor taps Accept |
| `PUBLIC_PREVIEW=1` | Preview build: every page gets `noindex, nofollow` |

The contact form reads `public/api/.contact-config.php` on the server only (Turnstile secret, recipient, optional Brevo
key); a template is in `docs/contact-config.sample.txt`. It is ignored by git.
</details>

<details><summary><b>Checks</b></summary>

```bash
npx astro check                          # types (also part of npm run build)
python tools/check.py                    # every page at phone and desktop size in Chrome:
                                         # JS errors, console errors, 404s, empty pages, "NaN"/"undefined" on screen
python tools/check.py https://<a copy>   # the same against a deployed copy
```
</details>

---

## Architecture

```text
src/
  data/          all content: site details, menus, services, programmes, products, work, posts, promos, apps, languages
  pages/         routes; [slug].astro pages are generated from data (services, programmes, products, work, insights)
  layouts/       Base.astro: head, SEO, structured data, cookie note, search, scroll dial
  components/    Header (ribbon, mega menus, launcher, languages), Footer, PromoPop, PageHero, ...
  scripts/       ui.ts (menus, search, promos, translation, consent), motion.ts (Lenis + GSAP scenes, hero story),
                 aura.ts (WebGL gradient), drone3d.ts + droneLayout.ts (hero drone), robot3d.ts, portal.ts
  styles/        global.css: design tokens, dark and light themes
public/
  api/           contact.php (+ .htaccess allowing only that file)
  fonts/         self-hosted Unbounded, Inter Tight, Instrument Serif, JetBrains Mono (OFL)
  .htaccess      https + www, caching, security headers, redirects from the old WordPress addresses
tools/           check.py (browser checks), shot.py, media.py, drone-still.py (renders the drone's still picture), planner.py (copies in the Lab Planner)
docs/            LAUNCH.md (launch checklist), CONTENT.md (how to edit content)
```

| Layer | Choice |
| --- | --- |
| Site generator | Astro 7, static output, view transitions (ClientRouter) |
| Language | TypeScript 6 (strict), plain CSS with custom properties |
| Motion | GSAP 3 ScrollTrigger, Lenis smooth scrolling |
| 3D | Three.js 0.187: WebGL background, hero drone and robot scenes in their own lazy chunks |
| Forms | One PHP endpoint, Cloudflare Turnstile, Brevo API or PHP mail |
| Hosting | Apache on cPanel, uploaded over verified FTPS |

---

## Security model

> [!IMPORTANT]
> No secret is ever in the repository or the browser. The Turnstile secret and mail settings live in a PHP file
> that exists only on the server and is blocked from the web.

- **Static by design:** no database, no admin panel, no plugins; the attack surface is one form endpoint.
- **Form endpoint:** Turnstile token verified server side against the allowed hostnames, honeypot field,
  length and email validation, JSON replies only.
- **Enquiries** are stored as JSON lines in a folder outside the web root.
- **Consent first:** analytics (Microsoft Clarity) load only after Accept; no advertising trackers; translation loads
  only when a visitor picks a language.
- **Headers:** HTTPS and www enforced, HSTS, `Permissions-Policy`, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`; `/api/` and dot-files denied.

---

## Deployment

The build in `dist/` is uploaded to Apache over FTPS by a private script that backs up anything it overwrites and
deletes nothing. A preview build (`PUBLIC_PREVIEW=1`, robots disallowed) goes to a subdomain first for sign-off.

```bash
npm run build                 # must pass
python tools/check.py         # must report "no problems found"
# upload dist/ (assets first, pages last), then check pages, the form and redirects on the live domain
```

Production checklist: build passes, page check passes, contact form sends with Turnstile, old addresses redirect,
sitemap submitted to Google Search Console and Bing.

## Launch standard

Every website Pearl Tech Hub launches meets the checklist in [docs/LAUNCH.md](docs/LAUNCH.md): Google Search Console,
Bing Webmaster Tools, robots.txt and sitemap.xml, Microsoft Clarity with consent, Google Business Profile, a landing
page per service, PageSpeed Insights, reviews, a privacy policy covering children's data, a cookie banner and Cloudflare.

---

## Documentation

| Document | What it covers |
| --- | --- |
| [docs/LAUNCH.md](docs/LAUNCH.md) | The launch checklist, its status for this site and how to finish each item |
| [docs/CONTENT.md](docs/CONTENT.md) | Which data file to edit for each kind of change |
| [docs/contact-config.sample.txt](docs/contact-config.sample.txt) | Template for the server-only form settings |

## Known gaps

Honest list of what is not done yet:

- Mobile Lighthouse performance is about 45–50 (desktop is fine): the motion scenes and split headlines cost time on
  slow phones. A lighter motion set for phones is planned.
- Microsoft Clarity, Bing Webmaster Tools, the Google Business Profile link and review links are wired in but not
  switched on yet.
- DNS is not on Cloudflare yet (only Turnstile is).
- Discount and holiday-camp promotions are drafts until real prices and dates are set.
- No automated unit tests; quality is checked by type checking and the browser page check.

## License

Proprietary. Copyright © 2026 Pearl Tech Hub. All rights reserved. The code is public to read; it may not be copied,
reused or redistributed without written permission.

<div align="center">

**Built in Uganda by [Pearl Tech Hub](https://www.pearltechhub.com)**

</div>
