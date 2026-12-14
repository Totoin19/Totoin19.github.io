# Site do desenvolvedor

Portfólio, página de cada app e políticas de privacidade. Site estático em [Astro](https://astro.build): gera HTML pronto em `dist/`, publicado no GitHub Pages a cada push na `main`.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run check     # confere endereços obrigatórios, app-ads.txt e links internos
npm run check:links   # o mesmo, e testa os links externos
```

## Onde mexer

| O quê | Onde |
|---|---|
| Marca, nome, e-mail, Instagram e **domínio** | `site.config.mjs` |
| Apps (textos, cores, links, status) | `src/data/apps.ts` |
| Políticas de privacidade | `src/content/privacidade/<app>/<idioma>.md` (`{{email}}` vira o e-mail do site) |
| Ícones e capturas | `python3 scripts/importar-imagens.py [app]` (lê das pastas dos apps) |
| Apresentação e tecnologias | `src/pages/index.astro` |

**App saiu na Play:** em `src/data/apps.ts`, troque `status` para `'publicado'`. O botão da loja aparece e o app muda de grupo.

**App novo:** adicione em `src/data/apps.ts` e em `scripts/importar-imagens.py`, rode o script e crie a política em Markdown. Depois inclua a política em `OBRIGATORIOS`, em `scripts/conferir.mjs`.

## Endereços que não podem mudar

Estão gravados nos apps instalados, na Play Console e no AdMob: `/<app>/privacidade/`, `/apps/` e `/app-ads.txt`. O `npm run check` falha se algum sumir.

O site é publicado por `.github/workflows/pages.yml`. No GitHub, Settings → Pages → Source precisa ficar em **GitHub Actions**.

O Desfumaça até a versão 2.4.0 abre `totoin19.github.io/desfumaca-privacy/`. Esse outro repositório só redireciona para `/desfumaca/privacidade/`: não apague. O texto da política se muda só aqui.

## Domínio próprio (quando houver)

A hospedagem continua no GitHub Pages; o domínio só aponta para lá.

1. No DNS do domínio: quatro registros **A** de `@` para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153` (confira na [documentação](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)), e um **CNAME** de `www` para `totoin19.github.io`.
2. No GitHub: Settings → Pages → Custom domain. Depois que o certificado sair, marque **Enforce HTTPS**.
3. Troque `url` em `site.config.mjs` e faça o push.
4. Confira se os endereços antigos de `totoin19.github.io` redirecionam para o domínio novo, inclusive `/desfumaca-privacy/` e `/app-ads.txt`.
5. Atualize o site do desenvolvedor e as políticas na Play Console.

## Foto de perfil

Fica em `src/assets/perfil.jpg` (quadrada, 400 px ou mais). Para trocar, substitua o arquivo. Recorte e remova os metadados antes, porque o repositório é público.

## `legado/`

A versão anterior, em HTML puro, e os arquivos para hospedar em servidor próprio com Apache (`legado/deploy/`), guardados só como referência. Não é publicada e pode ser apagada.
