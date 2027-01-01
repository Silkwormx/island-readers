"""Make the GitHub Pages upload comfortably fit under the 1 GB Pages limit, without changing the repo files.
Runs only in the Pages build (.github/workflows/pages.yml), on the checked-out copy.

1. Leaves out files that no app page, script or data file points to (checked with a reference scan of all
   .js, .html, .css and .json files, including names built by code such as 'audio/w_' + word).
   tools/ and tests/ are build and test files, not used by the app, so they are left out too.
2. Pictures wider than 1920 px are scaled down to 1920 px wide.
3. JPEG pictures and WebP pictures without transparency are saved again at quality 78, only when smaller.
4. Pictures inside PDFs are saved again as JPEG at quality 78 (this also drops the ASCII85 text wrapper
   some PDFs put around them), only when smaller. Text in the PDFs is not changed.
5. PDFs are then shrunk by tools/shrink_pdfs.py: transparent pictures are scaled to about 200 dpi and
   saved as JPEG with their transparency kept, and slide pictures are saved as progressive JPEG.
Transparent pictures (alpha) are never changed.
No file in the repository is deleted or changed.
"""
import os, sys, io, re, shutil, base64
from PIL import Image

QUALITY = 78
MAX_W = 1920
SKIP_DIRS = ['review-shots', 'review-audio', 'tools', 'tests', '.github', 'store']
TEXT = ('.js', '.html', '.css', '.json', '.webmanifest', '.txt', '.md', '.mjs')
KEEP_ROOT = {'.nojekyll', 'index.html', 'privacy.html', 'manifest.webmanifest', 'sw.js', 'install.css'}
# Found by the reference scan but hidden from it by broad code prefixes such as 'foundation/'.
# Checked by hand: no app page, script or data file links to them.
SKIP_FILES = [
    'teachers/nk/Lesson3.2_nk_All_Days_Slides.pptx',
    'foundation/slides/Learn_the_Letters_Team1.pdf',
    'foundation/slides/Lesson6.1_Endings_s_es.pdf',
    'foundation/slides/Lesson6.2_Endings_ed.pdf',
    'foundation/slides/Lesson6.3_Endings_ing.pdf',
]

def walk_files(root):
    out = []
    for d, dirs, fs in os.walk(root):
        dirs[:] = [x for x in dirs if x != '.git']
        for f in fs:
            out.append(os.path.relpath(os.path.join(d, f), root))
    return out

def unreferenced(root):
    files = walk_files(root)
    code = ''
    for p in files:
        if p.endswith(TEXT) and not p.startswith(('tools/', 'tests/', '.github/')):
            code += open(os.path.join(root, p), errors='ignore').read() + '\n'
    dyn = {m for m in re.findall(r'''['"]([A-Za-z0-9_./-]*[/_-])['"]\s*\+''', code) if len(m) >= 3}
    # prefixes that are too broad to prove anything are ignored only if they are folders we handle by name
    out = []
    for p in files:
        if p in KEEP_ROOT or '/' not in p and p.endswith(TEXT):
            continue
        if p.startswith('.well-known/'):
            continue
        if p.startswith(tuple(d + '/' for d in SKIP_DIRS)):
            continue
        b = os.path.basename(p)
        if p in code or b in code:
            continue
        if any((p.startswith(x) or b.startswith(x)) for x in dyn):
            continue
        out.append(p)
    return out

def has_alpha(im):
    return im.mode in ('RGBA', 'LA', 'PA') or (im.mode == 'P' and 'transparency' in im.info)

def shrink_picture(p):
    low = p.lower()
    size = os.path.getsize(p)
    im = Image.open(p)
    webp = low.endswith('.webp')
    if has_alpha(im):
        return size
    if not webp and im.mode not in ('RGB', 'L'):
        im = im.convert('RGB')
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    if webp:
        im.save(buf, 'WEBP', quality=QUALITY, method=6)
    else:
        im.save(buf, 'JPEG', quality=QUALITY, optimize=True, progressive=True)
    if buf.tell() < size:
        with open(p, 'wb') as f:
            f.write(buf.getvalue())
        return buf.tell()
    return size

