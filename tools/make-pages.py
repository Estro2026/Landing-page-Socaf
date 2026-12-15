# Prepara la cartella del sito GitHub Pages: solo la pagina costruita, senza font, con noindex e robots.
# Uso: node tools/build.js, poi python tools/make-pages.py dist <cartella-uscita>; il contenuto va nel branch gh-pages.
import shutil, sys, pathlib, re
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
if out.exists():
    shutil.rmtree(out)
shutil.copytree(src, out)
# Niente font nel sito pubblico (licenza web non verificata): si usa il fallback di sistema.
for f in out.rglob('*'):
    if f.suffix.lower() in ('.otf', '.ttf', '.woff', '.woff2'):
        f.unlink()
for css in out.rglob('*.css'):
    t = css.read_text(encoding='utf-8')
    t2 = re.sub(r'@font-face\{[^}]*\}\n?', '', t)
    css.write_text(t2, encoding='utf-8')
(out / '.nojekyll').write_text('', encoding='utf-8')
(out / 'robots.txt').write_text('User-agent: *\nDisallow: /\n', encoding='utf-8')
(out / 'index.html').write_text('''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Anteprima landing SOCAF</title>
<meta http-equiv="refresh" content="0; url=lavapavimenti/">
</head><body><p><a href="lavapavimenti/">Anteprima landing Lavapavimenti</a></p></body></html>
''', encoding='utf-8')
files = sorted(str(p.relative_to(out)) for p in out.rglob('*') if p.is_file())
print(len(files), 'file'); print('\n'.join(files))
