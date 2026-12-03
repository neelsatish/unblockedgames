"""Turns photos into Rare Finds character sprites made the same way as
public/rare/mascot.png: the person's head, shrunk to about 19x25 pixels, on
the mascot's hand-drawn school uniform, with a 1px dark outline, 24x40 RGBA.

Usage, from the repo root:

    python games/rarefinds/art/make_characters.py PHOTO [PHOTO ...]
    python games/rarefinds/art/make_characters.py PHOTO --box X,Y,W,H   (head box, if face detection misses)

Pets (face from the photo on a small fur body, saved to public/rare/pets/NAME.png) were made with:

    python games/rarefinds/art/make_characters.py games/rarefinds/art/photos/ollie.jpg --pet ollie --box 80,390,1280,1240 --eyes 420,770,1100,1000
    python games/rarefinds/art/make_characters.py games/rarefinds/art/photos/alfie.jpg --pet alfie --box 670,370,760,640 --eyes 905,680,1185,590 --gamma 1 --level --colour 0.8

Each PHOTO becomes public/rare/characters/<photo name>.png, and
public/rare/characters/sheet.png shows the mascot and every character.
Photos stay out of git (games/rarefinds/art/photos/ is ignored); only use a
photo when the person in it (and a parent, for under-18s) has agreed to it
being public, as was done for the mascot.
"""
import argparse
import math
import os

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
RARE = os.path.join(ROOT, 'public', 'rare')
OUT = os.path.join(RARE, 'characters')
W, H = 24, 40
INK = (20, 16, 28, 255)  # the mascot's outline colour
HEAD_H, HEAD_MAX_W, HEAD_COLOURS = 25, 19, 14  # mascot head: rows 1-25, up to 19 wide, 13 tones

# Mascot body, rows 26-39, copied pixel for pixel. A is outline (regenerated), T is hands (skin).
BODY = [
    '.....AAOOPQQQQPOOAA.....',
    '....AOOOOPQQQQPOOOOA....',
    '....AOOOOOORSOOOOOOA....',
    '....AOOOOOORSOOOOOOA....',
    '....AOOOOOORSOOOOOOA....',
    '....AOOOOOORSOOOOOOA....',
    '....ATTOOOOOSOOOOTTA....',
    '.....AAAUUUAAUUUAAA.....',
    '.......AUUUAAUUUA.......',
    '.......AUUUAAUUUA.......',
    '.......AUUUAAUUUA.......',
    '......AVVVVAAVVVVA......',
    '......AVVVVAAVVVVA......',
    '.......AAAA..AAAA.......',
]
BODY_TOP = 26
UNIFORM = {'O': (31, 42, 92), 'P': (242, 101, 34), 'Q': (126, 166, 222), 'R': (40, 90, 200),
           'S': (20, 27, 60), 'U': (28, 33, 58), 'V': (17, 17, 17)}


def find_head(bgr, box=None):
    """Head box (x, y, w, h) in the photo: given, or the biggest detected face grown to take in hair and chin."""
    if box is None:
        cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
        faces = cascade.detectMultiScale(gray, 1.1, 5, minSize=(60, 60))
        if len(faces) == 0:
            raise SystemExit('no face found: pass --box X,Y,W,H around the head')
        fx, fy, fw, fh = max(faces, key=lambda f: f[2] * f[3])
        box = (fx - 0.25 * fw, fy - 0.55 * fh, 1.5 * fw, 1.75 * fh)
    x, y, w, h = (int(round(v)) for v in box)
    ih, iw = bgr.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    return x0, y0, min(iw, x + w) - x0, min(ih, y + h) - y0


def cut_out(bgr, head):
    """Foreground mask for the head with GrabCut, seeded by the head box."""
    mask = np.zeros(bgr.shape[:2], np.uint8)
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(bgr, mask, head, bg, fg, 6, cv2.GC_INIT_WITH_RECT)
    keep = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    n, labels, stats, _ = cv2.connectedComponentsWithStats(keep)  # keep the biggest blob only
    if n > 1:
        keep = np.where(labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    return keep


def pixel_head(photo_path, box=None):
    pil = ImageOps.exif_transpose(Image.open(photo_path)).convert('RGB')
    bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    head = find_head(bgr, box)
    mask = cut_out(bgr, head)
    ys, xs = np.nonzero(mask)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    rgb = np.array(pil)[y0:y1, x0:x1].astype(np.float32)
    a = mask[y0:y1, x0:x1].astype(np.float32) / 255
    h = HEAD_H
    w = max(8, min(HEAD_MAX_W, round((x1 - x0) / (y1 - y0) * h)))
    # premultiplied area downscale so the background never bleeds into edge pixels
    small_a = cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA)
    small = cv2.resize(rgb * a[..., None], (w, h), interpolation=cv2.INTER_AREA) / np.maximum(small_a, 1e-3)[..., None]
    opaque = small_a >= 0.5
    img = Image.fromarray(np.clip(small, 0, 255).astype(np.uint8), 'RGB')
    q = img.quantize(HEAD_COLOURS, method=Image.Quantize.MEDIANCUT).convert('RGB')
    return np.array(q), opaque


