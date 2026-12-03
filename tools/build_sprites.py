"""Biến ảnh vẽ thô (design/raw/*.png) thành ảnh dùng trong game (site/img/*.webp) và ghi site/sprites.js.
Chạy: <python có Pillow> tools/build_sprites.py
- <bộ>.png là tấm 2x2 (vui, bình thường, buồn, ngủ) nền trắng -> 4 ảnh nền trong suốt.
- room-day.png / room-night.png -> ảnh nền ban công.
"""
import json, pathlib, sys, time
from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from slice_sheet import NAMES, remove_bg, crop_alpha  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, OUT = ROOT / 'design' / 'raw', ROOT / 'site' / 'img'
SETS = ['kitten', 'lucsi', 'mummim', 'bui', 'ngoan']
OUT.mkdir(parents=True, exist_ok=True)


def sheet(name, size=460):
    im = Image.open(RAW / f'{name}-sheet.png' if name == 'kitten' else RAW / f'{name}.png').convert('RGB')
    w, h = im.size
    cells = [(0, 0, w // 2, h // 2), (w // 2, 0, w, h // 2), (0, h // 2, w // 2, h), (w // 2, h // 2, w, h)]
    for mood, box in zip(NAMES, cells):
        sp = crop_alpha(remove_bg(im.crop(box)))
        sp.thumbnail((size, size), Image.Resampling.LANCZOS)
        sp.save(OUT / f'{name}-{mood}.webp', 'WEBP', quality=88, method=6)


def room(name):
    im = Image.open(RAW / f'{name}.png').convert('RGB')
    im.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    im.save(OUT / f'{name}.webp', 'WEBP', quality=82, method=6)


have = []
for s in SETS:
    src = RAW / ('kitten-sheet.png' if s == 'kitten' else f'{s}.png')
    if src.exists():
        sheet(s); have.append(s)
rooms = all((RAW / f'room-{t}.png').exists() for t in ('day', 'night'))
if rooms:
    room('room-day'); room('room-night')
# Chỉ những bộ có ảnh gốc mới được liệt kê; ảnh .webp cũ còn sót trong site/img không được dùng.
cfg = {'sets': have, 'room': rooms, 'v': int(time.time())}
(ROOT / 'site' / 'sprites.js').write_text('window.MUOP_SPRITES = ' + json.dumps(cfg) + ';\n')
print(cfg)
for f in sorted(OUT.glob('*.webp')):
    print(f.name, f.stat().st_size // 1024, 'KB')
