#!/usr/bin/env python3
"""Porownanie zrzutow galerii kafelkow przed i po zmianach (etap 0 planu 2.0). Czysty Python, bez dodatkowych pakietow.

Uzycie:
  python3 tools/visdiff.py snapshot           # obecne docs/tiles/*.png -> wzorzec docs/v2/ref-tiles/
  python3 tools/gallery.py                    # nowe zrzuty (po zmianach w kodzie)
  python3 tools/visdiff.py compare [prog%]    # roznice wzgledem wzorca (domyslnie prog 1%)
Kod wyjscia 1, gdy ktorys kafelek zmienil sie bardziej niz prog albo zmienil rozmiar."""
import os
import shutil
import struct
import sys
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUR = os.path.join(ROOT, 'docs', 'tiles')
REF = os.path.join(ROOT, 'docs', 'v2', 'ref-tiles')
# kafelki z animacja (pogoda, poswiata, zegar, okladka): miedzy dwoma przebiegami bez zmian w kodzie roznia sie o 2–8 %
ANIM = {'banner', 'clockhouse', 'house', 'logo', 'media', 'ribbon', 'weather', 'clock', 'energy', 'pulse', 'graph', 'notes'}
ANIM_THR = 12.0
# kafelki z data i godzina: przy wzorcu z innego dnia roznia sie bardziej – sprawdzic wzrokowo
DATE = {'banner', 'clock', 'clockhouse', 'cal'}
DATE_THR = 35.0


def png(path):
    """-> (szerokosc, wysokosc, kanalow, bajty wierszy po odfiltrowaniu). Obsluguje 8-bit RGB / RGBA / szarosc bez przeplotu."""
    d = open(path, 'rb').read()
    assert d[:8] == b'\x89PNG\r\n\x1a\n', 'to nie PNG'
    i, idat, w = 8, b'', 0
    while i < len(d):
        n = struct.unpack('>I', d[i:i + 4])[0]
        t = d[i + 4:i + 8]
        c = d[i + 8:i + 8 + n]
        if t == b'IHDR':
            w, h, bd, ct, _, _, il = struct.unpack('>IIBBBBB', c)
            if bd != 8 or il:
                raise ValueError('nieobslugiwany PNG (glebia %d, przeplot %d)' % (bd, il))
            ch = {0: 1, 2: 3, 4: 2, 6: 4}[ct]
        elif t == b'IDAT':
            idat += c
        elif t == b'IEND':
            break
        i += 12 + n
    raw = zlib.decompress(idat)
    stride = w * ch
    out = bytearray(h * stride)
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]
        line = bytearray(raw[p + 1:p + 1 + stride])
        p += 1 + stride
        if f == 1:
            for x in range(ch, stride):
                line[x] = (line[x] + line[x - ch]) & 255
        elif f == 2:
            for x in range(stride):
                line[x] = (line[x] + prev[x]) & 255
        elif f == 3:
            for x in range(stride):
                a = line[x - ch] if x >= ch else 0
                line[x] = (line[x] + ((a + prev[x]) >> 1)) & 255
        elif f == 4:
            for x in range(stride):
                a = line[x - ch] if x >= ch else 0
                b = prev[x]
                cc = prev[x - ch] if x >= ch else 0
                pa, pb, pc = abs(b - cc), abs(a - cc), abs(a + b - 2 * cc)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else cc)) & 255
        out[y * stride:(y + 1) * stride] = line
        prev = line
    return w, h, ch, out


def diff(a, b, tol=40):
    """Procent pikseli, ktore roznia sie o wiecej niz tol (suma roznic kanalow RGB)."""
    wa, ha, ca, da = png(a)
    wb, hb, cb, db = png(b)
    if (wa, ha) != (wb, hb):
        return None
    n = wa * ha
    k = 0
    for i in range(n):
        s = 0
        for j in range(min(ca, cb, 3)):
            s += abs(da[i * ca + j] - db[i * cb + j])
        if s > tol:
            k += 1
    return 100.0 * k / n


def main():
    a = sys.argv[1:]
    cmd = a[0] if a else 'compare'
    if cmd == 'snapshot':
        os.makedirs(REF, exist_ok=True)
        n = 0
        for f in sorted(os.listdir(CUR)):
            if f.endswith('.png'):
                shutil.copy2(os.path.join(CUR, f), os.path.join(REF, f))
                n += 1
        print('wzorzec zapisany:', n, 'kafelków ->', REF)
        return 0
    thr = float(a[1]) if len(a) > 1 else 1.0
    bad = 0
    for f in sorted(os.listdir(REF)):
        if not f.endswith('.png'):
            continue
        cur = os.path.join(CUR, f)
        if not os.path.exists(cur):
            print('BRAK   %-22s (nie ma nowego zrzutu)' % f)
            bad += 1
            continue
        try:
            d = diff(os.path.join(REF, f), cur)
        except Exception as e:
            print('BŁĄD   %-22s %s' % (f, e))
            bad += 1
            continue
        if d is None:
            print('ROZMIAR %-21s inny rozmiar obrazu' % f)
            bad += 1
        elif d > (DATE_THR if f[:-4] in DATE else ANIM_THR if f[:-4] in ANIM else thr):
            print('ZMIANA %-22s %.1f%% pikseli' % (f, d))
            bad += 1
        else:
            print('ok     %-22s %.2f%%%s' % (f, d, ' (data/godzina – sprawdź wzrokowo)' if f[:-4] in DATE and d > thr else ' (animacja, próg %.0f%%)' % ANIM_THR if f[:-4] in ANIM else ''))
    print('\nRóżnic ponad próg %.1f%%: %d' % (thr, bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
