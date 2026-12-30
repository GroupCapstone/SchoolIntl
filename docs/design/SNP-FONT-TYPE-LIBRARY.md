# SNP Font Typography Library

SNP International School, Siem Reap. Font rule confirmed 2026-12-31.

**English font: Inter, for headline and description/content/body**
**Khmer headline/head/title font: Google Sans Khmer Loopless**
**Khmer description/content/body font: Google Sans**
**Kantumruy Pro: removed, do not use.**

Khmer split rule (owner correction 2026-12-31): headline/head/title use Google Sans Khmer Loopless (700 headline, 600 title); description/content/body/caption use Google Sans (400 body). English headline, title, description, content, body, caption, label, and button all use Inter.

## Exact family names, checked

- No Google Fonts family is literally named "Google Sans Khmer".
- Exact family **Google Sans** lists the Khmer subset and is now available under the SIL Open Font License, per Google Fonts FAQ: https://fonts.google.com/faq?tid=321124133
- Owner correction 2026-12-31: Khmer headline/head/title uses **Google Sans Khmer Loopless**; Khmer description/content/body uses exact family **Google Sans**, weights 400 to 700, loaded with the exact link below.

## Khmer font load link, exact

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap" rel="stylesheet">
```
- English family exact name: **Inter**.

## Fallback stack

```css
/* Khmer headline/title */ font-family: "Google Sans Khmer Loopless", "Google Sans", "Noto Sans Khmer", sans-serif;
/* Khmer content + English */ font-family: "Inter", "Google Sans", "Noto Sans Khmer", system-ui, sans-serif;
```

English Inter first; Khmer content glyphs fall through to Google Sans. Khmer headline/title elements set Loopless stack explicitly. Load weights 400, 500, 600, 700 only. Loopless load: https://fonts.googleapis.com/css2?family=Google+Sans+Khmer+Loopless:opsz,wght@17..18,400..700&display=swap

## Official sources

- Material 3 typography, applying type: https://m3.material.io/styles/typography/applying-type
- Material 3 typography, editorial treatments: https://m3.material.io/styles/typography/editorial-treatments
- Google Fonts FAQ, Google Sans license: https://fonts.google.com/faq?tid=321124133
- Google Sans Flex specimen: https://fonts.google.com/specimen/Google+Sans+Flex

Material 3 type scale: five roles, display, headline, title, body, label, each large, medium, small, 15 styles. Line height ratio about 1.2 for display, headline, title; about 1.5 for body and label. SNP body uses 1.6 for Khmer subscript readability. Contrast: large text 3:1, small text 4.5:1.

## SNP type scale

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
| Label Large | 14 / 20 | 600 | Button label, nav label, form label |
| Label Medium | 12 / 16 | 600 | Chip, caption |
| Label Small | 11 / 16 | 600 | Badge only, never body |

## Component mapping

- Hero heading: Display Large 57/64 weight 700, white on Deep Green #0C3D23.
- Section title: Headline Large 32/40 weight 700, Ink #14201A, only section title may center.
- Card title: Title Large 22/28 weight 600, Ink.
- Body: Body Large 16/26 weight 400, Ink; secondary Muted #4A5750.
- Caption: Label Medium 12/16 weight 600, Muted.
- Button label: Label Large 14/20 weight 600, white on Primary #14663A; large hero button 16px.
- Nav label: Label Large 14/20, Ink; active Active Green #147A08 bold, text only.
- Form label: Label Large 14/20 weight 600, Ink, always visible, never placeholder as label.
- Link: Sky #0284C7, underline when inside body text.
- SINCE 2013: Sky #0284C7 in header, white in footer.
- Khmer writing samples, large, English Inter beside each: សាលាអន្តរជាតិ SNP | SNP International School; សៀមរាប | Siem Reap; ទស្សនាសាលា | Book a Tour; ចុះឈ្មោះចូលរៀន | Enroll / Apply; កម្មវិធីសិក្សា | Programs / Curriculum; ទំនាក់ទំនង | Contact.
- Khmer headline sample, Google Sans Khmer Loopless weight 700: សាលាអន្តរជាតិ SNP រៀនដោយទំនុកចិត្ត.
- Khmer description/content paragraph sample, Google Sans weight 400, body 16px+ line height 1.6: សាលារបស់យើងជួយសិស្សឱ្យរៀនភាសាអង់គ្លេស និងភាសាខ្មែរ ដោយទំនុកចិត្ត សុវត្ថិភាព និងគុណភាព។ មាតាបិតាអាចមកទស្សនាសាលា និងសួរព័ត៌មានអំពីកម្មវិធីសិក្សាបាន។
- English headline sample, Inter weight 700: Learn with confidence at SNP International School.
- English description/content paragraph sample, Inter weight 400: Our school helps students learn English and Khmer with confidence, safety, and quality. Parents can book a tour and ask about our programs.
- Demo image rendered with actual downloaded Google Fonts files, not fallback: Inter 400/500/600/700, Google Sans Khmer Loopless 700 headline, Google Sans 400 description, verified Khmer glyphs 110 in cmap, no tofu.
- Font source CSS API: https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap
- Specimen: https://fonts.google.com/specimen/Google+Sans
- Specimen: https://fonts.google.com/specimen/Inter

## Do

- Do use Inter for English headline and description/content/body; Google Sans Khmer Loopless for Khmer headline/head/title; Google Sans for Khmer description/content/body.
- Do keep body 16px or larger on web, line height 1.6.
- Do use weight for hierarchy: 700 headings, 600 titles and labels, 400 body.
- Do keep headings short; display is for short important text only.
- Do test Khmer subscript stacking at 14px and 16px before shipping.

## Do not

- Do not use Kantumruy Pro. Removed 2026-12-31.
- Do not add a third font family, decorative font, serif, or script in body.
- Do not use body text below 14px on web. Label Small 11px is badge only.
- Do not use light weight 300 for body or small text.
- Do not letter-space Khmer text; it breaks subscript shaping.
- Do not recolor or redraw the logo with any font.

## Skill-ready prompt

```text
Use SNP Font Typography Library. English Inter headline and description/content/body. Khmer headline/head/title Google Sans Khmer Loopless 700/600. Khmer description/content/body Google Sans 400. Kantumruy Pro removed. Khmer headline sample: សាលាអន្តរជាតិ SNP រៀនដោយទំនុកចិត្ត. Khmer description sample: សាលារបស់យើងជួយសិស្សឱ្យរៀនភាសាអង់គ្លេស និងភាសាខ្មែរ ដោយទំនុកចិត្ត សុវត្ថិភាព និងគុណភាព។
Stacks: headline Khmer "Google Sans Khmer Loopless", "Google Sans", "Noto Sans Khmer"; content/English "Inter", "Google Sans", "Noto Sans Khmer", system-ui.
Weights 400 body, 600 title/label/button/nav/form, 700 display/headline.
Scale: Display 57/64, 45/52, 36/44. Headline 32/40, 28/36, 24/32.
Title 22/28, 16/24, 14/20. Body 16/26, 14/22, 12/18. Label 14/20, 12/16, 11/16 badge only.
Body minimum 16px web, line height 1.6. Ink #14201A, Muted #4A5750,
Primary #14663A action, Sky #0284C7 link/info, Active #147A08 active nav text.
Contrast small 4.5:1, large 3:1. No decorative font, no letter-spacing on Khmer.
```
