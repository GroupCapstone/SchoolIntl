# SNP Primary Design Skill

SNP International School, Siem Reap. Single governing design skill, primary use, confirmed 2026-12-31. Read this first for every SNP website, brand, poster-to-web, and component design task. Governing file in GroupCapstone/SchoolIntl, branch main.

Direction: trusted school green, logo blue for technology. Confident for parent, student, and family. Education, quality, safe, technology.

## 1. Priority and sources

When rules conflict, use this order:

1. This primary skill.
2. Repo `AGENTS.md`, then repo `DESIGN-SKILL.md`, when present.
3. Supporting libraries below, for detail only.
4. Official Google Material 3 Expressive spec for button groups, shape morphing, and typography.

Supporting libraries and demos, local project files:

- Color system: `SNP-COLOR-DESIGN-SYSTEM.md`, demo `SNP-COLOR-12-DEMO.png`
- Role scheme demo: `SNP-ROLE-SCHEME-DEMO.png`
- Button shape demo: `SNP-BUTTON-SHAPE-DEMO.png`
- Connected button library: `SNP-CONNECTED-BUTTON-LIBRARY.md`, demo `SNP-CONNECTED-BUTTON-GOOGLE-DEMO.png`
- Font library: `SNP-FONT-TYPE-LIBRARY.md`, demo `SNP-FONT-TYPE-DEMO.png`
- Style component demo: `SNP-STYLE-COMPONENT-DEMO.png`
- Primary summary demo: `SNP-PRIMARY-SKILL-DEMO.png`
- Agent draft: `SNP-AGENTS-DRAFT.md`

Official Google sources:

- Button groups: https://m3.material.io/components/button-groups
- Button groups guidelines: https://m3.material.io/components/button-groups/guidelines
- Button groups specs: https://m3.material.io/components/button-groups/specs
- Button groups accessibility: https://m3.material.io/components/button-groups/accessibility
- Shape morph: https://m3.material.io/styles/shape/shape-morph
- Icon buttons specs: https://m3.material.io/components/icon-buttons/specs
- Typography applying type: https://m3.material.io/styles/typography/applying-type
- Typography editorial treatments: https://m3.material.io/styles/typography/editorial-treatments
- Buttons overview: https://www.material.io/components/buttons/overview

## 2. Always image demo

- Design and color answers always include an image demo, PC view.
- Show local screenshot and get owner confirmation before pushing.
- One clean demo per answer; label the component or page in plain words.
- Never claim a visual fix is done without checking the actual screen.

## 3. Logo hard rule

- Logo untouchable everywhere: header, footer, homepage, favicon.
- Never add any element to the logo: no ring, border, outline, double ring, glow, circle frame, white circle background, shadow, padding frame, or decorative element.
- Never remove, recolor, or redraw the logo.
- Only `SINCE 2013` is Sky Blue `#0284C7` in the header. `SNP`, `International School`, and `Cambodia` stay black/Ink.
- Footer `SINCE 2013` is white for contrast on Sky Blue.
- Logo left of brand name, grouped in center. PC three lines: SNP / International School / Cambodia SINCE 2013. Mobile: logo plus SNP only.
- Favicon: transparent PNG, logo only.

## 4. Color: 12 tokens only

Confirmed and loved 2026-12-31. The earlier 26-token list is retired. Removed colors must not return as UI tokens.

| # | Token | Hex | Role | Use |
|---:|---|---|---|---|
| 1 | Deep Green | #0C3D23 | Dark brand base | Hero solid band, dark CTA band, pressed primary |
| 2 | Primary Green | #14663A | Primary action | Primary button, submit, selected chip/segment |
| 3 | Active Green | #147A08 | Active state | Active menu/tab bold text, success text/icon |
| 4 | Leaf Soft | #E3F4E8 | Soft green fill | Soft section, hover fill, unselected segment, success fill |
| 5 | Sky Blue | #0284C7 | Technology/admissions | SINCE 2013 header, link, focus outline, footer, admissions emphasis |
| 6 | Sky Soft | #EAF3FF | Soft blue fill | Info section, tech card tint, icon-only unselected fill |
| 7 | Gold | #F2B705 | Achievement only | Badge, star, award; Ink text; maximum 2% |
| 8 | Error Red | #C62828 | Error/urgent only | Error text/icon/border, urgent Notice word |
| 9 | Ink | #14201A | Main text | Heading, body, label, icon on light |
| 10 | Muted | #4A5750 | Secondary text | Description, caption, helper |
| 11 | Background | #F6F8F6 | Page background | Page base, disabled fill |
| 12 | Borderline | #D5DDD8 | One gray only | Card border, divider, input border, chip border |

