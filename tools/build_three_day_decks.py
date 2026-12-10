#!/usr/bin/env python3
"""Three strong days for the Foundations decks of Team 2 (p f i n) and Team 4 (g b e k).

Dec 4, 2026 (IR-26). Replaces the old five-day decks:
  Day 1  meet each sound (mouth, keyword, silly sentence, write it), sound practice,
         3 or 4 words WITH pictures, a mixed list, a letter practice sheet,
         then two sentences: read it first, then see it.
  Day 2  quick review, heart words, blend 3 or 4 words, a mixed list, blend 3 or 4 more,
         a list, a writing sheet, sentences with pictures, the story.
  Day 3  big and little partners (BIG letter first), more blending in small groups,
         lists, writing, sentences with pictures, the story, the team check, done.
No buddy names (Puku, Fumi, Gogo...), no empty-box "tap the sounds" slides, no repeated filler
slides. Good illustrated slides from the old deck are reused from git (SRC_REV), with the day label
repainted. Run from the repo root:  python3 tools/build_three_day_decks.py
"""
import io, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_REV = "064f036"  # last commit with the old five-day decks
FONT_DIR = "/workspace/ir-26-notes/fonts"  # Andika with the straight (no tail) t; made with fontTools t -> t.NoTailT
FONT = os.path.join(FONT_DIR, "Andika-NoTail-Regular.ttf")
FONTB = os.path.join(FONT_DIR, "Andika-NoTail-Bold.ttf")
if not os.path.exists(FONT):
    from fontTools.ttLib import TTFont
    os.makedirs(FONT_DIR, exist_ok=True)
    for s, out in (("Regular", FONT), ("Bold", FONTB)):
        f = TTFont("/usr/share/fonts/truetype/sand-box/google/Andika/Andika-%s.ttf" % s)
        for t in f["cmap"].tables:
            if ord("t") in t.cmap:
                t.cmap[ord("t")] = "t.NoTailT"
        f.save(out)

W, H = 1600, 900
CREAM = (255, 246, 232)
INK = (43, 37, 64)
MUTED = (90, 74, 58)
ORANGE = (242, 140, 0)
ORANGE_D = (201, 90, 16)
TEAL = (14, 124, 124)
WHITE = (255, 255, 255)
LINE = (230, 214, 180)
VOWEL = (214, 82, 72)
HEART = (232, 96, 110)
L = lambda *p: os.path.join(ROOT, *p)
LET = lambda n: L("foundation/img/letters", n)
OBJ = lambda n: L("foundation/img/objects", n + ".jpg")
STORY = lambda n: L("foundation/img/story", n)
MOUTH = lambda c: L("foundation/img/mouths", "mouth_%s.jpg" % c)

_fc = {}
def font(size, bold=False):
    k = (size, bold)
    if k not in _fc:
        _fc[k] = ImageFont.truetype(FONTB if bold else FONT, size)
    return _fc[k]

def tw(d, text, f):
    b = d.textbbox((0, 0), text, font=f)
    return b[2] - b[0]

def canvas(day):
    im = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(im)
    d.rectangle((0, H - 56, W, H), fill=ORANGE)
    d.rectangle((0, H - 56, 280, H), fill=(232, 120, 40))
    d.text((28, H - 44), "Island Readers", font=font(24, True), fill=WHITE)
    if day:
        f = font(26, True)
        d.text((W - 48 - tw(d, day, f), 36), day, font=f, fill=MUTED)
    return im, d

def pill(d, text, x=48, y=28, fill=ORANGE):
    f = font(26, True)
    d.rounded_rectangle((x, y, x + tw(d, text, f) + 36, y + 48), radius=24, fill=fill)
    d.text((x + 18, y + 8), text, font=f, fill=WHITE)

def heading(d, text, y=110, size=56):
    d.text((64, y), text, font=font(size, True), fill=INK)

