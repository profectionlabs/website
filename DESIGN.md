# Profection Labs - Design System

Living document. Written for the pre-launch landing page, scoped to carry
forward into the full site and the app suite.

**Design read:** pre-launch landing for a software company serving practicing
astrologers, with a cold-luxury monochrome language, built on Next 15 +
Tailwind v4 + Motion.

**Dials:** `DESIGN_VARIANCE: 7` · `MOTION_INTENSITY: 6` · `VISUAL_DENSITY: 2`

---

## 1. Positioning

**Tools for astrologers.**

Not a horoscope app. Instruments for people who already know the craft and
want software that respects it.

### The landscape

| Player | Look | What they own |
|---|---|---|
| Co-Star | Brutalist, stark black and white, deadpan editorial | "Cool and detached" |
| The Pattern | Soft gradients, rounded, therapy-adjacent | "Emotionally warm" |
| Chani | Earthy, warm, illustrative | "Gentle and human" |
| Astrodienst / Astro-Seek | Dense tables, default fonts, 2004 chrome | Accuracy, and nothing else |

Two clusters: mystical soft, and brutalist stark. The professional-grade tools
look the worst. They earned trust on accuracy and never spent a dollar on craft.

### Our lane: cold luxury

Graphite, platinum, and one signal accent. The aesthetic of precision hardware
rather than a tarot deck.

Two palettes were explicitly rejected:

- **Beige, brass, and espresso.** The default reach for any brief containing
  the word "premium." Every artisan and wellness brand uses it.
- **Blue-violet gradient glow.** The default reach for anything AI-adjacent.

Cold monochrome with a single vermilion point is neither, and nobody in this
category currently occupies it.

### Voice

Precise, confident, unadorned. Short declaratives. No mysticism, no
exclamation points. Assume the reader knows what a profection is.

---

## 2. Color

Dark ground, locked. The page has one theme; no section inverts.

### Ground

| Token | Hex | Use |
|---|---|---|
| `--color-smoke-950` | `#0b0c0e` | Page backdrop |
| `--color-smoke-900` | `#101216` | Primary surface |
| `--color-smoke-850` | `#15171c` | Raised panels |
| `--color-smoke-800` | `#1c1f26` | Hairlines, dividers |

### Ink

| Token | Hex | Use |
|---|---|---|
| `--color-platinum` | `#edeef1` | Headings, primary linework |
| `--color-silver` | `#a8abb4` | Body copy |
| `--color-steel` | `#6c707a` | Labels, metadata |

### Accent

| Token | Hex | Use |
|---|---|---|
| `--color-signal` | `#e4502b` | One accent, page-wide |

### Rules

1. **One accent, locked.** Vermilion is the only chromatic color on the page.
   No second accent appears in any later section.
2. **Accent is under 1% of pixels.** Currently two placements: the period in
   the headline, and one body in the chart. That restraint is the point.
3. **No gradients as decoration.** Gradients model physical light falloff
   only.
4. **Contrast floor 4.5:1** for body text, 3:1 for large text and UI strokes.

---

## 3. Typography

**Geist** for display and body, **Geist Mono** for technical labels. Loaded
through `next/font`, self-hosted at build, never linked from a CDN.

| Role | Face | Treatment |
|---|---|---|
| Display | Geist Light (300) | `tracking-[-0.03em]`, `leading-[1.03]` |
| Body | Geist Regular | `leading-relaxed`, measure capped at 38ch |
| Technical | Geist Mono | Uppercase, `tracking-[0.22em]`, steel |

Geist is a neutral grotesk with a technical bearing. The earlier draft of this
brand used a tracked serif wordmark; that was replaced because "creative brief
equals serif" is a reflex, not a decision, and a serif would have pulled the
brand toward heritage when the whole positioning is modern tooling.

The monospace label is the signature move. Anything that reads as a
measurement is set in mono.

---

## 4. Motion

### Principles

1. **Orbital, not animated.** Continuous and slow, like a mechanism already
   running before you arrived. Nothing bounces, nothing springs.
2. **Differential rates.** The four rings turn at 240s, 146s, 71s, and 43s.
   Those periods share no common factor, so the mechanism never resolves into
   a visible loop. Uniform rotation reads as a spinning graphic.
3. **Linear easing for orbits.** Celestial motion does not ease. UI uses
   `cubic-bezier(0.22, 1, 0.36, 1)`.
4. **Entrance is orchestrated once.** Rings draw in sequence, then tick bands
   fade, then the centre. Copy staggers at 100ms.

Every animation earns its place: the entrance establishes hierarchy, the
rotation communicates that this is an instrument rather than a logo.

### Reduced motion

`prefers-reduced-motion: reduce` is honored strictly. Rotation stops, the
entrance is skipped, and the finished mark renders immediately. Still
composed, zero movement.

### Performance

Rotation is pure CSS `transform` on SVG groups, so it stays on the compositor
with no JavaScript per frame. No scroll listeners, no `requestAnimationFrame`
loop. Motion handles the entrance only.

---

## 5. The plate (brand mark)

Concentric chart rings, lying back in space rather than facing the screen.

- **Outer ring** - 12 sign divisions, subdivided every 5 degrees
- **Middle ring** - degree ticks every 10 degrees, quadrants marked
- **Inner ring** - orbiting bodies, one of them the signal accent
- **Core ring** - fine ticks every 15 degrees
- **Centre** - a still platinum point. The observer.

Everything is a hairline, so the mark reads as engraved rather than
illustrated.

**The tilt.** `perspective: 1400px` on the wrapper, `rotateX(58deg)
rotateZ(-26deg)` on the SVG. A true projection, not a scale-and-skew fake. A
diagonal mask dissolves the far edge so the plate recedes into the ground
instead of ending on a hard rim.

Degrees run anticlockwise from the top, the direction a chart is actually
read.

---

## 6. Layout

- Max width `1400px`; text measure caps at 38ch.
- Asymmetric split: copy left, plate right. Not a centered hero.
- The plate runs wider than its column and bleeds past the right edge, so it
  reads as part of a larger mechanism.
- Mobile collapses to a single column, plate first.
- `min-h-[100dvh]`, never `h-screen`, so iOS Safari's address bar does not
  cause a jump.

---

## 7. Landing page scope

Deliberately one screen. It should hint, not announce.

- Wordmark, set in mono as an eyebrow
- Headline: *Tools for astrologers.*
- One line of positioning
- Status line
- The plate

Nothing about specific apps. No navigation, no CTA, because there is nothing
yet to click.

---

## 8. Deployment

Static export (`output: "export"`), the same setup as the sibling astrology
project, because 20i shared hosting serves plain files.

```bash
npm run build
```

Upload the contents of `out/` to `public_html`. Do not upload `DESIGN.md`,
`brand/`, or any source; anything in `public_html` is publicly fetchable.

---

## 9. Open questions

- [ ] Email capture: collect interest now, or stay fully dark until launch?
- [ ] Launch year in the status line is currently a placeholder. Confirm.
- [ ] Move to git-based deploys (Cloudflare Pages or Netlify) once the
      GitHub account exists.
- [ ] Light theme: does an instrument ever go light? Leaning no.
