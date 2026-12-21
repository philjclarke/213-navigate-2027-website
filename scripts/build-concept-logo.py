#!/usr/bin/env python3
"""
Builds the Navigate concept logo SVGs into public/brand/concept/.

A concept drawn from the brief (01-Start, Art direction): a lowercase
monoline wordmark with an open aperture on the a, a t whose crossbar runs
into the e, and a standalone folded N made of two paths meeting at one
point. Every variant comes from the geometry below, so change it here and
re-run:  python3 scripts/build-concept-logo.py

Units: stroke 10, x-height 50 (y 30 to 80). Clear space = x-height.
"""

import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "brand" / "concept"

INK = "#101c32"
TEAL = "#009ca3"  # logo teal
TEAL_DARK = "#007f85"  # fold
TEAL_LIGHT = "#5fd0d4"  # fold, reversed
WHITE = "#ffffff"

T, B, CY, R = 30, 80, 55, 20  # x-height top, baseline, bowl centre, radius


def wordmark_glyphs(w=10):
    """Return (svg fragments drawn in currentColor, total width)."""
    h = w / 2
    parts, x = [], 0.0

    def stroke(d):
        parts.append(
            f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{w}" '
            f'stroke-linecap="butt" stroke-linejoin="round"/>'
        )

    def fill(d):
        parts.append(f'<path d="{d}" fill="currentColor"/>')

    # n: stem and arch
    stroke(f"M{x + h},{T} V{B} M{x + h},{CY} A{R},{R} 0 0 1 {x + h + 2 * R},{CY} V{B}")
    x += 2 * R + w + 9

    # a: full-height stem, bowl left open at the top right (the aperture)
    def letter_a():
        nonlocal x
        cx = x + h + R
        stem = cx + R + 2
        stroke(f"M{stem},{T} V{B}")
        # bowl from upper right (-58deg) round anticlockwise to the stem
        a0 = math.radians(-58)
        sx, sy = cx + R * math.cos(a0), CY + R * math.sin(a0)
        a1 = math.radians(28)
        ex, ey = cx + R * math.cos(a1), CY + R * math.sin(a1)
        stroke(f"M{sx:.2f},{sy:.2f} A{R},{R} 0 1 0 {ex:.2f},{ey:.2f} L{stem},{ey + 6:.2f}")
        x = stem + h + 8

    letter_a()

    # v: filled, flat top cuts, flat foot
    k = 0.35  # run per unit of rise
    arm = 11.5
    left = x
    mid = left + 23
    apex = T + arm / k
    fill(
        f"M{left},{T} H{left + arm} L{mid:.2f},{apex:.2f} L{mid + 23 - arm:.2f},{T} "
        f"H{mid + 23} L{mid + 5.5:.2f},{B} H{mid - 5.5:.2f} Z"
    )
    x = left + 46 + 8

    # i: stem and round dot
    stroke(f"M{x + h},{T} V{B}")
    parts.append(f'<circle cx="{x + h}" cy="15" r="6" fill="currentColor"/>')
    x += w + 8

    # g: closed bowl, stem dropping into a hook
    cx = x + h + R
    stem = cx + R + 2
    stroke(f"M{cx - R},{CY} A{R},{R} 0 0 1 {cx + R},{CY} A{R},{R} 0 0 1 {cx - R},{CY} Z")
    stroke(f"M{stem},{T} V90 A{R},{13} 0 0 1 {cx - R + 2},{94}")
    x = stem + h + 8

    letter_a()

    # t + e: the t's crossbar runs on into the top of the e
    t_stem = x + h + 2
    stroke(f"M{t_stem},12 V{B}")
    e_cx = t_stem + h + 7 + R + h
    stroke(f"M{x},{T + h} H{e_cx}")
    a1 = math.radians(38)
    ex, ey = e_cx + R * math.cos(a1), CY + R * math.sin(a1)
    stroke(f"M{e_cx - R},{CY} H{e_cx + R} A{R},{R} 0 1 0 {ex:.2f},{ey:.2f}")
    x = e_cx + R + h

    return "".join(parts), x


def mark_paths(w=18, width=74, height=100):
    """The folded N: A = left stem folding into the diagonal, B = right stem.
    They meet at one point, the bottom right corner."""
    # diagonal band from top (0..w) to bottom (width-w..width)
    # its inner edge meets the left stem's right side at y = height * w / (width - w)
    y_join = height * w / (width - w)
    a = f"M0,0 H{w} L{width},{height} H{width - w} L{w},{y_join:.2f} V{height} H0 Z"
    b = f"M{width - w},0 H{width} V{height} H{width - w} Z"
    return a, b, width, height


