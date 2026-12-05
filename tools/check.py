"""Open every page of the built site in Chrome and report problems.

usage: python tools/check.py [base_url]   (default http://localhost:4321, run `npm run preview` first)
Reports: page errors, console errors, failed requests to our own site, horizontal scrolling,
and "undefined", "NaN" or "${" on screen. Exit code 1 when anything is found.
Turnstile refuses localhost (error 110200); that one is ignored.
"""
import os, sys, re
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist')
base = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4321').rstrip('/')
pages = []
for dp, _, fs in os.walk(ROOT):
    if 'index.html' in fs:
        rel = os.path.relpath(dp, ROOT).replace('\\', '/')
        pages.append('/' if rel == '.' else f'/{rel}/')
pages.sort()
IGNORE = ('110200', 'challenges.cloudflare.com', 'google.com/maps', 'maps.googleapis', 'gstatic', 'Turnstile')
problems = []
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for vp in ({'width': 1440, 'height': 900}, {'width': 390, 'height': 844}):
        ctx = b.new_context(viewport=vp)
        pg = ctx.new_page()
        cur = {'path': ''}
        pg.on('pageerror', lambda e: problems.append(f"{cur['path']} [{vp['width']}] pageerror: {e}") if not any(i in str(e) for i in IGNORE) else None)
        pg.on('console', lambda m: problems.append(f"{cur['path']} [{vp['width']}] console: {m.text}") if m.type == 'error' and not any(i in m.text for i in IGNORE) and not any(i in (m.location or {}).get('url', '') for i in IGNORE) else None)
        pg.on('response', lambda r: problems.append(f"{cur['path']} [{vp['width']}] {r.status} {r.url}") if r.status >= 400 and r.url.startswith(base) else None)
        for path in pages:
            cur['path'] = path
            pg.goto(base + path, wait_until='load')
            pg.wait_for_timeout(300)
            text = pg.inner_text('body')
            for bad in ('undefined', 'NaN', '${'):
                if re.search(r'(?<![A-Za-z])' + re.escape(bad) + r'(?![A-Za-z])', text):
                    problems.append(f'{path} [{vp["width"]}] "{bad}" on screen')
            sw = pg.evaluate('(() => { scrollTo(400, 0); const x = scrollX; scrollTo(0, 0); return x; })()')
            if sw > 1:
                problems.append(f'{path} [{vp["width"]}] scrolls sideways by {sw}px')
        ctx.close()
    b.close()
print(f'{len(pages)} pages x 2 sizes checked')
print('\n'.join(problems) if problems else 'no problems found')
sys.exit(1 if problems else 0)
