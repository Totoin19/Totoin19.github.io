#!/usr/bin/env python3
"""Migração (uma vez só): políticas em HTML → Markdown em src/content/privacidade/<app>/<idioma>.md"""
import re, html
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
ORIGENS = {(a, 'pt'): RAIZ / f'legado/{a}/privacidade/index.html' for a in ('au-miau', 'eu-consigo', 'minha-garagem', 'terco-contemplado')}
for idioma, nome in dict(pt='index', es='es', en='en', fr='fr').items():
    ORIGENS['desfumaca', idioma] = RAIZ.parent / f'desfumaca-privacy/{nome}.html'

def linha(t):
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'<strong>(.*?)</strong>', r'**\1**', t)
    t = re.sub(r'<a [^>]*?href="([^"]*)"[^>]*>(.*?)</a>', r'[\2](\1)', t)
    assert not re.search(r'<\w', t), t
    return html.unescape(t).replace('faiscatekken5@gmail.com', '{{email}}')

for (app, idioma), arquivo in ORIGENS.items():
    t = arquivo.read_text()
    titulo = linha(re.search(r'<h1>(.*?)</h1>', t, re.S)[1])
    atualizada = linha(re.search(r'class="updated">(.*?)</p>', t, re.S)[1])
    nota = re.search(r'<p class="note">(.*?)</p>', t, re.S)
    corpo = t[(nota or re.search(r'class="updated">.*?</p>', t, re.S)).end():]
    corpo = re.sub(r'<footer.*?</footer>', '', corpo, flags=re.S)
    saida = []
    for m in re.finditer(r'<(h2|p|li)\b[^>]*>(.*?)</\1>|(</ul>)', corpo, re.S):
        if m[3]: saida.append('')
        elif m[1] == 'li': saida.append('- ' + linha(m[2]))
        else: saida += [('## ' if m[1] == 'h2' else '') + linha(m[2]), '']
    y = lambda s: '"' + s.replace('"', '\\"') + '"'
    cab = ['---', f'titulo: {y(titulo)}', f'atualizada: {y(atualizada)}'] + ([f'resumo: {y(linha(nota[1]))}'] if nota else []) + ['---', '']
    destino = RAIZ / f'src/content/privacidade/{app}/{idioma}.md'
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_text('\n'.join(cab + saida).rstrip() + '\n')
    print(destino.relative_to(RAIZ), len(saida))