def shrink_pdf(p):
    import pikepdf
    size = os.path.getsize(p)
    pdf = pikepdf.open(p)
    for obj in pdf.objects:
        try:
            if not (isinstance(obj, pikepdf.Stream) and obj.get('/Subtype') == pikepdf.Name.Image):
                continue
            if obj.get('/SMask') is not None or obj.get('/ImageMask'):
                continue
            filt = obj.get('/Filter')
            fl = [str(x) for x in filt] if isinstance(filt, pikepdf.Array) else [str(filt)]
            raw = obj.read_raw_bytes()
            data = None
            if '/DCTDecode' in fl:
                data = raw
                if '/ASCII85Decode' in fl:
                    s = raw.strip()
                    s = s[:-2] if s.endswith(b'~>') else s
                    data = base64.a85decode(s)
                im = Image.open(io.BytesIO(data))
            elif fl == ['/FlateDecode'] and obj.get('/ColorSpace') in (pikepdf.Name.DeviceRGB, pikepdf.Name.DeviceGray) and obj.get('/Decode') is None:
                im = pikepdf.PdfImage(obj).as_pil_image()
            else:
                continue
            if has_alpha(im) or im.mode not in ('RGB', 'L'):
                continue
            if im.width > MAX_W:
                im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
            buf = io.BytesIO()
            im.save(buf, 'JPEG', quality=QUALITY, optimize=True)
            new = buf.getvalue()
            if data is not None and len(data) < len(new):
                new = data   # lossless: just drop the ASCII85 wrapper
            if len(new) < len(raw):
                obj.write(new, filter=pikepdf.Name.DCTDecode)
        except Exception:
            continue
    tmp = p + '.slim'
    pdf.save(tmp, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate, recompress_flate=True)
    pdf.close()
    if os.path.getsize(tmp) < size:
        os.replace(tmp, p)
        return os.path.getsize(p)
    os.remove(tmp)
    return size

# Loaded now, because the tools/ folder is removed before the PDFs are processed.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shrink_pdfs import shrink_pdf as shrink_pdf_more

def shrink_pptx(p):
    """PowerPoint files are zip files. Save the JPEG pictures inside again at quality 78 and zip again.
    Pictures with transparency and the slide content itself are not changed."""
    import zipfile
    size = os.path.getsize(p)
    tmp = p + '.slim'
    with zipfile.ZipFile(p) as z, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zo:
        for info in z.infolist():
            data = z.read(info.filename)
            if info.filename.startswith('ppt/media/') and info.filename.lower().endswith(('.jpg', '.jpeg')):
                try:
                    im = Image.open(io.BytesIO(data))
                    if not has_alpha(im) and im.mode in ('RGB', 'L'):
                        if im.width > MAX_W:
                            im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
                        buf = io.BytesIO()
                        im.save(buf, 'JPEG', quality=QUALITY, optimize=True)
                        if buf.tell() < len(data):
                            data = buf.getvalue()
                except Exception:
                    pass
            zo.writestr(info, data)
    if os.path.getsize(tmp) < size:
        os.replace(tmp, p)
        return os.path.getsize(p)
    os.remove(tmp)
    return size

def folder_bytes(root):
    return sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(root) if '/.git' not in d + '/' for f in fs)

def main():
    root = sys.argv[1] if len(sys.argv) > 1 else '.'
    print('start MB %.1f' % (folder_bytes(root) / 1e6))
    left = 0
    for d in SKIP_DIRS:
        p = os.path.join(root, d)
        if os.path.isdir(p):
            s = sum(os.path.getsize(os.path.join(a, f)) for a, _, fs in os.walk(p) for f in fs)
            shutil.rmtree(p); left += s
            print('left out: %s/ (%.2f MB)' % (d, s / 1e6))
    for p in unreferenced(root) + [x for x in SKIP_FILES if x not in unreferenced(root)]:
        full = os.path.join(root, p)
        if os.path.exists(full):
            s = os.path.getsize(full); os.remove(full); left += s
            print('left out: %s (%.2f MB)' % (p, s / 1e6))
    print('left out total MB %.2f' % (left / 1e6))
    pb = pa = 0; pn = 0
    db = da = 0; dn = 0
    for p in walk_files(root):
        full = os.path.join(root, p)
        low = p.lower()
        try:
            if low.endswith(('.jpg', '.jpeg', '.webp')):
                s = os.path.getsize(full); pb += s; t = shrink_picture(full); pa += t; pn += t < s
            elif low.endswith('.pptx'):
                shrink_pptx(full)
            elif low.endswith('.pdf'):
                s = os.path.getsize(full); db += s; shrink_pdf(full); shrink_pdf_more(full); t = os.path.getsize(full); da += t; dn += t < s
        except Exception as e:
            print('skip', p, e)
    print('pictures made smaller: %d, MB %.1f -> %.1f' % (pn, pb / 1e6, pa / 1e6))
    print('PDFs made smaller: %d, MB %.1f -> %.1f' % (dn, db / 1e6, da / 1e6))
    print('upload folder MB %.1f' % (folder_bytes(root) / 1e6))

if __name__ == '__main__':
    main()
