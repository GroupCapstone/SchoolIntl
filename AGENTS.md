# SNP International School Website — Agent Rules

> **GroupCapstone/SchoolIntl** (https://github.com/GroupCapstone/SchoolIntl), live https://snpis.eu.cc. Branch `main` is the only branch, repo default, site/CI branch. `docs` branch deleted 2026-12-31 after no-lost-data check. Ruleset `main protection` active: CI `build` required before merge, deletions restricted, force pushes blocked.

## Read first, before any edit

1. Read `docs/design/SNP-PRIMARY-DESIGN-SKILL.md` first. It is the single governing primary-use design skill: 12-token color, logo, font, button, connected button group/shape morphing, style components, always image demo.
2. Read this `AGENTS.md` second.
3. Read `DESIGN-SKILL.md` in this repo third.
4. Read supporting libraries only for detail: `docs/design/SNP-COLOR-DESIGN-SYSTEM.md`, `docs/design/SNP-CONNECTED-BUTTON-LIBRARY.md`, `docs/design/SNP-FONT-TYPE-LIBRARY.md`. If a supporting file conflicts with the primary skill, primary skill wins.
5. Check branch rule, how repos connect, handoffs, and shared work rules before editing. Never edit first and read later.
6. Fetch/check latest remote work first. The owner also commits from his IDE. Never overwrite his newer work.

## Brand direction

Trusted school green, logo blue for technology. Confident for parent, student, and family. Education, quality, safe, technology.

## Logo hard rule

- Never add any element to the logo anywhere: header, footer, homepage, favicon.
- No ring, border, outline, double ring, glow, circle frame, white circle background, shadow, padding frame, or decorative element.
- Never remove the logo. Never recolor or redraw the logo.
- Only the words `SINCE 2013` use Sky Blue `#0284C7` in the header. `SNP`, `International School`, and `Cambodia` stay black/Ink.
- In the footer, `SINCE 2013` is white only for contrast on Sky Blue.
- Logo left of brand name, grouped in center. PC three lines: SNP / International School / Cambodia SINCE 2013. Mobile: logo plus SNP only.
- Favicon: transparent PNG, logo only.

## Governing color: 12 tokens only

Confirmed 2026-12-31, "i love that term". The earlier 26-token list is retired. Removed colors must not return as UI tokens.

| # | Token | Hex | Role |
|---:|---|---|---|
| 1 | Deep Green | #0C3D23 | Dark brand base: hero band, dark CTA, pressed primary |
| 2 | Primary Green | #14663A | Primary action: primary button, submit, selected chip |
| 3 | Active Green | #147A08 | Active state: active menu/tab text, success |
| 4 | Leaf Soft | #E3F4E8 | Soft green fill: soft section, hover, success fill |
| 5 | Sky Blue | #0284C7 | Technology/admissions: SINCE 2013, link, focus, footer |
| 6 | Sky Soft | #EAF3FF | Soft blue fill: info section, tech card tint |
| 7 | Gold | #F2B705 | Achievement only, Ink text, maximum 2% |
| 8 | Error Red | #C62828 | Error/urgent only |
| 9 | Ink | #14201A | Main text, heading, label, icon |
| 10 | Muted | #4A5750 | Secondary text, caption, helper |
| 11 | Background | #F6F8F6 | Page background, disabled fill |
| 12 | Borderline | #D5DDD8 | One gray only: card border, divider, input border, chip border |

White `#FFFFFF` is surface/header/card/input fill, not counted as a token.

```css
:root{
  --snp-deep:#0C3D23; --snp-primary:#14663A; --snp-active:#147A08;
  --snp-leaf-soft:#E3F4E8; --snp-sky:#0284C7; --snp-sky-soft:#EAF3FF;
  --snp-gold:#F2B705; --snp-error:#C62828; --snp-ink:#14201A;
  --snp-muted:#4A5750; --snp-bg:#F6F8F6; --snp-border:#D5DDD8;
  --shape-lg:16px; --shape-xl:28px; --shape-xl-inc:32px; --shape-full:9999px;
}
```

## Color role scheme by component

- **Primary action:** Primary Green button, white bold text. Hover/pressed Deep Green. One primary button per panel.
- **Active:** Active Green bold text only. No pill, no underline, no chip for active menu.
- **Info/technology:** Sky Blue link, focus outline, footer, admissions emphasis. Sky Soft info fill.
- **Achievement:** Gold badge/star only, Ink text, never white text on Gold.
- **Error/urgent:** Error Red text plus icon plus border. Never decoration.
- **Text:** Ink heading/body/label, Muted description/helper. Body left always, only section title may center.
- **Background:** White surface, Background page base, Leaf Soft and Sky Soft alternate soft sections.
- **Borderline:** one gray `#D5DDD8` for card, divider, input, chip. Focus Sky outline 3px. Hover border Primary Green.
- **Ratio 70/20/8/2:** 70% white/soft, 20% green, 8% sky, 2% gold/red.
- **Solid colors only. No gradients.** Poster gradient stays poster-only.
- One section, one main color. No colored-top cards, no left highlight blocks, no colored shadows, no background shapes.

## Button and shape skill

- Primary button: full pill radius 9999, height 48px, padding 24px, Primary Green fill, white bold text.
- Hover/pressed: Deep Green, 200ms press. No colored shadow.
- Secondary: white fill, Primary border and text, pill. Ghost: transparent, Leaf Soft hover.
- Sky admissions button: Sky Blue fill, white bold/large only.
- Gold achievement button/badge: Gold fill, Ink text.
- Disabled: Background fill, Muted text, Borderline border.
- Icon button: circle 48px, rounded line icon 24px, aria-label required. Icon plus text gap 8px.
- Chip/filter: full pill, active Primary, inactive white Borderline. One row, scroll sideways.
- Connected group: Google Material 3 Expressive standard below, confirmed 2026-12-31.
- Sizes: S 40dp default, M 56dp, L 96dp hero only. Touch target 48x48dp+.

## Connected button group and shape morphing (Google Material 3 Expressive)

Official sources:
- https://m3.material.io/components/button-groups
- https://m3.material.io/components/button-groups/guidelines
- https://m3.material.io/components/button-groups/specs
- https://m3.material.io/components/button-groups/accessibility
- https://m3.material.io/styles/shape/shape-morph
- https://m3.material.io/components/icon-buttons/specs

Rules:
- Connected group spans container, gap 2dp, outer corners Full, inner corners S/M 8dp, L 16dp, XL 20dp.
- Selected segment morphs to Full radius and expands; neighbors do not move. One color style only in a group.
- Standard (non-connected) group: gap S 12dp / M 8dp, pressed segment grows width and shape, neighbors shrink.
- Shape morph: resting Full, pressed S 8dp / M 12dp, selected uses opposite shape (round vs square), morph 200ms, reduced-motion off.
- Sizes: XS 32dp, S 40dp default, M 56dp, L 96dp hero only, XL 136dp. Icon 20dp S / 24dp M, icon-label gap 8dp.
- SNP colors only: Leaf Soft #E3F4E8 unselected Ink text, Primary #14663A selected white bold, Deep #0C3D23 pressed, Sky #0284C7 focus outline 3px offset 3px. Solid only, no gradient, no reference pink/purple/blue.
- Accessibility: 48x48dp target, Tab to group, arrow keys inside, Space/Enter select, aria-pressed, aria-label on icon-only, selected announced, check icon plus shape for multi-select, never color alone.
- Library: `SNP-CONNECTED-BUTTON-LIBRARY.md`. Demo: `SNP-CONNECTED-BUTTON-GOOGLE-DEMO.png`, `SNP-FONT-TYPE-DEMO.png`. Previous non-Google demo superseded.
- Input: pill 52px, white fill, Borderline border, focus Sky outline 3px offset 3px, label always visible.
- Card radius 28px, small card/menu 16px, dialog 32px. Reduced-motion off.
- Font: English Inter headline and description/content/body. Khmer headline/head/title Google Sans Khmer Loopless 700/600; Khmer description/content/body Google Sans 400. Kantumruy Pro removed. Stacks: Khmer headline Loopless, Google Sans, Noto Sans Khmer; content/English Inter, Google Sans, Noto Sans Khmer, system-ui. Khmer content load exact: https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap. Loopless load: https://fonts.googleapis.com/css2?family=Google+Sans+Khmer+Loopless:opsz,wght@17..18,400..700&display=swap. Body 16px+, line height 1.6. Khmer headline sample: សាលាអន្តរជាតិ SNP រៀនដោយទំនុកចិត្ត. Khmer description sample: សាលារបស់យើងជួយសិស្សឱ្យរៀនភាសាអង់គ្លេស និងភាសាខ្មែរ ដោយទំនុកចិត្ត សុវត្ថិភាព និងគុណភាព។ Library `SNP-FONT-TYPE-LIBRARY.md`, demo `SNP-FONT-TYPE-DEMO.png`.

## Always image demo

- Design and color answers always include an image demo, PC view.
- Show local screenshot and get owner confirmation before pushing.
- Demo files: `SNP-COLOR-12-DEMO.png`, `SNP-BUTTON-SHAPE-DEMO.png`, `SNP-ROLE-SCHEME-DEMO.png`, `SNP-CONNECTED-BUTTON-GOOGLE-DEMO.png`, `SNP-FONT-TYPE-DEMO.png`.

## Header, content, forms

- White top nav, black/Ink text and icons, no line between header top and main nav, no hamburger.
- Scroll down hides header top, main nav sticks. Scroll up shows all.
- Use original collected SNP information only. Never invent fees, student numbers, accreditation, rankings, staff names, or programs.
- Never count teachers/people in headings. Prices are always `Ask Office`.
- Forms simple premium, no tech/API text to parents, future API ready. Static site, no database, forms open email to office until backend ready.
- Images HD WebP, child focus, no blur, no duplicate, one image one place.

## Branch, push, CI, deploy

- Branch: push to `main` only. `main` is default and only branch; `docs` deleted, do not recreate it. Ruleset `main protection`: CI `build` required, no force push, no branch deletion.
- Do not push unless owner commands it. Local commit first, screenshot, owner confirms, then push.
- Push means GitHub only. Vercel auto-deploys https://snpis.eu.cc. Never deploy directly to Vercel.
- On commanded push: one batch, name exact repo and branch, watch CI until green/successful, fix and re-watch if not green, send screenshot evidence, no estimated answer, report only verified pipeline/commit/jobs and live domain.
- Exception: when owner says standby/stop because another AI agent is fixing it, do not touch it.

## Shared brain sync

- SNP-IS shared brain lives in `docs/shared-brain/` in BackEndCore, DashBoard, AuthN, and StaffChecking. Keep shared rules aligned across those 4 repos when a shared rule changes.
- This website repo is brand/public site. Do not copy secrets, tokens, passwords, raw production records, or machine paths into any shared file.
- If a rule here conflicts with `DESIGN-SKILL.md` or shared brain, pause and ask owner. Do not silently override.

## Owner rules added 2026-12-31 10:00 PM

- Always commit local first. Always show local commit **ID + commit message** in the report. Demo/screenshot, owner confirms, then push only on owner command. Never push from a plan alone.
- Prompt action options: only two options, **Push** and **Next action**. No third option, no numbered option list. While work is running, only say please wait, no prompt options until finished.
- Never offer the standby-push option wording the owner rejected 2026-12-31. Do not use that option or phrase in prompts.
- Footer consistency: keep only **School, Programs, Center panel, Admissions, Connect With Us after Admissions**. Never add new footer columns or links, including Important Links, unless owner prompts that exact item. Policy and Privacy copyright line only, one line.
- Footer PC confirmed good: Deep Green #0C3D23, center Leaf Soft #E3F4E8 raised panel, left School/Programs, right Admissions/Connect With Us, reference look, logo untouched, Connect icons Leaf Soft outline no fill glyph only, hover white, focus Sky #0284C7.
- Mobile footer design A Compact Stack: School | Programs, Center, Admissions, Connect With Us after Admissions. Connect heading and icons one row, contact paired clean, Policy · Privacy one line, short responsive, no overlap, no new columns/links/content.
- Install app: Chrome/any browser default install prompt only. No custom install dialog, no own design, do not intercept beforeinstallprompt. Manifest theme Primary #14663A, background #F6F8F6, standalone, service worker offline fallback only make site installable; browser decides when to prompt.
- Developer contact dialogue removed: no Contact the developer notice popup/dialogue. No custom install dialog. Do not re-add developer notice.

## Recent owner rules 2027-01-01

- Always commit local git first, show short commit **ID + commit message**. Do not push unless owner commands push. On commanded push: PR route to `main`, watch CI green, squash merge, verify live, show short IDs + messages.
- Prompt action only two: **Push** and **Next action**. Next action always new/recent, never repeat same boring next action. While work running, only please wait, no prompt options.
- Screenshot ask: real-time from website URL, **PC view + mobile view, two screenshots**. Local demo screenshot real local render PC + mobile, actual fonts/logo, no mock redraw for website proof.
- Footer consistency: School, Programs, Center panel, Admissions, **Connect With Us after Admissions** only. Never add columns/links unless owner prompts exact item. Policy · Privacy one line. PC footer confirmed good Deep/Leaf raised center. Mobile footer A Compact Stack simple single Connect list: phone, email, address, hours, Get Directions, no paired/touching complicated rows, no overlap.
- Install app: Chrome/any browser default install prompt only. No custom PWA dialog, no own design, do not intercept `beforeinstallprompt`. Developer contact dialogue removed, do not re-add.
- Removed: **News page and menu all**, **Kindergarten page/menu/links all**, **Student Life menu entire** (page direct only, no menu/link/sitemap entry). Menu remain Home, About, Academics, Admissions, Contact. Do not re-add removed pages/menus.
- SEO slug URLs all pages `-snp` (example `/about-snp`, `/staff-snp`), program pages Siem Reap slugs, old URLs **301** redirect, canonical/sitemap/nav/footer/internal links/llms/schema use new slugs only. Titles/descriptions/H1 unique Siem Reap SNP, image alt descriptive unique, logo alt `SNP International School logo`.
- Internal links: no broken/old slug/orphan/anchor links. Check all pages before push.
- Mobile scroll lag: `prefetch={false}` on Links, no prefetch-all/touch prefetch, mouse hover/focus warm only, no hidden canvas/animation loop, hero pause offscreen, image sizes/quality 75, offscreen cards skip paint mobile.
- Cache clear removed: bump service worker cache version when pages/menus/URLs removed, activate deletes all old caches, removed paths never precached/runtime-cached, `/sw.js` no-cache header.
- After push always screenshot real-time live website where been fixed, **PC + mobile two screenshots**, verify live fix visible. Batch push all one confirm only, minimize approvals, one PR: one `push_files` batch for changed/new files; deletions only if unavoidable. Never per-file write loop.
