#!/usr/bin/env python3
"""Post-build SEO verification. Run after `npm run build`:  python3 scripts/verify_build.py
Exit code 1 if any check fails."""
import glob, json, os, re, sys
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")
ORIGIN = "https://stackflora.com"
fails = []

def fail(msg): fails.append(msg)
def read(p): return open(p, encoding="utf8").read()

# --- routes from sitemap -> must each have their own folder + index.html
sm = read(os.path.join(DIST, "sitemap.xml"))
locs = re.findall(r"<loc>(.*?)</loc>", sm)
lastmods = re.findall(r"<lastmod>(.*?)</lastmod>", sm)
if len(locs) != len(set(locs)): fail("duplicate sitemap URLs")
if len(lastmods) != len(locs): fail("sitemap lastmod missing")
routes = []
for u in locs:
    p = urlparse(u)
    if p.netloc != "stackflora.com": fail(f"sitemap host {u}")
    if p.path != "/" and not p.path.endswith("/"): fail(f"sitemap URL without slash {u}")
    routes.append(p.path)
files = {}
for r in routes:
    f = os.path.join(DIST, r.strip("/"), "index.html") if r != "/" else os.path.join(DIST, "index.html")
    if not os.path.isfile(f): fail(f"no static HTML folder for {r}")
    else: files[r] = f
on_disk = {os.path.relpath(f, DIST) for f in glob.glob(os.path.join(DIST, "**", "index.html"), recursive=True)}
if len(on_disk) != len(routes): fail(f"{len(on_disk)} index.html on disk vs {len(routes)} sitemap routes")

titles, descs = {}, {}
for r, f in files.items():
    h = read(f)
    t = re.search(r"<title>(.*?)</title>", h, re.S)
    d = re.search(r'<meta name="description" content="(.*?)"', h)
    c = re.search(r'<link rel="canonical" href="(.*?)"', h)
    if not t: fail(f"{r} no title")
    else: titles.setdefault(t.group(1), []).append(r)
    if not d: fail(f"{r} no description")
    else: descs.setdefault(d.group(1), []).append(r)
    if not c or c.group(1) != ORIGIN + r: fail(f"{r} canonical {c.group(1) if c else None}")
    if h.count("<h1") != 1: fail(f"{r} h1 count {h.count('<h1')}")
    if 'name="robots" content="index,follow' not in h: fail(f"{r} not indexable")
    ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S)
    if len(ld) != 1: fail(f"{r} json-ld blocks {len(ld)}")
    else:
        try: json.loads(ld[0])
        except Exception as e: fail(f"{r} json-ld invalid {e}")
    og = re.search(r'property="og:image" content="(.*?)"', h)
    if not og or not os.path.isfile(os.path.join(DIST, urlparse(og.group(1)).path.lstrip("/"))): fail(f"{r} og:image file missing")
    for im in re.findall(r"<img\b[^>]*>", h):
        if "alt=" not in im: fail(f"{r} img without alt")
    body = re.sub(r"<script.*?</script>|<style.*?</style>|<[^>]+>", " ", h, flags=re.S)
    if len(body.split()) < 200: fail(f"{r} thin HTML ({len(body.split())} words)")
    if r == "/careers/" and re.search(r"text-violet|border-violet|bg-violet-(50|100)\b|to-blue-500|#8b6fe1", h): fail("careers still has its own purple/blue styling")
    # internal links must point at generated folders
    for href in re.findall(r'href="(/[^"#?]*)', h):
        if href.startswith("//") or "." in href.rsplit("/", 1)[-1]: continue
        tgt = href if href.endswith("/") else href + "/"
        if tgt not in routes and tgt != "/": fail(f"{r} broken/non-canonical link {href}")
for k, v in titles.items():
    if len(v) > 1: fail(f"duplicate title {v}")
for k, v in descs.items():
    if len(v) > 1: fail(f"duplicate description {v}")

# --- contact visible
for r in ("/contact/", "/"):
    h = read(files[r])
    if "tel:" not in h or "mailto:" not in h: fail(f"{r} phone/email link missing")

# --- support files
for need in ("robots.txt", "llms.txt", ".htaccess", "404.html", "assets/.htaccess", "images/hero-sculpture.png"):
    if not os.path.exists(os.path.join(DIST, need)): fail(f"dist/{need} missing")
if "Sitemap: https://stackflora.com/sitemap.xml" not in read(os.path.join(DIST, "robots.txt")): fail("robots sitemap line")
for u in re.findall(r"\((https://stackflora\.com[^)]*)\)", read(os.path.join(DIST, "llms.txt"))):
    if urlparse(u).path not in routes and urlparse(u).path not in ("/llms-full.txt", "/sitemap.xml"): fail(f"llms.txt link not a route {u}")
if 'content="noindex' not in read(os.path.join(DIST, "404.html")): fail("404 not noindex")
for tag in ("GTM-TQXDCGSP", "G-2RXFNQHHVM", "1780276253233725"):
    if tag not in read(files["/"]): fail(f"tracking id {tag} missing")
if glob.glob(os.path.join(DIST, "images", "*.png")) and any(os.path.getsize(p) > 1_500_000 for p in glob.glob(os.path.join(DIST, "images", "*"))):
    fail("oversized image still deployed")

print(f"routes={len(routes)} folders={len(on_disk)}  FAILS={len(fails)}")
for f in fails: print(" -", f)
sys.exit(1 if fails else 0)

# --- Round 3 checks: blog, markdown, robots Content-Signal, AI referral script
import os as _os
_d = "dist"
def _chk(c, m):
    if not c: print("FAIL:", m)
_chk(_os.path.exists(f"{_d}/blog/index.html"), "blog page missing")
_chk(_os.path.exists(f"{_d}/llms-full.txt"), "llms-full.txt missing")
_chk(_os.path.exists(f"{_d}/about/index.md"), "markdown copy missing")
_chk("Content-Signal" in open(f"{_d}/robots.txt").read(), "Content-Signal missing")
_chk("ai_referral" in open(f"{_d}/index.html").read(), "ai_referral script missing")
