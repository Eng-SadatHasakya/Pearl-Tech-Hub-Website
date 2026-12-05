"""Render the hero drone's still picture from the live 3D drone (run after `npm run build` with `npm run preview`).

Writes public/media/hero/drone.webp (computer layout) and drone-phone.webp, and the picture's box relative to
the drone's spot into src/scripts/droneLayout.ts (STILL). The still shows at once and stays where WebGL cannot run.
Usage: tools/.check/venv/Scripts/python tools/drone-still.py [--url http://localhost:4321/]
"""
import io, re, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
URL = sys.argv[sys.argv.index('--url') + 1] if '--url' in sys.argv else 'http://localhost:4321/'
HIDE = "body *{visibility:hidden!important} .drone{visibility:visible!important;opacity:1!important;transition:none!important} html,body{background:transparent!important} #aura,.veil,.grain{display:none!important}"
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for name, (w, h, phone) in {'desk': (1920, 1080, False), 'phone': (390, 844, True)}.items():
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=phone, has_touch=phone)
        pg.add_init_script("localStorage.setItem('pth:cookie-ok','1');localStorage.setItem('pth:theme','dark');sessionStorage.setItem('pth:pop-seen','1')")
        pg.goto(URL + '?droneshot', wait_until='load'); time.sleep(1)
        if phone:  # the first touch starts the drone on phones: tap plain text, not a link
            r = pg.evaluate("(() => { const r = document.querySelector('.hero h1').getBoundingClientRect(); return [r.left + 20, r.top + 20]; })()")
            pg.touchscreen.tap(r[0], r[1])
        pg.wait_for_function("document.querySelector('.drone.on') && window.__droneSpot", timeout=20000); time.sleep(3)
        spot = pg.evaluate("window.__droneSpot")
        hero = pg.evaluate("(() => { const r = document.querySelector('[data-story]').getBoundingClientRect(); return [r.left, r.top]; })()")
        pg.add_style_tag(content=HIDE); time.sleep(0.5)
        img = Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
        box = img.getchannel('A').point(lambda a: 255 if a > 10 else 0).getbbox()
        img = img.crop(box)
        W = spot['W']; cx = spot['ax'] + hero[0]; cy = spot['ay'] + hero[1]
        out[name] = {'left': round((box[0] / 2 - cx) / W, 4), 'top': round((box[1] / 2 - cy) / W, 4), 'width': round((box[2] - box[0]) / 2 / W, 4)}
        dest = ROOT / 'public/media/hero' / ('drone.webp' if name == 'desk' else 'drone-phone.webp')
        dest.parent.mkdir(parents=True, exist_ok=True)
        if not phone: img = img.resize((img.width * 3 // 4, img.height * 3 // 4), Image.LANCZOS)
        img.save(dest, 'WEBP', quality=88, method=6)
        print(name, img.size, dest.stat().st_size // 1024, 'KB', out[name])
        pg.close()
    b.close()
f = ROOT / 'src/scripts/droneLayout.ts'
s = f.read_text(encoding='utf-8')
for name, v in out.items():
    s = re.sub(rf"  {name}: \{{[^}}]*\}},", f"  {name}: {{ left: {v['left']}, top: {v['top']}, width: {v['width']} }},", s)
f.write_text(s, encoding='utf-8')
print('STILL updated')
