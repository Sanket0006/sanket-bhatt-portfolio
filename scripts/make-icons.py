"""Rasterise the SB mark (src/components/Logo.tsx) into favicon.ico and
apple-icon.png. Run from the repo root: python scripts/make-icons.py"""
from PIL import Image, ImageDraw

INK, PAPER = (15, 27, 45, 255), (255, 255, 255, 255)
# Segments on the 32-unit grid, stroke 3 with square caps -> filled rects.
SEGMENTS = [
    (7, 9, 14, 9), (7, 9, 7, 16), (7, 16, 14, 16), (14, 16, 14, 23), (7, 23, 14, 23),
    (19, 9, 19, 23), (19, 9, 24, 9), (24, 9, 24, 16), (19, 16, 25, 16), (25, 16, 25, 23), (19, 23, 25, 23),
]

def mark(size, rounded=True):
    s = 16  # supersample
    big = size * s
    u = big / 32
    img = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, big - 1, big - 1], radius=6 * u, fill=INK)
    else:
        d.rectangle([0, 0, big, big], fill=INK)
    for x1, y1, x2, y2 in SEGMENTS:
        d.rectangle([(min(x1, x2) - 1.5) * u, (min(y1, y2) - 1.5) * u,
                     (max(x1, x2) + 1.5) * u, (max(y1, y2) + 1.5) * u], fill=PAPER)
    return img.resize((size, size), Image.LANCZOS)

mark(256).save("src/app/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
# Apple applies its own corner mask, so the touch icon is a full square.
mark(180, rounded=False).save("src/app/apple-icon.png")
