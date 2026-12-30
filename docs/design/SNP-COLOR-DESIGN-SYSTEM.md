# SNP Color Design System

SNP International School, Siem Reap. One standard color scheme for web and future skill use.

**Direction:** trusted school green, with logo blue for technology. Confident for parent, student, and family. Education, quality, safe, technology.

**Status:** Reduced **12-token** palette loved and confirmed by user on **2026-12-31**. This 12-token palette is now governing. The earlier 26-token list is retired; removed colors are listed only with replacement mapping.
**Demo image:** `~/workspace/your_files/SNP-COLOR-12-DEMO.png`

**Governing rules**
- Logo untouchable: never add ring, border, outline, glow, circle frame, white circle background, shadow, padding frame, or decorative element to the logo anywhere. Never recolor or redraw the logo. Only **SINCE 2013** is Sky Blue **#0284C7** in header; white in footer.
- Solid colors only on web. No gradients. Poster gradient stays poster-only.
- White top nav, black/Ink text and icons, active menu bold Active Green text only, no pill, no underline, no chip for active menu.
- Footer solid Sky Blue **#0284C7**, white text, no underline links.
- Kantumruy Pro, body 16px or larger, line height 1.6. Noto Sans fallback.
- Expressive shapes: pill button/input/chip, card radius 28px, small card/menu 16px, dialog 32px, rounded line icons 24px, touch target 48px+, 200ms press, reduced-motion off.
- One section, one main color. One primary button per panel.

## 1. Governing palette: 12 tokens only

| # | Token | Hex | Role | Psychology meaning | Where to use | Where NOT to use |
|---:|---|---|---|---|---|---|
| 1 | Deep Green | #0C3D23 | Dark brand base | Safety, discipline, mature trust | Hero solid band, dark CTA band, pressed primary, headings on light | Body text, small icons on white |
| 2 | Primary Green | #14663A | Primary action | Growth, quality, parent confidence | Primary button, form submit, selected chip, school action icon | Large page background everywhere |
| 3 | Active Green | #147A08 | Active state | Clear progress, uniform pride | Active menu bold text, active tab text, success text/icon/border | Main button fill, prefer Primary |
| 4 | Leaf Soft | #E3F4E8 | Soft green fill | Calm, safe, clean | Soft section, success fill, hover fill, card tint, warning soft fill replacement | Text color |
| 5 | Sky Blue | #0284C7 | Technology / admissions | Open sky, future, clear information | SINCE 2013 header, link, focus outline, footer, admissions emphasis, selected program control | Small body text on white, spread everywhere |
| 6 | Sky Soft | #EAF3FF | Soft blue fill | Clean information, calm tech | Info section, dropdown hover, tech card tint, notice tint | Text color |
| 7 | Gold | #F2B705 | Achievement | Success, award, bright future | Achievement badge, star, award icon, small highlight, warning accent with Ink text | Button with white text, body text, large background |
| 8 | Error Red | #C62828 | Error / urgent | Stop, danger, urgent notice | Error text/icon/border, urgent Notice word only | Decoration, button, heading |
| 9 | Ink | #14201A | Main text | Strong, readable, serious | Heading, body, label, icon on light, text on Gold | Large background |
| 10 | Muted | #4A5750 | Secondary text | Calm support information | Description, caption, helper text, placeholder at lower opacity | Heading, button text |
| 11 | Background | #F6F8F6 | Page background | Clean, fresh, premium | Page base, disabled fill replacement | Text |
| 12 | Borderline | #D5DDD8 | One gray borderline | Soft structure, premium edge | Card border, panel border, chip border, divider, input border, disabled border | Text, divider on dark |

White **#FFFFFF** is the normal surface/header/card/input fill and is not counted as a token.

CSS tokens:

