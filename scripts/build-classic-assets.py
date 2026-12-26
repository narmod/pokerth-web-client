#!/usr/bin/env python3
"""Converts the widget client's table styles and card decks for the web
client's "Classic" table (public/classic/).

Source: a checkout of https://github.com/pokerth/pokerth (branch stable),
data/gfx/gui/table/<style>/ and data/gfx/cards/<deck>/. The artwork belongs to
its authors, credited upstream in data/data-copyright.txt and here in
public/classic/ATTRIBUTION.md.

  python3 scripts/build-classic-assets.py <pokerth checkout>

Also writes public/classic/styles.json (catalogue of the style picker) and the
credit tables of ATTRIBUTION.md.

Needs Pillow, fonttools and brotli.
"""
import html, json, os, re, shutil, subprocess, sys
from PIL import Image

UP = sys.argv[1]
# The 800x480 variants belong to the Maemo client, not to the desktop.
SKIP = {'default_800x480'}
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'classic')
CW, CH, GAP = 48, 76, 2          # sprite cell: card size + a gutter

def lossless(src, dst):
    Image.open(src).convert('RGBA').save(dst, 'WEBP', lossless=True, quality=100, method=6)

def read_style(path):
    txt = re.sub(r'<!--.*?-->', '', open(path, encoding='utf-8', errors='replace').read(), flags=re.S)
    vals = re.findall(r"""<(\w+)\s+value\s*=\s*(?:"([^"]*)"|'([^']*)')""", txt)
    return {k: html.unescape(v or w) for k, v, w in vals if (v or w) not in ('', 'NULL')}

def notices(src, dst):
    for f in os.listdir(src):
        if re.search(r'(licen[sc]e|readme).*\.txt$', f, re.I):
            shutil.copy(os.path.join(src, f), os.path.join(dst, f))

def preview(src, st, dst):
    f = os.path.join(src, st.get('Preview', 'preview.png'))
    if not os.path.exists(f):
        return
    im = Image.open(f).convert('RGBA')
    im.thumbnail((240, 180), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=80, method=6)

