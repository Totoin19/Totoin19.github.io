// Todos os apps do site. A ordem aqui é a ordem na página inicial.
// Quando um app sair na Play, mude `status` para 'publicado': o botão da loja aparece sozinho.

export interface App {
  slug: string;
  nome: string;
  /** Frase do cartão e do topo da página. */
  frase: string;
  descricao: string;
  status: 'publicado' | 'em-breve';
  /** Pacote na Google Play. O botão só aparece com status 'publicado'. */
  play?: string;
  /** Site próprio do app. */
  site?: string;
  /** Políticas hospedadas fora daqui. Sem isso, usa src/content/privacidade/<slug>. */
  privacidade?: string;
  exclusao?: string;
  termos?: string;
  /** E-mail de suporte, se for diferente do geral. */
  email?: string;
  /** Uma linha sobre onde ficam os dados. */
  dados: string;
  cor: { fundo: string; texto: string; botao: string; botaoTexto: string };
  /** Letra da marca, usada no nome do app: família, peso e ajuste de tamanho (fontes em src/styles/marcas.css). */
  letra: { fonte: string; peso: number; escala?: number };
  recursos: { titulo: string; texto: string }[];
  /** Descrição de cada captura, na ordem de src/assets/apps/<slug>/captura-N.webp */
  capturas: string[];
}