def make(photo_path, box=None):
    head, opaque = pixel_head(photo_path, box)
    px = {}
    hh, hw = opaque.shape
    left = (W - hw) // 2
    for y in range(hh):
        for x in range(hw):
            if opaque[y, x]:
                px[(left + x, BODY_TOP - hh + y)] = tuple(int(v) for v in head[y, x]) + (255,)
    # hands take the darkest skin-ish tone from the face's lower half, like the mascot's
    tones = sorted({px[k][:3] for k in px if k[1] >= BODY_TOP - hh // 2}, key=sum)
    colours = dict(UNIFORM, T=tones[len(tones) // 4] if tones else (120, 70, 45))
    for dy, row in enumerate(BODY):
        for x, ch in enumerate(row):
            if ch not in '.A':
                px[(x, BODY_TOP + dy)] = colours[ch] + (255,)
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for k, c in px.items():
        img.putpixel(k, c)
    for y in range(H):  # 1px outline on every empty pixel touching the figure
        for x in range(W):
            if (x, y) not in px and any((x + dx, y + dy) in px for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                img.putpixel((x, y), INK)
    return img


def check(img, name, mascot):
    assert img.size == (W, H), name
    assert set(img.getchannel('A').tobytes()) <= {0, 255}, name
    assert any(img.getpixel((x, H - 1))[3] for x in range(W)), name + ': feet must touch the bottom row'
    body = lambda im: [[im.getpixel((x, y))[3] > 0 for x in range(W)] for y in range(BODY_TOP + 1, H)]
    assert body(img) == body(mascot), name + ': body shape must match the mascot'
    for y in range(H):
        for x in range(W):
            p = img.getpixel((x, y))
            if p[3] and any(not (0 <= x + dx < W and 0 <= y + dy < H) or img.getpixel((x + dx, y + dy))[3] == 0
                            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                assert p == INK, (name, x, y, p)


# Pet body, front view, hand-drawn like the mascot's uniform: L light fur, M mid fur, D shadow.
# It sits under the photo head, whose chin overlaps its top rows.
PET_W, PET_HEAD_W, PET_COLOURS, PET_OVERLAP = 32, 28, 28, 3
PET_BODY = [
    '.........MMMMMMMMMMMMMM.........',
    '........MLLLLLLLLLLLLLLM....LM..',
    '........MLLLLLLLLLLLLLLM...LLM..',
    '........MLLLLLLLLLLLLLLM..LLM...',
    '........MLLLLLLMMLLLLLLMLLLM....',
    '.........LLLLLDDDDLLLLLMMM......',
    '.........LLLLL....LLLLL.........',
    '.........LLLLL....LLLLL.........',
    '........LLLLLL....LLLLLL........',
]


def make_pet(photo_path, box, eyes=(), gamma=0.6, level=False, colour=1.5):
    """A pet: the animal's face from the photo (inside the ellipse that fits box), on a small fur body.
    A dark photo is brightened first (gamma below 1), because a fur face shrunk this small turns muddy grey
    otherwise. level=True turns the photo so the two eyes sit level, for a head held at a tilt."""
    pil = ImageOps.exif_transpose(Image.open(photo_path)).convert('RGB')
    x, y, w, h = (int(v) for v in box)
    if level and len(eyes) == 2:
        (ax, ay), (bx, by) = eyes
        turn = math.degrees(math.atan2(by - ay, bx - ax))
        cx, cy = x + w / 2, y + h / 2
        pil = pil.rotate(turn, Image.BICUBIC, center=(cx, cy))
        r = math.radians(turn)  # PIL turns anticlockwise on screen; move the eye points with the picture
        eyes = [(cx + (ex - cx) * math.cos(r) + (ey - cy) * math.sin(r), cy - (ex - cx) * math.sin(r) + (ey - cy) * math.cos(r))
                for ex, ey in eyes]
    pil = ImageOps.autocontrast(pil, cutoff=1, preserve_tone=True).point(lambda v: 255 * (v / 255) ** gamma)
    pil = ImageEnhance.Color(pil).enhance(colour)
    a = np.zeros((pil.height + 2 * h, pil.width + 2 * w), np.float32)  # padded so a box past the edge still works
    cv2.ellipse(a, (x + w + w // 2, y + h + h // 2), (w // 2, h // 2), 0, 0, 360, 1.0, -1)
    a = a[h + y:h + y + h, w + x:w + x + w]
    rgb = np.zeros((h, w, 3), np.float32)
    src = np.array(pil).astype(np.float32)
    sx0, sy0 = max(0, x), max(0, y)
    sx1, sy1 = min(pil.width, x + w), min(pil.height, y + h)
    rgb[sy0 - y:sy1 - y, sx0 - x:sx1 - x] = src[sy0:sy1, sx0:sx1]
    a[:sy0 - y, :] = 0
    a[:, :sx0 - x] = 0
    hw, hh = PET_HEAD_W, round(PET_HEAD_W * h / w)
    small_a = cv2.resize(a, (hw, hh), interpolation=cv2.INTER_AREA)
    small = cv2.resize(rgb * a[..., None], (hw, hh), interpolation=cv2.INTER_AREA) / np.maximum(small_a, 1e-3)[..., None]
    head = np.array(Image.fromarray(np.clip(small, 0, 255).astype(np.uint8)).quantize(PET_COLOURS, method=Image.Quantize.MEDIANCUT).convert('RGB'))
    opaque = small_a >= 0.5
    for ex, ey in eyes:  # one bright pixel of eye shine, as the mascot's eye has
        head[int((ey - y) / h * hh) - 1, int((ex - x) / w * hw) - 1] = (250, 250, 245)
    tones = sorted({tuple(int(v) for v in head[j, i]) for j in range(hh) for i in range(hw) if opaque[j, i]}, key=sum)
    fur = {'L': tones[int(len(tones) * 0.85)], 'M': tones[int(len(tones) * 0.6)], 'D': tones[int(len(tones) * 0.35)]}
    body_top = 1 + hh - PET_OVERLAP
    ph = body_top + len(PET_BODY) + 1
    px = {}
    for dy, row in enumerate(PET_BODY):
        for i, ch in enumerate(row):
            if ch != '.':
                px[(i, body_top + dy)] = fur[ch] + (255,)
    left = (PET_W - hw) // 2
    for j in range(hh):
        for i in range(hw):
            if opaque[j, i]:
                px[(left + i, 1 + j)] = tuple(int(v) for v in head[j, i]) + (255,)
    img = Image.new('RGBA', (PET_W, ph), (0, 0, 0, 0))
    for k, c in px.items():
        img.putpixel(k, c)
    for yy in range(ph):
        for xx in range(PET_W):
            if (xx, yy) not in px and any((xx + dx, yy + dy) in px for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                img.putpixel((xx, yy), INK)
    return img


def sheet(sprites, scale=6, pad=4):
    cw = (W + pad * 2) * scale
    img = Image.new('RGBA', (cw * len(sprites), (H + pad * 2) * scale), (34, 40, 64, 255))
    img.paste((58, 70, 96, 255), (0, (H + pad) * scale, img.width, img.height))
    for i, s in enumerate(sprites):
        img.alpha_composite(s.resize((W * scale, H * scale), Image.NEAREST), (i * cw + pad * scale, pad * scale))
    return img


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('photos', nargs='*')
    ap.add_argument('--box', help='X,Y,W,H head box for a single photo')
    ap.add_argument('--pet', help='make a pet called PET from the one photo; needs --box around the face')
    ap.add_argument('--eyes', help='X,Y,X,Y eye centres in the photo, for eye shine (pets)')
    ap.add_argument('--level', action='store_true', help='turn the pet photo so the eyes sit level')
    ap.add_argument('--colour', type=float, default=1.5, help='pet photo colour strength: 1 leaves it, lower for warm room light')
    ap.add_argument('--gamma', type=float, default=0.6, help='pet photo brightness: below 1 brightens, 1 leaves it')
    args = ap.parse_args()
    box = tuple(float(v) for v in args.box.split(',')) if args.box else None
    if args.pet:
        nums = [float(v) for v in args.eyes.split(',')] if args.eyes else []
        pet = make_pet(args.photos[0], box, list(zip(nums[::2], nums[1::2])), args.gamma, args.level, args.colour)
        assert set(pet.getchannel('A').tobytes()) <= {0, 255}
        os.makedirs(os.path.join(RARE, 'pets'), exist_ok=True)
        pet.save(os.path.join(RARE, 'pets', args.pet + '.png'))
        print('wrote pets/' + args.pet + '.png')
        return
    os.makedirs(OUT, exist_ok=True)
    mascot = Image.open(os.path.join(RARE, 'mascot.png')).convert('RGBA')
    for path in args.photos:
        name = os.path.splitext(os.path.basename(path))[0].lower().replace(' ', '-')
        img = make(path, box)
        check(img, name, mascot)
        img.save(os.path.join(OUT, name + '.png'))
        print('wrote', name + '.png')
    made = sorted(f for f in os.listdir(OUT) if f.endswith('.png') and f != 'sheet.png')
    sheet([mascot] + [Image.open(os.path.join(OUT, f)).convert('RGBA') for f in made]).save(os.path.join(OUT, 'sheet.png'))
    print('sheet.png:', 'mascot', *made)


if __name__ == '__main__':
    main()
