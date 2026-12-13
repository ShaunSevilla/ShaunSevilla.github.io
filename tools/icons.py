"""Self-hosted Font Awesome subset: scans the site for fa-* names and rebuilds assets/vendor/icons.css + the two woff2 files."""
import re, os, sys, subprocess
fa, site = sys.argv[1], sys.argv[2]
out = os.path.join(site, 'assets', 'vendor')
all_css = open(os.path.join(fa, 'css/all.css')).read()
BRANDS = {'github', 'instagram', 'linkedin', 'telegram', 'tiktok', 'whatsapp'}
used = set()
for d, _, files in os.walk(site):
    if any(x in d for x in ('/.git', '/assets', '/supabase', '/tools')): continue
    for f in files:
        if f.endswith(('.html', '.js')):
            used |= set(re.findall(r'\bfa-([a-z0-9-]+)', open(os.path.join(d, f)).read()))
used -= {'solid', 'regular', 'brands'}
def cp(n):
    m = re.search(r'\.fa-%s\s*\{\s*--fa:\s*"\\([0-9a-f]+)"' % re.escape(n), all_css) or re.search(r'\.fa-%s,[^{]*\{\s*--fa:\s*"\\([0-9a-f]+)"' % re.escape(n), all_css)
    if not m: raise SystemExit('icon not found: ' + n)
    return m.group(1)
icons = {n: cp(n) for n in sorted(used)}
for kind, ttf in (('solid', 'fa-solid-900.ttf'), ('brands', 'fa-brands-400.ttf')):
    cps = sorted({c for n, c in icons.items() if (n in BRANDS) == (kind == 'brands')})
    subprocess.run(['pyftsubset', os.path.join(fa, 'webfonts', ttf), '--unicodes=' + ','.join('U+' + c for c in cps), '--flavor=woff2', f'--output-file={out}/fa-{kind}.woff2', '--no-hinting', '--desubroutinize'], check=True)
head = open(f'{out}/icons.css').read().split('\n')[:6]
open(f'{out}/icons.css', 'w').write('\n'.join(head + ['.fa-%s{--fa:"\\%s"}' % (n, c) for n, c in icons.items()]) + '\n')
print(len(icons), 'icons:', ' '.join(icons))
