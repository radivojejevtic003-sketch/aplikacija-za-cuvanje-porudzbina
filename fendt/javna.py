"""Pravi javnu verziju iz index.html: python3 fendt/javna.py <izlazni folder>"""
import pathlib, re, shutil, sys
ovde, izlaz = pathlib.Path(__file__).parent, pathlib.Path(sys.argv[1])
izlaz.mkdir(parents=True, exist_ok=True)
s = (ovde / "index.html").read_text()
for a, b in [
    ('<html lang="sr-Latn">', '<html lang="sr-Latn" data-javna>'),
    ("<title>Moj Fendt centar</title>", "<title>Fendt vodič</title>"),
    ("<h1>Moj Fendt centar</h1>", "<h1>Fendt vodič</h1>"),
]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
s, n = re.subn(r'(<meta name="claude:search" content=")[^"]*', r'\1Nezvanični vodič na srpskom za Fendt traktore: sve serije, poznate mane i kvarovi, kodovi grešaka, dijagnostika korak po korak, delovi i prodavci sa telefonima. Ne čuva nikakve podatke. Zelena stranica sa crtežom traktora na koji se dodiruje deo. Tractor troubleshooting guide, fault codes, parts finder.', s)
assert n == 1
(izlaz / "index.html").write_text(s)
shutil.copy(ovde / "podaci.js", izlaz / "podaci.js")
