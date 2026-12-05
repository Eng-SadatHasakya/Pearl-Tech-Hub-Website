"""Screenshot pages of the built site. usage: python tools/shot.py <base_url> <out_dir> <path>[,<path>...] [--mobile] [--full]"""
import sys, os
from playwright.sync_api import sync_playwright
base, out, paths = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
mobile = '--mobile' in sys.argv; full = '--full' in sys.argv
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    ctx = b.new_context(viewport={'width': 390, 'height': 844} if mobile else {'width': 1440, 'height': 900}, device_scale_factor=1, is_mobile=mobile, has_touch=mobile)
    pg = ctx.new_page()
    errs = []
    pg.on('console', lambda m: errs.append(f'{m.type}: {m.text}') if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: errs.append(f'pageerror: {e}'))
    for path in paths:
        pg.goto(base + path, wait_until='load')
        if full:
            h = pg.evaluate('document.documentElement.scrollHeight')
            for y in range(0, h, 500):
                pg.evaluate(f'window.scrollTo(0,{y})'); pg.wait_for_timeout(120)
            pg.evaluate('window.scrollTo(0,0)'); pg.wait_for_timeout(1500)
        else:
            pg.wait_for_timeout(2500)
        name = (path.strip('/').replace('/', '_') or 'home') + ('-m' if mobile else '')
        pg.screenshot(path=os.path.join(out, name + '.png'), full_page=full)
    print('\n'.join(errs) or 'no console errors')
    b.close()
