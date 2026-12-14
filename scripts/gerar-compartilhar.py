#!/usr/bin/env python3
"""Gera public/compartilhar.png (1200x630), a imagem que aparece ao compartilhar o site.

Uso: python3 scripts/gerar-compartilhar.py     (precisa do google-chrome, de Pillow e de npm install)
"""
import re
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parents[1]
MARCA = re.search(r"marca: '([^']+)'", (RAIZ / 'site.config.mjs').read_text())[1]
SLUGS = re.findall(r"^    slug: '([^']+)'", (RAIZ / 'src/data/apps.ts').read_text(), re.M)
FONTE = RAIZ / 'node_modules/@fontsource-variable/gabarito/files/gabarito-latin-wght-normal.woff2'
icones = ''.join(f'<img src="file://{RAIZ}/src/assets/apps/{s}/icone.webp">' for s in SLUGS[:8])

HTML = f"""<meta charset="utf-8"><style>
@font-face {{ font-family: G; src: url(file://{FONTE}); font-weight: 400 900 }}
* {{ margin: 0; box-sizing: border-box }}
body {{ width: 1200px; height: 630px; background: #0f1b2d; color: #fff; font-family: G; padding: 72px; display: flex; align-items: center; gap: 56px }}
h1 {{ font-size: 94px; line-height: .96; letter-spacing: -.02em; font-weight: 800 }}
p {{ margin-top: 30px; font-size: 34px; color: #35d0ba; font-weight: 700 }}
div + div {{ display: grid; grid-template-columns: repeat(2, 112px); gap: 20px; flex: none }}
img {{ width: 112px; border-radius: 26px; display: block }}
</style><div><h1>Apps que cabem no dia a dia.</h1><p>{MARCA}</p></div><div>{icones}</div>"""

with tempfile.TemporaryDirectory() as pasta:
    pagina, foto = Path(pasta, 'p.html'), Path(pasta, 'p.png')
    pagina.write_text(HTML)
    subprocess.run(['google-chrome', '--headless=new', '--allow-file-access-from-files', '--hide-scrollbars',
                    f'--user-data-dir={pasta}/chrome', '--window-size=1200,630', '--virtual-time-budget=3000',
                    f'--screenshot={foto}', f'file://{pagina}'], check=True, capture_output=True)
    Image.open(foto).convert('RGB').crop((0, 0, 1200, 630)).quantize(256).save(RAIZ / 'public/compartilhar.png', optimize=True)
print('public/compartilhar.png ok')
