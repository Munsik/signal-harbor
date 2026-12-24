"""Validate the static release payload, including all recorded lines. Uses FFmpeg."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import json
import re
import subprocess

root = Path(__file__).resolve().parents[1] / 'docs'
assert (root / '.nojekyll').is_file()
assert not any(p.is_symlink() for p in root.rglob('*'))
assets = [p for p in root.rglob('*') if p.is_file() and p != root / '.nojekyll']
for file in assets:
    assert file.suffix in {'.mp3','.js','.css','.html','.jpg','.png'}, file
    assert not file.name.startswith(('audit-', '.')), file
    assert file.stat().st_size, file
    if file.suffix == '.js':
        subprocess.run(['node','--check',str(file)], check=True)
html = (root/'index.html').read_text()
for src in re.findall(r'(?:src|href)="([^"]+)"',html):
    if not src.startswith(('https://','#','data:')):
        assert (root/src).is_file(), src
share = re.search(r'property="og:image" content="https://munsik\.github\.io/signal-harbor/([^"]+)"', html)
assert share and (root/share[1]).is_file(), 'share image'
text = '\n'.join(f.read_text() for f in assets if f.suffix in ('.js','.html','.css'))
for item in ('.m4a','Samantha','127.0.0.1','localhost','/Users/','/workspace/','-----BEGIN PRIVATE KEY','github_pat_', 'ghp_', 'sendBeacon(', 'XMLHttpRequest', 'gtag('):
    assert item not in text, item
assert 'v.localService===true' in text
import hashlib
for entry in json.loads((root.parent/'art/provenance.json').read_text())['assets'].values():
    assert hashlib.sha256((root/entry['filename']).read_bytes()).hexdigest()==entry['sha256']
def table(name):
    return json.loads((root/name).read_text().split('=',1)[1].strip('; \n'))
bank = table('lines.js')
speech = table('field/voice.js')
clips = {root/'radio'/(k+'.mp3') for k in bank} | {root/'field'/f'v{i}.mp3' for i in range(len(speech))}
assert clips == set(root.rglob('*.mp3'))
assert len(bank)==160 and len(speech)==14
def decode(path):
    subprocess.run(['ffmpeg','-v','error','-xerror','-nostdin','-i',str(path),'-map','0:a:0','-f','null','-'],check=True)
with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(decode,clips))
print(f'{len(assets)} static files, {sum(p.stat().st_size for p in assets):,} bytes. {len(bank)} radio and {len(speech)} island clips decoded.')
