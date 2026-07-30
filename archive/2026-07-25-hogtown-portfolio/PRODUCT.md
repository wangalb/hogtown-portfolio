# PRODUCT.md — Hogtown Portfolio

## Product

Personal portfolio site for a Toronto-based freelance motion designer ("Hogtown" is Toronto's nickname). Its job is to win commissions: show the work, make the designer memorable, and make it easy to get in touch. The site is the designer's storefront — currently scaffolding only (React 18 + Vite + TypeScript, no real pages yet).

- Designer's name / studio name: TBD (ask user)
- Reel and project assets: TBD (user must provide real work; no placeholder claims about clients or awards)

## Audience

Primary: **direct clients** — brands and startups commissioning motion work directly, often without an agency intermediary. They may not speak motion-design jargon; they need to quickly see quality, understand what the designer can do for them, and feel confident reaching out.

Secondary (unranked): agencies, recruiters, peers — served incidentally, not designed for.

## Platform

- Web only. React 18 + Vite + TypeScript, no router or styling library yet.
- Responsive: desktop-first showcase, but direct clients frequently arrive on mobile from links/DMs — mobile must be first-class.
- Video-heavy by nature (motion work); performance budgets and lazy loading matter.

## Tone & Personality

**Playful & warm.** Approachable and personality-driven — the designer should feel like someone you'd enjoy working with. Friendly, human copy over industry-speak. Playfulness expressed with craft, not chaos: motion and delight in service of warmth, never at the cost of clarity for a non-designer client. Toronto identity ("Hogtown") can be leaned into as personality.

## Constraints

- **Brand: greenfield.** No existing colors, fonts, or logo — visual identity is free to define (record it in DESIGN.md when created).
- Accessibility: no formal mandate stated; treat WCAG 2.1 AA as the working floor. Motion-heavy site must respect `prefers-reduced-motion`.
- Legal: none stated. Do not fabricate client names, testimonials, or metrics — all case-study content comes from the user.
- Contact path is the conversion goal; keep it frictionless (no login, no long forms).

## Vocabulary

- "Hogtown" — Toronto; doubles as the site/working name.
- "Reel" — the designer's showreel video, the canonical proof-of-work artifact in motion design.
- "Direct clients" — brands/startups hiring without an agency in between.
