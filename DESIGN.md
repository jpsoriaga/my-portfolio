# DESIGN.md — Jaypee's design system

**Vibe:** Apple-like, clean minimalism. Quiet, precise, nothing extra.
Agents: follow this file over your own taste. When in doubt, remove it.

---

## 1. Principles

1. **Less, then less again.** Every element must earn its place. If removing it loses nothing, remove it.
   Don't: decorative dots, badges, labels, backgrounds, icons "for flavor".
2. **Content is the hero.** Text and screenshots carry the page. The UI around them is almost invisible.
3. **One focal point per screen.** One thing is clearly most important.
4. **Hierarchy through weight and gray, not size or color.** Use `--text` / `--text-2` / `--text-3` and 400/500/600.
5. **No color in the UI.** Grayscale only. Color comes from screenshots and project icons. No accent dots, no tinted chips.
6. **Never nest containers.** Max ONE container per item (a 1px border OR a filled bg, never both, never card-in-card).
7. **Consistency over cleverness.** Same problem → same solution everywhere.
8. **Motion explains, never decorates.** Fast start, soft landing. No loops, bounces or flourishes. Quiet by default; expressive only when a moment needs it (§7 Expressive moments).
9. **Every action answers.** Hover, press and focus are visible within 100ms.
10. **Design all the states.** Empty, loading, error, long text, missing image.
11. **Accessible by default.** ≥4.5:1 body contrast, visible focus, 44px tap targets, reduced motion.
12. **Size the page to its job.** Personal pages are small and quiet. Big headlines are for product landing pages only.

---

## 2. Theme

**One theme per project. No light/dark toggle.**
A project is either light or dark, decided once by its content. Personal portfolio = **light**.
Do not ship a theme switcher unless the project's own spec asks for one.

---

## 3. Color tokens (grayscale)

| Token        | Light                | Dark                     | Use |
|--------------|----------------------|--------------------------|-----|
| `--bg`       | `#FAFAFA`            | `#0A0A0A`                | Page |
| `--surface`  | `#FFFFFF`            | `#141414`                | Rare: only for overlays/menus |
| `--fill`     | `rgba(0,0,0,.04)`    | `rgba(255,255,255,.06)`  | Hover fill, selected tab |
| `--text`     | `#111111`            | `#EDEDED`                | Primary |
| `--text-2`   | `rgba(0,0,0,.56)`    | `rgba(255,255,255,.56)`  | Secondary, paragraphs |
| `--text-3`   | `rgba(0,0,0,.38)`    | `rgba(255,255,255,.38)`  | Meta, years, captions |
| `--border`   | `rgba(0,0,0,.08)`    | `rgba(255,255,255,.08)`  | Hairlines |
| `--focus`    | `#111111`            | `#EDEDED`                | Focus ring |

No accent color in the UI. Links are `--text` with an underline in `--border` that darkens on hover.

---

## 4. Typography

- **One font:** `Inter` (or `-apple-system, "SF Pro Text"`), weights 400 / 500 / 600. No mono in UI.
- Weights: name / page title 600; item titles 500; secondary text (`--text-2` and `--text-3`: paragraphs, categories, years, labels, footer) 500, so grey text stays firm on the light background. Hierarchy between a title and its secondary line comes from the grey, not the weight.
- Letter-spacing: `-0.01em` on body, `-0.02em` on headings.

| Token       | Size | Line-height | Use |
|-------------|------|-------------|-----|
| `--fs-sm`   | 13px | 1.45 | Meta, years, tags, nav |
| `--fs-base` | 15px | 1.6  | Body (most text) |
| `--fs-lg`   | 17px | 1.5  | Name / page title on personal pages |
| `--fs-h1`   | clamp(40px, 6vw, 64px) | 1.05 | Product landing pages ONLY |

No uppercase labels. No eyebrows. Section names, if needed, are `--fs-sm` `--text-3` sentence case.

---

## 5. Spacing & layout

