"""Make the GitHub Pages upload fit under the 1 GB Pages limit, without changing the repo files.
Runs only in the Pages build (.github/workflows/pages.yml), on the checked-out copy.

1. review-shots/ holds review screenshots that no page of the app links to, so it is left out of the upload.
2. JPEG pictures are saved again at quality 82 (progressive, optimized), and WebP pictures at quality 82.
   They look the same on screen and the files get smaller. A picture is only replaced when the new file is smaller.
No file in the repository is deleted or changed.
"""
import os, sys, io
from PIL import Image

SKIP_DIRS = {'review-shots', '.git'}
QUALITY = 82

def main():
    root = sys.argv[1] if len(sys.argv) > 1 else '.'
    import shutil
    for d in SKIP_DIRS - {'.git'}:
        p = os.path.join(root, d)
        if os.path.isdir(p):
            shutil.rmtree(p); print('left out of upload:', d)
    before = after = 0; n = 0
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d != '.git']
        for fn in filenames:
            if not fn.lower().endswith(('.jpg', '.jpeg', '.webp')): continue
            p = os.path.join(dirpath, fn)
            size = os.path.getsize(p); before += size
            try:
                im = Image.open(p)
                if not fn.lower().endswith('.webp') and im.mode not in ('RGB', 'L'): im = im.convert('RGB')
                buf = io.BytesIO()
                if fn.lower().endswith('.webp'):
                    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
                    if has_alpha:   # keep see-through pictures exactly as they are
                        after += size; continue
                    im.save(buf, 'WEBP', quality=QUALITY, method=6)
                else:
                    im.save(buf, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
            except Exception as e:
                print('skip', p, e); after += size; continue
            if buf.tell() < size:
                with open(p, 'wb') as f: f.write(buf.getvalue())
                after += buf.tell(); n += 1
            else:
                after += size
    total = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(root) if '/.git' not in d + '/' for f in fs)
    print('picture files made smaller:', n, 'jpeg MB %.1f -> %.1f' % (before / 1e6, after / 1e6))
    print('upload folder MB %.1f' % (total / 1e6))

if __name__ == '__main__':
    main()
