"""Build public/media from the raw sources (TikTok downloads, WordPress media, sister projects).

usage: python tools/media.py <scratch_dir>
  <scratch_dir> holds ttvid/ (TikTok videos), ttcov/ (covers) and wpmedia/ (WordPress uploads).
Needs Pillow and ffmpeg. Raw sources never go into the repo; only the outputs in public/media.
Crops cut away the captions TikTok burns into the top or middle of a frame.
"""
import os, sys, shutil, subprocess, json
from PIL import Image

SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'media')
PROJ = os.path.dirname(ROOT)
os.makedirs(os.path.join(OUT, 'photo'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'clip'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'shot'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'brand'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'org'), exist_ok=True)

def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode().strip())

def save(im, name, width=1100, q=78):
    im = im.convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    p = os.path.join(OUT, 'photo', name + '.webp')
    im.save(p, 'WEBP', quality=q, method=6)
    return im.size

# --- stills from TikTok videos: (name, video id, percent, top crop, bottom keep) ---
STILLS = [
    ('fire-robot', '7695687936200723732', 20, .22, 1),
    ('fire-robot-test', '7695687936200723732', 70, .22, 1),
    ('kq-robotics-class', '7692307103117053205', 20, .14, 1),
    ('kq-ai-slides', '7692307103117053205', 70, .14, 1),
    ('robotics-lesson', '7692776599900654868', 20, .14, 1),
    ('robotics-lesson-2', '7692776599900654868', 70, .14, 1),
    ('kizito-intro', '7693094664659832084', 20, 0, .54),
    ('kizito-stage', '7695358699606674709', 20, .2, 1),
    ('ai-tool-demo', '7695358699606674709', 45, .2, 1),
    ('exhibition-team', '7696423443796954389', 20, .15, 1),
    ('exhibition-lead', '7696423443796954389', 45, .15, 1),
    ('exhibition-crew', '7696423443796954389', 70, .15, 1),
    ('ai-class', '7698710798826212629', 20, .16, 1),
    ('ai-class-2', '7698710798826212629', 70, .16, 1),
    ('exhibition-setup', '7699860603942227221', 20, .18, 1),
    ('exhibition-build', '7699860603942227221', 70, .18, 1),
    ('robot-bench', '7700867403583950101', 20, .17, 1),
    ('explorer-demo', '7700867403583950101', 45, .17, 1),
    ('team-field', '7651964423208307988', 20, 0, 1),
    ('team-field-2', '7651964423208307988', 70, 0, 1),
    ('support-desk', '7594737741393399052', 20, 0, 1),
    ('office-work', '7607838074780798228', 45, 0, 1),
    ('building-fms', '7646806791145557269', 45, .19, 1),
    ('marketing-team', '7653404751022935317', 20, .34, 1),
    ('field-talk', '7663447504196734229', 20, 0, 1),
    ('ai-talk', '7677159089679453460', 20, .14, 1),
]
tmp = os.path.join(OUT, '_tmp.png')
for name, vid, pct, top, bottom in STILLS:
    v = os.path.join(SRC, 'ttvid', vid + '.mp4')
    t = round(dur(v) * pct / 100, 2)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', v, '-frames:v', '1', tmp], check=True)
    im = Image.open(tmp)
    w, h = im.size
    im = im.crop((0, round(h * top), w, round(h * bottom)))
    save(im, name, 900)
os.remove(tmp)

