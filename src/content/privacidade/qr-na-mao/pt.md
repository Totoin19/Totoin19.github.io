---
titulo: "Política de Privacidade"
atualizada: "Última atualização: 20 de dezembro de 2026"
resumo: "Em resumo: o QR na Mão lê e cria códigos no próprio celular, sem cadastro e sem login. O que você lê e cria fica guardado só no seu aparelho. O desenvolvedor não recebe, não vende e não compartilha esses dados. O app é gratuito e mostra anúncios do Google AdMob, que trata alguns dados técnicos do aparelho conforme as regras do Google."
---

Esta política explica como o aplicativo **QR na Mão: Leitor e Gerador** trata as informações de quem o utiliza. O QR na Mão lê QR Codes e códigos de barras e mostra o conteúdo antes de abrir qualquer coisa: Pix com recebedor e valor, boleto com vencimento, links com aviso de golpe, Wi-Fi, contatos e mais. Também cria QR Codes de link, Pix, Wi-Fi, WhatsApp, contato, texto, e-mail e telefone. O app é gratuito e mantido por anúncios.

## 1. Informações que o app guarda

O app guarda apenas o que você mesmo lê ou cria:

- o histórico de códigos: o texto de cada código, o tipo (Pix, boleto, link…), um resumo, de onde veio (câmera, foto, área de transferência ou criado no app), a data e, se você quiser, um nome e a marcação de favorito;
- se você ligar **“Lembrar chave, nome e cidade”** ao criar um Pix, a sua chave Pix, o nome e a cidade, para preencher da próxima vez;
- algumas preferências, como vibrar ao ler e a data do último arquivo de backup.

O app **não pede** nome, e-mail, telefone, localização nem qualquer outro dado pessoal. Não há cadastro nem login.

## 2. Onde os dados ficam

Todas essas informações são armazenadas **somente no seu dispositivo**. O QR na Mão não possui servidores e não envia o seu histórico, as suas chaves Pix nem os códigos que você lê ou cria ao desenvolvedor ou a terceiros.

Se o backup do Android estiver ativado no seu aparelho, o próprio sistema pode incluir os dados do app no backup da sua conta Google, conforme as configurações do dispositivo. Esse backup é controlado por você e pelo Google; o desenvolvedor não tem acesso a ele.

A opção **“Salvar meu histórico”** gera um arquivo com os seus dados. Esse arquivo só sai do celular quando você escolhe para onde enviá-lo (por exemplo, Google Drive, e-mail ou WhatsApp). A partir daí, ele fica sob a guarda do serviço que você escolheu. Em **“Restaurar de um arquivo”**, você escolhe o arquivo pelo seletor do Android, e o app lê apenas o arquivo escolhido.

## 3. Câmera, fotos e área de transferência

