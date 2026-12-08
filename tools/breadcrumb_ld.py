#!/usr/bin/env python3
"""Schreibt BreadcrumbList (JSON-LD) in den Head jeder Seite, abgeleitet aus der sichtbaren Brotkrumen-Navigation."""
import re, json, glob
B = 'https://www.eq-collective.de/'
def url(h):
    return B if h == 'index.html' else B + h
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<script type="application/ld\+json" id="ld-bc">.*?</script>', '', s, flags=re.S)
    m = re.search(r'<nav class="bc"[^>]*>.*?<ol>(.*?)</ol>', s, re.S)
    if not m:
        open(f, 'w', encoding='utf-8').write(s)
        continue
    items = []
    for li in re.findall(r'<li[^>]*>(.*?)</li>', m.group(1), re.S):
        a = re.search(r'<a href="([^"]+)">([^<]+)</a>', li)
        if a:
            items.append((a.group(2), url(a.group(1))))
        else:
            items.append((re.sub(r'<[^>]+>', '', li).strip(), None))
    c = re.search(r'<link rel="canonical" href="([^"]+)"', s)
    lst = []
    for i, (n, u) in enumerate(items, 1):
        lst.append({'@type': 'ListItem', 'position': i, 'name': n, 'item': u or (c.group(1) if c else f)})
    ld = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': lst}
    tag = '<script type="application/ld+json" id="ld-bc">' + json.dumps(ld, ensure_ascii=False) + '</script>'
    assert s.count('</head>') == 1
    s = s.replace('</head>', tag + '</head>')
    open(f, 'w', encoding='utf-8').write(s)