def edge(im):
    w, h = im.size
    px = [im.getpixel((x, 0)) for x in range(w)] + [im.getpixel((x, y)) for y in range(1, h) for x in (0, w - 1)]
    return '%02X%02X%02X' % tuple(sum(p[i] for p in px) // len(px) for i in range(3))

def table(name, xml):
    src = os.path.join(UP, 'data/gfx/gui/table', name)
    st = read_style(os.path.join(src, xml))
    # one directory may hold a style in two languages (danuxi1_multilanguage)
    sid = name if sum(f.endswith('tablestyle.xml') for f in os.listdir(src)) == 1 else xml[:-len('tablestyle.xml')]
    dst = os.path.join(OUT, 'table', sid)
    os.makedirs(dst, exist_ok=True)
    preview(src, st, os.path.join(dst, 'preview.webp'))
    for k in ('StyleMaintainerEMail', 'Preview', 'PokerTHStyleFileVersion'):
        st.pop(k, None)
    for k, v in list(st.items()):
        if not re.search(r'\.(png|jpg|jpeg|gif)$', v, re.I):
            continue
        if not os.path.exists(os.path.join(src, v)):       # a missing file counts as NULL
            del st[k]; continue
        web = os.path.splitext(os.path.basename(v))[0] + '.webp'
        if k == 'Table':
            im = Image.open(os.path.join(src, v)).convert('RGB')
            st['TableWidth'], st['TableHeight'] = im.size
            st['TableEdgeColor'] = edge(im)
            im.save(os.path.join(dst, web), 'WEBP', quality=86, method=6)
            if st.get('IfFixedWindowSize') == '1':
                im.crop((0, 0, 48, 48)).save(os.path.join(dst, 'tabletile.webp'), 'WEBP', quality=86, method=6)
                st['TableTile'] = 'tabletile.webp'
        else:
            lossless(os.path.join(src, v), os.path.join(dst, web))
        st[k] = web
    notices(src, dst)
    json.dump(st, open(os.path.join(dst, 'style.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    return {'id': sid, 'name': st.get('StyleDescription', sid), 'by': st.get('StyleMaintainerName', sid)}

def deck(name):
    src = os.path.join(UP, 'data/gfx/cards', name)
    st = read_style(os.path.join(src, next(f for f in os.listdir(src) if f.endswith('deckstyle.xml'))))
    im = Image.new('RGBA', (13 * (CW + GAP), 5 * (CH + GAP)))
    for i in range(53):
        c = Image.open(os.path.join(src, f'{i}.png' if i < 52 else 'flipside.png')).convert('RGBA')
        if c.size != (CW, CH):
            c = c.resize((CW, CH), Image.LANCZOS)
        im.paste(c, ((i % 13) * (CW + GAP), (i // 13) * (CH + GAP)))
    dst = os.path.join(OUT, 'cards', name)
    os.makedirs(dst, exist_ok=True)
    im.save(os.path.join(dst, 'deck.webp'), 'WEBP', lossless=True, quality=100, method=6)
    preview(src, st, os.path.join(dst, 'preview.webp'))
    notices(src, dst)
    e = {'id': name, 'name': st.get('StyleDescription', name), 'by': st.get('StyleMaintainerName', name)}
    if st.get('BigIndexesActionBottom') == '1':
        e['big'] = 1
    return e

def backside(name):
    src = os.path.join(UP, 'data/gfx/gui/backside', name)
    st = read_style(os.path.join(src, next(f for f in os.listdir(src) if f.endswith('backsidestyle.xml'))))
    os.makedirs(os.path.join(OUT, 'back'), exist_ok=True)
    lossless(os.path.join(src, st['Backside']), os.path.join(OUT, 'back', name + '.webp'))
    return {'id': name, 'name': st.get('StyleDescription', name), 'by': st.get('StyleMaintainerName', name)}

def listing(kind):
    root = os.path.join(UP, 'data/gfx', kind)
    return sorted((d for d in os.listdir(root) if d not in SKIP and os.path.isdir(os.path.join(root, d))), key=lambda d: (d != 'default', d))

def copyright_notice():
    # the sections of data/data-copyright.txt about what is shipped here, word for word
    txt = open(os.path.join(UP, 'data/data-copyright.txt'), encoding='utf-8').read()
    parts = re.split(r'(?m)^-{80}\n (.+)\n-{80}\n', txt)
    out = parts[0]
    for head, body in zip(parts[1::2], parts[2::2]):
        if re.match(r'(fonts/|gfx/cards/|gfx/gui/table/|gfx/gui/misc|gfx/gui/backside/)', head):
            out += '-' * 80 + '\n ' + head + '\n' + '-' * 80 + '\n' + body
    open(os.path.join(OUT, 'data-copyright.txt'), 'w', encoding='utf-8').write(out)

copyright_notice()
tables = [table(d, f) for d in listing('gui/table')
          for f in sorted(os.listdir(os.path.join(UP, 'data/gfx/gui/table', d))) if f.endswith('tablestyle.xml')]
decks = [deck(d) for d in listing('cards')]
backs = [backside(d) for d in listing('gui/backside')]
json.dump({'tables': tables, 'decks': decks, 'backs': backs}, open(os.path.join(OUT, 'styles.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)

att = os.path.join(OUT, 'ATTRIBUTION.md')
doc = open(att, encoding='utf-8').read().split('<!-- generated -->')[0]
doc += '<!-- generated -->\n'
for title, d, items in (('Table styles', 'table', tables), ('Card decks', 'cards', decks), ('Card backs', 'back', backs)):
    doc += f'\n## {title}\n\n| Folder | Style | Author |\n|---|---|---|\n'
    doc += ''.join(f"| `{d}/{i['id']}{'.webp' if d == 'back' else '/'}` | {i['name']} | {i['by']} |\n" for i in items)
open(att, 'w', encoding='utf-8').write(doc)

pics = os.path.join(UP, 'data/gfx/gui/misc/actionpics')
os.makedirs(os.path.join(OUT, 'action'), exist_ok=True)
for f in sorted(os.listdir(pics)):
    if f.endswith('.png'):
        lossless(os.path.join(pics, f), os.path.join(OUT, 'action', f[7:-4] + '.webp'))
subprocess.run(['pyftsubset', os.path.join(UP, 'data/fonts/DejaVuSans-Bold.ttf'), '--flavor=woff2',
                '--output-file=' + os.path.join(OUT, 'dejavu-sans-bold.woff2'),
                '--unicodes=U+20-7E,A0-17F,U+218-21B,U+370-3FF,U+400-4FF,U+1E00-1EFF,U+2010-2026,U+20AC,U+2605,U+2606'],
               check=True)