```css
:root{
  --snp-deep:#0C3D23;
  --snp-primary:#14663A;
  --snp-active:#147A08;
  --snp-leaf-soft:#E3F4E8;
  --snp-sky:#0284C7;
  --snp-sky-soft:#EAF3FF;
  --snp-gold:#F2B705;
  --snp-error:#C62828;
  --snp-ink:#14201A;
  --snp-muted:#4A5750;
  --snp-bg:#F6F8F6;
  --snp-border:#D5DDD8;
  --shape-sm:8px; --shape-md:12px; --shape-lg:16px;
  --shape-xl:28px; --shape-xl-inc:32px; --shape-full:9999px;
}
```

## 2. Removed 14 colors, replacement mapping

Do not use these as web UI tokens. Logo raw colors stay inside the logo only. Play colors stay in poster/kids images only.

| Removed color | Hex | Replacement in 12-token system |
|---|---|---|
| Fresh Leaf | #2FBF0A | Primary Green #14663A |
| Sky Dark | #0369A1 | Sky Blue #0284C7, darken only as hover state in code if needed |
| Royal Blue | #2A1FB8 | Sky Blue #0284C7 for link and focus; royal stays logo only |
| Info Pale | #D1E0FF | Sky Soft #EAF3FF |
| Play Pink | #E93D82 | Poster/kids image only, no web UI token |
| Play Orange | #F59E0B | Poster/kids image only, no web UI token; Gold #F2B705 for small highlight |
| Warning Text | #B45309 | Gold #F2B705 accent with Ink #14201A text |
| Warning Soft | #FEF3C7 | Leaf Soft #E3F4E8 or Sky Soft #EAF3FF |
| Placeholder | #71809A | Muted #4A5750 at lower opacity |
| Surface | #FFFFFF | White surface, not counted as token |
| Divider | #E5E7EB | Borderline #D5DDD8 |
| Input Border | #A9B8AE | Borderline #D5DDD8, focus Sky Blue #0284C7 |
| Border Hover | #7C8B81 | Primary Green #14663A hover border |
| Disabled Fill | #EEF1EF | Background #F6F8F6 |

## 3. Logo color inspection

Logo raw colors sampled earlier: bright green **#3AFC05**, royal blue **#4606FD**, pale blue **#D1E0FF**, red **#FC040C**. These stay inside the logo only, never recolored, never used raw as UI text/background.

Derivation to governing tokens:
- Logo green darkened to Primary **#14663A** and Active **#147A08** for readable UI.
- Logo blue becomes Sky **#0284C7** for technology, link, focus, footer, SINCE 2013.
- Pale logo blue becomes Sky Soft **#EAF3FF** fill.
- Logo red darkened to Error **#C62828**, urgent/error only.
- Uniform: green blazer, white shirt, tie. Green is identity, white is clean surface, blue is future/technology, gold is achievement.

Reference poster: deep green field, ABC lime/pink/orange blocks. Poster gradient and play colors are poster-only. Web uses solid Deep Green or Primary Green.

## 4. Usage ratio

Use **70 / 20 / 8 / 2**:
- **70%** white, Background, Leaf Soft, Sky Soft. Clean and safe.
- **20%** green family: Deep, Primary, Active, Leaf Soft. Identity and action.
- **8%** sky family: Sky Blue, Sky Soft. Technology, link, information, footer.
- **2%** Gold and Error Red. Achievement highlight and urgent/error only.

Simple rule:
- **Green** = trust, school, primary action.
- **Sky Blue** = technology, link, information.
- **Gold** = small highlight only, maximum 2%.
- **Borderline** = one gray only, **#D5DDD8**.

## 5. Component map

