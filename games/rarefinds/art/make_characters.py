"""Turns photos into Rare Finds sprites made the same way as public/rare/mascot.png:
a photo face shrunk to chunky pixels with a 1px dark outline on a simple
hand-drawn body.

People: python games/rarefinds/art/make_characters.py PHOTO --box X,Y,W,H --name NAME
  The head (hair to chin) inside the box is cut out and shrunk to fit 28x32,
  sharper than the mascot's 19x25, on the mascot's school uniform. The sprite
  is 32x47 and saved as public/rare/characters/NAME.png; sheet.png beside it
  shows the mascot and every character. The characters were made with:

    aryaveer-one  --box 90,80,630,680
    ujaan         --box 270,212,415,438 --no-stretch --colour 0.7 --gamma 1.6  (photo ujaan.jpg)
    bhavit        --box 0,0,340,510
    neel          --box 35,45,270,310 --colour 0.7
    reyansh       --box 25,22,43,53 --colour 0.85
    ashray        --box 26,18,44,52 --colour 0.7
    aryaveer-two  --box 94,126,88,84 --no-stretch --tint 1.35,1.08,0.82 --gamma 1.1
  (photo games/rarefinds/art/photos/NAME.png, --name NAME)

Pets: face on a small fur body, saved to public/rare/pets/NAME.png:

    python games/rarefinds/art/make_characters.py games/rarefinds/art/photos/ollie.jpg --pet ollie --box 80,390,1280,1240 --eyes 420,770,1100,1000
    python games/rarefinds/art/make_characters.py games/rarefinds/art/photos/alfie.jpg --pet alfie --box 670,370,760,640 --eyes 905,680,1185,590 --gamma 1 --level --colour 0.8

Photos stay out of git (games/rarefinds/art/photos/ is ignored). Only put a
person's sprite live once they (and a parent, for under-18s) have agreed, as
was done for the mascot.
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
W, H = 32, 47
INK = (20, 16, 28, 255)  # the mascot's outline colour
HEAD_MAX_W, HEAD_MAX_H, HEAD_COLOURS = 28, 32, 32  # the mascot's head is 19x25 with 13 tones; these are sharper

# Mascot body (its rows 26-39) copied pixel for pixel and centred. A is outline (regenerated), T is hands (skin).
BODY = ['....' + row + '....' for row in [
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
]]
BODY_TOP = H - len(BODY)
UNIFORM = {'O': (31, 42, 92), 'P': (242, 101, 34), 'Q': (126, 166, 222), 'R': (40, 90, 200),
           'S': (20, 27, 60), 'U': (28, 33, 58), 'V': (17, 17, 17)}


def cut_out(bgr, box):
    """Head mask with GrabCut, seeded by a head-shaped oval in the box: the middle is surely head, outside
    the box is surely background, the rest is decided by colour. The oval also trims the box's corners."""
    x, y, w, h = box
    cx, cy = x + w // 2, y + h // 2
    mask = np.full(bgr.shape[:2], cv2.GC_BGD, np.uint8)
    mask[y:y + h, x:x + w] = cv2.GC_PR_BGD
    cv2.ellipse(mask, (cx, cy), (w // 2, h // 2), 0, 0, 360, cv2.GC_PR_FGD, -1)
    cv2.ellipse(mask, (cx, cy + h // 10), (int(w * 0.3), int(h * 0.36)), 0, 0, 360, cv2.GC_FGD, -1)
    bg, fg = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(bgr, mask, None, bg, fg, 8, cv2.GC_INIT_WITH_MASK)
    keep = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    oval = np.zeros_like(keep)
    cv2.ellipse(oval, (cx, cy), (int(w * 0.54), int(h * 0.54)), 0, 0, 360, 255, -1)
    keep &= oval
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))  # fill specks in hair and eyes
    n, labels, stats, _ = cv2.connectedComponentsWithStats(keep)  # keep the biggest blob only
    if n > 1:
        keep = np.where(labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA]), 255, 0).astype(np.uint8)
    return keep


def pixel_head(photo_path, box, gamma=1.0, colour=1.0, tint=(1, 1, 1), stretch=True):
    pil = ImageOps.exif_transpose(Image.open(photo_path)).convert('RGB')
    if tint != (1, 1, 1):  # undo a colour cast, e.g. blue light on a face
        pil = Image.merge('RGB', [ch.point(lambda v, k=k: min(255, round(v * k))) for ch, k in zip(pil.split(), tint)])
    if stretch:  # off for photos with shiny highlights (wet hair), which stretching turns white
        pil = ImageOps.autocontrast(pil, cutoff=0.5, preserve_tone=True)
    pil = pil.point(lambda v: 255 * (v / 255) ** gamma)
    pil = ImageEnhance.Color(pil).enhance(colour)
    x, y, w, h = box
    f = max(1, 300 / max(w, h))  # GrabCut needs a few hundred pixels to work with, so enlarge tiny photos first
    if f > 1:
        pil = pil.resize((round(pil.width * f), round(pil.height * f)), Image.BICUBIC)
    x, y, w, h = (int(v * f) for v in box)
    x0, y0 = max(0, x), max(0, y)
    box = (x0, y0, min(pil.width, x + w) - x0, min(pil.height, y + h) - y0)
    bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    mask = cut_out(bgr, box)
    ys, xs = np.nonzero(mask)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    rgb = np.array(pil)[y0:y1, x0:x1].astype(np.float32)
    a = mask[y0:y1, x0:x1].astype(np.float32) / 255
    k = min(HEAD_MAX_W / (x1 - x0), HEAD_MAX_H / (y1 - y0))
    w, h = max(8, round((x1 - x0) * k)), max(8, round((y1 - y0) * k))
    # premultiplied area downscale so the background never bleeds into edge pixels
    small_a = cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA)
    small = cv2.resize(rgb * a[..., None], (w, h), interpolation=cv2.INTER_AREA) / np.maximum(small_a, 1e-3)[..., None]
    opaque = small_a >= 0.5
    img = Image.fromarray(np.clip(small, 0, 255).astype(np.uint8), 'RGB')
    q = img.quantize(HEAD_COLOURS, method=Image.Quantize.MEDIANCUT).convert('RGB')
    return np.array(q), opaque


