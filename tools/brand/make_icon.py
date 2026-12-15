"""Ikona Aurora One (brand/): ciemny zaokraglony kwadrat z kafelkami w kolorach zorzy."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops

OUT = sys.argv[1]
N = 2048  # rysowanie w duzej rozdzielczosci, potem zmniejszenie (wygladzanie)


def grad(w, h, stops, diag=True):
    g = Image.new('RGBA', (w, h))
    px = g.load()
    for y in range(h):
        for x in range(w):
            t = ((x / w) * .6 + (y / h) * .4) if diag else x / w
            for i in range(len(stops) - 1):
                a, b = stops[i], stops[i + 1]
                if a[0] <= t <= b[0]:
                    k = (t - a[0]) / (b[0] - a[0])
                    px[x, y] = tuple(int(a[1][j] + (b[1][j] - a[1][j]) * k) for j in range(3)) + (255,)
                    break
    return g


def rr_mask(size, box, r):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle(box, r, fill=255)
    return m


AUR = [(0, (94, 234, 212)), (.45, (96, 165, 250)), (1, (192, 132, 252))]  # turkus -> niebieski -> fiolet


def make(dark):
    S = 512  # gradient liczony w mniejszej skali i powiekszany (szybkosc)
    img = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    pad = int(N * .04)
    bg_top, bg_bot = ((28, 36, 80), (20, 18, 52)) if dark else ((14, 20, 48), (24, 16, 56))
    bg = grad(S, S, [(0, bg_top), (1, bg_bot)]).resize((N, N), Image.BICUBIC)
    m = rr_mask((N, N), (pad, pad, N - pad, N - pad), int(N * .22))
    img.paste(bg, (0, 0), m)
    # zorza: rozmyta poswiata w gornej czesci
    glow = Image.new('L', (N, N), 0)
    ImageDraw.Draw(glow).ellipse((int(N * .05), int(N * -.25), int(N * .95), int(N * .45)), fill=110)
    glow = glow.filter(ImageFilter.GaussianBlur(N * .08))
    glow = ImageChops.multiply(glow, m)
    ag = grad(S, S, AUR).resize((N, N), Image.BICUBIC)
    img = Image.alpha_composite(img, Image.composite(ag, Image.new('RGBA', (N, N), (0, 0, 0, 0)), glow))
    # kafelki: duzy po lewej, dwa po prawej
    g0, gap, r = int(N * .19), int(N * .05), int(N * .085)
    inner = N - 2 * g0
    cw = (inner - gap) // 2
    ch = (inner - gap) // 2
    tiles = [((g0, g0, g0 + cw, N - g0), 255),
             ((g0 + cw + gap, g0, N - g0, g0 + ch), 215),
             ((g0 + cw + gap, g0 + ch + gap, N - g0, N - g0), 150)]
    for box, a in tiles:
        tm = rr_mask((N, N), box, r)
        if a < 255:
            tm = tm.point(lambda v, a=a: v * a // 255)
        img = Image.alpha_composite(img, Image.composite(ag, Image.new('RGBA', (N, N), (0, 0, 0, 0)), tm))
    # delikatna obwodka (widoczna na ciemnym tle)
    ring = Image.new('L', (N, N), 0)
    ImageDraw.Draw(ring).rounded_rectangle((pad, pad, N - pad, N - pad), int(N * .22), outline=255 if dark else 90, width=int(N * .008))
    ring = ring.point(lambda v: v * (70 if dark else 40) // 255)
    img = Image.alpha_composite(img, Image.composite(Image.new('RGBA', (N, N), (255, 255, 255, 255)), Image.new('RGBA', (N, N), (0, 0, 0, 0)), ring))
    return img


for dark, name in ((False, 'icon'), (True, 'dark_icon')):
    im = make(dark)
    im.resize((256, 256), Image.LANCZOS).save(f'{OUT}/{name}.png', optimize=True)
    im.resize((512, 512), Image.LANCZOS).save(f'{OUT}/{name}@2x.png', optimize=True)
print('ok')