- **Câmera:** usada só para ler códigos, enquanto a tela de leitura está aberta. A imagem é analisada no próprio celular e **não é gravada nem enviada**. O app não tira fotos nem grava vídeo, e o microfone não é usado.
- **Ler de uma foto:** você escolhe a imagem pelo seletor de fotos do Android. O app só tem acesso à foto escolhida e não pede permissão para ver a sua galeria.
- **Colar:** o app só lê a área de transferência quando você toca em **“Colar”**, para conferir um link, Pix ou boleto que você copiou.
- **Leitor de códigos:** a leitura usa o ML Kit do Google, que roda no próprio celular (pelo Google Play Services). O conteúdo dos códigos e as imagens da câmera ficam no aparelho; o Google pode receber métricas técnicas de uso e desempenho desse componente, conforme as regras dele ([Divulgação de dados do ML Kit](https://developers.google.com/ml-kit/android-data-disclosure)).

## 4. Nada é aberto sozinho

Ler um código só mostra o conteúdo. Abrir um link, copiar um Pix, abrir as configurações de Wi-Fi, salvar um contato, ligar ou escrever uma mensagem acontece **só quando você toca no botão**. Nesses casos, o conteúdo vai para o aplicativo que você escolheu (navegador, app do banco, Contatos, WhatsApp…), que segue a política dele.

Os avisos de link suspeito são calculados no próprio celular, a partir do endereço: o app não consulta nenhum serviço na internet para isso. Um link sem aviso não é garantia de segurança.

## 5. Anúncios (Google AdMob)

Para manter o app gratuito, o QR na Mão exibe anúncios do **Google AdMob**. Para isso, o SDK do Google Mobile Ads, incluído no app, pode coletar e tratar automaticamente:

- o **ID de publicidade** do Android;
- o endereço IP (que pode indicar a região aproximada);
- informações técnicas do aparelho e do app (modelo, sistema, idioma, desempenho e falhas);
- interações com os anúncios (exibições e toques).

Esses dados são usados pelo Google para exibir e medir anúncios, prevenir fraudes e, quando permitido, mostrar anúncios personalizados. **Os códigos que você lê ou cria, suas chaves Pix e o seu histórico nunca são compartilhados com o AdMob.** Os anúncios ficam limitados a conteúdo adequado para o público geral, e as permissões de anúncios por interesse do Android (Privacy Sandbox) foram removidas do app.

Onde os anúncios aparecem:

- **nunca na tela que mostra o que o código tem**, nem entre ler o código e ver o resultado;
- um banner pequeno nas telas **Ler** e **Histórico**;
- um anúncio de tela cheia **ao terminar de criar um QR**, no máximo uma vez a cada três QR criados.

Quando exigido pela legislação da região (por exemplo, na Europa), o app mostra o formulário de consentimento do Google, e em **Ajustes → Privacidade dos anúncios** é possível rever as escolhas. Você também pode redefinir ou excluir o ID de publicidade nas configurações do Android (**Google → Anúncios**). Saiba mais em [Como o Google usa dados de apps parceiros](https://policies.google.com/technologies/partner-sites?hl=pt-BR) e na [Política de Privacidade do Google](https://policies.google.com/privacy?hl=pt-BR).

## 6. Pagamentos, análise de uso e venda de dados

O QR na Mão **não faz pagamentos** nem movimenta dinheiro: ele só mostra os dados de um Pix ou boleto e permite copiar o código para você pagar no app do seu banco. Também não tem compras dentro do app e não usa ferramentas de análise de uso (analytics) além do que os componentes do Google descritos acima fazem. O desenvolvedor não vende, não aluga e não compartilha dados de quem usa o app.

## 7. Permissões

- **Câmera:** para ler os códigos, como descrito acima. Você pode negar; ainda dá para ler de uma foto ou colar um código.
- **Internet e estado da conexão:** usadas para carregar os anúncios e para abrir esta página no navegador. Ler e criar códigos funciona sem internet.
- **ID de publicidade:** usado pelo SDK do Google para os anúncios, como descrito acima.
- **Vibração:** uma vibração curta ao ler um código (pode ser desligada em Ajustes).
- **Manter o aparelho ativo e serviço em primeiro plano:** pedidas pelo SDK de anúncios do Google para tarefas internas curtas. Não são usadas pelo app.

O app não usa microfone, localização, a lista de contatos nem o acesso à galeria de fotos. Para salvar um contato lido, ele abre a tela de novo contato do Android já preenchida, e quem salva é você.

## 8. Exclusão dos dados

Você pode apagar um código do histórico a qualquer momento dentro do app, ou limpar o histórico mantendo os favoritos. Para apagar tudo, use **Ajustes → Apagar tudo**, limpe os dados do app nas configurações do Android ou desinstale o aplicativo. Como não mantemos cópias em servidores, nada permanece com o desenvolvedor. Arquivos de backup que você tenha enviado para outros serviços precisam ser apagados lá. Dados tratados pelo Google para anúncios seguem as políticas e os controles do Google.

## 9. Público

O aplicativo é destinado ao público em geral e não é direcionado a crianças menores de 13 anos.

## 10. Seus direitos (LGPD)

O tratamento segue a Lei Geral de Proteção de Dados (LGPD). Como o desenvolvedor não recebe nem guarda seus dados, não há dado seu com ele para consultar, corrigir ou apagar: tudo isso você faz direto no app, como descrito acima. Para dúvidas, use o contato no fim desta página.

## 11. Alterações nesta política

Esta política pode ser atualizada, por exemplo se o app ganhar novos tipos de código, backup na nuvem ou vídeos opcionais com recompensa. A data da última atualização aparece no topo desta página.

## 12. Contato

Dúvidas sobre privacidade: [{{email}}](mailto:{{email}})