| Component | Background / fill | Text / icon | Border / shape | Rule |
|---|---|---|---|---|
| Header top | White | Ink/black; SINCE 2013 Sky #0284C7 | No line under header top; logo clean, no frame | Logo and brand grouped center |
| Main nav | White | Ink; active Active Green #147A08 bold | No pill, no underline, no chip for active | Hover background Leaf Soft only |
| Dropdown | White | Ink; hover Leaf Soft | Borderline 1px, radius 16px | One dropdown open at a time |
| Hero | Photo full width, or solid Deep Green band | White on Deep; Ink on light | No gradient, no background shape | Child focus image, full width |
| Section background | Alternate White, Background, Leaf Soft, Sky Soft | Ink heading, Muted body | Borderline divider between sections | Only section title may center; body left |
| Primary button | Primary Green #14663A | White, bold | Full pill, height 48px, padding 24px | One primary action per panel |
| Primary hover/pressed | Deep Green #0C3D23 | White | Full pill, 200ms press | No colored shadow |
| Secondary button | White | Primary Green | 1px Primary border, full pill | Second action only |
| Ghost button | Transparent / Leaf Soft hover | Primary Green or Ink | No border or Borderline | Low importance action |
| Sky/admissions button | Sky Blue #0284C7 | White, bold/large | Full pill | Admissions/tour emphasis only |
| Link | Transparent | Sky Blue #0284C7 | Underline only if needed; footer links never underline | Technology/information meaning |
| Form panel | White | Ink label, Muted helper | Borderline 1px, radius 28px | Simple premium, no tech text to parents |
| Input default | White | Ink value, Muted placeholder | Borderline 1px, pill 52px single; stacked radius 28/8 | Label always visible |
| Input hover | White | Ink | Primary Green border | Clear field edge |
| Input focus | White | Ink | Sky Blue outline 3px | Focus must be visible |
| Input error | White | Error #C62828 text plus icon | Error border 2px | Error is text plus icon, never color alone |
| Input success | Leaf Soft tint or White | Active Green text plus check icon | Active Green border | Success is text plus icon |
| Warning | Leaf Soft or Sky Soft | Ink text, Gold accent icon | Borderline or Gold accent | Gold with Ink text only |
| Disabled | Background #F6F8F6 | Muted | Borderline | Not clickable, explain why if important |
| Card | White | Ink title, Muted body | Borderline 1px, radius 28px; small card 16px | No colored-top card, no left highlight block |
| Badge/chip | Leaf Soft, Sky Soft, Gold | Ink or Primary | Full pill, Borderline if white | Gold badge uses Ink text |
| Filter chip active | Primary Green | White | Full pill | One row, scroll sideways |
| Icon | Transparent | Ink default; Primary school action; Sky tech; Gold award | Rounded line icon 24px, 2px stroke | Icon button circle 48px, aria-label required |
| Divider | Borderline #D5DDD8 | None | 1px hairline | Order only, not decoration |
| Table/list | White | Ink, Muted secondary | Container radius 16px, row Borderline | Clip content to corners |
| Dialog/sheet | White | Ink | Radius 32px; sheet top corners only | Gray backdrop, focus inside dialog |
| Toast/tooltip | Deep Green or Ink | White | Radius 12px | Short text, icon plus words |
| Footer | Solid Sky #0284C7 | White; SINCE 2013 white in footer | No gradient, no underline links | Logo clean, no element added |
| Notice popup | White | Ink; red only on Notice word | Borderline, radius 28px | Center popup after Welcome scroll, closeable |
| Kids program shape | Leaf Soft / Sky Soft / Gold small accent | Ink | Rounded shape | Small joy accent in image/shape only, never parent CTA |
| Chart | Primary, Sky, Gold, Active series | Ink labels | No pie/doughnut for parent pages unless part-to-whole | Direct labels, never color alone |

Shadow rule: no colored shadow. Use Borderline first. Dialog only may use neutral soft shadow `0 16px 40px rgba(20,32,26,0.14)`.

## 6. Borderline: one gray only

| Use | Hex | Width | Notes |
|---|---|---:|---|
| Divider line | #D5DDD8 | 1px | Section, table row, menu separator |
| Card/panel border | #D5DDD8 | 1px | Premium soft edge on white/background |
| Chip border on white | #D5DDD8 | 1px | Active chip uses Primary fill instead |
| Input border default | #D5DDD8 | 1px | Focus changes to Sky outline |
| Input/card border hover | #14663A | 1px | Primary Green hover, no extra gray |
| Focus outline | #0284C7 | 3px | Sky Blue, visible on white and soft fills |
| Error border | #C62828 | 2px | Plus error text and icon |
| Success border | #147A08 | 2px | Plus success text and icon |
| Disabled border | #D5DDD8 | 1px | With Background fill |
| Dark section divider | rgba(255,255,255,0.22) | 1px | On Deep Green or Sky Blue only |

