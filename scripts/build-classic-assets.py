#!/usr/bin/env python3
"""Converts the widget client's table styles and card decks for the web
client's "Classic" table (public/classic/).

Source: a checkout of https://github.com/pokerth/pokerth (branch stable),
data/gfx/gui/table/<style>/ and data/gfx/cards/<deck>/. The artwork belongs to
its authors, credited upstream in data/data-copyright.txt and here in
public/classic/ATTRIBUTION.md.

  python3 scripts/build-classic-assets.py <pokerth checkout> [style ...]

Needs Pillow, fonttools and brotli.
"""
import json, os, re, subprocess, sys
from PIL import Image

UP = sys.argv[1]
STYLES = sys.argv[2:] or ['default']
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'classic')
CW, CH, GAP = 48, 76, 2          # sprite cell: card size + a gutter

def lossless(src, dst):
    Image.open(src).convert('RGBA').save(dst, 'WEBP', lossless=True, quality=100, method=6)

def table(name):
    src = os.path.join(UP, 'data/gfx/gui/table', name)
    xml = next(f for f in os.listdir(src) if f.endswith('tablestyle.xml'))
    txt = re.sub(r'<!--.*?-->', '', open(os.path.join(src, xml), encoding='utf-8').read(), flags=re.S)
    st = {k: v for k, v in re.findall(r'<(\w+)\s+value="([^"]*)"', txt) if v != 'NULL'}
    dst = os.path.join(OUT, 'table', name)
    os.makedirs(dst, exist_ok=True)
    for k in ('StyleMaintainerEMail', 'Preview', 'PokerTHStyleFileVersion'):
        st.pop(k, None)
    for k, v in list(st.items()):
        if not v.lower().endswith('.png'):
            continue
        web = v[:-4] + '.webp'
        if k == 'Table':
            im = Image.open(os.path.join(src, v)).convert('RGB')
            st['TableWidth'], st['TableHeight'] = im.size
            im.save(os.path.join(dst, web), 'WEBP', quality=86, method=6)
        else:
            lossless(os.path.join(src, v), os.path.join(dst, web))
        st[k] = web
    json.dump(st, open(os.path.join(dst, 'style.json'), 'w'), indent=1, ensure_ascii=False)

def deck(name):
    src = os.path.join(UP, 'data/gfx/cards', name)
    im = Image.new('RGBA', (13 * (CW + GAP), 5 * (CH + GAP)))
    for i in range(53):
        f = f'{i}.png' if i < 52 else 'flipside.png'
        c = Image.open(os.path.join(src, f)).convert('RGBA')
        if c.size != (CW, CH):
            c = c.resize((CW, CH), Image.LANCZOS)
        im.paste(c, ((i % 13) * (CW + GAP), (i // 13) * (CH + GAP)))
    os.makedirs(os.path.join(OUT, 'cards'), exist_ok=True)
    im.save(os.path.join(OUT, 'cards', name + '.webp'), 'WEBP', lossless=True, quality=100, method=6)

for s in STYLES:
    table(s)
deck('default')
pics = os.path.join(UP, 'data/gfx/gui/misc/actionpics')
os.makedirs(os.path.join(OUT, 'action'), exist_ok=True)
for f in sorted(os.listdir(pics)):
    if f.endswith('.png'):
        lossless(os.path.join(pics, f), os.path.join(OUT, 'action', f[7:-4] + '.webp'))
subprocess.run(['pyftsubset', os.path.join(UP, 'data/fonts/DejaVuSans-Bold.ttf'), '--flavor=woff2',
                '--output-file=' + os.path.join(OUT, 'dejavu-sans-bold.woff2'),
                '--unicodes=U+20-7E,A0-17F,U+218-21B,U+370-3FF,U+400-4FF,U+1E00-1EFF,U+2010-2026,U+20AC,U+2605,U+2606'],
               check=True)