def make(photo_path, box, gamma=1.0, colour=1.0, tint=(1, 1, 1), stretch=True):
    head, opaque = pixel_head(photo_path, box, gamma, colour, tint, stretch)
    px = {}
    hh, hw = opaque.shape
    left = (W - hw) // 2
    for y in range(hh):
        for x in range(hw):
            if opaque[y, x]:
                px[(left + x, BODY_TOP - hh + y)] = tuple(int(v) for v in head[y, x]) + (255,)
    # hands take a darker skin tone from the face's lower half, like the mascot's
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


def check(img, name):
    assert img.size == (W, H), name
    assert H <= 48, 'scene.js shrinks sprites taller than 48'
    assert set(img.getchannel('A').tobytes()) <= {0, 255}, name
    for dy, row in enumerate(BODY[1:], 1):  # body below the chin is exactly the mascot's
        for x, ch in enumerate(row):
            assert (img.getpixel((x, BODY_TOP + dy))[3] > 0) == (ch != '.'), (name, x, BODY_TOP + dy)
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
    """Sprites side by side, standing on one ground line."""
    cw, ch = (W + pad * 2) * scale, (H + pad * 2) * scale
    img = Image.new('RGBA', (cw * len(sprites), ch), (34, 40, 64, 255))
    img.paste((58, 70, 96, 255), (0, (H + pad) * scale, img.width, img.height))
    for i, s in enumerate(sprites):
        big = s.resize((s.width * scale, s.height * scale), Image.NEAREST)
        img.alpha_composite(big, (i * cw + (cw - big.width) // 2, (H + pad) * scale - big.height))
    return img


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('photos', nargs='*')
    ap.add_argument('--box', help='X,Y,W,H box around the head (hair to chin) in the photo')
    ap.add_argument('--name', help='character file name')
    ap.add_argument('--no-stretch', action='store_true', help='skip the contrast stretch (people)')
    ap.add_argument('--tint', help='R,G,B multipliers to undo a colour cast (people)')
    ap.add_argument('--pet', help='make a pet called PET from the one photo; needs --box around the face')
    ap.add_argument('--eyes', help='X,Y,X,Y eye centres in the photo, for eye shine (pets)')
    ap.add_argument('--level', action='store_true', help='turn the pet photo so the eyes sit level')
    ap.add_argument('--colour', type=float, help='colour strength: 1 leaves it, lower for warm light (pets default 1.5, people 1)')
    ap.add_argument('--gamma', type=float, help='brightness: below 1 brightens, above 1 darkens (pets default 0.6, people 1)')
    args = ap.parse_args()
    box = tuple(float(v) for v in args.box.split(',')) if args.box else None
    if args.pet:
        nums = [float(v) for v in args.eyes.split(',')] if args.eyes else []
        pet = make_pet(args.photos[0], box, list(zip(nums[::2], nums[1::2])), args.gamma or 0.6, args.level, args.colour or 1.5)
        assert set(pet.getchannel('A').tobytes()) <= {0, 255}
        os.makedirs(os.path.join(RARE, 'pets'), exist_ok=True)
        pet.save(os.path.join(RARE, 'pets', args.pet + '.png'))
        print('wrote pets/' + args.pet + '.png')
        return
    os.makedirs(OUT, exist_ok=True)
    if args.photos:
        assert box and args.name and len(args.photos) == 1, 'give one photo with --box and --name'
        tint = tuple(float(v) for v in args.tint.split(',')) if args.tint else (1, 1, 1)
        img = make(args.photos[0], box, args.gamma or 1.0, args.colour or 1.0, tint, not args.no_stretch)
        check(img, args.name)
        img.save(os.path.join(OUT, args.name + '.png'))
        print('wrote characters/' + args.name + '.png')
    order = ['aryaveer-one', 'ujaan', 'bhavit', 'neel', 'reyansh', 'ashray', 'aryaveer-two']  # as in the picker, after the mascot
    made = sorted((f for f in os.listdir(OUT) if f.endswith('.png') and f != 'sheet.png'),
                  key=lambda f: (order.index(f[:-4]) if f[:-4] in order else len(order), f))
    mascot = Image.open(os.path.join(RARE, 'mascot.png')).convert('RGBA')
    sheet([mascot] + [Image.open(os.path.join(OUT, f)).convert('RGBA') for f in made]).save(os.path.join(OUT, 'sheet.png'))
    print('sheet.png:', 'mascot', *made)


if __name__ == '__main__':
    main()
