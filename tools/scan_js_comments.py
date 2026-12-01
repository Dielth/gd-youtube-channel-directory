"""Scans the comments of app.js and js/*.js for leftover Spanish (accents and common words)."""
import re, glob, os, sys
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))  # project root, wherever it lives
words = {'se','los','las','del','para','con','que','solo','cuando','como','sin','sobre','botón','botones','tema','esta','este','aquí','más','por','igual','pero','también','desde','hasta','cada','sus'}
files = ['app.js'] + [f for f in glob.glob('js/*.js') if 'canales-index' not in f and 'fontlogo-data' not in f]
found = 0
for f in files:
    s = open(f, encoding='utf-8').read()
    comments = []
    for m in re.finditer(r'/\*.*?\*/', s, re.S):
        comments.append((s[:m.start()].count('\n') + 1, m.group(0)))
    for i, line in enumerate(s.split('\n'), 1):
        m = re.search(r'(?<![:\'"`])//(?!/)\s?(.*)$', line)
        if m:
            comments.append((i, '//' + m.group(1)))
    for ln, txt in comments:
        low = re.findall(r"[a-záéíóúñü]+", txt.lower())
        sp = [w for w in low if w in words]
        na = [c for c in txt if ord(c) > 127 and c not in '—–·→←↑↓×✓…']
        if sp or na:
            found += 1
            print(f"{f}:{ln}: {txt[:130]!r} -> {sp[:4]} {na[:3]}")
print('leftover candidates:', found)
