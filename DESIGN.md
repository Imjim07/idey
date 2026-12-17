# Idey — Design System
> Proof of presence, on a clean white page.

**Version:** 0.1 (14 Dec 2026). Adapted from the "Visitors" style reference, then corrected for contrast, for Idey's buyers, and for use at the gate.
**Theme:** light. The gate screen has its own high-contrast mode (see §7).

Idey is a white-canvas product with a grayscale base and **one violet action colour**. Type is geometric and tightly tracked so it feels engineered, not decorative. Surfaces are flat, with hairline borders, pill-shaped controls and very little shadow. Colour is used for meaning only: an action, a status, or one of the three modules. Never as decoration.

The reference was built for an analytics tool used by developers at a desk. Idey is used by **school proprietors, estate executive committees and facility managers** (on desktop and mobile), and by **guards and staff on cheap Android phones, often outdoors in sun.** Every rule below serves those users first.

---

## 1. Rules that override the reference

1. **All text meets WCAG AA (4.5:1) on its background.** Several reference colours fail. They're replaced in §2, with the measured ratios shown.
2. **Never use colour alone to show meaning.** GRANTED or DENIED, late or on time, and paid or owed always carry a word and an icon too.
3. **No fake social proof.** No partner logos, testimonials, user counts or "trusted by…" until they're real.
4. **No security claims that aren't true.** Never write "screenshot-proof", "100% secure" or "stops theft". Say "every check-in logged and traceable".
5. **Assume weak, costly mobile data.** The landing page must weigh under 500 KB (excluding the hero image) and be usable on a 3G connection.

---

## 2. Colour tokens

