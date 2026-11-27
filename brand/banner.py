"""Profection Labs - LinkedIn banners, cold-luxury palette.

The chart plate is projected with the same rotateZ / rotateX / perspective
model the CSS uses, so the banner and the site show the same object at the
same angle. Rings are sampled and projected point by point rather than drawn
as ellipses, which keeps the projection honest.
"""

import math
import os
from PIL import Image, ImageDraw, ImageFont

SRC = r"C:\Users\pombe\Documents\Claude\profection-lab"
MEDIA = os.path.join(SRC, ".next", "static", "media")
OUT = os.path.join(SRC, "brand")

# next/font ships Geist only as subset woff2 files, whose cmaps FreeType
# will not map, so raster output falls back to the closest installed match.
FONT_GEIST = r"C:\Windows\Fonts\Inter-Regular-slnt=0.ttf"
FONT_MONO = r"C:\Windows\Fonts\consola.ttf"

SMOKE_950 = (11, 12, 14)
SMOKE_900 = (16, 18, 22)
SMOKE_LIT = (25, 28, 34)
PLATINUM = (237, 238, 241)
SILVER = (168, 171, 180)
STEEL = (108, 112, 122)
SIGNAL = (228, 80, 43)

SS = 3

# Matches .plate in globals.css
THETA_Z = math.radians(-26)
THETA_X = math.radians(58)
DIST = 800.0          # perspective distance, in plate units (plate box = 400)

R_OUTER, R_MID, R_INNER, R_CORE = 186, 152, 118, 72


def project(px, py):
    """Plate-space offset from centre -> projected offset, in plate units."""
    x1 = px * math.cos(THETA_Z) - py * math.sin(THETA_Z)
    y1 = px * math.sin(THETA_Z) + py * math.cos(THETA_Z)
    y2 = y1 * math.cos(THETA_X)
    z2 = y1 * math.sin(THETA_X)
    f = DIST / (DIST - z2)
    return x1 * f, y2 * f, f


def at(deg, radius):
    """Degrees run anticlockwise from the top, the direction a chart is read."""
    a = math.radians(-deg) - math.pi / 2
    return math.cos(a) * radius, math.sin(a) * radius


def ring_pts(radius, cx, cy, s, n=540):
    pts = []
    for i in range(n + 1):
        x, y = at(i * 360.0 / n, radius)
        px, py, _ = project(x, y)
        pts.append((cx + px * s, cy + py * s))
    return pts


def line_seg(d, deg, radius, length, cx, cy, s, colour, alpha, w):
    ax, ay = at(deg, radius)
    bx, by = at(deg, radius - length)
    p1x, p1y, _ = project(ax, ay)
    p2x, p2y, _ = project(bx, by)
    d.line([cx + p1x * s, cy + p1y * s, cx + p2x * s, cy + p2y * s],
           fill=colour + (int(alpha * 255),), width=w)


def dot(d, deg, radius, size, cx, cy, s, colour):
    x, y = at(deg, radius)
    px, py, f = project(x, y)
    r = size * s * f
    d.ellipse([cx + px * s - r, cy + py * s - r,
               cx + px * s + r, cy + py * s + r], fill=colour + (255,))


def background(w, h):
    gw, gh = 240, 90
    g = Image.new("RGB", (gw, gh))
    px = g.load()
    for y in range(gh):
        for x in range(gw):
            dx = (x / gw - 0.74) * 1.25
            dy = (y / gh - 0.46) * 0.62
            dd = min(1.0, math.hypot(dx, dy) * 1.5)
            t = dd * dd * (3 - 2 * dd)
            near = tuple(int(SMOKE_LIT[i] + (SMOKE_900[i] - SMOKE_LIT[i]) * t)
                         for i in range(3))
            dv = min(1.0, math.hypot((x / gw - 0.5) * 1.0,
                                     (y / gh - 0.5) * 0.7) * 1.7)
            tv = dv * dv * (3 - 2 * dv)
            px[x, y] = tuple(int(near[i] + (SMOKE_950[i] - near[i]) * tv)
                             for i in range(3))
    return g.resize((w, h), Image.BICUBIC)


