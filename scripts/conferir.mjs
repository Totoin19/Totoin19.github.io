// Confere o site gerado em dist/: endereços que não podem sumir e links internos quebrados.
// Uso: npm run build && npm run check
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
// Endereços gravados nos apps publicados, na Play Console e no AdMob. Não tire nada desta lista.
const OBRIGATORIOS = [
  'index.html',
  'apps/index.html',
  'au-miau/privacidade/index.html',
  'eu-consigo/privacidade/index.html',
  'minha-garagem/privacidade/index.html',
  'terco-contemplado/privacidade/index.html',
  'desfumaca/privacidade/index.html',
  'desfumaca/privacidade/es/index.html',
  'desfumaca/privacidade/en/index.html',
  'desfumaca/privacidade/fr/index.html',
  '404.html',
];
const erros = OBRIGATORIOS.filter((p) => !existsSync(join(DIST, p))).map((p) => `falta ${p}`);

const ads = join(DIST, 'app-ads.txt');
if (!existsSync(ads) || !readFileSync(ads, 'utf8').startsWith('google.com, pub-4485683566484787, DIRECT')) {
  erros.push('app-ads.txt ausente ou alterado');
}

const paginas = readdirSync(DIST, { recursive: true }).filter((p) => p.endsWith('.html'));
for (const pagina of paginas) {
  const html = readFileSync(join(DIST, pagina), 'utf8');
  if (/\{\{|%7B%7B/.test(html)) erros.push(`${pagina}: sobrou um {{marcador}}`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [caminho, ancora] = url.split('#');
    const arquivo = join(DIST, caminho.endsWith('/') ? `${caminho}index.html` : caminho);
    if (!existsSync(arquivo)) erros.push(`${pagina}: link quebrado ${url}`);
    else if (ancora && !readFileSync(arquivo, 'utf8').includes(`id="${ancora}"`)) erros.push(`${pagina}: âncora inexistente ${url}`);
  }
}

if (erros.length) {
  console.error([...new Set(erros)].join('\n'));
  process.exit(1);
}
console.log(`${paginas.length} páginas conferidas, tudo certo.`);
