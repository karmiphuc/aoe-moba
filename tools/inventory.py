"""Regenerate the per-file release review from the shipped page and notices."""
import csv
import hashlib
import html
import json
import re
from pathlib import Path

page = Path("index.html").read_text()
credits = Path("CREDITS.txt").read_text()
assert html.unescape(page.split('<template id="licenses">')[1].split('</template>')[0]) == credits
entries = {}

def add(path, role, terms, evidence, action):
    assert path not in entries, path
    entries[path] = [role, terms, evidence, action]

for role, path in re.findall(r'(\w+): "(assets/\w+.ogg)"', page):
    add(path, role, "Crownvale II, group credits", "open-aoe c78f714, CREDITS.txt lines 263-294",
        "Keep source records for group mixes")
bank = json.loads(re.search(r'const cvFreesoundBank = (.*);', page)[1])
for key, formats in bank.items():
    line = next(line for line in credits.splitlines() if line.startswith(key + ' — '))
    license_name = "CC0" if " — CC0 " in line else "CC BY 4.0"
    if key == 'crossbow-latch':
        license_name += " / creator specifies 3.0"
    for path in formats:
        add(path, key, license_name, line.split(' — ')[2],
            "Retain proof" if license_name == "CC0" else "Check EULA and DRM or obtain separate permission")
for name, path in re.findall(r'font-family:\s*["\x27]?([\w ]+)["\x27]?;[^}]*?url\(["\x27]?(assets/\w+.woff2)',page):
    add(path, name, "OFL 1.1", "CREDITS.txt", "Keep notices and verify build")
for var, role in [('STILL','Menu still'),('FILM','Silent menu video')]:
    add(re.search(var+r' = "(assets/[^"]+)"',page)[1],role,"Unverified","D.film","Retain original/project rights")
add("preview.jpg","Repository screenshot","Unverified","README.md","Verify captured game and source art")
for group in ('PICS','kept'):
    data = json.loads(re.search(group+r" = JSON\.parse\('([^']+)'", page)[1])
    for name, value in data.items():
        for kind, path in ([("Help",value)] if group=="PICS" else zip(("Portrait","Face"),value[1:])):
            if group == "kept":
                add(path, kind+" "+name, "Game render, MIT kit", "FR.dress + paint + kept", "Keep kit notices")
            else:
                add(path, kind+" "+name, "Game help capture", group, "Retain source captures")
files = {p.as_posix() for p in Path('assets').iterdir()} | {'preview.jpg'}
assert files == set(entries), files ^ set(entries)
with Path('docs/asset-inventory.csv').open('w',newline='') as output:
    writer = csv.writer(output,lineterminator='\n')
    writer.writerow(['file','bytes','sha256','use','terms','reference','action'])
    for path in sorted(entries):
        buf=Path(path).read_bytes()
        digest=hashlib.sha256(buf).hexdigest()
        assert path=='preview.jpg' or (digest.startswith(Path(path).stem) and path in page)
        writer.writerow([path,len(buf),digest,*entries[path]])
print(len(entries),'files checked')
