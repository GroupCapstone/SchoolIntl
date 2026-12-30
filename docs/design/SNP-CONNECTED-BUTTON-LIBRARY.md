# SNP Connected Button Library

Material 3 Expressive connected button group and shape morphing, in SNP final 12-token palette only. Solid colors only, no gradient, no reference pink/purple/blue, no fake logo. Logo untouchable.

Demo image: `SNP-CONNECTED-BUTTON-GOOGLE-DEMO.png` (PC 1680 x 1500). Previous demo `SNP-CONNECTED-BUTTON-LIBRARY-DEMO.png` is superseded, user said it looked bad.

## Official Google source (governing, checked 2026-12-31)

- Overview: https://m3.material.io/components/button-groups
- Guidelines: https://m3.material.io/components/button-groups/guidelines
- Specs: https://m3.material.io/components/button-groups/specs
- Accessibility: https://m3.material.io/components/button-groups/accessibility
- Shape morph: https://m3.material.io/styles/shape/shape-morph
- Icon buttons specs: https://m3.material.io/components/icon-buttons/specs
- Buttons overview: https://www.material.io/components/buttons/overview

## Corrected official spec

- Two variants: **standard** and **connected**. Connected replaces deprecated segmented button, for single-select, multi-select, selection-required toggle patterns. Do not use connected when none can be toggled.
- Anatomy: invisible container only, adds padding between buttons and modifies button shape, no color of its own. Buttons/icon buttons inside carry filled/tonal/outlined/elevated style. Avoid text/standard icon buttons with no container.
- Same size and same shape for all buttons in a group by default. Mix sizes only for hero moments. Shape difference reserved for selected/key interaction.
- Connected: span container width (max-width on large windows), equal wider buttons, gap **2dp** every size, outer corner **Full** (round) or square corner XS 4 / S 8 / M 8 / L 16 / XL 20dp, inner corner XS 4 / S 8 / M 8 / L 16 / XL 20dp. Selecting/pressing changes only that button shape, neighbors unaffected. Do not mix color styles in connected group.
- Standard: container hugs content, padding between buttons XS 18 / S 12 / M 8 / L 8 / XL 8dp so target stays 48dp. Pressed/selected button changes width, shape, padding; adjacent buttons move and temporarily change width. Toggle selected also changes color.
- Sizes (height): XS **32dp**, S **40dp** default, M **56dp**, L **96dp**, XL **136dp**. Icon: XS/S 20dp, M 24dp, L 32dp, XL 40dp. Icon-label gap 8dp (L 12, XL 16). Leading/trailing padding XS/S 16, M 24, L 48, XL 64dp.
- Shape morph: round resting **Full**, square resting XS/S 12 / M 16 / L/XL 28dp, pressed XS/S 8 / M 12 / L/XL 16dp. Selected shape changes round to square or square to round. Shape morph uses expressive motion scheme by default, standard scheme optional. Web shape morph API not currently available per Google, implement with CSS border-radius/width transition.
- Single line always, never wrap. Overflow collapses trailing buttons into overflow menu at small breakpoints.
- Accessibility: each button minimum **48x48dp** target, XS/S connected minimum width 48dp, do not reduce padding. Container not focusable, focus lands first button, Tab to group, arrow keys inside, Space/Enter select. Assistive tech must navigate each button and identify selected. Icon-only needs aria-label, toggle needs aria-pressed/selected state.
- SNP mapping: unselected Leaf Soft #E3F4E8 Ink text, selected Primary #14663A white bold, pressed Deep #0C3D23, focus Sky #0284C7 outline, Gold #F2B705 achievement only with Ink text. Solid only.

## Reference reading

From the 4 reference images, take shape only, never their colors:
- Connected segmented group, items touch with a small gap.
- Selected item is a full pill and expands wider.
- Unselected items are soft rounded rectangles.
- Icon + label, icon-only circle/oval, number pill, and more-menu circle variants.
- Shape morphs on press/select: corner radius grows, width expands.

## Components (full names)

1. **Nav Connected Group** — Home / Programs / Admissions / Contact. Selected Primary full pill, others Leaf Soft rounded 16.
2. **Filter Chips Connected** — All / Early Years / Primary / Secondary. One active only.
3. **Icon-Only Connected Group** — circle unselected, oval selected, expands.
4. **Label + Icon Connected Group** — Book a Tour / Inquire / Fees.
5. **Size Selector Connected Group** — Small / Medium / Large / XL, selected shows check and expands.
6. **Toggle Connected Group** — Day / Week / Month, selected Deep Green.
7. **Number / Pagination Pill Group** — 0 / 1 / 2 / 3 plus more circle button.
8. **Shape Morph State Button** — Default, Hover, Pressed, Selected, Focus Visible, Gold Award.

## Color tokens (12 only)

| Token | Hex | Role in this library |
|---|---|---|
| Deep Green | #0C3D23 | Pressed fill, toggle selected |
| Primary Green | #14663A | Selected fill, white bold text |
| Active Green | #147A08 | Active text/icon accent |
| Leaf Soft | #E3F4E8 | Unselected fill |
| Sky Blue | #0284C7 | Focus outline, technology icon group selected |
| Sky Soft | #EAF3FF | Icon-only unselected fill |
| Gold | #F2B705 | Achievement button, Ink text only |
| Error Red | #C62828 | Error state only, never decoration |
| Ink | #14201A | Unselected text, icon |
| Muted | #4A5750 | Disabled text, helper |
| Background | #F6F8F6 | Page background, disabled fill |
| Borderline | #D5DDD8 | Inactive chip border, divider |

White is literal white for surfaces. No other colors.