def paste_pic(im, path, box, cover=False):
    x, y, w, h = box
    frame = Image.new("RGB", (w, h), WHITE)
    pic = Image.open(path).convert("RGB")
    if cover:
        r = max(w / pic.width, h / pic.height)
        pic = pic.resize((int(pic.width * r + 1), int(pic.height * r + 1)), Image.LANCZOS)
        frame.paste(pic, ((w - pic.width) // 2, (h - pic.height) // 2))
    else:
        pic.thumbnail((w - 16, h - 16), Image.LANCZOS)
        bg = pic.getpixel((2, 2))
        frame = Image.new("RGB", (w, h), bg)
        frame.paste(pic, ((w - pic.width) // 2, (h - pic.height) // 2))
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=28, fill=255)
    im.paste(frame, (x, y), mask)
    ImageDraw.Draw(im).rounded_rectangle((x, y, x + w, y + h), radius=28, outline=LINE, width=4)

def heart(d, cx, bottom, s):
    """A heart centered on cx, with its tip sitting just above `bottom` (the top of the word)."""
    r = s * 0.32
    cy = bottom - 2.15 * r
    d.ellipse((cx - 2 * r, cy - r, cx, cy + r), fill=HEART)
    d.ellipse((cx, cy - r, cx + 2 * r, cy + r), fill=HEART)
    d.polygon([(cx - 2 * r + 1, cy + r * 0.25), (cx + 2 * r - 1, cy + r * 0.25), (cx, cy + 2.15 * r)], fill=HEART)

def word_w(d, word, f):
    return tw(d, word, f)

def draw_word(d, x, y, word, f, vowels=True, color=INK):
    """Draw a word, short vowels in red like the rest of the deck."""
    cx = x
    for ch in word:
        fill = VOWEL if (vowels and ch.lower() in "aeiou" and len(word) > 1) else color
        d.text((cx, y), ch, font=f, fill=fill)
        cx += tw(d, ch, f) if ch != " " else tw(d, "n", f) * 0.5
    return cx - x

def wlen(d, word, f):
    return sum((tw(d, ch, f) if ch != " " else tw(d, "n", f) * 0.5) for ch in word)

def sentence_line(d, text, y, size, hearts, x_center=W / 2, max_w=None):
    """A sentence centered on x_center. Each heart sits snug and centered above its heart word."""
    f = font(size, True)
    words = text.split(" ")
    gap = size * 0.42
    total = sum(wlen(d, w_, f) for w_ in words) + gap * (len(words) - 1)
    x = x_center - total / 2
    for w_ in words:
        bare = w_.strip(".,!?").lower()
        is_heart = bare in hearts
        ww = wlen(d, w_, f)
        if is_heart:
            # Center on the word's real ink box (the letters as drawn), not a guessed midpoint.
            ink = d.textbbox((x, y), w_.strip(".,!?"), font=f)
            cx = (ink[0] + ink[2]) / 2
            heart(d, cx, ink[1] - 8, size * 0.58)
        draw_word(d, x, y, w_, f, vowels=not is_heart)
        x += ww + gap

def card_row(d, items, y, h, size=None, vowels=False, top=40, gap=24):
    n = len(items)
    cw = min(300, (W - 2 * 64 - gap * (n - 1)) / n)
    total = n * cw + gap * (n - 1)
    x0 = (W - total) / 2
    f = font(size or (110 if n <= 6 else 88), True)
    for i, t in enumerate(items):
        x = x0 + i * (cw + gap)
        d.rounded_rectangle((x, y, x + cw, y + h), radius=26, fill=WHITE, outline=LINE, width=4)
        ww = wlen(d, t, f)
        draw_word(d, x + (cw - ww) / 2, y + (h - f.size * 1.25) / 2, t, f, vowels=vowels)

# ---------- slide types ----------
def s_plan(day, title, steps):
    im, d = canvas(day)
    pill(d, day)
    heading(d, title, size=50)
    for i, (head, sub) in enumerate(steps):
        x = 64 + (i % 2) * 750
        y = 220 + (i // 2) * 190
        d.rounded_rectangle((x, y, x + 710, y + 165), radius=26, fill=WHITE, outline=LINE, width=4)
        d.ellipse((x + 24, y + 44, x + 100, y + 120), fill=ORANGE)
        f = font(36, True)
        d.text((x + 62 - tw(d, str(i + 1), f) / 2, y + 56), str(i + 1), font=f, fill=WHITE)
        d.text((x + 124, y + 34), head, font=font(34, True), fill=INK)
        d.text((x + 124, y + 96), sub, font=font(27), fill=MUTED)
    return im

def s_meet(day, letter, art, keyword, cue):
    im, d = canvas(day)
    pill(d, "New sound")
    heading(d, "Meet " + letter, size=56)
    paste_pic(im, art, (56, 200, 470, 560))
    paste_pic(im, MOUTH(letter), (1070, 200, 474, 474))
    d.text((580, 150), letter, font=font(210, True), fill=INK)
    d.text((590, 500), letter + " for " + keyword, font=font(46, True), fill=MUTED)
    lines, line = [], ""
    for w_ in cue.split():
        t = (line + " " + w_).strip()
        if tw(d, t, font(32, True)) > 450 and line:
            lines.append(line); line = w_
        else:
            line = t
    lines.append(line)
    y = 570
    for ln in lines:
        d.text((590, y), ln, font=font(32, True), fill=TEAL); y += 44
    d.text((590, y + 14), "Say it 3 times.", font=font(32), fill=MUTED)
    d.text((1080, 700), "How my mouth looks", font=font(28, True), fill=MUTED)
    return im

def s_allit(day, letter, sentence, image):
    im, d = canvas(day)
    pill(d, "Silly sound")
    paste_pic(im, image, (48, 110, 860, 700), cover=True)
    d.text((960, 150), letter, font=font(170, True), fill=ORANGE)
    y = 420
    f = font(46, True)
    line, lines = "", []
    for w_ in sentence.split():
        t = (line + " " + w_).strip()
        if tw(d, t, f) > 580 and line:
            lines.append(line); line = w_
        else:
            line = t
    lines.append(line)
    for ln in lines:
        d.text((960, y), ln, font=f, fill=INK); y += 62
    d.text((960, y + 20), "Say it fast 3 times.", font=font(30), fill=MUTED)
    return im

def s_write(day, letter):
    im, d = canvas(day)
    pill(d, "Write it", fill=TEAL)
    heading(d, "Write " + letter, size=52)
    d.text((64, 190), "Watch the pencil. Then trace it in the air.", font=font(30), fill=MUTED)
    return im

def s_sounds(day, title, note, letters, kicker="Sound practice"):
    im, d = canvas(day)
    pill(d, kicker, fill=TEAL)
    heading(d, title, size=52)
    d.text((64, 190), note, font=font(30), fill=MUTED)
    card_row(d, letters, 300, 340)
    return im

def s_grid(day, title, rows, new):
    im, d = canvas(day)
    pill(d, "Quick sounds", fill=TEAL)
    heading(d, title, size=52)
    cw, ch, gap = 150, 120, 20
    total = len(rows[0]) * cw + (len(rows[0]) - 1) * gap
    x0 = (W - total) / 2
    f = font(78, True)
    for r, row in enumerate(rows):
        for c, t in enumerate(row):
            x, y = x0 + c * (cw + gap), 220 + r * (ch + gap)
            d.rounded_rectangle((x, y, x + cw, y + ch), radius=20, fill=WHITE, outline=LINE, width=3)
            fill = ORANGE_D if t in new else INK
            d.text((x + (cw - tw(d, t, f)) / 2, y + 8), t, font=f, fill=fill)
    d.text((64, 790), "Orange letters are our new sounds.", font=font(28), fill=MUTED)
    return im

def s_picwords(day, title, note, items, kicker="New words"):
    im, d = canvas(day)
    pill(d, kicker)
    heading(d, title, size=52)
    d.text((64, 186), note, font=font(30), fill=MUTED)
    n = len(items)
    gap = 36
    cw = (W - 128 - gap * (n - 1)) / n
    f = font(96, True)
    for i, (word, pic) in enumerate(items):
        x = int(64 + i * (cw + gap))
        paste_pic(im, pic, (x, 250, int(cw), int(min(cw, 400))))
        ww = wlen(d, word, f)
        draw_word(d, x + (cw - ww) / 2, 250 + min(cw, 400) + 20, word, f)
    return im

def s_list(day, title, words, kicker="Mixed practice", note=None):
    im, d = canvas(day)
    pill(d, kicker)
    heading(d, title, size=52)
    if note:
        d.text((64, 186), note, font=font(30), fill=MUTED)
    cols = 5 if len(words) > 8 else 4
    rows = [words[i:i + cols] for i in range(0, len(words), cols)]
    cw, ch, gap = 260, 130, 26
    f = font(80, True)
    for r, row in enumerate(rows):
        total = len(row) * cw + (len(row) - 1) * gap
        x0 = (W - total) / 2
        for c, t in enumerate(row):
            x, y = x0 + c * (cw + gap), 250 + r * (ch + gap)
            d.rounded_rectangle((x, y, x + cw, y + ch), radius=22, fill=WHITE, outline=LINE, width=3)
            ww = wlen(d, t, f)
            draw_word(d, x + (cw - ww) / 2, y + 12, t, f)
    return im

def s_sentence(day, text, image, hearts, caption=None):
    im, d = canvas(day)
    pill(d, "Read it", fill=(70, 140, 200))
    if image:
        heading(d, caption or "Now see it.", size=46)
        # Picture, then a clear band for the hearts and the sentence, then space above the footer (y=844).
        paste_pic(im, image, (180, 185, 1240, 455), cover=True)
        sentence_line(d, text, 700, 76, hearts)
    else:
        heading(d, caption or "Read it first. No picture yet.", size=46)
        sentence_line(d, text, 380, 110, hearts)
        d.text((64, 720), "Point to each word. Read the whole line.", font=font(30), fill=MUTED)
    return im

def s_partners(day, pairs, letters_note):
    im, d = canvas(day)
    pill(d, day)
    heading(d, "Big and little partners", size=52)
    d.text((64, 186), "Same sound. The BIG letter comes first. " + letters_note, font=font(30), fill=MUTED)
    n = len(pairs)
    gap = 40
    cw = (W - 128 - gap * (n - 1)) / n
    for i, (big, small, note) in enumerate(pairs):
        x = 64 + i * (cw + gap)
        d.rounded_rectangle((x, 270, x + cw, 720), radius=28, fill=WHITE, outline=LINE, width=4)
        fb, fs = font(190, True), font(150, True)
        wb, ws = tw(d, big, fb), tw(d, small, fs)
        sx = x + (cw - wb - ws - 24) / 2
        d.text((sx, 330), big, font=fb, fill=ORANGE_D)
        d.text((sx + wb + 24, 372), small, font=fs, fill=INK)
        d.text((x + (cw - tw(d, note, font(28))) / 2, 640), note, font=font(28), fill=MUTED)
    return im

def s_menu(day_labels):
    im, d = canvas(None)
    pill(d, "Team 4", fill=(106, 170, 90))
    heading(d, "Choose a day", size=56)
    d.text((64, 190), "Tap a day to jump to its first slide.", font=font(30), fill=MUTED)
    n = len(day_labels)
    cw, gap = 400, 50
    x0 = (W - (n * cw + (n - 1) * gap)) / 2
    for i, (lab, sub) in enumerate(day_labels):
        x = x0 + i * (cw + gap)
        d.rounded_rectangle((x, 320, x + cw, 560), radius=30, fill=ORANGE)
        d.text((x + (cw - tw(d, lab, font(64, True))) / 2, 370), lab, font=font(64, True), fill=WHITE)
        d.text((x + (cw - tw(d, sub, font(30))) / 2, 600), sub, font=font(30), fill=MUTED)
    return im

def s_team(letters, title):
    im, d = canvas(None)
    pill(d, title.split(":")[0])
    f = font(56, True)
    d.text(((W - tw(d, "Meet the Team", f)) / 2, 60), "Meet the Team", font=f, fill=INK)
    sub = "This team: " + ", ".join(l for l, _, _ in letters)
    d.text(((W - tw(d, sub, font(32))) / 2, 140), sub, font=font(32), fill=MUTED)
    n = len(letters)
    cw, gap = 330, 40
    x0 = (W - (n * cw + (n - 1) * gap)) / 2
    for i, (l, art, kw) in enumerate(letters):
        x = int(x0 + i * (cw + gap))
        paste_pic(im, art, (x, 210, cw, cw))
        d.text((x + (cw - tw(d, l, font(110, True))) / 2, 560), l, font=font(110, True), fill=INK)
        d.text((x + (cw - tw(d, l + " for " + kw, font(34, True))) / 2, 720), l + " for " + kw, font=font(34, True), fill=MUTED)
    return im

def s_cheat(team_label, title, left_head, left_lines, right_head, right_lines):
    im, d = canvas("Teacher cheat sheet")
    pill(d, team_label, fill=(106, 170, 90))
    heading(d, title, size=50)
    for k, (head, lines) in enumerate(((left_head, left_lines), (right_head, right_lines))):
        x = 64 + k * 750
        d.rounded_rectangle((x, 200, x + 710, 790), radius=28, fill=WHITE if k == 0 else (250, 236, 205), outline=LINE, width=4)
        d.text((x + (710 - tw(d, head, font(34, True))) / 2, 230), head, font=font(34, True), fill=MUTED)
        y = 300
        for ln in lines:
            col = TEAL if ln.startswith("Day") else INK
            d.text((x + (710 - tw(d, ln, font(32, True))) / 2, y), ln, font=font(32, True), fill=col)
            y += 52
    return im

# ---------- reuse old slides ----------
USED = {}
def old(team, n):
    USED.setdefault(team, set()).add(n)
    data = subprocess.run(["git", "show", "%s:materials/%s/slides/slide-%03d.jpg" % (SRC_REV, team, n)],
                          cwd=ROOT, capture_output=True, check=True).stdout
    return Image.open(io.BytesIO(data)).convert("RGB")

def reuse(team, n, day):
    """An old illustrated slide with its day label repainted for the new 3-day plan."""
    im = old(team, n)
    w, h = im.size
    d = ImageDraw.Draw(im)
    s = w / 1600
    bg = im.getpixel((int(w - 300 * s), int(50 * s)))
    d.rectangle((int(w - 290 * s), 6, w - 6, int(104 * s)), fill=bg)
    f = font(int(30 * s), True)
    d.text((w - 48 * s - tw(d, day, f), 52 * s), day, font=f, fill=MUTED)
    if team == "team4" and n in (128, 130, 132, 134):
        # e is the elephant now, not the egg: swap the middle tile of the word that comes alive
        x0, y0, x1, y1 = 622, 250, 931, 559
        ele = Image.open(LET("e_ellie_elephant.jpg")).convert("RGB").resize((x1 - x0, y1 - y0), Image.LANCZOS)
        mask = Image.new("L", ele.size, 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, ele.width - 1, ele.height - 1), radius=18, fill=255)
        im.paste(ele, (x0, y0), mask)
    return im


def s_nametag(day, letter, art, sound):
    """My name is / My sound is card, same look as the old deck cards."""
    im, d = canvas(day)
    pill(d, "Review: " + letter, fill=(245, 166, 35))
    paste_pic(im, art, (60, 120, 600, 600))
    d.rounded_rectangle((760, 130, 1520, 400), radius=26, fill=WHITE, outline=(240, 140, 130), width=5)
    d.rectangle((763, 133, 1517, 190), fill=(240, 140, 130))
    d.text((1140 - tw(d, "HELLO", font(30, True)) / 2, 140), "HELLO", font=font(30, True), fill=WHITE)
    d.text((810, 250), "My name is:", font=font(44, True), fill=INK)
    d.text((1260, 190), letter, font=font(170, True), fill=INK)
    d.rounded_rectangle((760, 440, 1520, 760), radius=26, fill=(214, 240, 236), outline=TEAL, width=5)
    d.text((1000, 470), "My sound is  " + sound, font=font(44, True), fill=TEAL)
    for i in range(3):
        cx = 1050 + i * 150
        d.ellipse((cx - 60, 560, cx + 60, 680), fill=TEAL)
        d.text((cx - tw(d, letter, font(80, True)) / 2, 568), letter, font=font(80, True), fill=WHITE)
    d.text((1140 - tw(d, "Say the sound 3 times", font(28, True)) / 2, 700), "Say the sound 3 times", font=font(28, True), fill=TEAL)
    return im

def s_fade(day, letter, art, keyword):
    """Fade card: the picture is faint, the letter is strong. No buddy names."""
    im, d = canvas(day)
    pill(d, "Fade: " + letter, fill=(245, 166, 35))
    pic = Image.open(art).convert("RGB")
    pic.thumbnail((620, 620))
    faint = Image.blend(Image.new("RGB", pic.size, CREAM), pic, 0.18)
    im.paste(faint, ((W - pic.width) // 2, 150))
    f = font(420, True)
    d.text(((W - tw(d, letter, f)) / 2, 120), letter, font=f, fill=INK)
    d.text((80, 330), "Can you still", font=font(40, True), fill=INK)
    d.text((80, 385), "see the " + keyword + "?", font=font(40, True), fill=INK)
    for k, ln in enumerate(["Then cover the", "picture. What", "sound?"]):
        d.text((1180, 330 + k * 52), ln, font=font(36, True), fill=MUTED)
    return im

def s_bonus_title(team_label, note):
    im, d = canvas("Bonus Practice")
    pill(d, team_label, fill=(106, 170, 90))
    f = font(96, True)
    d.text(((W - tw(d, "Bonus Practice", f)) / 2, 260), "Bonus Practice", font=f, fill=INK)
    for k, ln in enumerate(note):
        d.text(((W - tw(d, ln, font(36))) / 2, 420 + k * 56), ln, font=font(36), fill=MUTED)
    return im

def relabel(im, text):
    w, h = im.size
    d = ImageDraw.Draw(im)
    s = w / 1600
    bg = im.getpixel((int(w - 300 * s), int(50 * s)))
    d.rectangle((int(w - 290 * s), 6, w - 6, int(104 * s)), fill=bg)
    f = font(int(30 * s), True)
    d.text((w - 48 * s - tw(d, text, f), 52 * s), text, font=f, fill=MUTED)
    return im

def fingerprint(im):
    return im.convert("L").resize((96, 54)).tobytes()

def drop_tan_fan(im):
    """The old celebrate slide listed 'the tan fan' as a line of its own. Remove that line and
    close the gap so the two real sentences sit under the heart words."""
    im = im.convert("RGB")
    # Measured on the 1400x788 Team 2 celebrate slide (old page 100), counting red vowels too:
    # "the is" 430-479, "the tan fan" 486-513, "The fan is tan." 527-553, "Pam sits in the pan." 567-600.
    x0, x1 = 80, 590
    band = im.crop((x0, 527, x1, 605))
    d = ImageDraw.Draw(im)
    d.rectangle((x0, 480, x1, 605), fill=(255, 255, 255))
    im.paste(band, (x0, 486))
    return im

def bonus_section(team, label, pages, exclude, replace, patch):
    """Old slides that are not in the 3-day main lesson. Kept, not deleted (Justine, Dec 4, 2026)."""
    out, seen = [], set()
    for n in pages:
        if n in exclude:
            continue
        if n in replace:
            im = replace[n]
        else:
            im = old(team, n)
            fp = fingerprint(im)
            if fp in seen:  # the same filler slide over and over (Read them again, One more mix)
                continue
            seen.add(fp)
            im = patch(n, im) if patch else im
        out.append(("Bonus", relabel(im, "Bonus Practice")))
    return out

def elephant_tile(im):
    x0, y0, x1, y1 = 622, 250, 931, 559
    ele = Image.open(LET("e_ellie_elephant.jpg")).convert("RGB").resize((x1 - x0, y1 - y0), Image.LANCZOS)
    mask = Image.new("L", ele.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, ele.width - 1, ele.height - 1), radius=18, fill=255)
    im.paste(ele, (x0, y0), mask)
    return im

def plural_slide(day, left, right, obj):
    import importlib.util
    spec = importlib.util.spec_from_file_location("pv", L("tools", "build_preview_slides.py"))
    pv = importlib.util.module_from_spec(spec); spec.loader.exec_module(pv)
    one = pv.copies_of(obj, 1, (900, 700)); many = pv.copies_of(obj, 3, (900, 700))
    im, d = canvas(day)
    pill(d, "Add -s")
    heading(d, "One, then more", size=52)
    d.text((64, 186), "Watch the ending. " + left + " becomes " + right + ".", font=font(30), fill=MUTED)
    for x, pic, word, col in ((70, one, left, INK), (890, many, right, ORANGE_D)):
        b = io.BytesIO(); pic.save(b, "JPEG"); b.seek(0)
        tmp = "/tmp/_pl.jpg"; open(tmp, "wb").write(b.getvalue())
        paste_pic(im, tmp, (x, 260, 640, 440))
        d.text((x + (640 - tw(d, word, font(64, True))) / 2, 720), word, font=font(64, True), fill=col)
    return im

def restructure(team, title, main_pages, bonus_pages, exclude, replace_main, label_bonus):
    """Teams 1, 3 and 5: the first three days are the main lesson, days 4 and 5 become Bonus Practice.
    Empty-box slides go, repeated filler slides go, BIG before little."""
    S, seen = [], set()
    for day, pages in main_pages:
        for n in pages:
            if n in exclude:
                continue
            if n in replace_main:
                S.append((day, replace_main[n])); continue
            im = old(team, n)
            fp = fingerprint(im)
            if fp in seen:
                continue
            seen.add(fp)
            S.append((day, im))
    S.append(("Bonus", s_bonus_title(title.split(":")[0], ["Extra practice from Days 4 and 5.", "Use it any time after Day 3."])))
    S.extend(bonus_section(team, label_bonus, bonus_pages, exclude, {}, None))
    return S

# ---------- deck writer ----------
def write_deck(team, title, slides, write_pages):
    folder = L("materials", team, "slides")
    names = []
    days = {}
    for i, (day, im) in enumerate(slides, 1):
        name = "slide-%03d.jpg" % i
        im.save(os.path.join(folder, name), quality=86)
        names.append(name)
        if day:
            k = 4 if day == "Bonus" else int(day.split()[-1])
            days.setdefault(k, [i, i])
            days[k][1] = i
    for f in os.listdir(folder):
        if f.startswith("slide-") and f not in names:
            os.remove(os.path.join(folder, f))
    man = {"title": title, "count": len(names),
           "days": [dict({"day": k, "start": v[0], "end": v[1]}, **({"label": "Bonus Practice"} if k == 4 else {})) for k, v in sorted(days.items())],
           "slides": names}
    json.dump(man, open(os.path.join(folder, "manifest.json"), "w"), indent=2)
    print(team, len(names), man["days"], "write pages", write_pages)
    return man

def build_team4():
    T = "team4"
    D1, D2, D3 = "Day 1", "Day 2", "Day 3"
    HW = {"a", "the", "is", "i", "to"}
    S = []
    add = lambda day, im: S.append((day, im))
    add(None, old(T, 1))
    add(None, s_team([("g", LET("g_gogo_goat.jpg"), "goat"), ("b", LET("b_bani_ball.jpg"), "ball"),
                      ("e", LET("e_ellie_elephant.jpg"), "elephant"), ("k", LET("k_kiko_kite.jpg"), "kite")], "Team 4: g b e k"))
    add(None, s_menu([("Day 1", "Meet g b e k"), ("Day 2", "Blend and read"), ("Day 3", "Big and little, read more")]))
    add(None, s_cheat("Team 4", "Cheat sheet: our 4 new sounds", "Sound, keyword, cue",
                      ["g  /g/  goat: back of the tongue", "b  /b/  ball: lips pop", "e  /e/  elephant: smile a little", "k  /k/  kite: back of the tongue"],
                      "Keep it pure", ["g, b and k are quick stop sounds.", "Say /g/ /b/ /k/ short. Stop.", "No extra vowel after them.", "Error fix: My turn. Your turn.", "Again later."]))
    # Day 1
    add(D1, s_plan(D1, "Day 1: meet g b e k", [("Meet each sound", "mouth, keyword, silly sentence"), ("Write it", "watch the pencil"),
                                                ("Sound practice", "new sounds, then a mix"), ("Words and sentences", "bag bed pen, then read and see")]))
    write = {}
    for letter, art, kw, cue, sent, img in [
        ("g", "g_gogo_goat.jpg", "goat", "Back of the tongue. Voice on.", "Goats gobble green grapes!", LET("g_gogo_goat.jpg")),
        ("b", "b_bani_ball.jpg", "ball", "Lips together, then pop. Voice on.", "Bats bounce big beach balls!", LET("b_bani_ball.jpg")),
        ("e", "e_ellie_elephant.jpg", "elephant", "Smile a little. Mouth a little open.", "Elephants exit the elevator!", STORY("allit-e-elephants.jpg")),
        ("k", "k_kiko_kite.jpg", "kite", "Back of the tongue. Quick and quiet.", "Kids kick kites in the sky!", LET("k_kiko_kite.jpg"))]:
        add(D1, s_meet(D1, letter, LET(art), kw, cue))
        add(D1, s_allit(D1, letter, sent, img))
        add(D1, s_write(D1, letter)); write[len(S)] = letter
    add(D1, s_sounds(D1, "Just these sounds", "Point and say. Only our new sounds.", ["g", "b", "e", "k"]))
    add(D1, s_sounds(D1, "Say them in a mix", "Still only our new sounds.", ["e", "k", "g", "b", "e", "g"]))
    add(D1, s_grid(D1, "Point and say each sound.", [["g", "a", "b", "e", "k"], ["b", "e", "o", "g", "u"], ["k", "i", "e", "b", "g"]], {"g", "b", "e", "k"}))
    add(D1, s_picwords(D1, "Our first words", "Blend it. Then look at the picture.", [("bag", OBJ("bag")), ("bed", OBJ("bed")), ("pen", OBJ("pen"))]))
    add(D1, s_list(D1, "Read the list.", ["bag", "pat", "bed", "pen", "cot", "bag", "up", "bed", "pen", "in"], note="New words mixed with words we know."))
    add(D1, reuse(T, 104, D1))  # Listen. Write the letter.
    add(D1, s_sentence(D1, "A bug sat on a bed.", None, HW))
    add(D1, s_sentence(D1, "A bug sat on a bed.", STORY("sent-bug-bed.jpg"), HW))
    add(D1, s_sentence(D1, "A dog sat in a bag.", None, HW))
    add(D1, s_sentence(D1, "A dog sat in a bag.", STORY("sent-dog-bag.jpg"), HW))
    # Day 2
    add(D2, s_plan(D2, "Day 2: blend and read", [("Quick review", "sounds and words we know"), ("Blend in small groups", "3 or 4 words, then a mix"),
                                                  ("Write", "letters, then words"), ("Read", "sentences and our story")]))
    add(D2, s_grid(D2, "Point and say each sound.", [["e", "g", "k", "b", "a"], ["k", "b", "i", "e", "g"], ["o", "e", "g", "b", "k"]], {"g", "b", "e", "k"}))
    add(D2, s_picwords(D2, "Read and look", "Words from Day 1.", [("bag", OBJ("bag")), ("bed", OBJ("bed")), ("pen", OBJ("pen"))], kicker="Quick review"))
    add(D2, reuse(T, 86, D2))  # heart word: to
    for n in (89, 90, 91, 92, 93, 94):  # bud, bun, bus
        add(D2, reuse(T, n, D2))
    add(D2, s_list(D2, "Mix them up.", ["bun", "bus", "bud", "bag", "bed", "bus", "bud", "bun"]))
    add(D2, reuse(T, 137, D2))  # Listen. Write the letter.
    for n in (95, 96, 97, 98, 99, 100, 101, 102):  # fig, fog, gum, mug
        add(D2, reuse(T, n, D2))
    add(D2, reuse(T, 106, D2))  # Read the list
    add(D2, reuse(T, 105, D2))  # Write the words, then the sentence
    add(D2, s_sentence(D2, "The bug is on the bed.", None, HW))
    add(D2, s_sentence(D2, "The bug is on the bed.", STORY("sent-bug-bed.jpg"), HW))
    add(D2, reuse(T, 108, D2))  # Our story
    add(D2, reuse(T, 109, D2))  # Quick check
    # Day 3
    add(D3, s_plan(D3, "Day 3: big and little, read more", [("Big and little partners", "G g  B b  E e  K k"), ("Blend in small groups", "tug dug gap Gus, beg bet peg set"),
                                                            ("Write", "letters and words"), ("Read and check", "story, then the team check")]))
    add(D3, s_partners(D3, [("G", "g", "different shape"), ("B", "b", "different shape"), ("E", "e", "different shape"), ("K", "k", "almost the same")],
                       "We use BIG letters for names and to start a sentence."))
    add(D3, s_sounds(D3, "Same letter, same sound.", "Big first, then little.", ["G", "g", "B", "b", "E", "e", "K", "k"], kicker="Big and little"))
    add(D3, s_grid(D3, "Point and say each sound.", [["b", "g", "e", "k", "d"], ["e", "k", "b", "g", "o"], ["g", "e", "u", "k", "b"]], {"g", "b", "e", "k"}))
    for n in (120, 121, 122, 123, 124, 125, 126, 127):  # tug dug gap Gus
        add(D3, reuse(T, n, D3))
    add(D3, s_list(D3, "Mix them up.", ["gap", "tug", "Gus", "dug", "bus", "gap", "dug", "tug"]))
    for n in (128, 129, 130, 131, 132, 133, 134, 135):  # beg bet peg set
        add(D3, reuse(T, n, D3))
    add(D3, reuse(T, 139, D3))  # read the list
    add(D3, reuse(T, 138, D3))  # write words and sentence
    add(D3, reuse(T, 140, D3))  # sentences
    add(D3, reuse(T, 141, D3))  # story
    add(D3, reuse(T, 142, D3))  # quick check
    add(D3, reuse(T, 169, D3))  # team check
    add(D3, reuse(T, 143, D3))  # I can read
    add(D3, s_cheat("Team 4", "Cheat sheet: Team 4 words", "Day 1 and Day 2", ["Day 1", "bag  bed  pen", "a bug sat on a bed.", "Day 2", "bud bun bus fig fog gum mug", "heart word: to"],
                    "Day 3", ["Day 3", "tug dug gap Gus", "beg bet peg set", "Big and little: Gg Bb Ee Kk", "Heart words: a the is I to"]))
    add(D3, old(T, 172))
    # Bonus Practice: every old Day 4 and Day 5 slide (and other leftovers), kept with today's fixes
    used = set(USED[T])
    ex = {2, 3, 4, 171, 76, 85, 77, 103, 112, 136, 145, 163} | set(range(5, 27)) | {12, 13, 25}
    rep = {52: plural_slide("Bonus", "bag", "bags", OBJ("bag")), 53: plural_slide("Bonus", "bed", "beds", OBJ("bed")),
           54: plural_slide("Bonus", "pen", "pens", OBJ("pen")),
           82: s_nametag("Bonus", "e", LET("e_ellie_elephant.jpg"), "/e/"), 115: s_nametag("Bonus", "e", LET("e_ellie_elephant.jpg"), "/e/"),
           117: s_fade("Bonus", "g", LET("g_gogo_goat.jpg"), "goat"), 118: s_fade("Bonus", "b", LET("b_bani_ball.jpg"), "ball"),
           148: s_fade("Bonus", "g", LET("g_gogo_goat.jpg"), "goat"), 149: s_fade("Bonus", "b", LET("b_bani_ball.jpg"), "ball"),
           150: s_fade("Bonus", "e", LET("e_ellie_elephant.jpg"), "elephant"), 151: s_fade("Bonus", "k", LET("k_kiko_kite.jpg"), "kite")}
    patch = lambda n, im: elephant_tile(im) if n in (153, 155, 157, 159, 161) else im
    S.append(("Bonus", s_bonus_title("Team 4", ["Extra practice from the old Days 4 and 5.", "Use it any time after Day 3."])))
    S.extend(bonus_section(T, "Bonus", [n for n in range(1, 173) if n not in used], ex, rep, patch))
    return write_deck(T, "Team 4: g b e k", S, write), write

def build_team2():
    T = "team2"
    D1, D2, D3 = "Day 1", "Day 2", "Day 3"
    HW = {"a", "the", "is"}
    S = []
    add = lambda day, im: S.append((day, im))
    add(None, old(T, 1))
    add(None, s_team([("p", LET("p_puku_pufferfish.jpg"), "pufferfish"), ("f", LET("f_fumi_fish.jpg"), "fish"),
                      ("i", LET("i_iggy_insect.jpg"), "insect"), ("n", LET("n_nobu_noodle.jpg"), "noodle")], "Team 2: p f i n"))
    add(D1, s_plan(D1, "Day 1: meet p f i n", [("Meet each sound", "mouth, keyword, silly sentence"), ("Write it", "watch the pencil"),
                                                ("Sound practice", "new sounds, then a mix"), ("Words and sentences", "pin fin pan fan, then read and see")]))
    write = {}
    for letter, art, kw, cue, sent, img in [
        ("p", "p_puku_pufferfish.jpg", "pufferfish", "Lips together, then pop. Quiet.", "Pink pigs pop purple pies!", STORY("allit-p-pigs.jpg")),
        ("f", "f_fumi_fish.jpg", "fish", "Top teeth on your lip. Blow.", "Five funny fish flip fast fins!", STORY("allit-f-fish.jpg")),
        ("i", "i_iggy_insect.jpg", "insect", "Smile a little.", "Itchy insects itch in igloos!", STORY("allit-i-insects.jpg")),
        ("n", "n_nobu_noodle.jpg", "noodle", "Tongue up. Hum through your nose.", "Nine neat newts nap near nests!", STORY("allit-n-newts.jpg"))]:
        add(D1, s_meet(D1, letter, LET(art), kw, cue))
        add(D1, s_allit(D1, letter, sent, img))
        add(D1, s_write(D1, letter)); write[len(S)] = letter
    add(D1, s_sounds(D1, "Just these sounds", "Point and say. Only our new sounds.", ["p", "f", "i", "n"]))
    add(D1, s_sounds(D1, "Say them in a mix", "Still only our new sounds.", ["i", "n", "p", "f", "i", "p"]))
    add(D1, s_grid(D1, "Point and say each sound.", [["p", "m", "f", "i", "n"], ["s", "i", "p", "a", "f"], ["n", "t", "i", "f", "p"]], {"p", "f", "i", "n"}))
    add(D1, s_picwords(D1, "Our first words", "Blend it. Then look at the picture.",
                       [("pin", STORY("single-pin.jpg")), ("fin", STORY("single-fin.jpg")), ("pan", STORY("single-pan.jpg")), ("fan", L("img/u11-fan.jpg"))]))
    add(D1, s_list(D1, "Read the list.", ["pin", "sat", "fan", "fin", "at", "pan", "pin", "mat", "fin", "fan"], note="New words mixed with words we know."))
    add(D1, reuse(T, 85, D1))  # Listen. Write the letter.
    add(D1, s_sentence(D1, "Pat sat.", None, HW))
    add(D1, s_sentence(D1, "Pat sat.", STORY("pat-sat.jpg"), HW))
    add(D1, s_sentence(D1, "Pam naps.", None, HW))
    add(D1, s_sentence(D1, "Pam naps.", L("img/u11-pam-nap.jpg"), HW))
    # Day 2
    add(D2, s_plan(D2, "Day 2: blend and read", [("Quick review", "sounds and words we know"), ("Heart words", "the  is"),
                                                  ("Blend in small groups", "tin fit pit, then a mix"), ("Read", "sentences with pictures")]))
    add(D2, s_grid(D2, "Point and say each sound.", [["i", "p", "n", "f", "a"], ["f", "s", "i", "n", "p"], ["m", "n", "f", "p", "i"]], {"p", "f", "i", "n"}))
    add(D2, s_picwords(D2, "Read and look", "Words from Day 1.", [("pin", STORY("single-pin.jpg")), ("fin", STORY("single-fin.jpg")), ("pan", STORY("single-pan.jpg")), ("fan", L("img/u11-fan.jpg"))], kicker="Quick review"))
    add(D2, reuse(T, 82, D2))  # heart words the, is
    add(D2, reuse(T, 83, D2))  # m or n
    add(D2, reuse(T, 84, D2))  # i or a
    for n in (86, 87, 88, 89, 90, 91):  # tin fit pit
        add(D2, reuse(T, n, D2))
    add(D2, s_list(D2, "Mix them up.", ["fit", "tin", "pit", "fin", "pin", "tin", "pit", "fit"]))
    add(D2, reuse(T, 85, D2))  # write the letter
    add(D2, reuse(T, 92, D2))  # read the list
    add(D2, s_sentence(D2, "The fan is tan.", None, HW))
    add(D2, s_sentence(D2, "The fan is tan.", L("img/u11-fan.jpg"), HW))
    add(D2, s_sentence(D2, "Sam naps.", None, HW))
    add(D2, s_sentence(D2, "Sam naps.", L("img/u11-sam-nap.jpg"), HW))
    add(D2, reuse(T, 99, D2))  # 30 second sprint
    # Day 3
    add(D3, s_plan(D3, "Day 3: big and little, read more", [("Big and little partners", "P p  F f  I i  N n"), ("Blend in small groups", "nap Tim Nan"),
                                                            ("Write and read", "lists and sentences"), ("Check", "team check, then celebrate")]))
    add(D3, s_partners(D3, [("P", "p", "same shape"), ("F", "f", "different shape"), ("I", "i", "different shape"), ("N", "n", "different shape")],
                       "We use BIG letters for names and to start a sentence."))
    add(D3, s_sounds(D3, "Same letter, same sound.", "Big first, then little.", ["P", "p", "F", "f", "I", "i", "N", "n"], kicker="Big and little"))
    add(D3, reuse(T, 121, D3))  # point and say grid
    for n in (126, 127, 128, 129, 130, 131):  # nap Tim Nan
        add(D3, reuse(T, n, D3))
    add(D3, s_list(D3, "Mix them up.", ["nap", "Tim", "Nan", "tin", "pit", "nap", "Nan", "fit"]))
    add(D3, reuse(T, 132, D3))  # read the list
    add(D3, reuse(T, 133, D3))  # review words
    add(D3, reuse(T, 125, D3))  # write the letter
    add(D3, s_sentence(D3, "Pat taps the tin pan.", None, HW))
    add(D3, s_sentence(D3, "Pat taps the tin pan.", L("img/u11-pat-pan.jpg"), HW))
    add(D3, s_sentence(D3, "Tim is in the pit.", None, HW, caption="Read it. Point to each word."))
    add(D3, s_sentence(D3, "The pin is in the map.", None, HW, caption="Read it. Point to each word."))
    add(D3, reuse(T, 138, D3))  # team check
    add(D3, reuse(T, 140, D3))  # sprint
    add(D3, reuse(T, 141, D3))  # I can read
    add(D3, old(T, 142))
    used = set(USED[T])
    ex = {2, 61, 62, 97, 98, 103, 139, 81, 122, 94} | set(range(3, 25))
    fish = LET("f_fumi_fish.jpg")
    rep = {68: s_nametag("Bonus", "f", fish, "/f/"), 109: s_nametag("Bonus", "f", fish, "/f/")}
    for n, (l, art, kw) in {65: ("p", "p_puku_pufferfish.jpg", "pufferfish"), 69: ("f", "f_fumi_fish.jpg", "fish"),
                            73: ("i", "i_iggy_insect.jpg", "insect"), 77: ("n", "n_nobu_noodle.jpg", "noodle")}.items():
        rep[n] = s_fade("Bonus", l, LET(art), kw)
        rep[n + 41] = s_fade("Bonus", l, LET(art), kw)
    S.append(("Bonus", s_bonus_title("Team 2", ["Extra practice from the old Days 4 and 5.", "Use it any time after Day 3."])))
    S.extend(bonus_section(T, "Bonus", [n for n in range(1, 143) if n not in used], ex, rep, lambda n, im: drop_tan_fan(im) if n == 100 else im))
    return write_deck(T, "Team 2: p f i n", S, write), write

def big_first(team, day, letters):
    same = set("scouvwxz")
    return s_partners(day, [(l.upper(), l, "same shape" if l in same else "different shape") for l in letters],
                      "We use BIG letters for names and to start a sentence.")

def same_first(team, day, letters):
    row = []
    for l in letters:
        row += [l.upper(), l]
    return s_sounds(day, "Same letter, same sound.", "Big first, then little.", row, kicker="Big and little")

def build_generic(team, title, letters, main, bonus, exclude, partners_at, same_at, menu_at=None, menu_title=None, extra=None):
    rep = dict(extra or {})
    if partners_at:
        rep[partners_at] = big_first(team, "Day 3", letters)
    if same_at:
        rep[same_at] = same_first(team, "Day 3", letters)
    if menu_at:
        im = s_menu([("Day 1", "Meet the sounds"), ("Day 2", "Blend and read"), ("Day 3", "Big and little, read more")])
        d = ImageDraw.Draw(im)
        d.rounded_rectangle((48, 28, 300, 76), radius=24, fill=(106, 170, 90))
        d.text((66, 36), menu_title, font=font(26, True), fill=WHITE)
        d.text((64, 680), "Bonus Practice comes after Day 3.", font=font(30, True), fill=TEAL)
        rep[menu_at] = im
    S = restructure(team, title, main, bonus, exclude, rep, "Bonus")
    return write_deck(team, title, S, {})

if __name__ == "__main__":
    m4, w4 = build_team4()
    m2, w2 = build_team2()
    R = lambda a, b: list(range(a, b + 1))
    m3 = build_generic("team3", "Team 3: o d c u", "odcu", [(None, R(1, 4)), ("Day 1", R(5, 39)), ("Day 2", R(40, 73)), ("Day 3", R(74, 109))], R(110, 163),
                       {102, 111, 135, 144, 154}, 75, 84, 3, "Team 3",
                       {50: plural_slide("Day 2", "pot", "pots", OBJ("pot")), 51: plural_slide("Day 2", "cup", "cups", OBJ("cup")), 52: plural_slide("Day 2", "pup", "pups", OBJ("pup"))})
    m5 = build_generic("team5", "Team 5: h r l w", "hrlw", [(None, R(1, 4)), ("Day 1", R(5, 40)), ("Day 2", R(41, 73)), ("Day 3", R(74, 111))], R(112, 167),
                       {104, 113, 137, 146, 158}, 75, 84, 3, "Team 5",
                       {50: plural_slide("Day 2", "hat", "hats", OBJ("hat")), 51: plural_slide("Day 2", "log", "logs", OBJ("log")), 52: plural_slide("Day 2", "web", "webs", OBJ("web"))})
    m1 = build_generic("team1", "Team 1: m s a t", "msat", [("Day 1", R(1, 32)), ("Day 2", R(33, 87)), ("Day 3", R(88, 121))], R(122, 164),
                       set(), 89, None)
    json.dump({"g4": {"days": m4["days"], "write": w4}, "g2": {"days": m2["days"], "write": w2}},
              open("/tmp/three_day.json", "w"), indent=1)