def mark_svg(a_fill, b_fill, *, knockout=False, pad=0, size=None, title="Navigate"):
    a, b, mw, mh = mark_paths()
    vb_w, vb_h = mw + 2 * pad, mh + 2 * pad
    mask = ""
    a_attr = ""
    if knockout:
        mask = (
            '<mask id="fold"><rect x="-10" y="-10" width="200" height="200" fill="#fff"/>'
            f'<path d="{b}" fill="#000" stroke="#000" stroke-width="6"/></mask>'
        )
        a_attr = ' mask="url(#fold)"'
    dims = f' width="{size}" height="{size}"' if size else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {vb_w} {vb_h}"{dims} role="img" aria-label="{title}">'
        f"<title>{title}</title>{mask}"
        f'<path d="{a}" fill="{a_fill}"{a_attr}/>'
        f'<path d="{b}" fill="{b_fill}"/>'
        "</svg>"
    )


def lockup_svg(word, a_fill, b_fill, *, knockout=False, stroke=10, clear=True, bg=None, title="Navigate"):
    glyphs, ww = wordmark_glyphs(stroke)
    a, b, mw, mh = mark_paths()
    # mark scaled to cap the x-height band plus ascender: 88 units tall
    s = 0.88
    mark_h = mh * s
    mark_top = B - mark_h
    gap = 22
    total_w = mw * s + gap + ww
    pad = 50 if clear else 0  # clear space = x-height
    top = min(mark_top, 9) - pad
    bottom = 105 + pad
    mask = ""
    a_attr = ""
    if knockout:
        mask = (
            '<mask id="fold-l"><rect x="-10" y="-10" width="200" height="200" fill="#fff"/>'
            f'<path d="{b}" fill="#000" stroke="#000" stroke-width="6"/></mask>'
        )
        a_attr = ' mask="url(#fold-l)"'
    background = (
        f'<rect x="{-pad}" y="{top}" width="{total_w + 2 * pad}" height="{bottom - top}" fill="{bg}"/>' if bg else ""
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {top} {total_w + 2 * pad:.2f} {bottom - top}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{mask}{background}"
        f'<g transform="translate(0 {mark_top:.2f}) scale({s})">'
        f'<path d="{a}" fill="{a_fill}"{a_attr}/><path d="{b}" fill="{b_fill}"/></g>'
        f'<g transform="translate({mw * s + gap:.2f} 0)" color="{word}">{glyphs}</g>'
        "</svg>"
    )


def wordmark_svg(color, *, stroke=10, clear=False, title="navigate"):
    glyphs, ww = wordmark_glyphs(stroke)
    pad = 50 if clear else 0
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {9 - pad} {ww + 2 * pad:.2f} {96 + 2 * pad}" role="img" aria-label="{title}">'
        f'<title>{title}</title><g color="{color}">{glyphs}</g></svg>'
    )


def social_svg():
    glyphs, ww = wordmark_glyphs(10)
    a, b, mw, mh = mark_paths()
    s = 2.2
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="Navigate">'
        f'<rect width="1200" height="630" fill="{INK}"/>'
        f'<g transform="translate(96 96) scale(1.1)"><path d="{a}" fill="{TEAL}"/><path d="{b}" fill="{TEAL_LIGHT}"/></g>'
        f'<g transform="translate(96 330) scale({s})" color="{WHITE}">{glyphs}</g>'
        f'<rect x="96" y="560" width="1008" height="2" fill="{TEAL}" opacity="0.6"/>'
        "</svg>"
    )


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = {
        "lockup.svg": lockup_svg(INK, TEAL, TEAL_DARK, clear=False),
        "lockup-clear-space.svg": lockup_svg(INK, TEAL, TEAL_DARK, clear=True),
        "lockup-reverse.svg": lockup_svg(WHITE, TEAL, TEAL_LIGHT, clear=False),
        "lockup-one-ink.svg": lockup_svg(INK, INK, INK, knockout=True, clear=False),
        "lockup-small.svg": lockup_svg(INK, TEAL, TEAL_DARK, stroke=12, clear=False),
        "wordmark.svg": wordmark_svg(INK),
        "wordmark-reverse.svg": wordmark_svg(WHITE),
        "mark.svg": mark_svg(TEAL, TEAL_DARK),
        "mark-reverse.svg": mark_svg(TEAL, TEAL_LIGHT),
        "mark-one-ink.svg": mark_svg(INK, INK, knockout=True),
        "favicon.svg": mark_svg(TEAL, TEAL_DARK, pad=11),
        "social-tile.svg": social_svg(),
    }
    for name, svg in files.items():
        (OUT / name).write_text(svg + "\n")
    print("\n".join(sorted(files)))


if __name__ == "__main__":
    main()