White `#FFFFFF` is literal surface for header, card, form, dialog, and input fill. White is not counted as a token.

```css
:root{
  --snp-deep:#0C3D23; --snp-primary:#14663A; --snp-active:#147A08;
  --snp-leaf-soft:#E3F4E8; --snp-sky:#0284C7; --snp-sky-soft:#EAF3FF;
  --snp-gold:#F2B705; --snp-error:#C62828; --snp-ink:#14201A;
  --snp-muted:#4A5750; --snp-bg:#F6F8F6; --snp-borderline:#D5DDD8;
}
```

### Ratio and color rules

- Ratio **70/20/8/2**: 70% white, Background, Leaf Soft, Sky Soft; 20% green family; 8% sky family; 2% gold and red.
- Solid colors only. No gradients on web. Poster gradient stays poster-only.
- One section, one main color. Do not mix green, blue, gold, and red in one parent section.
- Green means trust, school identity, and primary action. Sky means technology, information, link, and focus. Gold means achievement only. Red means error or urgent only.
- Never white text on Gold. Gold always uses Ink text.
- Sky Blue small text on white is weak; use Sky for large/bold text, links with clear context, focus, and footer. Keep body text Ink.
- No colored-top cards, no left highlight blocks, no colored shadows, no background shapes.
- Borderline is the only gray for borders and dividers. Hover border uses Primary Green; focus uses Sky outline; error border uses Error Red; success border uses Active Green.

## 5. Font rule

- English headline and description/content/body: **Inter**.
- Khmer headline/head/title: **Google Sans Khmer Loopless**, weight 700 headline, 600 title.
- Khmer description/content/body/caption: **Google Sans**, weight 400 body.
- **Kantumruy Pro removed. Do not use.**
- Body 16px or larger on web, line height 1.6. Labels and buttons weight 600. Headings weight 700.
- Never letter-space Khmer text; it breaks subscript shaping.
- Test Khmer subscript stacking at 14px and 16px before shipping.

Exact Khmer content load, owner supplied:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap" rel="stylesheet">
```

Khmer headline load:

```html
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Khmer+Loopless:opsz,wght@17..18,400..700&display=swap" rel="stylesheet">
```

English load:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap" rel="stylesheet">
```

Stacks:

```css
/* Khmer headline/head/title */
font-family:"Google Sans Khmer Loopless","Google Sans","Noto Sans Khmer",sans-serif;
/* English + Khmer description/content/body */
font-family:"Inter","Google Sans","Noto Sans Khmer",system-ui,sans-serif;
```

Material 3 type scale, 15 styles:

| Role | Size / line-height | Weight | SNP use |
|---|---:|---:|---|
| Display Large | 57 / 64 | 700 | Hero only, short |
| Display Medium | 45 / 52 | 700 | Hero small screen |
| Display Small | 36 / 44 | 700 | Page hero |
| Headline Large | 32 / 40 | 700 | Section title |
| Headline Medium | 28 / 36 | 700 | Section title |
| Headline Small | 24 / 32 | 700 | Card group title |
| Title Large | 22 / 28 | 600 | Card title |
| Title Medium | 16 / 24 | 600 | List title |
| Title Small | 14 / 20 | 600 | Small title |
| Body Large | 16 / 26 | 400 | Main body, minimum web body |
| Body Medium | 14 / 22 | 400 | Card body |
| Body Small | 12 / 18 | 400 | Helper, caption support |
| Label Large | 14 / 20 | 600 | Button, nav, form label |
| Label Medium | 12 / 16 | 600 | Chip, caption |
| Label Small | 11 / 16 | 600 | Badge only, never body |