## 7. Accessibility contrast

WCAG target: normal text 4.5:1 or higher, large/bold text 3:1 or higher.

| Text | Background | Contrast | Result |
|---|---|---:|---|
| White | Primary #14663A | 7.02:1 | Pass normal |
| White | Deep #0C3D23 | 12.30:1 | Pass normal |
| White | Active #147A08 | 5.50:1 | Pass normal |
| White | Sky #0284C7 | 4.10:1 | Large/bold only, fail small normal |
| Sky #0284C7 | White | 4.10:1 | Large/bold link only; add underline if small |
| Ink | Gold #F2B705 | 9.23:1 | Pass normal |
| White | Error #C62828 | 5.62:1 | Pass normal |
| Ink | Leaf Soft #E3F4E8 | 14.68:1 | Pass normal |
| Ink | Sky Soft #EAF3FF | 14.99:1 | Pass normal |
| Muted #4A5750 | White | 7.58:1 | Pass normal |
| Primary #14663A | White | 7.02:1 | Pass normal |
| Ink | Background #F6F8F6 | high | Pass normal |

Never white text on bright logo green #3AFC05. Never small Sky text on white without bold/underline.

## 8. Do and do not

Do:
- Use Primary Green for the one main action: Book a Tour, Inquire, Submit.
- Use Deep Green for one strong solid band with white text.
- Use Sky Blue for SINCE 2013, link, focus, footer, admissions emphasis.
- Use Leaf Soft and Sky Soft to separate sections calmly.
- Use Gold only for achievement, award, star, small highlight.
- Keep one Borderline gray **#D5DDD8** for card, divider, chip, input.

Do not:
- Do not use gradient on web.
- Do not recolor, frame, ring, shadow, or add any element to the logo.
- Do not use red for decoration. Red is error/urgent/Notice word only.
- Do not bring back removed colors as UI tokens.
- Do not use colored-top cards, left highlight blocks, colored shadows, or background shapes.
- Do not mix many bright colors in one section. One section, one main color.

## 9. Skill-ready prompt

```text
Use SNP Color Design System, governing 12 tokens only, confirmed 2026-12-31.
Direction: trusted school green, logo blue for technology. Parent confidence first: safe, quality, family, technology.
Logo untouchable: never add ring/border/frame/shadow/element, never recolor logo.
Only SINCE 2013 is Sky #0284C7 in header; footer SINCE 2013 white.
Solid colors only, no gradients, no colored-top cards, no colored shadows.
Ratio 70% white/soft, 20% green, 8% sky, 2% gold/red.
Tokens: Deep #0C3D23, Primary #14663A, Active #147A08, Leaf Soft #E3F4E8,
Sky #0284C7, Sky Soft #EAF3FF, Gold #F2B705 with Ink text, Error #C62828 urgent only,
Ink #14201A, Muted #4A5750, Background #F6F8F6, Borderline #D5DDD8 one gray only.
White is surface, not a token. Removed colors must not return as UI tokens.
Body 16px+, Kantumruy Pro, line height 1.6. Pill button 48px, pill input 52px,
card radius 28px, small card/menu 16px, dialog 32px, chip full pill, icon 24px rounded line.
One section one main color. Demo: SNP-COLOR-12-DEMO.png.
```

## 10. Sources checked

- Uploaded reference image, SNP-DESIGN-SYSTEM, SKILLsnp: read, governing direction and shapes.
- Website https://snpis.eu.cc/ : structure, uniform, parent confidence.
- Repo https://github.com/GroupCapstone/SchoolIntl : DESIGN-SKILL.md read. No repo edit, no push.
- Support repo https://github.com/GroupCapstone/Collection : root checked. No edit.
- Facebook https://m.facebook.com/snpissiemreap/ : blocked, skipped.
- User confirmed reduced palette: "i love that term", 2026-12-31.
