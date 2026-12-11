"""Original painted pictures for IR-63. Soft gouache, warm cream, no copied art."""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def blob(base, xy, r, color, blur=6):
    layer = Image.new('RGBA', base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x, y = xy
    d.ellipse((x - r, y - r * 0.86, x + r, y + r * 0.86), fill=color)
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    base.alpha_composite(layer)

def beach(path):
    w, h = 1280, 720
    im = Image.new('RGBA', (w, h), (255, 236, 196, 255))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, w, 300), fill=(255, 214, 150, 255))
    d.rectangle((0, 250, w, 430), fill=(120, 196, 214, 255))
    d.polygon([(0, 300), (180, 270), (360, 310), (560, 260), (780, 305), (1000, 268), (1280, 300), (1280, 430), (0, 430)], fill=(90, 186, 206, 255))
    d.rectangle((0, 400, w, h), fill=(240, 214, 160, 255))
    im = im.filter(ImageFilter.GaussianBlur(1.2))
    # three bears
    spots = [(280, 470), (640, 390), (1000, 480)]
    for i, (x, y) in enumerate(spots):
        blob(im, (x, y + 70), 70, (150, 98, 58, 255), 2)  # body
        blob(im, (x, y), 58, (166, 112, 68, 255), 1)  # head
        blob(im, (x - 36, y - 36), 18, (140, 90, 52, 255), 1)
        blob(im, (x + 36, y - 36), 18, (140, 90, 52, 255), 1)
        blob(im, (x, y + 8), 16, (236, 206, 170, 255), 1)  # snout
        # beach ball, striped, held up
        by = y - 70 - i * 18
        blob(im, (x, by), 46, (232, 84, 70, 255), 1)
        band = Image.new('RGBA', im.size, (0, 0, 0, 0))
        bd = ImageDraw.Draw(band)
        bd.ellipse((x - 46, by - 16, x + 46, by + 16), fill=(255, 244, 220, 230))
        bd.pieslice((x - 46, by - 40, x + 46, by + 40), 200, 340, fill=(70, 150, 210, 230))
        band = band.filter(ImageFilter.GaussianBlur(0.6))
        im.alpha_composite(band)
    im = im.convert('RGB')
    im = ImageEnhance.Color(im).enhance(1.15)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=82)

def pup_up(path):
    w, h = 800, 800
    im = Image.new('RGBA', (w, h), (255, 248, 231, 255))
    blob(im, (400, 700), 110, (214, 186, 150, 80), 10)
    # hind legs kicked back, front paws up: a jump
    blob(im, (300, 520), 34, (214, 142, 80, 255), 1)
    blob(im, (500, 520), 34, (214, 142, 80, 255), 1)
    blob(im, (330, 250), 28, (224, 156, 92, 255), 1)
    blob(im, (470, 250), 28, (224, 156, 92, 255), 1)
    # body
    blob(im, (400, 420), 130, (214, 140, 74, 255), 2)
    # chest
    blob(im, (400, 450), 62, (255, 242, 226, 255), 2)
    # head
    blob(im, (400, 270), 100, (224, 154, 86, 255), 1)
    # floppy ears
    blob(im, (300, 300), 36, (176, 104, 58, 255), 1)
    blob(im, (500, 300), 36, (176, 104, 58, 255), 1)
    # snout
    blob(im, (400, 310), 42, (255, 232, 206, 255), 1)
    # tail up
    blob(im, (560, 360), 26, (236, 196, 140, 255), 1)
    d = ImageDraw.Draw(im)
    d.ellipse((348, 240, 386, 284), fill=(42, 30, 24, 255))
    d.ellipse((424, 240, 462, 284), fill=(42, 30, 24, 255))
    d.ellipse((360, 250, 374, 266), fill=(255, 255, 255, 255))
    d.ellipse((436, 250, 450, 266), fill=(255, 255, 255, 255))
    d.ellipse((382, 300, 418, 334), fill=(48, 32, 28, 255))
    d.pieslice((370, 328, 430, 372), 10, 170, fill=(214, 96, 96, 255))
    im = im.convert('RGB')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=82)

def gem(path):
    im = Image.open(path).convert('RGBA')
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 8:
                continue
            # pull pale blue toward aquamarine #3BA3C4
            r = int(r * 0.55 + 59 * 0.45)
            g = int(g * 0.72 + 163 * 0.28)
            b = int(min(255, b * 0.8 + 196 * 0.35))
            px[x, y] = (r, g, b, a)
    im.save(path, 'WEBP', quality=86)

if __name__ == '__main__':
    beach(os.path.join(ROOT, 'img/f0allit/bears-beach-balls.webp'))
    pup_up(os.path.join(ROOT, 'img/f0pics/pup-up.webp'))
    gem(os.path.join(ROOT, 'img/gem_06_aquamarine.webp'))
    print('painted')