Contrast ratios are measured against white (#ffffff).

### Neutrals
| Name | Value | Token | Contrast | Role |
|---|---|---|---|---|
| Carbon | `#181925` | `--color-carbon` | 17.9 | Headings, primary text, nav. Never use pure #000. |
| Graphite | `#666666` | `--color-graphite` | 5.74 | Secondary text, captions, body copy on marketing pages |
| Slate | `#737373` | `--color-slate` | 4.74 | Muted text, inactive tabs, labels. **Replaces Ash for any text you need to read.** |
| Ash | `#999999` | `--color-ash` | 2.85 ✗ | Placeholders, disabled states and decorative icons **only**. Never for readable text. |
| Fog | `#e8e8e8` | `--color-fog` | n/a | 1px borders, table gridlines, dividers |
| Mist | `#f5f5f5` | `--color-mist` | n/a | Input fills, ghost-button hover, disabled fills |
| Linen | `#fafafa` | `--color-linen` | n/a | Alternate section bands |
| Paper | `#ffffff` | `--color-paper` | n/a | Page canvas, cards |

### Action (one colour, one job)
| Name | Value | Token | Contrast | Role |
|---|---|---|---|---|
| Idey Violet | `#5b4fe6` | `--color-violet` | 5.67 with white text | **Primary button fill**, focus ring, active tab underline, links. The only action colour. |
| Lavender | `#918df6` | `--color-lavender` | 2.86 ✗ | Decoration and tints only: selected-row background at 12% opacity, gradient endpoint, illustration. **Never a fill with white text.** (The reference used it that way, and it fails at 2.86.) |
| Violet Wash | `#efeefe` | `--color-violet-wash` | n/a | Selected states, soft highlight bands, the icon-circle background on light cards |

> Iris (#9580ff) from the reference is dropped. A second, nearly identical violet only adds noise.

### Status (always paired with a word and an icon)
| Meaning | Text / icon | Wash background | Use |
|---|---|---|---|
| Success / Granted / On time / Paid | `#1a7f37` (5.08) `--color-success` | `#def6e4` `--color-success-wash` | Check-in accepted, gate GRANTED, dues paid |
| Warning / Late / Pending | `#b45309` (5.02) `--color-warning` | `#fff4e0` `--color-warning-wash` | Late arrival, pass pending, generator log overdue |
| Danger / Denied / Absent / Owing | `#c62828` (5.62) `--color-danger` | `#fde8e8` `--color-danger-wash` | Gate DENIED, absent, diesel mismatch, dues owed |

> The reference's Mint (#33c758, 2.22) and Amber (#ffa600, 1.96) fail as text. They may appear only as chart fills or decoration.

### Module colours (one per module, icons and tags only)
| Module | Icon fill (white glyph, ≥3:1) | Text variant | Token |
|---|---|---|---|
| Schools: staff attendance | `#1d5fd6` | `#1d5fd6` (5.74) | `--color-mod-schools` |
| Estates: gate, guards, visitors | `#d6409f` | `#a3287a` | `--color-mod-estates` |
| Facilities: generator, diesel, equipment | `#b45309` | `#b45309` | `--color-mod-facilities` |

Rule: one module colour per component. Don't mix them.

---

## 3. Typography

**Family:** OpenRunde (SIL OFL; self-host). Fallback: Inter, then the system sans.
- Load **only weights 400 and 600**, as WOFF2, subset to Latin. Weight 500 falls back to 600. This keeps the font payload under about 60 KB.
- `font-display: swap`.

| Role | Size | Weight | Line height | Tracking | Token |
|---|---|---|---|---|---|
| display | 56px desktop / 36px mobile | 600 | 1.08 | -0.045em | `--text-display` |
| heading-lg | 44px / 30px | 600 | 1.05 | -0.02em | `--text-heading-lg` |
| heading | 32px / 26px | 600 | 1.2 | -0.017em | `--text-heading` |
| heading-sm | 22px | 600 | 1.2 | -0.013em | `--text-heading-sm` |
| subheading | 18px | 400 | 1.4 | -0.018em | `--text-subheading` |
| body | 16px | 400 | 1.55 | -0.02em | `--text-body` |
| label / button | 15px | 600 | 1.2 | -0.015em | `--text-label` |
| caption | 13px | 400 | 1.4 | -0.01em | `--text-caption` |

- Minimum text size is **13px** everywhere and **16px for inputs** (anything smaller makes iOS zoom in).
- Tight tracking is for headings only. Never tighten body copy beyond -0.02em.

---

## 4. Spacing, shape, elevation

- **Base unit:** 4px. Scale: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96.
- **Page max width:** 1200px. **Section gap:** 96px desktop / 64px mobile. **Card padding:** 32px / 20px mobile.
- **Radius:** buttons, chips and tags 9999px (the pill is the signature) · cards 16px · tables 20px · inputs 10px · images 12px.
- **Touch targets:** at least 44 × 44px on mobile, and 56px on the gate screen.
- **Shadows** (the most you can use):
  - `--shadow-1`: `0 1px 1px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.05)` for buttons
  - `--shadow-2`: `0 1px 3px rgba(0,0,0,.06), 0 8px 16px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.02)` for floating panels and the hero product card
  - Never use heavier drop shadows.

---

## 5. Components

### Primary button
Pill, Idey Violet `#5b4fe6` fill, white 15px/600 text, padding 12px 22px, `--shadow-1`. Hover: `#4f46e5`. Focus: a 3px Violet Wash ring plus a 2px violet outline. Disabled: Mist fill with Ash text.

### Secondary button
Pill, white fill, 1px Fog border, Carbon text, `--shadow-1`. Hover: Mist fill.

### Ghost / text link
No fill, Carbon text, underline on hover. Inline links use Idey Violet.

### Announcement chip
Pill, white fill, 1px Fog border, padding 6px 12px. A short tag in Idey Violet (e.g. `PILOT`) plus Carbon text. **Only make true statements** ("Pilot programme now open in Lagos"), never MRR or customer counts you don't have.

### Navigation pill
A single centred pill bar: white, 1px Fog border, `--shadow-1`. Logo on the left, 3–4 links, one primary button on the right. On mobile it collapses to logo + menu + CTA.

### Feature card
Transparent, no border. A 44px icon circle in the module colour with a white glyph, then a heading-sm in Carbon, then body text in Graphite. Left-aligned on mobile, centred in 3-column grids.

### Module card (landing page, one per buyer)
White, 1px Fog border, 16px radius, 32px padding. A module-colour tag chip at the top ("Schools"), a heading, three short outcome bullets, and a text link ("How it works for schools →").

### Status pill
Pill, wash background, status-colour text and icon, 13px/600. Always includes the word: `● On time`, `● Late 14 min`, `● Denied`.

### Metric tile (dashboard)
White, 1px Fog border, 16px radius, 16px padding. Label in Slate at 13px, value in Carbon at 28px/600, change shown as a status pill (not bare coloured text).

### Data table
White, 1px Fog gridlines, 20px container radius, no striping. Header in Carbon 13px/600, body in Graphite 14px. On mobile, rows become stacked cards rather than scrolling sideways.

### Waitlist form
Fields: full name, organisation name, type (School / Estate / Facility / Other), size (staff or houses), role, phone (WhatsApp). Inputs: Mist fill, 1px Fog border, 10px radius, 16px text, visible labels above fields (not placeholder-only). Show errors inline in danger colour, with a text explanation.

---

## 6. Imagery and iconography

- **Hero artwork:** a real product UI mockup in a white floating card (`--shadow-2`) over a soft gradient band. Show realistic Nigerian context in the mock data: Nigerian names, Lagos estates, ₦ amounts, 7:30 a.m. assembly times.
- **People:** the reference uses none. For Idey, real photography of Nigerian staff, guards and gates is allowed **only if it's your own photography or properly licensed**. No obvious stock-photo models. Until you have real photos, use UI only.
- **Icons:** solid, single-colour glyphs (e.g. Phosphor Fill or Lucide). One icon set only.
- **Logo placeholder:** the wordmark "idey" in OpenRunde 600, lowercase, Carbon, with one violet dot (e.g. as the tittle on the *i*, suggesting "present"). To be finalised.

### Gradients (backgrounds only)
- Hero band: `linear-gradient(to right in oklab, #c9dcff 0%, #efeefe 55%, #918df6 100%)`
- Skeleton shimmer: `linear-gradient(90deg, #eeeeee 25%, #e2e2e2 50%, #eeeeee 75%)`
- Never on buttons, cards or text.

---

## 7. Gate mode (guard and staff check-in screens)

The reference has nothing for this. It's Idey's most important screen and must work outdoors, in sun, on a cheap phone, operated one-handed by someone in a hurry.

- **Contrast:** Carbon `#181925` background, white text, minimum 18px body and 28px for key values.
- **Result screen fills the whole display:**
  - GRANTED: success `#1a7f37` background, white ✓ icon at 96px, the word "GRANTED" at 40px/600, the guest name and host house below.
  - DENIED: danger `#c62828` background, white ✕ icon, the word "DENIED", and the reason ("Code expired", "Already used").
  - HOLD: warning `#b45309` background, "CALL RESIDENT", and a one-tap call button.
- **Targets:** at least 56px tall. The main action sits in the bottom third of the screen, within thumb reach.
- **Short haptic or vibration feedback on result** where the device supports it.
- **Offline:** if the network drops, show a clear "Offline: verifying from saved list" banner in warning colour. Never fail silently.
- **Languages:** keep strings ready to translate. Pidgin variants are planned (e.g. "E don enter ✓").

---

## 8. Landing-page layout (phase 1)

1. Nav pill.
2. Hero, centred: announcement chip ("Pilot programme now open in Lagos") → display headline → one-line subtext → primary CTA "Join the pilot waitlist" plus secondary "See how it works" → hero product mockup on a gradient band.
3. "One system, three places" heading → three module cards (Schools · Estates · Facilities).
4. How it works: 3 steps (Set the rules → People check in → You get proof), using a 3-column grid of feature cards.
5. Proof section: "Every check-in is logged, timestamped and traceable." Show a sample audit-log table, mock data clearly marked "Sample".
6. Waitlist form on a Linen band.
7. Footer: wordmark, email/WhatsApp contact, "Built in Lagos", © year. No placeholder social icons that link nowhere.

**Copy rules:** use the buyer's own words for their pain (from the pilot conversations). Short sentences. No jargon such as "SaaS", "policy engine" or "multi-tenant" on the landing page.

---

## 9. CSS custom properties

```css
:root {
  /* Neutrals */
  --color-carbon: #181925;
  --color-graphite: #666666;
  --color-slate: #737373;
  --color-ash: #999999;
  --color-fog: #e8e8e8;
  --color-mist: #f5f5f5;
  --color-linen: #fafafa;
  --color-paper: #ffffff;

  /* Action */
  --color-violet: #5b4fe6;
  --color-violet-hover: #4f46e5;
  --color-lavender: #918df6;
  --color-violet-wash: #efeefe;

  /* Status */
  --color-success: #1a7f37;
  --color-success-wash: #def6e4;
  --color-warning: #b45309;
  --color-warning-wash: #fff4e0;
  --color-danger: #c62828;
  --color-danger-wash: #fde8e8;

  /* Modules */
  --color-mod-schools: #1d5fd6;
  --color-mod-estates: #d6409f;
  --color-mod-estates-text: #a3287a;
  --color-mod-facilities: #b45309;

  /* Type */
  --font-sans: 'OpenRunde', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --text-display: clamp(36px, 6vw, 56px);
  --text-heading-lg: clamp(30px, 4.5vw, 44px);
  --text-heading: clamp(26px, 3.5vw, 32px);
  --text-heading-sm: 22px;
  --text-subheading: 18px;
  --text-body: 16px;
  --text-label: 15px;
  --text-caption: 13px;

  /* Space & layout */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --space-16: 64px; --space-24: 96px;
  --page-max: 1200px;

  /* Radius */
  --radius-pill: 9999px;
  --radius-card: 16px;
  --radius-table: 20px;
  --radius-input: 10px;
  --radius-image: 12px;

  /* Elevation */
  --shadow-1: 0 1px 1px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.05);
  --shadow-2: 0 1px 3px rgba(0,0,0,.06), 0 8px 16px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.02);
}
```

---

## 10. Dashboard components (React + shadcn + coss ui)

The product dashboard (phase 1 onwards) uses **shadcn/ui project structure, Tailwind CSS v4 and TypeScript**, with these component sources:

- **Table, Frame, Badge, Avatar** come from **coss ui** (coss.com/ui), installed through the shadcn CLI into `components/ui/`. Reference look: the 21st.dev pattern "v-table-6" (a framed table with avatar and name, then status badges).
- Install with: `npx shadcn@latest add @coss/frame @coss/table @coss/badge @coss/avatar`. If a registry name fails, use the direct form `https://coss.com/ui/r/<name>.json`. The badge depends on `@base-ui/react` and `class-variance-authority`.
- Never hand-write look-alikes of these components, and never invent the missing `*-utils` files a copied snippet imports. Install the real ones.

### Token mapping: shadcn/coss variables → Idey tokens
The snippet's own colours (`#10b981`, `#3b82f6`, `#f59e0b`) are **not used**. Map the theme variables to Idey's tokens in `app/globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #181925;
  --muted: #f5f5f5;
  --muted-foreground: #737373;   /* Slate: passes 4.5:1 */
  --border: #e8e8e8;             /* Fog */
  --input: #e8e8e8;
  --primary: #5b4fe6;            /* Idey Violet */
  --primary-foreground: #ffffff;
  --ring: #5b4fe6;
  --radius: 1rem;                /* 16px cards */

  --success: #1a7f37;
  --success-foreground: #1a7f37;
  --warning: #b45309;
  --warning-foreground: #b45309;
  --destructive: #c62828;
  --destructive-foreground: #c62828;
  --info: #1d5fd6;
  --info-foreground: #1d5fd6;

  --font-sans: 'OpenRunde', 'Inter', ui-sans-serif, system-ui, sans-serif;
}
```
After installing, check each badge variant as it actually renders: badge text must stay at least 4.5:1 against the badge background. If a variant puts text on a tint too dark to pass, adjust the tint, never the rule.

Dark mode: not in scope yet. Leave any `.dark` block out until it's designed.

### The staff table (first use of the pattern)
Columns: **Staff** (avatar, name, role in Slate) · **Time** · **Proof** · **Status**.
- **Status badge** variants: `success` = "On time", `warning` = "Late 11 min", `destructive` = "Not in yet", `outline` = "Excused". Each always shows its word, and an icon where space allows.
- **No role badge.** In Idey, "Mathematics" or "Bursar" is a job title, not a permission level. Show it as plain Slate text under the name.
- **Avatars:** initials fallback only. **No stock photos and no Unsplash faces**, ever. Later, the person's own check-in selfie may show as the avatar, visible to admins only.
- **Responsive:** at widths under 640px each row becomes a stacked card. Never make the table scroll sideways on phones.
- **Data:** typed props (`rows: StaffCheckIn[]`). No hard-coded members inside the component. The demo page uses the sample Nigerian staff from the landing-page mockup.
- **Where it lives:** the phase 1 owner dashboard's "Today" board. **Not** on the landing page.

---

## 11. Do / Don't

**Do**
- Use Idey Violet for the one primary action per view, and nothing else.
- Pair every status colour with a word and an icon.
- Keep the pill shape on every button, chip and tag.
- Use 1px Fog borders for structure. Keep shadows to the two levels above.
- Test every screen at 360px wide, and the gate screen in direct sunlight.

**Don't**
- Don't use Lavender `#918df6` or Ash `#999999` for readable text or button fills.
- Don't use pure black.
- Don't use gradients on buttons, cards or text.
- Don't show fake logos, testimonials, counts or security claims.
- Don't mix module colours in one component.
