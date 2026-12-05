"""Copy the public part of this repo into C:/Projects/Pearl-Tech-Hub-Website (the public GitHub repo).

Public: the code, fonts, icons, docs/LAUNCH.md, docs/CONTENT.md, tools. Left out: public/media/ (photos and videos,
many of learners and children), docs/DEPLOY.md (server layout) and this repo's history.
usage: python tools/export_public.py            then commit and push in the public folder
"""
import os, shutil, subprocess
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
DST = Path(r'C:\Projects\Pearl-Tech-Hub-Website')
EXCLUDE_PREFIX = ('public/media/', 'docs/DEPLOY.md', '.vscode/')

files = subprocess.run(['git', 'ls-files'], cwd=SRC, capture_output=True, text=True, check=True).stdout.splitlines()
files = [f for f in files if not f.startswith(EXCLUDE_PREFIX)]

DST.mkdir(exist_ok=True)
for p in DST.iterdir():  # replace everything except the public repo's own .git
    if p.name == '.git': continue
    shutil.rmtree(p) if p.is_dir() else p.unlink()
for f in files:
    d = DST / f
    d.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(SRC / f, d)
gi = (DST / '.gitignore').read_text(encoding='utf-8')
(DST / '.gitignore').write_text(gi.rstrip('\n') + '\n# kept private: photos and videos (learners, children), server notes\npublic/media/\ndocs/DEPLOY.md\n', encoding='utf-8', newline='\n')
print(f'exported {len(files)} files to {DST}')