Samples:

- Khmer headline, Loopless 700: សាលាអន្តរជាតិ SNP រៀនដោយទំនុកចិត្ត
- Khmer description, Google Sans 400: សាលារបស់យើងជួយសិស្សឱ្យរៀនភាសាអង់គ្លេស និងភាសាខ្មែរ ដោយទំនុកចិត្ត សុវត្ថិភាព និងគុណភាព។
- English headline, Inter 700: Learn with confidence at SNP International School.
- English description, Inter 400: Our school helps students learn English and Khmer with confidence, safety, and quality.

## 6. Shape tokens

| Token | Radius | Use |
|---|---:|---|
| xs | 4px | Small inner corner only |
| sm | 8px | Connected inner corner S/M, small control |
| md | 12px | Pressed shape morph M, toast |
| lg | 16px | Small card, menu, list container, unselected segment |
| lg-inc | 20px | Connected inner corner XL |
| xl | 28px | Card, form panel, textarea, notice popup |
| xl-inc | 32px | Dialog, sheet |
| xxl | 48px | Large hero shape only |
| full | 9999px | Button, input, chip, badge, selected segment |

## 7. Button component

- Primary button: full pill radius 9999, height 48px, padding x 24px, Primary Green fill, white bold text. One primary action per panel.
- Hover/pressed: Deep Green, 200ms press morph. No colored shadow.
- Secondary button: white fill, Primary Green border and text, full pill.
- Ghost button: transparent, Leaf Soft hover, Primary or Ink text, full pill.
- Sky admissions button: Sky Blue fill, white large/bold text only, full pill.
- Gold achievement button/badge: Gold fill, Ink text, full pill.
- Disabled button: Background fill, Muted text, Borderline border, full pill.
- Icon button: circle 48px, rounded line icon 24px, `aria-label` required.
- Icon plus text: icon 24px, gap 8px, single line, never wrap.
- Sizes: S 40dp default for button groups, M 56dp, L 96dp hero only. Normal web primary button height 48px. Touch target 48x48dp minimum.
- Focus visible: Sky outline 3px, offset 3px.

## 8. Connected button group and shape morphing

Google Material 3 Expressive standard, confirmed 2026-12-31.

- Connected group: spans container, gap **2dp**, outer corners Full, inner corners S/M **8dp**, L **16dp**, XL **20dp**.
- Selected segment morphs to Full radius; neighbors do not move. One color style only in a group.
- Standard group: gap S **12dp** / M **8dp**; pressed segment grows width and shape, neighbors shrink.
- Shape morph: resting Full, pressed S **8dp** / M **12dp**; selected uses opposite shape, round vs square; morph **200ms**; reduced-motion turns morph off.
- Sizes: XS 32dp, S 40dp default, M 56dp, L 96dp hero only, XL 136dp. Icon 20dp S, 24dp M. Icon-label gap 8dp.
- SNP colors only: Leaf Soft unselected with Ink text, Primary Green selected with white bold text, Deep Green pressed, Sky Blue focus. Solid only. Never take pink, purple, or reference blue from reference images; take shape only.
- Multi-select: check icon plus selected shape, `aria-pressed`. Single-select: one selected only.
- Accessibility: 48x48dp target, Tab to group, arrow keys inside, Space/Enter select, selected announced, icon-only `aria-label`, never color alone.
- Overflow: single line always; trailing buttons collapse into overflow menu at small breakpoints.

Connected components, full names:

1. Nav Connected Group
2. Filter Chips Connected
3. Icon-Only Connected Group
4. Label + Icon Connected Group
5. Size Selector Connected Group
6. Toggle Connected Group
7. Number / Pagination Pill Group
8. Shape Morph State Button

## 9. Style components, full list

