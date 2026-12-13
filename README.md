# Site do desenvolvedor

Portfólio, página de cada app e políticas de privacidade. Site estático em [Astro](https://astro.build): gera HTML pronto em `dist/`, sem PHP nem Node no servidor.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run check     # confere endereços obrigatórios, app-ads.txt e links internos
npm run deploy    # gera, confere e envia para o servidor
```

## Onde mexer

| O quê | Onde |
|---|---|
| Nome, e-mail, GitHub e **domínio** | `site.config.mjs` |
| Apps (textos, cores, links, status) | `src/data/apps.ts` |
| Políticas de privacidade | `src/content/privacidade/<app>/<idioma>.md` (`{{email}}` vira o e-mail do site) |
| Ícones e capturas | `python3 scripts/importar-imagens.py [app]` (lê das pastas dos apps) |
| Apresentação e tecnologias | `src/pages/index.astro` |

**App saiu na Play:** em `src/data/apps.ts`, troque `status` para `'publicado'`. O botão da loja aparece e o app muda de grupo.

**App novo:** adicione em `src/data/apps.ts` e em `scripts/importar-imagens.py`, rode o script e crie a política em Markdown. Depois inclua a política em `OBRIGATORIOS`, em `scripts/conferir.mjs`.

## Endereços que não podem mudar

Estão gravados nos apps instalados, na Play Console e no AdMob: `/<app>/privacidade/`, `/apps/` e `/app-ads.txt`. O `npm run check` falha se algum sumir.

Os mesmos endereços em `totoin19.github.io` precisam continuar no ar **mesmo depois do domínio próprio**, porque as versões já instaladas apontam para lá. Por isso cada push na `main` também publica no GitHub Pages (`.github/workflows/pages.yml`). Com `url` trocada em `site.config.mjs`, as duas cópias indicam o domínio próprio como endereço oficial para o Google.

> Antes do primeiro push desta versão: GitHub → Settings → Pages → Source: **GitHub Actions**. Sem isso o Pages serve o código-fonte e as políticas saem do ar.

O Desfumaça até a versão 2.4.0 abre `totoin19.github.io/desfumaca-privacy/`. Esse outro repositório só redireciona para `/desfumaca/privacidade/`: não apague. O texto da política se muda só aqui.

## Colocar no servidor (uma vez)

1. Registre o domínio e crie os registros **A** de `@` e `www` para o IP do servidor.
2. Troque `url` em `site.config.mjs` para `https://SEU-DOMINIO` (sem barra no fim).
3. No servidor, crie a pasta com o usuário que faz o deploy: `sudo mkdir -p /var/www/site-desenvolvedor && sudo chown $USER /var/www/site-desenvolvedor`
4. Troque `SEU-DOMINIO` em `deploy/apache.conf` e copie para `/etc/apache2/sites-available/site-desenvolvedor.conf`.
5. No servidor:
   ```bash
   sudo a2enmod headers deflate
   sudo a2ensite site-desenvolvedor
   sudo apache2ctl configtest && sudo systemctl reload apache2
   ```
6. Aqui: `cp deploy/.env.example deploy/.env`, preencha e rode `npm run deploy`.
7. No servidor, com o DNS já apontando: `sudo certbot --apache -d SEU-DOMINIO -d www.SEU-DOMINIO`

Depois: atualize o site do desenvolvedor e as políticas na Play Console, confira `https://SEU-DOMINIO/app-ads.txt` e troque a URL da política nos apps na próxima versão de cada um.

## `legado/`

A versão anterior, em HTML puro, guardada só como referência. Não é publicada e pode ser apagada.
