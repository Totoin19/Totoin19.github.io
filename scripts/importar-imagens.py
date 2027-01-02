#!/usr/bin/env python3
"""Importa ícones, capturas e capas das pastas dos apps (projetos vizinhos) para src/assets/apps.

Uso: python3 scripts/importar-imagens.py [slug ...]     (sem slug, importa todos; precisa de Pillow)

`tela` é a captura usada nos cartões e no topo da página do app: (arquivo, recorte). O recorte
(esquerda, topo, direita, base) tira só a tela de dentro das imagens que já têm moldura e título.
"""
import sys
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parents[1]
PROJETOS = RAIZ.parent
DESTINO = RAIZ / 'src/assets/apps'

APPS = {
    'desfumaca': dict(
        pasta='desfumaca/store-assets', icone='../resources/icon.png', capa='v3/pt-BR/grafico-de-recursos.png',
        tela=('v3/pt-BR/01-inicio.png', None),
        capturas=[f'v3/pt-BR/{n}.png' for n in ('01-inicio', '02-conquistas', '04-cartao', '05-registro', '06-historico')]),
    'meu-dengo': dict(
        pasta='meu-dengo/meu-dengo-front/store-assets', icone='icon-512.png', capa='feature-graphic-1024x500.png',
        tela=('screenshots/001.png', (167, 383, 911, 1856)),
        capturas=[f'screenshots/00{n}.png' for n in range(1, 8)]),
    'sei-mais-que-voce': dict(
        pasta='sei-mais-que-voce/sei-mais-que-voce-front/assets/store', icone='icone-512.png', capa='destaque-1024x500.png',
        tela=('prints/02-home.png', (174, 452, 906, 1834)),
        # 01-jogo fica de fora: o título ainda diz "15 segundos" e o jogo usa 20.
        capturas=['prints/02-home.png', 'prints/03-resultado.png', 'prints/04-perfil.png']),
    'descenda': dict(
        pasta='descenda/play-store', icone='icone-512.png', capa='imagem-destaque-1024x500.png',
        tela=('1-arvore.png', None),
        capturas=[f'{n}.png' for n in ('1-arvore', '2-ficha-da-pessoa', '3-adicionar-parente', '4-compartilhar', '5-historico', '6-minhas-arvores')]),
    'tabuada-turbo': dict(
        pasta='tabuada-turbo/loja', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/inicio.png', (0, 90, 1080, 2210)),
        capturas=[f'play/{n}.png' for n in ('01-inicio', '02-jogo-acerto', '03-resultado', '04-modos', '05-progresso', '06-hangar', '07-medalhas')]),
    'carrinho-certo': dict(
        pasta='carrinho-certo/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/lista.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-lista', '02-item', '03-colar', '04-finalizar', '05-historico', '06-inicio')]),
    'qr-na-mao': dict(
        pasta='qr-na-mao/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/pix.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-pix', '02-link', '03-ler', '04-boleto', '05-criar', '06-wifi', '07-historico')]),
    'imperio-da-oficina': dict(
        pasta='imperio-da-oficina/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/oficina.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-oficina', '02-melhorias', '03-imperio', '04-volta', '05-dias')]),
    'sorteia-ai': dict(
        pasta='sorteia-ai/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/times.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-times', '02-amigo-enviar', '03-amigo-revelar', '04-cartao', '05-nomes', '06-inicio', '07-jogadores')]),
    'doce-da-roca': dict(
        pasta='doce-da-roca/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/jogo.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-jogo', '02-mapa', '03-formato', '04-vitoria', '05-mapa-feira', '06-mapa-junina')]),
    'truco-certo': dict(
        pasta='truco-certo/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        tela=('capturas/placar.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-placar', '02-onze', '03-vitoria', '04-virado', '05-gaucho', '06-nova', '07-historico')]),
    'terco-contemplado': dict(
        pasta='terco-contemplado/store-assets', icone='icone-play-512.png', capa='grafico-de-recursos.png',
        tela=('screenshots/01.png', (203, 390, 877, 1807)),
        capturas=[f'screenshots/0{n}.png' for n in range(1, 8)]),
    'minha-garagem': dict(
        pasta='rodagem/play-store', icone='icone-512.png', capa='imagem-destaque-1024x500.png',
        tela=('screenshots/01.png', (193, 378, 887, 1834)),
        capturas=[f'screenshots/0{n}.png' for n in range(1, 5)]),
    'au-miau': dict(
        pasta='aumiau/play-store', icone='icone-512.png', capa='imagem-destaque-1024x500.png',
        tela=('screenshots/01.png', (193, 380, 887, 1768)),
        capturas=[f'screenshots/0{n}.png' for n in range(1, 5)]),
    'eu-consigo': dict(
        pasta='euconsigo/play-store', icone='icone-512.png', capa='imagem-destaque-1024x500.png',
        tela=('screenshots/01.png', None),
        capturas=[f'screenshots/0{n}.png' for n in range(1, 6)]),
    'afinadinho': dict(
        pasta='afinadinho/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        # sem a barra de status e sem os banners de anúncio de teste
        tela=('capturas/pronto.png', (0, 250, 1080, 2050)),
        capturas=[f'play/{n}.png' for n in ('01-pronto', '02-aperte', '03-afinado', '04-solte', '05-cromatico', '06-ajustes')]),
    'pe-na-estrada': dict(
        pasta='pe-na-estrada/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        # sem a barra de status e sem o banner de anúncio de teste
        tela=('capturas/inicio.png', (0, 90, 1080, 2080)),
        capturas=[f'play/{n}.png' for n in ('01-inicio', '02-abastecer', '03-ativa', '04-gasto', '05-resumo', '06-cartao', '07-historico')]),
    'que-quer-dizer': dict(
        pasta='que-quer-dizer/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        # sem a barra de status e sem os banners de anúncio de teste
        tela=('capturas/inicio.png', (0, 215, 1080, 2082)),
        capturas=[f'play/{n}.png' for n in ('01-janela', '02-inicio', '03-conjugado', '04-quase', '05-escuro', '06-palavras')]),
    'corpo-solto': dict(
        pasta='corpo-solto/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        # a sessão rolando, sem as barras do sistema (essa tela não tem anúncio)
        tela=('capturas/tocar.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-tocar', '02-inicio', '03-lado', '04-sessoes', '05-alongamento', '06-cartao', '07-premium')]),
    'botei-na-mala': dict(
        pasta='botei-na-mala/store-assets', icone='play/icone-512.png', capa='play/destaque.png',
        # a mala aberta, sem as barras do sistema (essa tela não tem anúncio)
        tela=('capturas/aberta.png', (0, 90, 1080, 2214)),
        capturas=[f'play/{n}.png' for n in ('01-aberta', '02-nova', '03-cartao', '04-inicio', '05-pronta', '06-item')]),
}


def salvar(img, destino, largura, modo='RGB', **opcoes):
    if img.width > largura:
        img = img.resize((largura, round(img.height * largura / img.width)), Image.LANCZOS)
    destino.parent.mkdir(parents=True, exist_ok=True)
    img.convert(modo).save(destino, **opcoes)


for slug in sys.argv[1:] or APPS:
    app = APPS[slug]
    origem, saida = PROJETOS / app['pasta'], DESTINO / slug
    abrir = lambda nome: Image.open(origem / nome)
    salvar(abrir(app['icone']), saida / 'icone.webp', 256, 'RGBA', quality=90)
    salvar(abrir(app['capa']), saida / 'capa.jpg', 1024, quality=85)
    arquivo, recorte = app['tela']
    tela = abrir(arquivo)
    salvar(tela.crop(recorte) if recorte else tela, saida / 'tela.webp', 720, quality=84)
    for i, nome in enumerate(app['capturas'], 1):
        salvar(abrir(nome), saida / f'captura-{i}.webp', 720, quality=82)
    print(slug, 'ok')
