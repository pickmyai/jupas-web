"""Subset the two official TC variable font files documented in campus-game/README.md."""
from hashlib import sha256
from pathlib import Path
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1] / "campus-game"


def checked_source(argument, digest):
    path = Path(argument)
    if sha256(path.read_bytes()).hexdigest() != digest:
        raise SystemExit(f"Unexpected source font: {path}")
    return path


def write_subset(name, source, chars):
    font = TTFont(source, recalcTimestamp=False)
    options = subset.Options()
    options.layout_features = ["*"]
    job = subset.Subsetter(options=options)
    job.populate(unicodes=chars)
    job.subset(font)
    font.flavor = "woff2"
    font.save(root / "fonts" / (name + ".woff2"))


google = checked_source(sys.argv[1], "864727d210d54f2537bbe23b3a839436c3992af72de9322af5270897246bd44f")
upstream = checked_source(sys.argv[2], "6b40dd16cf1b73b5a7a0ed2472d641b60e3e85e87211abd20009f67d841425da")
files = sorted(p for p in root.iterdir() if p.suffix in {".js", ".mjs", ".json", ".txt", ".html", ".css"} and ".test." not in p.name)
all_chars = set(range(32, 127)) | {ord(c) for p in files for c in p.read_text() if c.isprintable()}
google_chars = set(TTFont(google).getBestCmap())
extra = all_chars - google_chars
missing = extra - set(TTFont(upstream).getBestCmap())
if missing:
    raise SystemExit("Missing glyphs: " + ", ".join(f"U+{c:04X}" for c in sorted(missing)))
write_subset("noto-sans-tc-campus", google, all_chars & google_chars)
# Google Fonts ships a regional subset. The full TC font supplies the other script's characters.
write_subset("noto-sans-tc-extra", upstream, extra)
write_subset("noto-sans-tc-shell", upstream, set(range(32, 127)) | set(map(ord, (root / "shell.html").read_text())))