## CSS variables

```css
:root{
  --snp-deep:#0C3D23; --snp-primary:#14663A; --snp-active:#147A08;
  --snp-leaf-soft:#E3F4E8; --snp-sky:#0284C7; --snp-sky-soft:#EAF3FF;
  --snp-gold:#F2B705; --snp-error:#C62828; --snp-ink:#14201A;
  --snp-muted:#4A5750; --snp-bg:#F6F8F6; --snp-borderline:#D5DDD8;
  --btn-h:48px; --btn-h-lg:56px; --btn-gap:2px; --btn-pad-x:24px;
  --btn-icon:24px; --btn-icon-gap:8px;
  --shape-unselected:16px; --shape-hover:28px; --shape-selected:9999px;
  --morph:200ms cubic-bezier(.2,0,0,1);
}
.snp-connected{display:flex;gap:var(--btn-gap)}
.snp-connected button{
  height:var(--btn-h);padding:0 var(--btn-pad-x);
  border:1px solid transparent;border-radius:var(--shape-unselected);
  background:var(--snp-leaf-soft);color:var(--snp-ink);
  display:inline-flex;align-items:center;gap:var(--btn-icon-gap);
  font:600 16px/1 "Kantumruy Pro",sans-serif;cursor:pointer;
  transition:border-radius var(--morph),background var(--morph),
    color var(--morph),flex-grow var(--morph),transform var(--morph);
}
.snp-connected button svg{width:var(--btn-icon);height:var(--btn-icon)}
.snp-connected button:hover{border-radius:var(--shape-hover);color:var(--snp-primary)}
.snp-connected button:active{border-radius:var(--shape-selected);transform:scale(.97);background:var(--snp-deep);color:#fff}
.snp-connected button[aria-pressed="true"]{
  border-radius:var(--shape-selected);background:var(--snp-primary);
  color:#fff;font-weight:700;flex-grow:1.25; /* width expands */
}
.snp-connected button:focus-visible{outline:3px solid var(--snp-sky);outline-offset:3px}
.snp-connected button:disabled{background:var(--snp-bg);color:var(--snp-muted);border-color:var(--snp-borderline);cursor:not-allowed}
@media (prefers-reduced-motion:reduce){.snp-connected button{transition:none}}
```

Variants: `.is-lg` height 56; `.is-chip` inactive white with Borderline border; `.is-icon-only` min-width 48, selected oval min-width 72; `.is-sky` selected Sky; `.is-gold` Gold with Ink text; `.is-number` min-width 56.

## Shape morph rules

| State | Radius | Fill | Text | Width |
|---|---:|---|---|---|
| Default unselected | 16 | Leaf Soft #E3F4E8 | Ink | normal |
| Hover | 28 | Leaf Soft | Primary | normal |
| Pressed | 9999 | Deep #0C3D23 | White bold | scale 0.97 |
| Selected | 9999 | Primary #14663A | White bold | expands, flex-grow 1.25 |
| Focus visible | 9999 | White | Primary | Sky outline 3px, offset 3 |
| Disabled | 16 | Background #F6F8F6 | Muted | normal, Borderline border |

- Morph duration **200ms**, one easing for radius, fill, width, scale.
- Only one selected per group, unless the group is a true multi-toggle, then each selected item morphs the same way.
- Outer ends of the group may be full pill; inner items keep 16 until selected.
- Selected check icon is allowed in size selector; keep icon 24, gap 8.
- Reduced motion: no morph, state changes instantly.

## Specs

- Height **48** default, **56** large/nav/number.
- Connected gap **2**. Padding x **24**. Icon **24**, icon-text gap **8**.
- Touch target minimum **48 x 48**.
- Font Kantumruy Pro, label 16px or larger, selected bold.

## Accessibility

- Use real `button` elements. Selected state with `aria-pressed="true"` or `aria-current` for nav, never color alone.
- Icon-only buttons need `aria-label`.
- Focus outline Sky #0284C7, 3px, offset 3, always visible on keyboard focus.
- White text only on Primary, Deep, Sky large/bold. Gold always Ink text. Error is text plus icon, never color alone.
- Keyboard: Tab to group, arrow keys move inside group where it acts as one control, Enter/Space selects.

## Do and do not

Do:
- Do keep selected full pill and wider than unselected.
- Do keep unselected soft: Leaf Soft or white Borderline.
- Do morph radius 16 to 9999 in 200ms.
- Do use Sky only for focus and technology group.

Do not:
- Do not use gradient, pink, purple, or reference blue.
- Do not use square buttons, colored shadows, or white text on Gold.
- Do not select two items in a single-choice group.
- Do not shrink touch target below 48.
- Do not add any element to the logo.

## Skill-ready prompt

```text
Use SNP Connected Button Library, Material 3 Expressive shape morphing.
12 tokens only: Deep #0C3D23, Primary #14663A, Active #147A08, Leaf Soft #E3F4E8,
Sky #0284C7, Sky Soft #EAF3FF, Gold #F2B705, Error #C62828, Ink #14201A,
Muted #4A5750, Background #F6F8F6, Borderline #D5DDD8. Solid only, no gradient.
Connected group gap 2, height 48 default / 56 large, padding 24, icon 24 gap 8.
Unselected Leaf Soft radius 16 Ink text. Hover radius 28. Pressed Deep radius 9999 scale .97.
Selected Primary radius 9999 white bold, width expands flex-grow 1.25. Morph 200ms.
Focus Sky outline 3px offset 3. Gold Ink text only. One selected per group.
aria-pressed for selected, aria-label for icon-only, reduced-motion off.
Always include image demo, PC view.
```
