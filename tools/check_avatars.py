"""Checks that every channel in js/canales-index.js has a pfp/avatars/<nombreCanal>.jpg with the EXACT same name.
Windows ignores upper/lower case but GitHub Pages (Linux) doesn't, so a 'Fito' vs 'fito.jpg' mismatch only breaks once deployed."""
import os, re, json, sys
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))  # project root, wherever it lives

src = open('js/canales-index.js', encoding='utf-8').read()
names = [json.loads('"' + n + '"') for n in re.findall(r'"nombreCanal"\s*:\s*"((?:[^"\\]|\\.)*)"', src)]
disk = set(os.listdir('pfp/avatars'))
lower = {d.lower(): d for d in disk}

missing, case, urlchars = [], [], []
for n in names:
    f = n + '.jpg'
    if f not in disk:
        (case if f.lower() in lower else missing).append((n, lower.get(f.lower())))
    if re.search(r'[#?%/\\]', n):
        urlchars.append(n)  # these break the image URL

print('channels:', len(names))
print('no file for the channel:', [m[0] for m in missing])
print('same name but different case (breaks on GitHub Pages):', case)
print('names with characters that break URLs (# ? % / \\):', urlchars)
print('avatar files not used by any channel:', sorted(disk - {n + '.jpg' for n in names}))