export const apps: App[] = [
  {
    slug: 'desfumaca',
    nome: 'Desfumaça',
    frase: 'Conte seus dias sem cigarro e veja quanto dinheiro já economizou.',
    descricao: 'Você informa a data de início, quantos cigarros fumava por dia e o preço do maço. O app faz as contas. Em português, espanhol, inglês e francês.',
    status: 'publicado',
    play: 'com.desfumaca.app',
    dados: 'Sem cadastro. Seus registros ficam só no seu celular.',
    cor: { fundo: '#D5F2DC', texto: '#0B3D1E', botao: '#15703A', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Nunito Variable', peso: 900 },
    recursos: [
      { titulo: 'Dias sem cigarro', texto: 'Um anel de progresso com metas de 1 semana, 1 mês, 3 meses, 1 ano e além.' },
      { titulo: 'Dinheiro economizado', texto: 'Quanto você deixou de gastar, na sua moeda, atualizado todo dia.' },
      { titulo: 'Conquistas', texto: 'Medalhas pelos dias, pela economia e pela constância, com cartões para compartilhar.' },
      { titulo: 'Histórico sem julgamento', texto: 'Registre os dias em que fumou, inclusive anteriores, e edite quando quiser.' },
    ],
    capturas: ['Início com 33 dias sem cigarro e a economia', 'Lista de conquistas', 'Escolha do cartão para compartilhar', 'Registro de cigarros do dia', 'Histórico de registros'],
  },
  {
    slug: 'meu-dengo',
    nome: 'Meu Dengo',
    frase: 'O app só do casal: beijo pelo widget, dias juntos, bodas e mimos.',
    descricao: 'Para namorados, noivos e casados que querem um jeito simples e carinhoso de ficar pertinho todos os dias, mesmo na correria. Para maiores de 18 anos.',
    status: 'publicado',
    play: 'app.meudengo',
    site: 'https://meudengo.app.br/',
    privacidade: 'https://meudengo.app.br/privacidade',
    termos: 'https://meudengo.app.br/termos',
    exclusao: 'https://meudengo.app.br/excluir-conta',
    email: 'conttatomeudengo@gmail.com',
    dados: 'O que vocês trocam fica só entre vocês dois. A conta pode ser excluída no app ou pelo site.',
    cor: { fundo: '#C6244B', texto: '#FFFFFF', botao: '#FFFFFF', botaoTexto: '#A3153A' },
    letra: { fonte: 'Baloo 2', peso: 700, escala: 1.08 },
    recursos: [
      { titulo: 'Vocês na tela inicial', texto: 'O widget mostra a foto e os dias juntos. Um toque nele manda um beijo na hora.' },
      { titulo: 'Mande um dengo', texto: 'Beijo, abraço, cafuné ou saudade, com notificação e respostas rápidas.' },
      { titulo: 'Pergunta do dia', texto: 'A resposta do seu dengo só aparece depois que você responder.' },
      { titulo: 'Bodas e datas', texto: 'Contador de dias juntos, mêsversários, bodas e contagem regressiva.' },
    ],
    capturas: ['Tela inicial do casal', 'Widget na tela inicial do celular', 'Beijo enviado', 'Atos de amor', 'Pergunta do dia', 'Potinho do amor', 'Resumo da semana a dois'],
  },
  {
    slug: 'sei-mais-que-voce',
    nome: 'Sei Mais Que Você',
    frase: 'Quiz diário de anime: 7 perguntas, 20 segundos cada. Quem sabe mais leva a coroa.',
    descricao: 'Todo dia sai um desafio novo para cada anime, igual para todo mundo. Jogue sem cadastro e mande o link para os amigos tentarem bater o seu placar.',
    status: 'publicado',
    play: 'com.seimaisquevoce.app',
    site: 'https://seimaisquevoce.com.br/',
    privacidade: 'https://seimaisquevoce.com.br/privacidade',
    exclusao: 'https://seimaisquevoce.com.br/excluir-conta',
    email: 'contato@seimaisquevoce.com.br',
    dados: 'Dá para jogar sem cadastro. A conta pode ser excluída pelo site.',
    cor: { fundo: '#170F33', texto: '#FFFFFF', botao: '#FFB020', botaoTexto: '#170F33' },
    letra: { fonte: 'Bricolage Grotesque', peso: 800 },
    recursos: [
      { titulo: 'Um desafio por dia', texto: '7 perguntas por anime, das fáceis às difíceis, com 4 alternativas.' },
      { titulo: 'Desafie os amigos', texto: 'Quem abrir o seu link joga exatamente as mesmas perguntas.' },
      { titulo: 'Ranking do dia', texto: 'Mais acertos primeiro. No empate, ganha quem respondeu mais rápido.' },
      { titulo: 'Gabarito explicado', texto: 'Cada resposta vem com explicação. Achou um erro? Conteste ali mesmo.' },
    ],
    capturas: ['Escolha do anime do dia', 'Resultado com 5 acertos em 7', 'Perfil com a sequência de dias'],
  },
  {
    slug: 'descenda',
    nome: 'Descenda',
    frase: 'A árvore genealógica da sua família, construída junto com ela.',
    descricao: 'Comece por você, avance pelas gerações e convide os parentes para completar. Privado, gratuito e sem anúncios, direto no navegador.',
    status: 'em-breve', // app recusado na Play (21/12); o site funciona. Volta a 'publicado' quando sair na loja.
    site: 'https://descenda.com.br/',
    privacidade: 'https://descenda.com.br/privacidade',
    termos: 'https://descenda.com.br/termos',
    email: 'descenda@gmail.com',
    dados: 'Só vê a árvore quem você convidar. Os dados e a conta podem ser exportados ou excluídos em Minha conta.',
    cor: { fundo: '#EFE7D3', texto: '#1F4038', botao: '#24564A', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Lora', peso: 700 },
    recursos: [
      { titulo: 'A árvore é a tela', texto: 'Adicione pais, filhos e cônjuges a partir da própria visualização.' },
      { titulo: 'Feita em família', texto: 'Convide por link e escolha quem edita e quem só vê.' },
      { titulo: 'Linha da vida', texto: 'Nascimento, estudos, profissão e mudanças de cada pessoa, com fotos.' },
      { titulo: 'Histórico com desfazer', texto: 'Toda alteração fica registrada e pode ser revertida.' },
    ],
    capturas: ['Árvore da família', 'Ficha com a linha da vida', 'Adicionar um parente', 'Compartilhar com a família', 'Histórico de alterações', 'Minhas árvores'],
  },
  {
    slug: 'tabuada-turbo',
    nome: 'Tabuada Turbo',
    frase: 'Aprenda a tabuada jogando: cada tabuada é um planeta para visitar.',
    descricao: 'Missões de 10 contas no espaço, com estrelas, medalhas e foguetes para colecionar. As contas difíceis voltam mais vezes até virarem fáceis.',
    status: 'em-breve',
    play: 'com.tabuadaturbo.app',
    dados: 'Feito para crianças: sem cadastro e sem chat. O progresso fica só no celular.',
    cor: { fundo: '#14123A', texto: '#FFFFFF', botao: '#FFC93C', botaoTexto: '#14123A' },
    letra: { fonte: 'Fredoka', peso: 600, escala: 1.06 },
    recursos: [
      { titulo: 'Quatro modos', texto: 'Treino livre, desafio rápido, contra o relógio e uma missão nova por dia.' },
      { titulo: 'Aprende de verdade', texto: 'As contas que a criança erra voltam mais vezes, e o erro mostra a resposta certa.' },
      { titulo: 'Mapa estelar', texto: 'Mostra quais tabuadas já foram dominadas e quais pedem mais treino.' },
      { titulo: 'Motivo para voltar', texto: 'Estrelas, medalhas, dias seguidos e 11 foguetes comprados com as moedas do jogo.' },
    ],
    capturas: ['Tela inicial', 'Uma conta acertada', 'Missão cumprida', 'Escolha dos planetas', 'Mapa estelar', 'Hangar de foguetes', 'Medalhas'],
  },
  {
    slug: 'carrinho-certo',
    nome: 'Carrinho Certo',
    frase: 'Lista de compras que soma o carrinho enquanto você compra.',
    descricao: 'Marque o que pegou e veja na hora quanto já gastou, quanto falta e se vai passar do orçamento. O app lembra o último preço de cada produto.',
    status: 'em-breve',
    play: 'com.carrinhocerto.app',
    dados: 'Sem cadastro. Suas listas e preços ficam só no seu celular.',
    cor: { fundo: '#2F5DA8', texto: '#FFFFFF', botao: '#FFE873', botaoTexto: '#2F3A4A' },
    letra: { fonte: 'Caveat', peso: 700, escala: 1.3 },
    recursos: [
      { titulo: 'Total na hora', texto: 'Tocou no item, ele é riscado e o valor entra no carrinho. O orçamento avisa antes de passar.' },
      { titulo: 'Memória de preço', texto: 'Cada produto guarda o último preço pago e mostra se subiu ou baixou.' },
      { titulo: 'Cola do WhatsApp', texto: 'Copie a lista que mandaram e cole: o app separa os itens, as quantidades e as seções.' },
      { titulo: 'Gasto do mês', texto: 'Cada compra finalizada vai para o histórico, com o que mais pesou no bolso.' },
    ],
    capturas: ['Lista aberta no mercado, com o total do carrinho', 'Último preço pago de um produto', 'Lista colada do WhatsApp', 'Finalizar compra', 'Histórico do mês', 'Minhas listas'],
  },
  {
    slug: 'qr-na-mao',
    nome: 'QR na Mão',
    frase: 'Leitor de QR Code que mostra o Pix, o boleto e o link antes de abrir.',
    descricao: 'Aponte a câmera e veja o que o código tem: quem recebe o Pix, o vencimento do boleto, o site de verdade por trás do link. Também cria QR de Pix, Wi-Fi, WhatsApp e mais.',
    status: 'em-breve',
    play: 'com.qrnamao.app',
    dados: 'Sem cadastro. O que você lê e cria fica só no seu celular.',
    cor: { fundo: '#0D1117', texto: '#E9EEF5', botao: '#39E5A8', botaoTexto: '#0D1117' },
    letra: { fonte: 'Space Grotesk', peso: 700 },
    recursos: [
      { titulo: 'Pix conferido', texto: 'Valor, quem recebe e a chave antes de copiar. Avisa se o código foi alterado.' },
      { titulo: 'Alerta de golpe', texto: 'Mostra o site de verdade e avisa sobre links encurtados, falsos e suspeitos.' },
      { titulo: 'Boleto e contas', texto: 'Valor, banco, vencimento e a linha digitável pronta para copiar.' },
      { titulo: 'Crie seu QR', texto: 'Pix para receber, Wi-Fi para visitas, WhatsApp, cartão de visita e mais.' },
    ],
    capturas: ['Pix lido, com valor e recebedor', 'Alerta de link falso', 'Leitor apontado para um QR', 'Boleto com vencimento e linha digitável', 'QR de Pix criado no app', 'Senha do Wi-Fi', 'Histórico por dia'],
  },
  {
    slug: 'imperio-da-oficina',
    nome: 'Império da Oficina',
    frase: 'Jogo de oficina de motos: conserte, contrate ajudantes e cresça até virar um império.',
    descricao: 'Receba os clientes, leve cada moto à bancada e conserte. Abra bancadas, contrate o Zé, a Nina e a Dona Cida, e veja a oficina render até com o jogo fechado.',
    status: 'em-breve',
    play: 'com.imperiodaoficina.app',
    dados: 'Sem cadastro e sem login. O seu progresso fica só no celular.',
    cor: { fundo: '#1B2433', texto: '#FFFFFF', botao: '#FFC53D', botaoTexto: '#1B2433' },
    letra: { fonte: 'Baloo 2', peso: 700, escala: 1.08 },
    recursos: [
      { titulo: 'Oficina viva', texto: 'Clientes com a paciência na fila, motos na bancada e um toque para consertar.' },
      { titulo: 'Equipe que cresce', texto: 'Ajudantes nas bancadas e uma recepcionista que cuida da fila por você.' },
      { titulo: 'Rende fechado', texto: 'Os ajudantes seguem trabalhando, e o lucro espera você voltar.' },
      { titulo: 'Do bairro ao império', texto: 'Missões do dia, 17 conquistas, cenários novos a cada nível e oficinas novas.' },
    ],
    capturas: ['Oficina com motos nas bancadas', 'Melhorias da oficina', 'Nível, conquistas e venda da oficina', 'Lucro de quando o jogo estava fechado', 'Prêmio dos dias seguidos'],
  },
  {
    slug: 'sorteia-ai',
    nome: 'Sorteia Aí',
    frase: 'Sorteio para a turma: times equilibrados, amigo secreto com código, nomes, números e dado.',
    descricao: 'Dê estrelas aos jogadores e saia com times de força parecida. No amigo secreto, cada um recebe a sua mensagem com um código, e nem quem organiza fica sabendo quem tirou quem. Funciona sem internet.',
    status: 'em-breve',
    play: 'com.sorteiaai.app',
    dados: 'Sem cadastro. Suas listas e o histórico ficam só no seu celular.',
    cor: { fundo: '#F5F1FF', texto: '#1E1840', botao: '#5B3DF5', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Bricolage Grotesque', peso: 800, escala: 1 },
    recursos: [
      { titulo: 'Times equilibrados', texto: 'Estrelas de 1 a 5, um goleiro por time e quem fica junto ou separado.' },
      { titulo: 'Amigo secreto com código', texto: 'Cada um recebe a sua mensagem e descobre no app quem tirou. Ninguém tira a si mesmo.' },
      { titulo: 'Sorteio de tudo', texto: 'Nomes, números, ordem, grupos, cara ou coroa, sim ou não e dados.' },
      { titulo: 'Manda para o grupo', texto: 'Todo resultado vira um cartão em imagem. Listas salvas para a próxima vez.' },
    ],
    capturas: ['Times sorteados com a força de cada um', 'Amigo secreto com as mensagens enviadas', 'Código revelando quem você tirou', 'Cartão do resultado para compartilhar', 'Três nomes sorteados', 'Tela inicial com os modos e as listas', 'Jogadores com estrelas e goleiros'],
  },
  {
    slug: 'doce-da-roca',
    nome: 'Doce da Roça',
    frase: 'Jogo de combinar 3 com goiaba, caju, pequi, pamonha e jabuticaba, da fazenda à festa junina.',
    descricao: 'Troque as peças vizinhas e junte 3 ou mais iguais. São 30 fases em três mundos, com metas, caixotes para quebrar, peças especiais e estrelas para buscar. Funciona sem internet.',
    status: 'em-breve',
    play: 'com.docedaroca.app',
    dados: 'Sem cadastro. Suas fases, estrelas e moedas ficam só no seu celular.',
    cor: { fundo: '#FFF3DC', texto: '#3B2416', botao: '#F28C28', botaoTexto: '#3B2416' },
    letra: { fonte: 'Baloo 2', peso: 700, escala: 1.08 },
    recursos: [
      { titulo: 'Sabor de roça', texto: 'Goiaba, caju, pequi, pamonha, jabuticaba e a garrafinha de leite no tabuleiro.' },
      { titulo: 'Três mundos', texto: '30 fases pela fazenda, pela feira e pelo arraial da festa junina.' },
      { titulo: 'Peças especiais', texto: 'Listradas, bombas e a panela de doce, que limpa todas as peças de um tipo.' },
      { titulo: 'Sem pressa', texto: 'Joga sem internet e sem cadastro. Nunca aparece anúncio no meio da partida.' },
    ],
    capturas: ['Tabuleiro com peças listradas', 'Mapa da fazenda com as fases', 'Fase com tabuleiro em outro formato', 'Fase concluída com 3 estrelas', 'Mapa da feira', 'Mapa da festa junina'],
  },
  {
    slug: 'truco-certo',
    nome: 'Truco Certo',
    frase: 'Placar de truco paulista, mineiro e gaúcho para deixar no meio da mesa.',
    descricao: 'Números enormes, o valor da mão no meio e um toque no time que ganhou. Mão de onze, tentos do gaúcho, quedas, revanche e histórico sempre grátis.',
    status: 'em-breve',
    play: 'com.trucocerto.app',
    dados: 'Sem cadastro. As partidas ficam só no seu celular.',
    cor: { fundo: '#0B4A2E', texto: '#FBF3DC', botao: '#E9C46A', botaoTexto: '#1B1B1B' },
    letra: { fonte: 'Bebas Neue', peso: 400, escala: 1.2 },
    recursos: [
      { titulo: 'Um toque marca', texto: 'Escolha o valor da mão e toque no time que ganhou. Errou? Um toque desfaz.' },
      { titulo: 'Três jeitos de jogar', texto: 'Paulista, mineiro e gaúcho, com mão de onze, mão de ferro, envido e flor.' },
      { titulo: 'Placar virado', texto: 'Com o celular no meio da mesa, o time da frente lê o próprio placar.' },
      { titulo: 'Quedas e histórico', texto: 'Quem ganhou mais na noite, revanche com um toque e todas as partidas guardadas.' },
    ],
    capturas: ['Placar no meio da partida', 'Aviso da mão de onze', 'Vitória com as quedas', 'Placar virado para o outro lado', 'Truco gaúcho com os tentos', 'Nova partida com nomes e cores', 'Série com as partidas da noite'],
  },
  {
    slug: 'volei-certo',
    nome: 'Vôlei Certo',
    frase: 'Placar de vôlei de praia e de quadra para deixar na beira da quadra.',
    descricao: 'A quadra vista de cima, com números enormes e um toque na dupla que fez o ponto. Saque, sets, aviso de troca de lado, revanche e histórico sempre grátis.',
    status: 'em-breve',
    play: 'com.voleicerto.app',
    dados: 'Sem cadastro. As partidas ficam só no seu celular.',
    cor: { fundo: '#F2E4C4', texto: '#2A1F14', botao: '#0D6E74', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Bebas Neue', peso: 400, escala: 1.2 },
    recursos: [
      { titulo: 'Um toque marca', texto: 'Toque na metade da quadra de quem fez o ponto. O saque e os sets o app acompanha sozinho.' },
      { titulo: 'Praia ou quadra', texto: 'Sets até 21 ou 25, tie-break até 15 e melhor de 3 ou 5, sempre com 2 de diferença.' },
      { titulo: 'Troca de lado', texto: 'Aviso a cada 7 pontos na praia; um toque no aviso troca as duplas de lado no placar.' },
      { titulo: 'Em pé ou deitado', texto: 'Gire o celular e a quadra vira de lado. Um botão trava o placar como você preferir.' },
    ],
    capturas: ['Placar no meio do set', 'Aviso de trocar de lado', 'Placar com o celular deitado', 'Modo quadra, melhor de 5', 'Vitória com os sets', 'Nova partida com duplas e cores', 'Histórico das partidas'],
  },
  {
    slug: 'terco-contemplado',
    nome: 'Terço Contemplado',
    frase: 'Reze o Santo Terço guiado e aprenda a contemplar cada mistério.',
    descricao: 'Do sinal da cruz à Salve-Rainha, uma oração de cada vez, com uma cena do Evangelho para meditar em cada Ave-Maria.',
    status: 'em-breve',
    play: 'com.tercocontemplado.app',
    dados: 'Sem cadastro e sem internet. Suas intenções ficam só no seu celular.',
    cor: { fundo: '#12296B', texto: '#FFFFFF', botao: '#E8C979', botaoTexto: '#13224A' },
    letra: { fonte: 'Grenze Gotisch', peso: 600, escala: 1.18 },
    recursos: [
      { titulo: 'Três jeitos de rezar', texto: 'Aprendendo, acompanhando no seu terço de verdade ou só com as orações.' },
      { titulo: 'Os 20 mistérios', texto: 'Passagem bíblica, resumo, fruto do mistério e dez cenas para cada um.' },
      { titulo: 'O porquê de cada oração', texto: 'Uma explicação curta, do Creio à Ladainha de Nossa Senhora.' },
      { titulo: 'Para rezar em paz', texto: 'Continua de onde parou, com letra ajustável e modo noturno.' },
    ],
    capturas: ['O terço de hoje', 'Escolha de como rezar', 'Uma Ave-Maria por vez', 'Mistério anunciado', 'Acompanhando no próprio terço', 'Cenas do Evangelho para cada Ave-Maria', 'Explicação da oração no modo noturno'],
  },
  {
    slug: 'minha-garagem',
    nome: 'Minha Garagem',
    frase: 'Troca de óleo, revisões e gastos do carro, moto ou bike, com aviso na hora certa.',
    descricao: 'Você registra o que foi feito e o app calcula quando cada serviço vence, pelo km e pela data.',
    status: 'em-breve',
    play: 'app.minhagaragem',
    dados: 'Sem cadastro. Seus veículos e manutenções ficam só no seu celular.',
    cor: { fundo: '#1B1D22', texto: '#FFFFFF', botao: '#F5A623', botaoTexto: '#1B1D22' },
    letra: { fonte: 'Space Grotesk', peso: 700 },
    recursos: [
      { titulo: 'Lembretes por km e por tempo', texto: 'Intervalos sugeridos para carro, moto e bike, que você ajusta.' },
      { titulo: 'Nota fiscal à mão', texto: 'Anexe a foto da nota em cada manutenção.' },
      { titulo: 'Quanto custa', texto: 'Gastos dos últimos 6 meses, por tipo de serviço e por km rodado.' },
      { titulo: 'Histórico completo', texto: 'Uma linha do tempo por veículo, útil também na hora de vender.' },
    ],
    capturas: ['Veículos na garagem', 'O que vence em cada veículo', 'Lembretes de manutenção', 'Gastos por período'],
  },
  {
    slug: 'au-miau',
    nome: 'Au Miau',
    frase: 'Vacina, remédio e peso do cão, gato, hamster e jabuti, com aviso na hora certa.',
    descricao: 'A carteira de cuidados do seu pet no celular: o app sugere as próximas datas e avisa antes de cada uma.',
    status: 'em-breve',
    play: 'br.com.aumiau.app',
    dados: 'Sem cadastro. Os dados dos seus pets ficam só no seu celular, com backup em arquivo.',
    cor: { fundo: '#A3EAD5', texto: '#12332B', botao: '#0F6B57', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Fredoka', peso: 600, escala: 1.06 },
    recursos: [
      { titulo: 'Carteira de vacinas', texto: 'O app sugere a dose e a data da próxima. Você ajusta como o veterinário indicar.' },
      { titulo: 'Remédio na hora', texto: 'De 8 em 8 horas, diário, semanal ou mensal, com aviso em cada dose.' },
      { titulo: 'Agenda de todos os pets', texto: 'Vermífugo, banho, retorno e aniversário numa lista só.' },
      { titulo: 'Peso com gráfico', texto: 'Em quilos ou em gramas, para acompanhar também os pequenos.' },
    ],
    capturas: ['Cuidados do pet na tela inicial', 'Ficha completa do pet', 'Agenda dos próximos cuidados', 'Cadastro de um novo pet'],
  },
  {
    slug: 'eu-consigo',
    nome: 'Eu Consigo!',
    frase: 'Metas do dia, sonhos e humor no seu ritmo. Sem cobrança, com recomeço.',
    descricao: 'Um lugar para cuidar de você, um passo de cada vez, com modo leve para os dias difíceis. É um apoio para o dia a dia e não substitui acompanhamento profissional.',
    status: 'em-breve',
    play: 'com.euconsigo.app',
    dados: 'Sem cadastro. Humor e anotações nunca saem do celular sem uma ação sua.',
    cor: { fundo: '#1C6E33', texto: '#FFFFFF', botao: '#D3F2A5', botaoTexto: '#12421F' },
    letra: { fonte: 'Quicksand', peso: 700, escala: 1.04 },
    recursos: [
      { titulo: 'Metas do seu tamanho', texto: 'Marcar, somar quantidade, somar tempo ou evitar algo, nos dias que você escolher.' },
      { titulo: 'Modo leve', texto: 'Num dia pesado, o mínimo vira a meta, e cumprir o mínimo conta na sequência.' },
      { titulo: 'Sonhos viram passos', texto: 'Coloque valor e prazo e veja quanto guardar por mês e por dia.' },
      { titulo: 'Pote de vitórias', texto: 'Guarde o que você conseguiu, até as coisas pequenas, e releia quando precisar.' },
    ],
    capturas: ['Metas de hoje', 'Um sonho com valor e prazo', 'Pote de vitórias', 'Criar uma meta', 'Lista de metas'],
  },
  {
    slug: 'afinadinho',
    nome: 'Afinadinho',
    frase: 'Afinador de violão, guitarra e baixo, com passo a passo para quem está começando.',
    descricao: 'Toque a corda e veja na hora se precisa apertar ou soltar. O app reconhece a corda sozinho, mostra qual afinar agora e marca as prontas em verde.',
    status: 'em-breve',
    play: 'com.afinadinho.app',
    dados: 'Sem cadastro. O som é analisado só no celular e nunca é gravado.',
    cor: { fundo: '#0F1418', texto: '#F2F5F7', botao: '#4ADE80', botaoTexto: '#0B1410' },
    letra: { fonte: 'Space Grotesk', peso: 700 },
    recursos: [
      { titulo: 'Aperte ou solte', texto: 'Sem termos difíceis: o ponteiro fica verde quando a corda está afinada.' },
      { titulo: 'Passo a passo', texto: 'Da 6ª à 1ª corda, com as cordas desenhadas da mais grossa à mais fina.' },
      { titulo: 'Violão, guitarra e baixo', texto: 'Afinações Padrão, Drop D e Meio tom abaixo, e o modo Cromático para qualquer nota.' },
      { titulo: 'Microfone só no celular', texto: 'O som nunca é gravado nem enviado, e o microfone só liga com o afinador aberto.' },
    ],
    capturas: ['Todas as cordas afinadas', 'Aperte a corda: a 6ª está grave', 'Corda afinada fica verde', 'Solte a corda: a 5ª está aguda', 'Modo Cromático', 'Ajustes'],
  },
  {
    slug: 'pe-na-estrada',
    nome: 'Pé na Estrada',
    frase: 'Gastos, abastecimentos e consumo da sua viagem de moto, tudo offline.',
    descricao: 'Anote a viagem do começo ao fim: abastecimentos, pedágio, comida e pousada. No fim, o app mostra quanto custou, quantos km você rodou e quanto a moto fez por litro.',
    status: 'em-breve',
    play: 'com.penaestrada.app',
    dados: 'Sem cadastro e sem localização. As viagens ficam só no celular.',
    cor: { fundo: '#FFF1E6', texto: '#2B1D14', botao: '#FF6B2C', botaoTexto: '#2B1D14' },
    letra: { fonte: 'Baloo 2', peso: 700 },
    recursos: [
      { titulo: 'Abastecimento sem conta', texto: 'Digite dois dos três (litros, valor ou preço) e o app calcula o resto, até o consumo do trecho.' },
      { titulo: 'Gastos em dois toques', texto: 'Pedágio, comida, pousada, oficina e passeios, com orçamento e divisão por pessoa.' },
      { titulo: 'Resumo e cartão', texto: 'Total, custo por km e por dia, e um cartão da viagem pro Stories ou pro Feed.' },
      { titulo: 'Funciona no meio do nada', texto: 'Sem internet, sem cadastro e sem localização. Backup grátis quando você quiser.' },
    ],
    capturas: ['Início com a viagem rolando', 'Abastecimento com o preço calculado', 'Quanto já foi na viagem', 'Anotar um gasto', 'Resumo da viagem', 'Cartão da viagem', 'Histórico de viagens'],
  },
  {
    slug: 'que-quer-dizer',
    nome: 'Que Quer Dizer?',
    frase: 'Travou numa palavra do livro? Seleciona e entende na hora, sem internet.',
    descricao: 'Um dicionário rápido para quem está lendo. Escreva, cole ou selecione a palavra no livro, e a explicação aparece por cima da página, do jeito que um amigo explicaria.',
    status: 'em-breve',
    play: 'com.quequerdizer.app',
    dados: 'Sem cadastro e sem internet. O que você procura fica só no celular.',
    cor: { fundo: '#F7F0E3', texto: '#2A2118', botao: '#B4472F', botaoTexto: '#FFF8EC' },
    letra: { fonte: 'Fraunces', peso: 700 },
    recursos: [
      { titulo: 'Direto do livro', texto: 'Selecione a palavra no navegador, no PDF ou no leitor de e-book e toque em Que Quer Dizer? no menu.' },
      { titulo: 'Acha do jeito que vier', texto: 'Sem acento, com erro de digitação ("excessão"), no plural ou com o verbo conjugado.' },
      { titulo: 'Explicação que dá pra entender', texto: 'O sentido principal em destaque, como se fala, exemplo, palavras pra trocar e o contrário.' },
      { titulo: 'Offline e privado', texto: 'Mais de 85 mil palavras do Wikcionário dentro do app. Tema escuro e letra grande.' },
    ],
    capturas: ['Significado por cima do livro', 'Busca com a palavra do dia', 'Verbo conjugado explicado', 'Erro de digitação corrigido', 'Resultado no tema escuro', 'Palavras guardadas'],
  },
  {
    slug: 'corpo-solto',
    nome: 'Corpo Solto',
    frase: 'Alongamento guiado de 3 a 10 minutos: o app mostra, fala e conta o tempo.',
    descricao: 'Sessões curtinhas para cada momento do dia, como acordar, a pausa no trabalho e antes de dormir. Cada alongamento tem desenho, explicação e uma voz guiando, sem cadastro e sem internet.',
    status: 'em-breve',
    play: 'com.corposolto.app',
    dados: 'Sem cadastro. Suas sessões ficam só no celular.',
    cor: { fundo: '#F4EFE6', texto: '#24302C', botao: '#3F6E58', botaoTexto: '#FFFCF6' },
    letra: { fonte: 'Fredoka', peso: 700 },
    recursos: [
      { titulo: 'Alongamento guiado', texto: 'Desenho, explicação e voz em português. Um plim avisa a hora de trocar, e um lado vira o outro com o desenho espelhado.' },
      { titulo: 'Pra cada momento', texto: 'Sessões de 3 a 10 minutos e 24 alongamentos, na cadeira, de pé ou no tapete.' },
      { titulo: 'Hábito sem cobrança', texto: 'Meta da semana, calendário do mês, conquistas, lembrete e um cartão do mês pra compartilhar.' },
      { titulo: 'Premium de uma vez', texto: 'Mais 8 sessões, monte a sua e sem anúncios. Compra única, sem assinatura.' },
    ],
    capturas: ['Sessão guiada', 'Início com a sessão de hoje', 'Um lado, depois o outro', 'Sessões e alongamentos', 'Como fazer cada alongamento', 'Cartão do mês', 'Premium'],
  },
  {
    slug: 'botei-na-mala',
    nome: 'Botei na Mala',
    frase: 'A lista de viagem que já vem pronta: escolha a viagem e os dias, e marque o que já guardou.',
    descricao: 'Praia, roça, trabalho, fim de semana, criança e bebê ou moto. A lista vem com a quantidade de roupa certa para os dias, você marca o que já foi para a mala e manda para quem vai junto. Funciona sem internet.',
    status: 'em-breve',
    play: 'com.boteinamala.app',
    dados: 'Sem cadastro. Suas malas ficam só no seu celular.',
    cor: { fundo: '#F3F7F4', texto: '#13312C', botao: '#D8452B', botaoTexto: '#FFFFFF' },
    letra: { fonte: 'Rubik', peso: 800 },
    recursos: [
      { titulo: 'A lista vem pronta', texto: 'Seis tipos de viagem, com uns 30 itens em roupas, higiene, documentos, eletrônicos, remédios e extras.' },
      { titulo: 'Quantidade pelos dias', texto: '5 dias, 5 camisetas. Mudou os dias, a lista acompanha, e a conta para em 10 dias porque dá para lavar roupa.' },
      { titulo: 'Marque o que guardou', texto: 'Toque e o item vai para a mala. Coloque a data e veja quantos dias faltam para viajar.' },
      { titulo: 'Manda para quem vai junto', texto: 'A mala vira imagem ou texto, inteira ou só o que falta. Use uma mala como base para a próxima.' },
    ],
    capturas: ['Mala aberta com os itens marcados', 'Nova mala: tipo de viagem, dias e data', 'Imagem com o que falta guardar', 'Suas malas com a contagem até a viagem', 'Mala pronta', 'Novo item com quantidade e categoria'],
  },
];

export const linkPlay = (app: App) =>
  app.status === 'publicado' && app.play ? `https://play.google.com/store/apps/details?id=${app.play}` : undefined;

/** Variáveis CSS para escrever o nome do app com a letra da marca. */
const estiloLetra = ({ letra }: App) =>
  `--letra:'${letra.fonte}';--letra-peso:${letra.peso};--letra-escala:${letra.escala ?? 1}`;

/** Cores e letra do app como variáveis CSS. */
export const estiloApp = (app: App) =>
  `--fundo:${app.cor.fundo};--cor:${app.cor.texto};--botao:${app.cor.botao};--botao-texto:${app.cor.botaoTexto};${estiloLetra(app)}`;

export const linkPrivacidade = (app: App) => app.privacidade ?? `/${app.slug}/privacidade/`;

const imagens = import.meta.glob<{ default: ImageMetadata }>('../assets/apps/**/*.{webp,jpg}', { eager: true });

export function imagem(slug: string, arquivo: string): ImageMetadata {
  const achada = imagens[`../assets/apps/${slug}/${arquivo}`];
  if (!achada) throw new Error(`Falta a imagem ${slug}/${arquivo} (rode scripts/importar-imagens.py)`);
  return achada.default;
}