def plate_layer(W, H, cx, cy, s):
    """Chart plate at supersampled scale, alpha-faded along the tilt diagonal."""
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    w = max(1, int(round(SS * 0.85)))

    for radius, colour, alpha in [
        (R_OUTER, PLATINUM, 0.52),
        (R_OUTER - 14, PLATINUM, 0.20),
        (R_MID, PLATINUM, 0.28),
        (R_INNER, PLATINUM, 0.18),
        (R_CORE, PLATINUM, 0.24),
    ]:
        d.line(ring_pts(radius, cx, cy, s), fill=colour + (int(alpha * 255),),
               width=w, joint="curve")

    for i in range(72):                      # outer, every 5 deg
        line_seg(d, i * 5, R_OUTER, 5, cx, cy, s, PLATINUM, 0.34, w)
    for i in range(12):                      # sign divisions
        line_seg(d, i * 30, R_OUTER, 13, cx, cy, s, PLATINUM, 0.78, w)
    for i in range(36):                      # mid, every 10 deg
        line_seg(d, i * 10, R_MID, 6, cx, cy, s, SILVER, 0.44, w)
    for i in range(4):                       # quadrants
        line_seg(d, i * 90, R_MID, 14, cx, cy, s, PLATINUM, 0.82, w)
    for i in range(24):                      # core, every 15 deg
        line_seg(d, i * 15, R_CORE, 5, cx, cy, s, SILVER, 0.40, w)

    for deg, size, sig in [(38, 3.2, False), (214, 2.2, False)]:
        dot(d, deg, R_MID - 26, size, cx, cy, s, SIGNAL if sig else PLATINUM)
    for deg, size, sig in [(96, 2.6, False), (288, 4.0, True)]:
        dot(d, deg, R_INNER - 22, size, cx, cy, s, SIGNAL if sig else PLATINUM)
    dot(d, 155, R_CORE - 20, 2.4, cx, cy, s, PLATINUM)

    r0 = 2.6 * s
    d.ellipse([cx - r0, cy - r0, cx + r0, cy + r0], fill=PLATINUM + (255,))

    # Dissolve the far edge so the plate recedes instead of ending on a rim.
    reach = R_OUTER * s * 1.05
    mask = Image.new("L", (W, H))
    mpx = mask.load()
    step = 4                                  # coarse, then smoothed by resize
    small = Image.new("L", (W // step + 1, H // step + 1))
    spx = small.load()
    for yy in range(small.height):
        for xx in range(small.width):
            x, y = xx * step, yy * step
            u = 0.5 + (-(x - cx) - (y - cy)) / (2 * reach) * 1.15
            if u <= 0.30:
                a = 255
            elif u <= 0.62:
                a = int(255 + (140 - 255) * (u - 0.30) / 0.32)
            elif u <= 0.95:
                a = int(140 * (1 - (u - 0.62) / 0.33))
            else:
                a = 0
            spx[xx, yy] = max(0, min(255, a))
    mask = small.resize((W, H), Image.BICUBIC)

    alpha = layer.getchannel("A").point(lambda v: v)
    layer.putalpha(Image.eval(Image.merge("L", [alpha]), lambda v: v))
    layer.putalpha(
        Image.frombytes("L", (W, H),
                        bytes((a * m) // 255 for a, m in
                              zip(layer.getchannel("A").tobytes(), mask.tobytes())))
    )
    return layer


def tracked(d, xy, text, font, fill, tracking, measure=False):
    x, y = xy
    for ch in text:
        if not measure:
            d.text((x, y), ch, font=font, fill=fill)
        x += d.textlength(ch, font=font) + tracking
    return x - xy[0] - tracking


def render(w, h, out, scale=1.0):
    W, H = w * SS, h * SS

    img = background(w, h).convert("RGBA")

    # Runs past the right edge so the plate reads as part of a larger
    # mechanism rather than a mark centred in its own box.
    cx, cy = W * 0.795, H * 0.50
    s = (1.34 * H) / (R_OUTER * 2.0)
    layer = plate_layer(W, H, cx, cy, s).resize((w, h), Image.LANCZOS)
    img = Image.alpha_composite(img, layer)

    d = ImageDraw.Draw(img)
    tx = w * 0.215

    eb = ImageFont.truetype(FONT_MONO, max(9, int(h * 0.036 * scale)))
    hd = ImageFont.truetype(FONT_GEIST, int(h * 0.165 * scale))

    ascent, descent = hd.getmetrics()
    lh = (ascent + descent) * 0.94

    block = h * 0.036 * scale * 1.0 + h * 0.075 + lh * 2
    y = (h - block) / 2

    tracked(d, (tx, y), "PROFECTION LABS", eb, STEEL, h * 0.036 * scale * 0.32)

    y += h * 0.036 * scale + h * 0.075
    d.text((tx, y), "Tools for", font=hd, fill=PLATINUM)
    d.text((tx, y + lh), "astrologers", font=hd, fill=PLATINUM)
    wpx = d.textlength("astrologers", font=hd)
    d.text((tx + wpx, y + lh), ".", font=hd, fill=SIGNAL)

    img.convert("RGB").save(out, "PNG")
    print("wrote", os.path.basename(out), img.size)


os.makedirs(OUT, exist_ok=True)
render(1584, 396, os.path.join(OUT, "linkedin-profile-banner-1584x396.png"))
render(1128, 191, os.path.join(OUT, "linkedin-company-banner-1128x191.png"),
       scale=1.18)


def flat_mark(px_size, out):
    """Favicon. The tilted plate is illegible at 32px, so the icon shows the
    mark face on: outer ring, 12 sign divisions, and the signal point."""
    S = px_size * SS
    img = Image.new("RGBA", (S, S), SMOKE_950 + (255,))
    d = ImageDraw.Draw(img)
    c = S / 2
    w = max(2, int(S * 0.018))

    def circle(rf, colour, alpha):
        r = S * rf
        d.ellipse([c - r, c - r, c + r, c + r],
                  outline=colour + (int(alpha * 255),), width=w)

    circle(0.42, PLATINUM, 0.85)
    circle(0.27, PLATINUM, 0.45)

    for i in range(12):
        x1, y1 = at(i * 30, S * 0.42)
        x2, y2 = at(i * 30, S * 0.42 - S * 0.075)
        d.line([c + x1, c + y1, c + x2, c + y2],
               fill=PLATINUM + (230,), width=w)

    bx, by = at(288, S * 0.27)
    r = S * 0.055
    d.ellipse([c + bx - r, c + by - r, c + bx + r, c + by + r],
              fill=SIGNAL + (255,))

    r = S * 0.035
    d.ellipse([c - r, c - r, c + r, c + r], fill=PLATINUM + (255,))

    img.resize((px_size, px_size), Image.LANCZOS).save(out, "PNG")
    print("wrote", os.path.basename(out), px_size)


def og_card(out):
    """Open Graph card. Metadata declares one, so it needs to exist."""
    w, h = 1200, 630
    W, H = w * SS, h * SS
    img = background(w, h).convert("RGBA")

    # Kept clear of the headline so the accent period does not sit beside
    # the accent body on the plate and read as a duplicate.
    cx, cy = W * 0.76, H * 0.70
    s = (1.05 * H) / (R_OUTER * 2.0)
    layer = plate_layer(W, H, cx, cy, s).resize((w, h), Image.LANCZOS)
    img = Image.alpha_composite(img, layer)

    d = ImageDraw.Draw(img)
    tx = w * 0.085
    eb = ImageFont.truetype(FONT_MONO, 19)
    hd = ImageFont.truetype(FONT_GEIST, 92)

    tracked(d, (tx, h * 0.20), "PROFECTION LABS", eb, STEEL, 6)
    d.text((tx, h * 0.28), "Tools for", font=hd, fill=PLATINUM)
    d.text((tx, h * 0.28 + 104), "astrologers", font=hd, fill=PLATINUM)
    wpx = d.textlength("astrologers", font=hd)
    d.text((tx + wpx, h * 0.28 + 104), ".", font=hd, fill=SIGNAL)

    img.convert("RGB").save(out, "PNG")
    print("wrote", os.path.basename(out), (w, h))


os.makedirs(os.path.join(SRC, "public"), exist_ok=True)
flat_mark(512, os.path.join(SRC, "app", "icon.png"))
og_card(os.path.join(SRC, "public", "og.png"))


def profile_safe(out):
    """Profile-page variant.

    Platforms overlay the avatar and display name on the lower left of the
    banner, so the whole left half is left empty and the mark and copy move
    right. Ground is flatter and deeper than the marketing banners, because
    profile headers are often composited under a theme tint and a gradient
    shows that tint back as a colour wash.
    """
    w, h = 1584, 396
    W, H = w * SS, h * SS

    # Flat fill, no gradient. A profile header composited under a theme tint
    # shows any gradient back as a colour wash.
    img = Image.new("RGBA", (w, h), (8, 9, 11, 255))

    cx, cy = W * 0.905, H * 0.50
    s = (1.16 * H) / (R_OUTER * 2.0)
    layer = plate_layer(W, H, cx, cy, s).resize((w, h), Image.LANCZOS)
    img = Image.alpha_composite(img, layer)

    d = ImageDraw.Draw(img)
    tx = w * 0.475

    eb = ImageFont.truetype(FONT_MONO, 15)
    hd = ImageFont.truetype(FONT_GEIST, 38)

    y = h * 0.395
    tracked(d, (tx, y), "PROFECTION LABS", eb, STEEL, 5)
    d.text((tx, y + 30), "Tools for astrologers", font=hd, fill=PLATINUM)
    wpx = d.textlength("Tools for astrologers", font=hd)
    d.text((tx + wpx, y + 30), ".", font=hd, fill=SIGNAL)

    img.convert("RGB").save(out, "PNG")
    print("wrote", os.path.basename(out), (w, h))


profile_safe(os.path.join(OUT, "profile-banner-safe-1584x396.png"))