# --- short muted loops: (name, video id, start percent, seconds, top crop fraction) ---
CLIPS = [
    ('fire-robot', '7695687936200723732', 30, 8, .22),
    ('kq-robotics-class', '7692307103117053205', 25, 8, .14),
    ('explorer-demo', '7700867403583950101', 40, 8, .17),
    ('kizito-stage', '7695358699606674709', 20, 8, .2),
    ('exhibition-team', '7696423443796954389', 10, 7, .15),
    ('ai-class', '7698710798826212629', 25, 8, .16),
]
for name, vid, pct, secs, top in CLIPS:
    v = os.path.join(SRC, 'ttvid', vid + '.mp4')
    t = round(dur(v) * pct / 100, 2)
    out = os.path.join(OUT, 'clip', name + '.mp4')
    vf = f'crop=iw:ih*{1-top:.2f}:0:ih*{top:.2f},scale=540:-2,fps=30'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-t', str(secs), '-i', v, '-an', '-vf', vf,
                    '-c:v', 'libx264', '-crf', '28', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-frames:v', '1', os.path.join(OUT, 'clip', name + '.jpg')], check=True)
    Image.open(os.path.join(OUT, 'clip', name + '.jpg')).save(os.path.join(OUT, 'clip', name + '.webp'), 'WEBP', quality=70)
    os.remove(os.path.join(OUT, 'clip', name + '.jpg'))

# (The mBlock demo clips in the WordPress library look like Makeblock's own promotional footage, so they are not used.)

# --- WordPress photos of the team and office ---
WP = [
    ('team-office', 'WhatsApp-Image-2026-02-23-at-5.59.24-PM.jpeg'),
    ('desk-sadat', 'WhatsApp-Image-2026-02-03-at-4.56.02-PM.jpeg'),
    ('desk-laptop', 'WhatsApp-Image-2026-02-03-at-4.56.01-PM.jpeg'),
    ('desk-nicole', 'WhatsApp-Image-2026-02-03-at-4.59.24-PM.jpeg'),
    ('trainer-desk', 'WhatsApp-Image-2026-02-23-at-4.41.50-PM.jpeg'),
    ('trainer-desk-2', 'WhatsApp-Image-2026-02-23-at-4.41.50-PM-1.jpeg'),
    ('nicole', 'Nicole-Nalukwago-desk-scaled.png'),
    ('sadat', 'Sadat-Edited.png'),
    ('customer-support', 'Customer-support-scaled.png'),
]
for name, f in WP:
    save(Image.open(os.path.join(SRC, 'wpmedia', f)), name, 1400)

# logo: the flame mark on transparent background + wordmark
logo = Image.open(os.path.join(SRC, 'wpmedia', 'No-Back-ground.png')).convert('RGBA')
logo.save(os.path.join(OUT, 'brand', 'logo-full.png'))
mark = Image.open(os.path.join(SRC, 'wpmedia', 'Pearl-Tech-Hub.png')).convert('RGBA')
mark.save(os.path.join(OUT, 'brand', 'mark-on-black.png'))

# --- real photos and screens from sister projects ---
def copy(src, dst):
    shutil.copy2(os.path.join(PROJ, src), os.path.join(OUT, dst))
for f in os.listdir(os.path.join(PROJ, 'sadat-portfolio/assets/photos')):
    if f != 'sadat.webp':
        copy(f'sadat-portfolio/assets/photos/{f}', f'photo/p-{f}')
for f in os.listdir(os.path.join(PROJ, 'sadat-portfolio/assets/shots')):
    copy(f'sadat-portfolio/assets/shots/{f}', f'shot/{f}')
for f in ['kizito', 'kampala-quality']:
    copy(f'sadat-portfolio/assets/orgs/{f}.webp', f'org/{f}.webp')
for f in os.listdir(os.path.join(PROJ, 'pearl-SMS/website/assets/shots')):
    copy(f'pearl-SMS/website/assets/shots/{f}', f'shot/sms-{f}')
for f in os.listdir(os.path.join(PROJ, 'pearl-SMS/website/assets/photos')):
    copy(f'pearl-SMS/website/assets/photos/{f}', f'photo/sms-{f}')
for f in os.listdir(os.path.join(PROJ, 'pearl-tech-foundation/assets/img/lab')):
    if f.endswith('.jpg'):
        im = Image.open(os.path.join(PROJ, 'pearl-tech-foundation/assets/img/lab', f))
        im.convert('RGB').save(os.path.join(OUT, 'shot', 'lab-' + f.replace('.jpg', '.webp')), 'WEBP', quality=78)
print('done')
