# App screenshots

The three PNGs in this folder are **placeholders**. Replace each one with a
real screenshot before the site goes anywhere near App Store review: Apple
compares the marketing site against the app itself, and a placeholder or a
mocked-up interface is a rejection risk.

## What to drop in

Keep the filenames exactly as they are. The page reads them from
`lib/site.ts`, so nothing else needs editing.

| File | App |
|---|---|
| `astro-report-generator.png` | Astro Report Generator |
| `astrocurious.png` | Astrocurious |
| `kaira.png` | Kaira |

## Format

- **Aspect ratio 19.5:9** (portrait). A straight capture from any current
  iPhone is already this ratio. A 6.7 inch device gives 1290x2796.
- **PNG**, no device frame drawn into the image. The site adds its own thin
  bezel, so a screenshot that already has a phone body around it ends up
  framed twice.
- Capture in **dark mode** if the app supports it. The site is dark, and a
  bright white screenshot will fight the page.

Images are served unoptimized (`next.config.mjs` sets `images.unoptimized`
for static export), so the file you drop in is the file that ships. Keep each
one under about 400 KB.

## After replacing

```
npm run build
```

Then re-upload the contents of `out/`. Update the `alt` text in `lib/site.ts`
at the same time so it describes what the screenshot actually shows, which
matters for screen readers and for App Store accessibility review.
