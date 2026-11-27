# App screenshots

All three are **real captures of the running applications**. None is a mockup
and none is a placeholder, which matters: Apple's Organization Verification
team reads this site by hand, and placeholder copy is an explicit failure.

| File | App | Shape | Captured from |
|---|---|---|---|
| `astro-report-generator.png` | Astro Report Generator | 16:10 desktop | The admin, showing its built-in specimen chart resolved and read |
| `astrocurious.png` | Astrocurious | 19.5:9 phone | The reading view, at a 375x812 viewport |
| `kaira.png` | Kaira | 16:10 desktop | The electional workbench, at a 1440x900 viewport |

The shape per app is set in `lib/site.ts`. `components/Screenshot.tsx` picks
the frame from it, so changing a shape there is all that is needed if an app
moves between phone and desktop.

## What was deliberately kept out of them

Two things were removed before capture, and should stay removed if these are
ever retaken.

**No client names or birth data.** The Report Generator's live admin lists
previous reports by client name with the date each chart was cast. Publishing
that would disclose that a named person had a reading and when. The capture
here uses the app's own `Load specimen` data instead, which is public-domain
reference birth data, so no client appears at all.

**No home location.** Kaira defaults to casting for wherever you are. The
first capture read "Valley Stream, New York" in three places. It was switched
to Manhattan before the shot. Check this again on any retake.

Also worth a glance on a retake: the Next.js dev indicator in the lower left,
which is removed from the DOM before capturing, and the "API key found"
status line in the Report Generator header.

## Retaking one

Capture at the shape the frame expects, or `object-cover` will crop it:

- **phone** at a 375x812 viewport, which is 0.4618 against the frame's
  0.4615, so effectively nothing is cropped
- **desktop** at 16:10. A 1440x900 viewport screenshots down to 800x500,
  which is exactly 16:10

PNG, no device frame drawn into the image. The site adds its own bezel, so a
capture that already has a phone body around it ends up framed twice.

Images are served unoptimized for static export, so the file dropped in is
the file that ships. Keep each under about 400 KB.

## After replacing

```
npm run build
```

Then re-upload the contents of `out/`. Update the `alt` text in
`lib/site.ts` at the same time so it describes what the new capture actually
shows.

Browsers cache these aggressively. If a replaced screenshot still looks old
after upload, hard-refresh before concluding the upload failed.
