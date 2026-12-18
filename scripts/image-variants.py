"""Make 320px and 640px copies of every screenshot in public/projects and list them
in src/data/imageVariants.json (Media.jsx reads it to build srcset).
Run after adding or replacing screenshots:  python scripts/image-variants.py   (needs: pip install pillow)"""
import json, os
from PIL import Image

manifest = {}
for root, _, files in os.walk('public/projects'):
    if root.endswith('tiles'):
        continue  # hero wall tiles are already small
    for f in files:
        if not f.endswith('.webp') or '-w' in f:
            continue
        path = os.path.join(root, f)
        im = Image.open(path)
        w, h = im.size
        out = []
        for tw in (320, 640, 960):
            if w > tw * 1.25:
                dest = path[:-5] + f'-w{tw}.webp'
                im.resize((tw, round(h * tw / w)), Image.LANCZOS).save(dest, 'WEBP', quality=80, method=6)
                out.append([dest[len('public'):].replace(os.sep, '/'), tw])
        if out:
            src = path[len('public'):].replace(os.sep, '/')
            manifest[src] = out + [[src, w]]
json.dump(manifest, open('src/data/imageVariants.json', 'w'), indent=1)
print(f'{len(manifest)} images have smaller copies')
