# Remove ALL legacy theme-scoped rules from main.css (parameterized).
# Usage: python clean_theme_legacy.py <theme>   (e.g. tattoo, barpub, beauty)
# <theme>-premium.css is the single source of truth for that theme.
# Keeps: [data-scenario=...] card rules, .<theme>-theme preview, .veil-<theme>,
#        generic rules, other themes.
# SAFETY: refuses to write if result < 40% of original size.
import io, re, sys

if len(sys.argv) < 2:
    print('usage: clean_theme_legacy.py <theme>')
    sys.exit(1)

theme = sys.argv[1]
p = 'app/styles/main.css'
s = io.open(p, encoding='utf-8').read()
orig_len = len(s)

markers = ['data-theme="%s"' % theme, '%s-ambient' % theme]

def mask_comments(t):
    out = []
    i = 0
    n = len(t)
    while i < n:
        if t[i] == '/' and i + 1 < n and t[i + 1] == '*':
            j = t.find('*/', i + 2)
            j = n if j == -1 else j + 2
            seg = t[i:j]
            out.append(''.join(c if c == '\n' else ' ' for c in seg))
            i = j
        else:
            out.append(t[i])
            i += 1
    return ''.join(out)

m = mask_comments(s)
assert len(m) == len(s)

def is_theme_selector(sel):
    parts = [x.strip() for x in sel.split(',') if x.strip()]
    if not parts:
        return False
    return all(any(mk in x for mk in markers) for x in parts)

out = []
i = 0
removed = 0

while i < len(m):
    best = None
    for mk in markers:
        j = m.find(mk, i)
        if j != -1 and (best is None or j < best[0]):
            best = (j, mk)
    if best is None:
        out.append(m[i:])
        break
    j, mk = best
    start = m.rfind('}', 0, j)
    start = start + 1 if start != -1 else 0
    brace = m.find('{', j)
    if brace == -1:
        out.append(m[i:j + len(mk)])
        i = j + len(mk)
        continue
    depth = 0
    k = brace
    while k != -1:
        if m[k] == '{':
            depth += 1
        elif m[k] == '}':
            depth -= 1
            if depth == 0:
                break
        k += 1
    selector = m[start:brace]
    if is_theme_selector(selector):
        out.append(m[i:start])
        removed += 1
        i = k + 1
    else:
        out.append(m[i:j + len(mk)])
        i = j + len(mk)

res = ''.join(out)
res = re.sub(r'\n{4,}', '\n\n\n', res)

ratio = len(res) / orig_len if orig_len else 0
print('theme:', theme)
print('orig size:', orig_len)
print('new  size:', len(res), 'ratio: %.2f' % ratio)
print('removed rules:', removed)
print('remaining %s-scoped:' % theme, res.count('data-theme="%s"' % theme) + res.count('%s-ambient' % theme))
print('card rules [data-scenario] kept:', res.count('[data-scenario='))
print('.%s-theme preview kept:' % theme, res.count('.%s-theme' % theme))

if ratio < 0.40:
    print('SAFETY: ratio too low, NOT writing. main.css left untouched.')
    sys.exit(2)

io.open(p, 'w', encoding='utf-8', newline='\n').write(res)
print('WROTE main.css')
