#!/usr/bin/env python3
"""فحص تكرار حقيقي للأسئلة: تشابه نصي (SequenceMatcher) مع معايرة سريعة بـ n-gram.

الاستخدام:
    python3 dedup-check.py questions.json bank.json [--thr 0.82]

- questions.json: قائمة أسئلة [{"stem": "...", ...}]
- bank.json: قائمة البنك [{"id": 123, "stem": "..."}]
يطبع كل زوج نسبة تشابهه >= العتبة، سواء مع البنك أو بين صفوف الملف نفسه.

ملاحظة: النسخة القديمة كانت بتعمل SequenceMatcher(None, "", k) وبعدين set_seq2(b)،
فالمقارنة كانت دايمًا بين نص فاضي والبنك ونسبة التشابه تطلع صفر. هنا بيتعمل
SequenceMatcher جديد لكل زوج.
"""
import json, re, sys, itertools
from difflib import SequenceMatcher

AR = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
DIAC = re.compile(r"[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]")


def norm(s):
    s = (s or "").translate(AR)
    s = DIAC.sub("", s)
    for a, b in [("أ", "ا"), ("إ", "ا"), ("آ", "ا"), ("ٱ", "ا"), ("ى", "ي"),
                 ("ة", "ه"), ("ؤ", "و"), ("ئ", "ي")]:
        s = s.replace(a, b)
    return re.sub(r"[^\w\u0621-\u064a0-9]+", "", s).lower()


def grams(s, n=4):
    return {s[i:i + n] for i in range(max(0, len(s) - n + 1))}


def main():
    qfile = sys.argv[1] if len(sys.argv) > 1 else "questions.json"
    bfile = sys.argv[2] if len(sys.argv) > 2 else "bank.json"
    thr = 0.82
    if "--thr" in sys.argv:
        thr = float(sys.argv[sys.argv.index("--thr") + 1])
    qs = json.load(open(qfile, encoding="utf-8"))
    bank = json.load(open(bfile, encoding="utf-8"))
    bk = [(r.get("id"), norm(r.get("stem", ""))) for r in bank]
    bk = [(i, k, grams(k)) for i, k in bk if len(k) > 15]
    hits = 0
    for q in qs:
        k = norm(q.get("stem", ""))
        if len(k) <= 15:
            continue
        g = grams(k)
        best = (0.0, None)
        for bid, bs, bg in bk:
            if abs(len(bs) - len(k)) > max(25, int(0.6 * len(k))):
                continue
            inter = len(g & bg)
            if not inter or inter / len(g | bg) < 0.6:
                continue
            r = SequenceMatcher(None, k, bs).ratio()
            if r > best[0]:
                best = (r, bid)
        if best[0] >= thr:
            hits += 1
            print("BANK-DUP n=%s ratio=%.3f bank_id=%s | %s" % (q.get("n"), best[0], best[1], k[:70]))
    rows = [(q.get("n"), norm(q.get("stem", "")), grams(norm(q.get("stem", "")))) for q in qs]
    for (n1, k1, g1), (n2, k2, g2) in itertools.combinations(rows, 2):
        if abs(len(k1) - len(k2)) > 25:
            continue
        inter = len(g1 & g2)
        if not inter or inter / len(g1 | g2) < 0.65:
            continue
        r = SequenceMatcher(None, k1, k2).ratio()
        if r >= thr:
            hits += 1
            print("INTERNAL n=%s n=%s ratio=%.3f | %s" % (n1, n2, r, k1[:70]))
    print("total flagged pairs:", hits)


if __name__ == "__main__":
    main()