| Component | Fill | Text/icon | Shape/spec |
|---|---|---|---|
| Header / Nav | White | Ink; active Active Green bold; SINCE 2013 Sky | No pill/underline/chip for active; no hamburger |
| Hero band | Photo full width or solid Deep Green | White on Deep | Full width, child focus, no gradient |
| Section background | White, Background, Leaf Soft, Sky Soft | Ink heading, Muted body | Only section title may center; body left |
| Primary button | Primary Green | White bold | Pill 9999, height 48, padding 24 |
| Secondary button | White | Primary Green | Pill, Primary border |
| Ghost button | Transparent, Leaf Soft hover | Primary/Ink | Pill |
| Sky button | Sky Blue | White large bold | Pill, admissions only |
| Gold button | Gold | Ink | Pill, achievement only |
| Disabled button | Background | Muted | Pill, Borderline border |
| Chip / Filter | Active Primary; inactive white | White active; Ink inactive | Full pill, Borderline inactive, one row scroll |
| Connected group | Leaf Soft unselected; Primary selected | Ink unselected; white bold selected | Gap 2, outer Full, inner 8, morph 200ms |
| Icon button | White or Leaf Soft | Ink/Primary/Sky by meaning | Circle 48, icon 24 |
| Input | White | Ink value, Muted helper | Pill 52, Borderline, label always visible |
| Search input | White | Ink | Pill 52, Sky focus outline 3px |
| Select | White | Ink | Pill 52, Borderline, clear dropdown arrow |
| Textarea | White | Ink | Radius 28, padding 20 |
| Form panel | White | Ink label, Muted helper | Radius 28, Borderline, simple premium |
| Card | White | Ink title, Muted body | Radius 28, Borderline 1px, padding 28 |
| Small card / Menu | White or Sky Soft | Ink | Radius 16, Borderline |
| Dialog | White | Ink | Radius 32, gray backdrop, focus inside |
| Badge | Leaf Soft, Sky Soft, Gold | Ink or Primary; Gold Ink only | Full pill |
| List / Table row | White | Ink, Muted secondary | Container radius 16, row divider Borderline |
| Divider | Borderline | None | 1px hairline |
| Notice popup | White | Ink; red Notice word only | Radius 28, centered after Welcome scroll, closeable |
| Footer | Solid Sky Blue | White; SINCE 2013 white | No gradient, no underline links, logo clean |
| Toast / Tooltip | Deep Green or Ink | White | Radius 12, icon plus words |

Form rules: label always visible, placeholder is never the label. Error is Error Red text plus icon plus 2px border, never color alone. Success is Active Green text plus check icon plus border. Focus is Sky outline 3px offset 3px. Forms simple premium, no tech/API text to parents.

## 10. Content and layout guardrails

- White top nav, black/Ink text and icons.
- Body text left always. Only section title may center.
- Hero full width, no side padding or margin. Child focus image, HD WebP, no blur, no duplicate image, one image one place.
- Use original collected SNP information only. Never invent fees, student numbers, accreditation, rankings, staff names, or programs.
- Never count teachers/people in headings. Prices are always `Ask Office`.
- Static site, no database. Forms open email to office until backend ready; do not show tech/API text to visitors.

## 11. Do and do not

Do:

- Do read this primary skill first, then repo rules.
- Do use 12 tokens only, ratio 70/20/8/2, solid colors only.
- Do keep logo clean and untouched.
- Do use pill buttons, connected group gap 2, selected Full morph.
- Do use Inter English, Loopless Khmer headline/title, Google Sans Khmer content.
- Do always include image demo, PC view, for design/color answers.
- Do local commit first, screenshot, owner confirms, push only on owner command.

Do not:

- Do not use the retired 26-token palette or removed colors as UI tokens.
- Do not use gradients, colored-top cards, left highlight blocks, colored shadows, or background shapes.
- Do not use Kantumruy Pro.
- Do not put white text on Gold.
- Do not use red for decoration, gold for normal buttons, or sky everywhere.
- Do not use square normal buttons or shrink touch target below 48.
- Do not add any element to the logo.
- Do not push without owner command. Branch main is default, only branch, site/CI branch; docs deleted 2026-12-31, do not recreate. Ruleset main protection: CI build required, no force push, no deletion.

## 12. Copy-paste primary prompt