- 4px base: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128`.
- Personal pages: one centred column, `max-width: 640px` (`--column`). Intro, labels, projects, every section below and the footer share the exact same left and right edges. No wider grids.
- Below 640px everything is full width with the same 24px side padding.
- Section gap: the same between every section: 96px from 640px (`--section-gap-lg`), 64px below (`--section-gap`).
- Section label → content: 16px everywhere. Item gaps: 24px for text rows, 48px between featured project cards and the compact list, 8px between compact project rows.
- Hover fills on full-width rows may extend 8px past the column (negative margin + matching padding) so the row content keeps the column edge.

---

## 6. Shape

- Images/screenshots: `12px` radius, 1px `--border`.
- Buttons/inputs/tabs: `8px` radius.
- Avatars: `50%` or `10px`, pick one per project.
- No shadows on the page. Shadow only on floating overlays: `0 8px 30px rgba(0,0,0,.08)`.

---

## 7. Motion (smooth ease-out, Apple-like)

```css
--ease-out:    cubic-bezier(0.23, 1, 0.32, 1);   /* default for everything */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* element moving A → B on screen */

--dur-fast: 150ms;  /* hover, color, press */
--dur-base: 300ms;  /* card press, arrow nudge */
--dur-slow: 700ms;  /* scroll reveal, image hover */
```

Motion tokens beyond the three durations: `--reveal-y: 16px`, `--reveal-blur: 8px`, `--stagger-intro: 80ms`, `--stagger-row: 60ms`, `--press-scale: .97`, `--press-scale-icon: .94`, `--press-scale-card: .98`, `--hover-scale-media: 1.02`, `--hover-scale-thumb: 1.04`, `--arrow-shift: 2px`, `--swap-shift: 100%`, `--stagger-letter: 30ms`.

These are the only animations allowed:

- **Scroll reveal:** every block (intro parts, each section label, each project, each about section, contact, footer) as it enters the viewport, once only. From opacity 0, `blur(8px)`, `translateY(16px)` to opacity 1, `blur(0)`, `translateY(0)`; `--dur-slow`, `--ease-out`. Intro items stagger 80ms on page load. Featured items and compact rows stagger 60ms.
- **Project image hover:** featured screenshot `scale(1.02)`, compact-row thumbnail `scale(1.04)`; both `--dur-slow`, `--ease-out`. Wrappers have `overflow: hidden`, so images scale inside their border.
- **Project item press:** `scale(0.98)`, `--dur-base` (featured cards and compact rows).
- **Buttons / icon links:** color + background at `--dur-fast`; press `scale(0.97)` (small round icon buttons `0.94`) at `--dur-fast`.
- **Kbd shortcut (Press C):** the key cap presses `scale(0.94)` with `--fill` background and `--text-3` border at `--dur-fast`, on click and while the real key is held. On copy, the line turns over in place: `to copy my email` rolls up one line and blurs out while `Copied` (`--text`) rolls up in, letters staggered 30ms (`--stagger-letter`), all `--dur-base` `--ease-out`, clipped to one line so nothing shifts. After about 1.8s it rolls back.
- **Arrows (↗ / →):** on hover, translate 2px in their direction, `--dur-base`, `--ease-out`.
- **Text links:** underline color change only, `--dur-fast`.
- Only `transform`, `opacity` and `filter: blur`. No loops, bounce, spin, parallax, animated backgrounds, tab indicators or toasts.
- `prefers-reduced-motion`: no blur, translate or scale; an opacity fade of 150ms only.

### Expressive moments (only when needed)

Quiet is the default. A moment can be more expressive when plain feedback would feel flat **and** the motion answers something the user just did. The `Press C` → `Copied` text roll is the reference example.

- **When it's allowed:** confirming a user action (copy, send, save, submit), a state change the user should notice, or the single focal moment on a page. Never on idle, scroll or page load beyond the normal reveal.
- **How far it can go:** text swaps that roll in place, per-letter or per-word stagger (`--stagger-letter`), blur-to-sharp, a short slide within the element's own box. Still `transform`, `opacity` and `filter: blur` only, `--ease-out`, done within ~600ms.
- **Limits:** at most one expressive moment on screen at a time; it must not shift layout (stack states in one grid cell, clip to the line); it must settle back to the quiet state on its own; no colour, bounce, overshoot, loops, confetti or sound.
- **Tokens:** add any new value as a named motion token in `index.css`, give it a reduced-motion value (shift `0`, stagger `0ms`), and list it here.
- **Accessibility:** if the moving text carries meaning, mark it `aria-hidden` and announce the result in an `aria-live` region.
- **Test:** if the quiet version already feels clear, use the quiet version.

---

## 8. Components

- **Button:** height 36px, padding `0 14px`, 8px radius, `--fs-sm` 500. Primary = `--text` bg / `--bg` text. Secondary = `--fill` bg. Max one primary per screen.
- **Link:** `--text`, underline `--border`, underline → `--text-3` on hover.
- **Tags:** plain `--fs-sm` `--text-3` text separated by ` · `. No chips.
- **Featured project:** screenshot (16:10, `object-fit: cover`, `object-position: top`, 12px radius, 1px `--border`) → title row (name 500 + year `--text-3` right-aligned) → category `--text-2`. Optional award line, `--fs-sm` `--text-3` (e.g. `6th place · AppBuildersPH Hackathon 2026`).
- **Compact project row:** thumbnail 64×40 (`--r-thumb` 6px, 1px `--border`, cover, top) → name 500 + category `--text-2` stacked → year `--text-3` right-aligned. About 56px tall. The whole row is the link; hover = `--fill` background, 8px radius, `--dur-fast`.
- Category only on project items. No tags.
- **No truncation or ellipsis anywhere.** If text doesn't fit, change the layout, not the text.
- **Arrow:** `↗` after links that open a new tab, `→` for next/forward links; `--text-3`, outside the underline.
- **Kbd hint:** `--fs-sm`, 1px `--border`, 4px radius, padding `0 5px`. Only for real shortcuts.

---

## 9. Page formulas

**A. Personal / portfolio (quiet)**
- Light theme. One continuous page, no tabs. One centred 640px column; every block shares its edges (§5).
- Order: intro → projects → about → contact/resume links → footer. Equal section gaps (§5).
- Intro: avatar (40–48px) → name line (the name alone) `--fs-lg` 600 → 1–2 short paragraphs `--text-2` → one quiet line (e.g. `Press C to copy email`). They reveal in that order, 80ms apart.
- Projects: label "Projects" → the 2 strongest projects as featured cards in a 2-column row (1 column below 640px, 24px gap) → the rest as compact rows, newest first (within a year, keep the list order). §8 featured card and compact row. Mark featured projects in the data (`featured: true`).
- Awards/highlights: a small line on the related project item, not a standalone line or card.
- About: only what the intro doesn't already say (journey, education, stack, certificates) as §8 rows; otherwise merge it into the intro.
- Contact: plain text links (email, profiles, resume) with `↗` for new-tab links.
- Section labels: `--fs-sm` `--text-3` sentence case, same style and spacing everywhere. No big headings.
- No background patterns, no hero images, no big headlines, no badges.

**B. Product landing (loud)**
- Theme matches the product. Centered hero: `--fs-h1` headline ≤ 8 words, one line of `--text-2`, max 2 buttons, product screenshot below.

---

## 10. Copy

Short, plain, specific. Numbers over adjectives. Verbs on buttons. No emoji, no buzzwords.

---

## 11. Agent checklist

- [ ] Grayscale UI only, no accent dots/chips/tints
- [ ] One theme, no toggle (unless the spec asks)
- [ ] One font, no mono, no uppercase/eyebrow labels
- [ ] No nested containers (≤ 1 border or fill per item)
- [ ] No decorative backgrounds or looping animations
- [ ] Motion uses only the tokens in §7
- [ ] Any expressive moment answers a user action, is the only one on screen, doesn't shift layout, and has a reduced-motion fallback (§7)
- [ ] Hover / press / focus-visible on everything interactive
- [ ] Correct page formula (§9)
- [ ] Tried removing each element; kept only what's needed
