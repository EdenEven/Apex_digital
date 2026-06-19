# ApexDigital — Agency Website

A production-ready marketing website for an AI-powered digital marketing agency. Built with React + Vite. No backend required to run the demo; the contact form is wired for easy connection to a real lead pipeline (see [Connecting the contact form](#connecting-the-contact-form)).

**Live areas:** Hero · Services · Case Studies · About · Testimonials · Blog · Contact

![Hero](assets/screenshots/hero.png)

Full screen-by-screen walkthrough, including the mobile nav: [`docs/DEMO.md`](docs/DEMO.md).

---

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

The build output lands in `dist/` — that folder is what you deploy.

---

## Project structure

```
apexdigital-website/
├── index.html          entry HTML, page title + meta description
├── package.json         dependencies and scripts
├── vite.config.js       build tool config
├── src/
│   ├── main.jsx          React mount point
│   ├── App.jsx           the entire site: every section lives here
│   └── index.css         fonts, reset, focus states, reduced-motion rule
├── docs/
│   └── DEPLOY.md          step-by-step deploy guide (Vercel, Netlify, GitHub Pages)
└── assets/
    └── screenshots/       reference images for this README
```

Everything is one component file (`App.jsx`) on purpose — at this size, splitting into a dozen tiny files costs more in navigation than it saves in organization. If this grows past ~3 more sections, split `Hero`, `Services`, `CaseStudies`, etc. into their own files under `src/sections/`.

---

## What's actually in the site

| Section | What it does |
|---|---|
| **Hero** | Animated canvas "signal grid" background with a scanning sweep line; counting stat animation (ROAS / CPA / revenue) |
| **Services** | 6-card grid, each with an icon, description, and a proof stat |
| **Case Studies** | Tabbed interface — click a client name to swap challenge/result/metrics |
| **About** | Mission statement + 4 operating pillars |
| **Testimonials** | Rotating quote carousel with dot navigation |
| **Blog** | 3 preview cards (placeholder content — swap in real posts when ready) |
| **Contact** | Lead form with name/email/company + goal and budget dropdowns, client-side validation, success state |

No external UI libraries. No CSS framework. Every style is either inline (component-scoped) or in `src/index.css` (global resets only). This keeps the bundle small and the whole site portable — you can hand `App.jsx` to anyone with React and it just works.

---

## Connecting the contact form

Right now, submitting the form just flips to a success message — nothing is sent anywhere. To make it real, open `src/App.jsx`, find the `Contact` component, and replace the `handleSubmit` function:

```js
const handleSubmit = async () => {
  if (!form.name || !form.email) return;
  await fetch("YOUR_ENDPOINT_HERE", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  setSubmitted(true);
};
```

Good options for `YOUR_ENDPOINT_HERE`:
- A Formspree or Basin endpoint (zero backend code, free tier available)
- A Supabase table insert (fits the stack already used on A1 Homestead Hub)
- A serverless function on Vercel (`/api/contact.js`) that forwards to email or a CRM

---

## Customizing

All copy, stats, and brand colors are defined as data at the top of `src/App.jsx`:

- `COLORS` — the full palette (navy, cobalt, bone, etc.)
- `SERVICES`, `CASE_STUDIES`, `TESTIMONIALS`, `BLOG_POSTS` — content arrays, edit these directly to swap in real clients and copy
- `NAV_LINKS` — site navigation labels

Swap the agency name by replacing `ApexDigital` (search the file — it appears in the `Nav` and `Footer` components).

---

## Deployment

See [`docs/DEPLOY.md`](docs/DEPLOY.md) for step-by-step instructions for Vercel, Netlify, and GitHub Pages.

---

## License

MIT — see [`LICENSE`](LICENSE). Use it, fork it, sell it.
