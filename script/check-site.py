"""Run from any directory with Python 3.10+ and Node.js on PATH."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / 'docs/design'
pages = [ROOT / 'index.html', ROOT / '404.html', *sorted((ROOT / 'pages').glob('*.html'))]
errors = []


def check_link(source, value):
    link = urlsplit(value)
    if link.scheme or link.netloc or not link.path:
        return
    dest = unquote(link.path)
    target = (ROOT if dest.startswith('/') else source.parent) / dest.lstrip('/')
    if not target.resolve().is_relative_to(ROOT) or not target.exists():
        errors.append(f'{source.relative_to(ROOT)} → {dest}')


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.canonical = []
        self.cards = {}

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'link' and data.get('rel') == 'canonical':
            self.canonical.append(data.get('href'))
        if tag == 'meta' and data.get('property', '').startswith('og:'):
            self.cards[data['property']] = data.get('content', '')
        if 'id' in data:
            if data['id'] in self.ids:
                errors.append(f'{self.path.name} duplicate id {data["id"]}')
            self.ids.add(data['id'])
        for key in ('href', 'src', 'poster'):
            if data.get(key):
                check_link(self.path, data[key])


site = 'https://gunian2022.github.io/'
public = {el.text for el in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')}
index = (DOCS / 'README.md').read_text(encoding='utf8')
log = (ROOT / 'docs/change.md').read_text(encoding='utf8')
for page in pages:
    parser = Page(page)
    parser.feed(page.read_text(encoding='utf8'))
    parser.close()
    name = page.relative_to(ROOT).as_posix()
    url = site + ('' if name == 'index.html' else name)
    if url in public:
        if parser.canonical != [url] or parser.cards.get('og:url') != url:
            errors.append(f'{name} mismatched canonical or social URL')
        for key in ['og:title', 'og:image', 'og:description']:
            if not parser.cards.get(key):
                errors.append(f'{name} missing {key}')
        check_link(page, urlsplit(parser.cards.get('og:image', '')).path)
    row = next((s for s in index.splitlines() if s.startswith('| ') and f'`{name}`' in s), '')
    doc = re.search(r'\]\((pages/(\d+)-[^)]+\.md)\)', row)
    if not doc:
        errors.append(f'{name} missing in design index')
    elif not (DOCS / doc[1]).is_file() or f'## {int(doc[2])+1}. ' not in log or 'docs/design/'+doc[1] not in log:
        errors.append(f'{name} missing page documentation or changelog')

for path in DOCS.rglob('*.md'):
    text = path.read_text(encoding='utf8')
    if path.name != 'README.md' and re.findall(r'^## (\d+)\.', text, re.M) != list(map(str, range(1, 12))):
        errors.append(f'{path.name} needs sections 1–11')
    for dest in re.findall(r'\]\(([^)\s]+)', text):
        check_link(path, dest)

for folder in ['css', 'pages/css']:
    for path in (ROOT / folder).glob('*.css'):
        for dest in re.findall(r'url\(["\x27]?([^"\x27)]+)', path.read_text(encoding='utf8')):
            check_link(path, dest)
scripts = [p for folder in ['script', 'js', 'pages/js', 'data'] for p in (ROOT / folder).rglob('*.js')
           if 'vendor' not in p.parts and not p.name.endswith('.min.js')]
scripts.extend([ROOT / 'sw.js', ROOT / 'offline-assets.js', ROOT / 'script/build-island.mjs'])
for script in scripts:
    subprocess.run(['node', '--check', str(script)], check=True)
for name in ('sitemap.xml', 'feed.xml'):
    xml = ET.parse(ROOT / name)
    for tag in xml.iter():
        if tag.tag.split('}')[-1] in ('link', 'loc') and tag.text:
            check_link(ROOT / name, urlsplit(tag.text).path)
manifest = ROOT / 'manifest.webmanifest'
for icon in json.loads(manifest.read_text(encoding='utf8'))['icons']:
    check_link(manifest, icon['src'])
if errors:
    raise SystemExit('\n'.join(errors))
print(f'OK · {len(pages)} pages · {len(scripts)} scripts · local links, design docs, sitemap, RSS and app icons')