```text
Use SNP Primary Design Skill first. Trusted school green, logo blue for technology.
Always image demo, PC view, for design/color answers. Screenshot confirm before push.
Logo untouchable: no ring/border/frame/shadow/element, never recolor/remove logo.
Only SINCE 2013 Sky #0284C7 in header, white in footer.
Color 12 tokens only: Deep #0C3D23, Primary #14663A, Active #147A08, Leaf Soft #E3F4E8,
Sky #0284C7, Sky Soft #EAF3FF, Gold #F2B705, Error #C62828, Ink #14201A,
Muted #4A5750, Background #F6F8F6, Borderline #D5DDD8. White is surface.
Ratio 70/20/8/2. Solid only, no gradient. One section one main color.
Font: English Inter headline+content. Khmer headline/head/title Google Sans Khmer Loopless 700/600.
Khmer description/content/body Google Sans 400. Kantumruy Pro removed. Body 16px+, line-height 1.6.
Button pill 9999 height 48 padding 24, Primary white bold, pressed Deep, focus Sky 3px.
Connected button group Google Material 3 Expressive: gap 2dp, outer Full, inner S/M 8dp,
selected morphs Full, neighbors do not move, standard gap S12/M8 pressed grows, morph 200ms,
sizes S40 default M56 L96 hero. Leaf Soft unselected, Primary selected, Deep pressed, Sky focus.
Components: header/nav, hero, section, buttons, chip/filter, connected group, icon button,
input/search/select/textarea/form panel, card 28, small card/menu 16, dialog 32, badge,
list/table, divider Borderline, notice popup, footer Sky, toast.
Parent confidence first: safe, quality, family, technology. No fake data, prices Ask Office.
```

## SEO skills, plan, and standby mode

Owner direction 2026-12-31: store the skill, the plan, and standby mode in this repo project so other AI agents know them.

- Full plan: `docs/SEO-STANDBY-PLAN.md`. Read it after this primary skill and `AGENTS.md` for any SEO, GBP, GSC, citation, review, or program page work.
- Both SEO skills, use together: **jacky-chou-seo-playbook** at `~/workspace/custom-skills/jacky-chou-seo-playbook/SKILL.md` on the owner machine, and **seo-suite** version 0.48.5 at `~/workspace/custom-skills/seo-suite/SKILL.md`, source https://github.com/everyinfra/seo-skills. Do not copy full skill text into this repo. Do not run seo-suite scripts blindly.
- Standby mode stands: do not claim GBP now, no external edit, no push from the plan alone. Resume one exact item only on owner go and confirm.
- Exact NAP: SNP International School, Phum Kouk Tnaot, Kandaek, Prasat Bakong, Siem Reap, Cambodia, +855 88 22 99 472, snpisdirector@gmail.com, https://snpis.eu.cc, Facebook verified https://m.facebook.com/snpissiemreap/ only.
- Done 2026-12-31: program pages **main 766106f2** CI green live 5 routes, Connect With Us footer icons **main 0920bf45** CI #62 green live, PageSpeed fix **main 49cefc26** CI green live, retest quota 429 no score invented.
- PR3 closed without merging, no useful docs-only data lost, only docs-only `README.md` ordered removed.
- Repo standard done 2026-12-31: default **docs to main**, **docs deleted**, **main only** branch verified. Ruleset **main protection** active, CI **build** required, deletions restricted, force pushes blocked. Description **School site**, website https://snpis.eu.cc, topics empty, no root README.
- GSC blocked 2026-12-31: sign-in failed, sitemap not submitted, owner Secure Vault password update or personal sign-in, then retry. Never ask for a password in chat.
- Footer consistency done **main c0ba4bb9** CI green live, Important Links removed count 0.
- Next order: 1 GSC setup owner sign-in, 2 GBP claim later existing listing only, 3 Ahrefs, reviews, citations, PageSpeed retest, AI search.

## Footer consistency and branch rule, owner correction 2026-12-31

- Footer keep consistency. Never add new columns or links like Important Links unless owner prompts that exact column/link. Keep School, Programs, center panel, Admissions, Connect With Us only. Policy and Privacy copyright line only.
- Connect With Us icons Leaf Soft outline no fill glyph only on Deep, hover white, focus Sky.
- Main default active and only branch, docs deleted after no-lost-data check, push main only, never recreate docs.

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
