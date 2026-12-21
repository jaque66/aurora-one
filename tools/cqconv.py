#!/usr/bin/env python3
"""Zamiana container queries w stylach karty na zmienne i klasy rozmiaru ustawiane przez karte (etap 1 planu 2.0).

- jednostki cqw/cqi -> calc(N * var(--cqw)), cqh/cqb -> calc(N * var(--cqh)), cqmin/cqmax -> var(--cqmin/--cqmax)
- @container (warunek) { reguly } -> te same reguly z dopiskiem :where(.cqc-K *) przy elemencie docelowym
  (specyficznosc i kolejnosc bez zmian); lista warunkow K -> JSON dla karty
- container-type usuniete z kafelkow (.st), zostaje tam, gdzie nie chodzi o kafelek (np. .mq, .aoprb)

Uzycie jako modul: convert(css) -> (css2, conds). Z linii polecen: python3 tools/cqconv.py we.css wy.css"""
import json
import re
import sys

UNIT = re.compile(r'(?<![\w.-])(-?\d*\.?\d+)(cqw|cqi|cqh|cqb|cqmin|cqmax)\b')
VAR = {'cqw': '--cqw', 'cqi': '--cqw', 'cqh': '--cqh', 'cqb': '--cqh', 'cqmin': '--cqmin', 'cqmax': '--cqmax'}
KEEP_CT = re.compile(r'\.mq\b|\.aoprb\b')


def units(txt):
    def f(m):
        n, u = m.group(1), m.group(2)
        v = VAR[u]
        return 'var(%s)' % v if n in ('1', '1.0') else 'calc(%s * var(%s))' % (n, v)
    return UNIT.sub(f, txt)


def blocks(css):
    """Podzial na elementy najwyzszego poziomu: ('rule', sel, body) | ('at', prelude, inner) | ('raw', tekst)."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = i
        while j < n and css[j].isspace():
            j += 1
        if j >= n:
            out.append(('raw', css[i:], None))
            break
        if css.startswith('/*', j):
            k = css.find('*/', j + 2)
            k = n if k < 0 else k + 2
            out.append(('raw', css[i:k], None))
            i = k
            continue
        b = css.find('{', j)
        if b < 0:
            out.append(('raw', css[i:], None))
            break
        pre = css[i:b]
        depth, k = 1, b + 1
        while k < n and depth:
            ch = css[k]
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
            elif ch == '/' and css.startswith('/*', k):
                e = css.find('*/', k + 2)
                k = n if e < 0 else e + 1
            k += 1
        inner = css[b + 1:k - 1]
        if pre.strip().startswith('@'):
            out.append(('at', pre, inner))
        else:
            out.append(('rule', pre, inner))
        i = k
    return out


def split_sel(sel):
    parts, depth, cur = [], 0, ''
    for ch in sel:
        if ch in '([':
            depth += 1
        elif ch in ')]':
            depth -= 1
        if ch == ',' and depth == 0:
            parts.append(cur)
            cur = ''
        else:
            cur += ch
    parts.append(cur)
    return parts


def add_cond(sel, cls):
    out = []
    for p in split_sel(sel):
        lead = re.match(r'^\s*', p).group(0)
        s = p.strip()
        m = re.search(r'::[\w-]+(\([^)]*\))?$', s)
        if m:
            s = s[:m.start()] + ':where(.%s *):not(:where(.%s .%s *))' % (cls, cls, cls.replace('cqc', 'cqf')) + s[m.start():]
        else:
            s = s + ':where(.%s *):not(:where(.%s .%s *))' % (cls, cls, cls.replace('cqc', 'cqf'))
        out.append(lead + s)
    return ','.join(out)


def parse_cond(c):
    c = c.strip()
    d = {}
    for k, v in re.findall(r'\(\s*([\w-]+)\s*:\s*([^)]+)\)', c):
        v = v.strip()
        if k == 'min-aspect-ratio':
            a, b = v.split('/')
            d['ar'] = float(a) / float(b)
        elif v.endswith('px'):
            d[{'max-width': 'Mw', 'min-width': 'mw', 'max-height': 'Mh', 'min-height': 'mh'}[k]] = float(v[:-2])
        else:
            raise ValueError('nieobslugiwany warunek: ' + c)
    if re.search(r'\bor\b|\bnot\b', c):
        raise ValueError('nieobslugiwany warunek: ' + c)
    return d


def convert(css):
    conds, idx = [], {}

    def cid(c):
        k = re.sub(r'\s+', ' ', c.strip())
        if k not in idx:
            idx[k] = len(conds)
            d = parse_cond(k)
            d['id'] = len(conds)
            conds.append(d)
        return idx[k]

    def walk(txt):
        res = []
        for kind, a, b in blocks(txt):
            if kind == 'raw':
                res.append(a)
            elif kind == 'rule':
                body = b
                if re.search(r'container-type', body) and not KEEP_CT.search(a):
                    body = re.sub(r'\s*container-type\s*:\s*[a-z-]+\s*;?', ' ', body)
                res.append(a + '{' + units(body) + '}')
            else:
                pre = a.strip()
                if pre.startswith('@container'):
                    k = cid(pre[len('@container'):])
                    lead = a[:len(a) - len(a.lstrip())]
                    inner = []
                    for kind2, s2, b2 in blocks(b):
                        if kind2 == 'rule':
                            inner.append(add_cond(s2, 'cqc-%d' % k) + '{' + units(b2) + '}')
                        elif kind2 == 'raw':
                            inner.append(s2)
                        else:
                            raise ValueError('zagniezdzony @ w @container: ' + s2[:60])
                    res.append(lead + ' '.join(x.strip() for x in inner))
                elif pre.startswith('@keyframes') or pre.startswith('@font-face'):
                    res.append(a + '{' + units(b) + '}')
                else:
                    res.append(a + '{' + walk(b) + '}')
        return ''.join(res)

    return walk(css), conds


if __name__ == '__main__':
    src = open(sys.argv[1], encoding='utf-8').read()
    out, conds = convert(src)
    open(sys.argv[2], 'w', encoding='utf-8').write(out)
    print(json.dumps(conds))
    print('warunków:', len(conds), '| pozostałe cq:', len(UNIT.findall(out)), '| @container:', out.count('@container'), '| container-type:', len(re.findall('container-type', out)))
