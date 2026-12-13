"""Make the PDFs smaller without changing how they look on screen or in print.

Used by tools/pages_slim.py in the GitHub Pages build, so every deploy (and every rebuilt
Teacher Guide, worksheet or slides PDF) is shrunk the same way. Can also be run by hand:
    python3 tools/shrink_pdfs.py FILE.pdf [FILE.pdf ...]

Why the PDFs were big: reportlab stores transparent pictures (the word pictures, Zip, Frill)
as full-size PNG-style data with a soft mask, often 300 to 1000+ dpi at the size they print.

What this does:
1. Pictures with transparency: scaled down to about 200 dpi for the largest place they are
   drawn, colours saved as JPEG (quality 82) and the transparency kept as a soft mask.
2. Other pictures drawn above about 220 dpi: scaled down to about 200 dpi and saved as JPEG.
3. Full-page slide pictures (slides PDFs are pictures of the slides): saved again as
   progressive JPEG at quality 72. They are never scaled down.
Text stays real, selectable text. A PDF is only replaced when the new file is smaller.
"""
import io, os, sys
import pikepdf
from pikepdf import Name
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
TARGET_DPI = 200
PIC_Q = 82
MASK_Q = 85
SLIDE_Q = 72


def _filters(o):
    f = o.get('/Filter')
    return [str(x) for x in f] if isinstance(f, pikepdf.Array) else [str(f)]


def _mul(a, b):
    return [a[0]*b[0] + a[1]*b[2], a[0]*b[1] + a[1]*b[3],
            a[2]*b[0] + a[3]*b[2], a[2]*b[1] + a[3]*b[3],
            a[4]*b[0] + a[5]*b[2] + b[4], a[4]*b[1] + a[5]*b[3] + b[5]]


def _scan(container, res, ctm, rec, depth=0):
    if depth > 6 or res is None:
        return
    xo = res.get('/XObject')
    stack = []
    ctm = list(ctm)
    try:
        ops = pikepdf.parse_content_stream(container)
    except Exception:
        return
    for operands, op in ops:
        o = str(op)
        if o == 'q':
            stack.append(list(ctm))
        elif o == 'Q':
            ctm = stack.pop() if stack else ctm
        elif o == 'cm':
            try:
                ctm = _mul([float(x) for x in operands], ctm)
            except Exception:
                pass
        elif o == 'Do' and xo is not None:
            try:
                x = xo.get(operands[0])
            except Exception:
                x = None
            if x is None:
                continue
            if x.get('/Subtype') == Name.Image:
                w, h = abs(ctm[0]), abs(ctm[3])
                if w < 1e-6:
                    w, h = abs(ctm[1]), abs(ctm[2])
                rec.append((x.objgen, w, h))
            elif x.get('/Subtype') == Name.Form:
                _scan(x, x.get('/Resources', res), ctm, rec, depth + 1)


def _placements(pdf):
    """image objgen -> (largest drawn width, height) in points."""
    rec = []
    for pg in pdf.pages:
        _scan(pg, pg.obj.get('/Resources'), [1, 0, 0, 1, 0, 0], rec)
    m = {}
    for og, w, h in rec:
        a = m.get(og, (0, 0))
        m[og] = (max(a[0], w), max(a[1], h))
    return m


def _has_text(pdf):
    for pg in pdf.pages:
        try:
            for operands, op in pikepdf.parse_content_stream(pg):
                if str(op) in ('Tj', 'TJ', "'", '"'):
                    return True
        except Exception:
            return True
    return False


def _jpeg(im, q, ss=1, progressive=False):
    b = io.BytesIO()
    im.save(b, 'JPEG', quality=q, optimize=True, subsampling=ss, progressive=progressive)
    return b.getvalue()


def _plain_colors(o):
    cs = o.get('/ColorSpace')
    if cs in (Name.DeviceRGB, Name.DeviceGray):
        return True
    if isinstance(cs, pikepdf.Array) and len(cs) == 2 and cs[0] == Name.ICCBased:
        try:
            return int(cs[1].get('/N')) in (1, 3)
        except Exception:
            return False
    return False


