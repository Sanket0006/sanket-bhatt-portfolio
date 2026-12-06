"""Rasterise the SB mark (src/components/Logo.tsx) into favicon.ico and
apple-icon.png: ink monoline letters on a white tile, so the icon stays
visible on dark browser tabs. Run from the repo root:
    python scripts/make-icons.py"""
from PIL import Image, ImageDraw

INK, PAPER = (15, 27, 45, 255), (255, 255, 255, 255)
SS = 16  # supersampling factor


def mark(size, stroke=2.4, rounded=True):
    big = size * SS
    u = big / 32  # 32-unit tile
    ox, oy = 2.5, 6  # same offset as icon.svg
    w = stroke * u
    img = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, big - 1, big - 1], radius=7 * u, fill=PAPER)
    else:
        d.rectangle([0, 0, big, big], fill=PAPER)

    def P(x, y):
        return ((x + ox) * u, (y + oy) * u)

    def arc(cx, cy, r, start, end):
        x, y = P(cx, cy)
        R = r * u + w / 2
        d.arc([x - R, y - R, x + R, y + R], start, end, fill=INK, width=round(w))

    def line(x1, y1, x2, y2):
        # Butt ends where a bowl continues the stroke, square ends at the stem.
        (a, b), (c, e) = P(x1, y1), P(x2, y2)
        h = w / 2
        if b == e:  # horizontal: extend left over the stem only
            d.rectangle([a - h, b - h, c, b + h], fill=INK)
        else:
            d.rectangle([a - h, b - h, a + h, e + h], fill=INK)

    # S: two stacked circles of radius 4
    arc(7, 6, 4, 90, 330)
    arc(7, 14, 4, 270, 510)
    # B: stem, top bowl, wider bottom bowl
    line(16, 2, 16, 18)
    line(16, 2, 21, 2); arc(21, 6, 4, 270, 450); line(16, 10, 21, 10)
    line(16, 10, 22, 10); arc(22, 14, 4, 270, 450); line(16, 18, 22, 18)
    return img.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    mark(256).save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    # Apple applies its own corner mask, so the touch icon is a full square.
    mark(180, rounded=False).save("src/app/apple-icon.png")
