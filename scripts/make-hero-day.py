"""
python scripts/make-hero-day.py — builds the daytime hero image of the home page.

Takes the gate photo from /assets, replaces the blown-out white sky with a soft blue gradient,
warms the colours a little, and writes src/assets/img/photos/hero-day-<width>.webp.
Needs: pip install pillow numpy
"""
import os
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets", "782169218_2144889526412440_7877593788877840798_n.jpg")
OUT = os.path.join(ROOT, "src", "assets", "img", "photos")

im = Image.open(SRC).convert("RGB")
w, h = im.size
a = np.asarray(im).astype(np.float32)

# sky mask: bright, low-saturation pixels in the upper-left area (where the sky is)
mx, mn = a.max(axis=2), a.min(axis=2)
yy, xx = np.mgrid[0:h, 0:w]
region = (yy < h * 0.42) & (xx < w * 0.74)
mask = ((mn > 205) & ((mx - mn) < 28) & region).astype(np.uint8) * 255
m = Image.fromarray(mask).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(4))
m = np.asarray(m).astype(np.float32)[..., None] / 255

# soft daytime sky gradient
t = (yy / (h * 0.42)).clip(0, 1)[..., None]
sky = np.array([120, 178, 222], np.float32) * (1 - t) + np.array([214, 233, 245], np.float32) * t
out = a * (1 - m) + sky * m

img = Image.fromarray(out.clip(0, 255).astype(np.uint8))
img = ImageEnhance.Color(img).enhance(1.12)
img = ImageEnhance.Contrast(img).enhance(1.06)

for target in (640, 1024, 1600, 2048):
    tw = min(target, w)
    img.resize((tw, round(h * tw / w)), Image.LANCZOS).save(
        os.path.join(OUT, f"hero-day-{tw}.webp"), "WEBP", quality=80, method=6)
    print("hero-day", tw)