def shrink_pdf(path):
    """Shrink one PDF in place. Returns (bytes before, bytes after)."""
    size = os.path.getsize(path)
    pdf = pikepdf.open(path)
    place = _placements(pdf)
    slide_like = not _has_text(pdf)
    for o in list(pdf.objects):
        if not (isinstance(o, pikepdf.Stream) and o.get('/Subtype') == Name.Image):
            continue
        if o.get('/ImageMask') or o.get('/Decode') is not None or not _plain_colors(o):
            continue
        if int(o.get('/BitsPerComponent', 8)) != 8:
            continue
        fl = _filters(o)
        sm = o.get('/SMask')
        w_pt = place.get(o.objgen, (0, 0))[0]
        try:
            if sm is not None:
                dec = sm.get('/Decode')
                if dec is not None and [float(x) for x in dec] != [0.0, 1.0]:
                    continue
                pil = pikepdf.PdfImage(o).as_pil_image().convert('RGBA')
                old = len(o.read_raw_bytes()) + len(sm.read_raw_bytes())
                if w_pt > 0:
                    dpi = pil.width / (w_pt / 72)
                    if dpi > TARGET_DPI * 1.1:
                        f = TARGET_DPI / dpi
                        pil = pil.resize((max(1, round(pil.width * f)), max(1, round(pil.height * f))), Image.LANCZOS)
                alpha = pil.getchannel('A')
                rgb = Image.new('RGB', pil.size, (255, 255, 255))
                rgb.paste(pil, mask=alpha)
                j = _jpeg(rgb, PIC_Q, 1)
                mj = _jpeg(alpha, MASK_Q, 0)
                if len(j) + len(mj) >= old:
                    continue
                o.write(j, filter=Name.DCTDecode)
                o.ColorSpace = Name.DeviceRGB
                o.Width, o.Height = pil.size
                m = pikepdf.Stream(pdf, b'')
                m.write(mj, filter=Name.DCTDecode)
                m.Type = Name.XObject
                m.Subtype = Name.Image
                m.Width, m.Height = alpha.size
                m.ColorSpace = Name.DeviceGray
                m.BitsPerComponent = 8
                o.SMask = m
            elif '/DCTDecode' in fl:
                raw = o.read_raw_bytes()
                im = Image.open(io.BytesIO(raw))
                im.load()
                if im.mode not in ('RGB', 'L'):
                    im = im.convert('RGB')
                ss = 2 if im.mode == 'RGB' else 0
                if slide_like:
                    new = _jpeg(im, SLIDE_Q, ss, progressive=True)
                else:
                    if w_pt <= 0:
                        continue
                    dpi = im.width / (w_pt / 72)
                    if dpi <= TARGET_DPI * 1.1:
                        continue
                    f = TARGET_DPI / dpi
                    im = im.resize((max(1, round(im.width * f)), max(1, round(im.height * f))), Image.LANCZOS)
                    new = _jpeg(im, PIC_Q, 1 if im.mode == 'RGB' else 0)
                if len(new) < len(raw):
                    o.write(new, filter=Name.DCTDecode)
                    o.Width, o.Height = im.size
        except Exception:
            continue
    tmp = path + '.shrink'
    pdf.save(tmp, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate, recompress_flate=True)
    pdf.close()
    if os.path.getsize(tmp) < size:
        os.replace(tmp, path)
    else:
        os.remove(tmp)
    return size, os.path.getsize(path)


if __name__ == '__main__':
    tb = ta = 0
    for p in sys.argv[1:]:
        b, a = shrink_pdf(p)
        tb += b; ta += a
        print('%.2f -> %.2f MB  %s' % (b / 1e6, a / 1e6, p))
    print('total MB %.1f -> %.1f' % (tb / 1e6, ta / 1e6))
