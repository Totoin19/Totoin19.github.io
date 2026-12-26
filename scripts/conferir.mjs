// Confere o site gerado em dist/: endereços que não podem sumir e links internos quebrados.
// Uso: npm run build && npm run check
//      npm run check:links   (confere também os links externos e mostra a lista com o status)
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
  'tabuada-turbo/privacidade/index.html',
  'carrinho-certo/privacidade/index.html',
  'qr-na-mao/privacidade/index.html',
  'truco-certo/privacidade/index.html',
  'afinadinho/privacidade/index.html',
  'pe-na-estrada/privacidade/index.html',
  'que-quer-dizer/privacidade/index.html',
  'desfumaca/privacidade/index.html',
  'desfumaca/privacidade/es/index.html',
  'desfumaca/privacidade/en/index.html',
  'desfumaca/privacidade/fr/index.html',
  'privacidade/index.html',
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

if (process.argv.includes('--externos')) {
  const externos = new Set();
  for (const pagina of paginas) {
    const html = readFileSync(join(DIST, pagina), 'utf8').replace(/<link rel="(?:canonical|alternate)"[^>]*>/g, '');
    for (const [, url] of html.matchAll(/href="(https?:[^"]+)"/g)) externos.add(url.replaceAll('&#38;', '&').replaceAll('&amp;', '&'));
  }
  for (const url of [...externos].sort()) {
    let status;
    try {
      status = (await fetch(url, { signal: AbortSignal.timeout(40_000), headers: { 'accept-language': 'pt-BR' } })).status;
    } catch (e) {
      status = e.cause?.code ?? e.name;
    }
    console.log(String(status).padEnd(14), url);
    // 429 = o site limitou robôs (comum no Instagram); não quer dizer que o link esteja quebrado.
    if (status !== 429 && !(status >= 200 && status < 400)) erros.push(`link externo com problema (${status}): ${url}`);
  }
}

if (erros.length) {
  console.error([...new Set(erros)].join('\n'));
  process.exit(1);
}
console.log(`${paginas.length} páginas conferidas, tudo certo.`);
