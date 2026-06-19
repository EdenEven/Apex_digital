# Deploying ApexDigital

Three paths, all free at this scale. Pick whichever matches your existing accounts.

---

## Option A — Vercel (recommended; matches the A1 Homestead Hub stack)

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite. Leave the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a live URL in under a minute.
5. To attach a custom domain, go to the project's **Settings → Domains** and add it. Point your domain's DNS at Vercel per their on-screen instructions.

Every push to your main branch auto-redeploys.

---

## Option B — Netlify

1. Push this repo to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Connect the repo. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. Same auto-redeploy behavior as Vercel.

---

## Option C — GitHub Pages (no extra account needed)

1. Install the GitHub Pages deploy helper:
   ```bash
   npm install --save-dev gh-pages
   ```
2. Add to `package.json` scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
3. In `vite.config.js`, add a `base` field matching your repo name:
   ```js
   export default defineConfig({
     plugins: [react()],
     base: "/apexdigital-website/",
   });
   ```
4. Run:
   ```bash
   npm run deploy
   ```
5. In the repo's GitHub Settings → Pages, set the source to the `gh-pages` branch.

This option is the most manual of the three but requires zero third-party signups.

---

## Environment variables

This site has none by default — there's no API key or backend secret baked in. If you wire up the contact form to a service that needs a key (Formspree, Supabase, etc.), add it as an environment variable in your host's dashboard, never hardcoded in `App.jsx`.

---

## Pre-launch checklist

- [ ] Replace placeholder copy (`SERVICES`, `CASE_STUDIES`, `TESTIMONIALS`, `BLOG_POSTS` arrays in `src/App.jsx`) with real content
- [ ] Connect the contact form to a real endpoint (see README)
- [ ] Update `index.html` meta description and title for SEO
- [ ] Add a real favicon if the placeholder SVG isn't enough
- [ ] Test on mobile width (the layout is responsive, but always check real content lengths)
- [ ] Set up a custom domain
