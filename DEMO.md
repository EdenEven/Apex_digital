# Demo Walkthrough

A guided tour of the site, screen by screen. Screenshots are in [`assets/screenshots/`](../assets/screenshots/).

---

## 1. Hero

![Hero](../assets/screenshots/hero.png)

The signal-grid background is a live HTML canvas, not a static image — a vertical sweep line scans left to right continuously, lighting up grid intersections as it passes. The three stats below the fold (ROAS lift, CPA reduction, revenue added) count up from zero on page load.

**Why this opening:** the brief asked for a site that "showcases expertise" in AI-powered systems. Rather than describing intelligence, the hero performs it — the page itself behaves like a live dashboard before a single word is read.

---

## 2. Services

![Services](../assets/screenshots/services.png)

Six cards, each pairing a capability with a single proof stat. Hovering a card lightens its background — small, not flashy, enough to confirm the grid is interactive.

---

## 3. Case Studies

![Case Studies](../assets/screenshots/case-studies.png)

Click a client name to swap the entire panel — challenge, approach, and three metric cards — without leaving the section. Three placeholder clients are included (RetailCore, NexaHealth, Apex Logistics); replace with real client names and numbers before launch.

---

## 4. Contact

![Contact](../assets/screenshots/contact.png)

The form asks for name, email, company, growth goal, and budget range. The goal and budget dropdowns aren't decorative — they're there so an inbound lead arrives pre-qualified instead of generic. Submitting (with name + email filled) flips to a confirmation state.

---

## 5. Mobile — collapsed

![Mobile hero](../assets/screenshots/mobile-hero.png)

Below 820px width, the desktop nav links are replaced by a hamburger icon. Everything else reflows to single-column.

---

## 6. Mobile — menu open

![Mobile menu](../assets/screenshots/mobile-menu-open.png)

Tapping the hamburger slides down a full-width menu with all nav links and the primary CTA. The icon animates into an X. Tapping any link closes the menu and scrolls to that section.

---

## Running the demo yourself

```bash
npm install
npm run dev
```

Then resize your browser window below 820px to see the mobile nav kick in live.
