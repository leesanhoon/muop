"""Cắt tấm sprite 2x2 (nền trắng) thành 4 ảnh PNG nền trong suốt.
Dùng: python slice_sheet.py <sheet.png> <out_prefix>   -> <prefix>-happy.png, -ok.png, -sad.png, -sleep.png
Nền trắng được xoá bằng flood-fill từ mép ảnh, nên phần trắng BÊN TRONG nhân vật (mắt, bụng) giữ nguyên.
"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

NAMES = ['happy', 'ok', 'sad', 'sleep']


def remove_bg(img, tol=28):
    a = np.array(img.convert('RGBA'))
    h, w = a.shape[:2]
    rgb = a[:, :, :3].astype(int)
    white = (rgb.min(axis=2) >= 255 - tol)
    bg = np.zeros((h, w), bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if white[y, x] and not bg[y, x]:
                bg[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if white[y, x] and not bg[y, x]:
                bg[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and white[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True; q.append((ny, nx))
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # làm mềm mép 1px để không răng cưa
    am = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(0.7))
    a[:, :, 3] = np.minimum(np.array(am), alpha.max())
    a[:, :, 3] = np.where(bg & (np.array(am) < 128), 0, np.array(am))
    return Image.fromarray(a)


def crop_alpha(img, pad=6):
    bbox = img.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    if not bbox:
        return img
    l, t, r, b = bbox
    return img.crop((max(0, l - pad), max(0, t - pad), min(img.width, r + pad), min(img.height, b + pad)))


def main(sheet, prefix, size=420):
    im = Image.open(sheet).convert('RGB')
    w, h = im.size
    cells = [(0, 0, w // 2, h // 2), (w // 2, 0, w, h // 2), (0, h // 2, w // 2, h), (w // 2, h // 2, w, h)]
    for name, box in zip(NAMES, cells):
        sp = crop_alpha(remove_bg(im.crop(box)))
        sp.thumbnail((size, size), Image.LANCZOS)
        out = f'{prefix}-{name}.png'
        sp.save(out, optimize=True)
        print(out, sp.size)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 420)
