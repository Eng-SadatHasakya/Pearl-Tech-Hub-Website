"""Bring the Pearl Lab Planner into the site, at /services/computer-labs/planner/.

usage: python tools/planner.py [--no-shots]

1. Builds the public version in ../pearl-lab-planner (`npm run build:public`: school view, the price list emptied
   at build time, and a check that no price or supplier note is left in the bundle).
2. Copies it into public/services/computer-labs/planner/ (Astro then publishes it as it is).
3. Takes real screenshots of it for the Computer labs page and the home page (public/media/shot/planner-*.webp).
Run it again whenever the planner changes, then commit the copied files.
"""
import functools, http.server, os, shutil, subprocess, sys, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLANNER = os.path.join(os.path.dirname(ROOT), 'pearl-lab-planner')
DEST = os.path.join(ROOT, 'public', 'services', 'computer-labs', 'planner')
SHOTS = os.path.join(ROOT, 'public', 'media', 'shot')

subprocess.run('npm run build:public', cwd=PLANNER, shell=True, check=True)
if os.path.isdir(DEST):
    shutil.rmtree(DEST)
shutil.copytree(os.path.join(PLANNER, 'dist-public'), DEST)
print('copied to', os.path.relpath(DEST, ROOT))

if '--no-shots' in sys.argv:
    sys.exit(0)

from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image  # noqa: E402

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=DEST)
handler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{srv.server_address[1]}/'

# name, design (hash), tab, extra clicks, viewport
SHOTS_TODO = [
    ('planner-3d', 'seats=300&halls=2&structure=C&clientHasPCs=true&stacked=true', '3d', [], (1600, 900)),
    ('planner-room', 'seats=50', '3d', [], (1600, 900)),
    ('planner-plan', 'seats=100', 'plan', [], (1600, 900)),
    ('planner-network', 'seats=100&structure=C', 'net', [], (1600, 900)),
]
tmp = os.path.join(ROOT, 'tools', '.check')
os.makedirs(tmp, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--use-angle=d3d11', '--enable-gpu'])
    for name, design, tab, clicks, (w, h) in SHOTS_TODO:
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(base + '#' + design)
        pg.wait_for_timeout(1500)
        pg.click(f'[data-tab="{tab}"]')
        for c in clicks:
            pg.click(c)
        pg.wait_for_timeout(4000 if tab == '3d' else 1500)
        png = os.path.join(tmp, name + '.png')
        pg.screenshot(path=png)
        Image.open(png).convert('RGB').save(os.path.join(SHOTS, name + '.webp'), 'WEBP', quality=82, method=6)
        print(name, 'ok' if not errs else errs)
        pg.close()
    b.close()
srv.shutdown()
