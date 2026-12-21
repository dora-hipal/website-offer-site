# Website Offer Site — Adam & Mask

One-page offer site: **one-page website live in 48 hours, $49 intro
then $99, free homepage mockup first, pay only if you love it,
UPI / PayPal.** Proof: Waytopick (https://waytopick-site.vercel.app).
Bundle card: podcast clips + website (no published bundle price).
CTA: mailto doralui9495@gmail.com. No fake testimonials/clients.

- Copy: Mask — `~/workspace/adam-mask/tasks/website-offer.md` §7
- Design: Pixel — `~/workspace/adam-mask/tasks/website-offer-design.md`
- Stack: Next.js 15 / React 19 / TypeScript / Bun (same as Waytopick)
- **Status: LIVE 21 Dec 2026 at https://website-offer-site.vercel.app
  (repo github.com/dora-hipal/website-offer-site, Vercel auto-deploy
  from main). A&M favicon/app icon added 21 Dec 2026
  (`app/icon.svg` + `app/apple-icon.png`). No secret env vars needed;
  optional public `NEXT_PUBLIC_SITE_URL` only overrides the canonical
  origin when a custom domain is connected.**

## Preview locally

```bash
cd ~/workspace/website-offer-site
bun install      # first time only
bun run dev      # then open http://localhost:3000
```

Production check:

```bash
cd ~/workspace/website-offer-site
bun run build
bun run start    # then open http://localhost:3000
```

Check on a phone-width window first (mobile-first), and flip your
OS/browser to dark mode — the page follows `prefers-color-scheme`,
no toggle.

## Open items needing Hipal's decision

1. **Public brand name** — "Adam & Mask" is a placeholder in every
   [BRAND] slot. Change `BRAND` in `lib/site.ts` and the whole page
   (title, header, footer, OG card) follows.
2. **Domain / hosting** — not chosen. Page copy uses Mask's wording
   (connect their domain if owned, otherwise a clean live link).
   Set `NEXT_PUBLIC_SITE_URL` at deploy time for canonical/OG/sitemap.
3. **Mockup turnaround** — not stated on the page (Mask's internal
   target is 24–48h from intake). Add it only if we can keep it.
4. **Free-mockup weekly cap** — internal, not on the page.

Already answered by Mask's doc and used as written: 48-hour clock
starts at approval + payment + final content; small fixes right
after launch are on us, bigger changes quoted upfront; email
capture included if the client wants it; full $49 after mockup
approval (UPI/PayPal).

## Structure

- `app/page.tsx` — the whole one-pager (hero, proof, what you get,
  WhatsApp/call/directions/hours cards, process, pricing + bundle,
  fit/not-fit, FAQ, final CTA)
- `app/globals.css` — Waytopick design tokens (pruned) + components
- `lib/site.ts` — brand, email, prices, mailto templates (one place)
- `components/icons.tsx` — hand-drawn inline SVG icons
- `components/StickyBar.tsx` — mobile sticky CTA (hides at final CTA)
