"""Compares the folder tree in README.md / README-SPANISH.md with the real files and lists what is missing."""
import os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))  # project root, wherever it lives

act = set()
for root, dirs, files in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('pfp', 'historico-saved', '.claude')]
    for f in files:
        act.add(os.path.join(root, f).replace('\\', '/')[2:])

for readme in ('README.md', 'README-SPANISH.md'):
    tree = open(readme, encoding='utf-8').read().split('```')[1]
    names = set(re.findall(r'[├└]── ([\w.\-]+/?)', tree))
    top = [f for f in act if '/' not in f]
    js = [f.split('/')[1] for f in act if f.startswith('js/')]
    vendor = [f.split('/')[1] for f in act if f.startswith('vendor/')]
    all_parts = {p for x in act for p in x.split('/')}
    print(readme)
    print('  root files missing in tree:', [f for f in top if f not in names])
    print('  js missing in tree:', [f for f in js if f not in names])
    print('  vendor missing in tree:', [f for f in vendor if f not in names])
    print('  subfolders of assets/vanilla:', sorted({f.split('/')[2] for f in act if f.startswith('assets/vanilla/') and f.count('/') >= 3}))
    print('  tree names not on disk:', [n for n in names if n.rstrip('/') not in all_parts and n not in ('pfp/', 'historico-saved/', 'avatars/')])
