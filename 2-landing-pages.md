# Popsulo: quatro landing pages para anúncios

Não publique. Não altere as páginas que já existem.

Quem chega aqui clicou em um anúncio no celular. A página fala de uma festa só, para os pais, e leva a uma ação só: chamar no WhatsApp.

## 1. Endereços

- `/lp/1-aninho`
- `/lp/super-heroi`
- `/lp/princesa`
- `/en/lp/kids-birthday`

Um componente único com um arquivo de configuração por página. `noindex, follow`, fora do sitemap, cada uma com título, descrição e imagem de compartilhamento próprios da marca.

## 2. Estrutura, nesta ordem

1. **Topo:** só `logo-roxo`, sem link. Sem menu, sem seletor de festas, sem troca de idioma, sem régua do tempo.
2. **Primeira tela:** título, frase de apoio, botão, a linha "R$ 59,90 por festa, pagamento único. Sem aplicativo para baixar." e `CoracaoMemorias` abrindo ao carregar. Em 375 x 667, título, frase e botão aparecem sem rolar.
3. **O que o convidado vê:** a plaquinha e o celular interativos que já existem, com o campo de nome, já no estilo da página e sem o seletor de estilo.
4. **As três missões:** a demonstração que já existe, com as missões da página.
5. **Como funciona:** os três passos que já existem.
6. **Preço e o que inclui:** o bloco que já existe, com o adicional de figurinhas.
7. **Perguntas:** as que já existem.
8. **Reserva, sobre roxo:** o formulário que já existe. Ocasião "Aniversário infantil" já preenchida e escondida; estilo já escolhido.

No celular, depois que a primeira tela sai de vista, uma barra fixa embaixo mostra "R$ 59,90 por festa" e o botão. Ela some quando o formulário aparece e nunca cobre texto nem campos.

Todos os botões levam ao formulário, e o envio abre o WhatsApp.

## 3. Textos

### /lp/1-aninho
- Título: Seu bebê não vai lembrar da festa de 1 ano. Mas vai poder assistir.
- Apoio: Os convidados apontam o celular para a mesa e deixam fotos e recados para ele abrir quando crescer.
- Botão: Quero na festa do meu bebê
- Missões: Uma foto com o aniversariante / Imite a carinha do bebê / Um recado para abrir aos 15
- Estilo da plaquinha: o mais delicado entre os que já existem em aniversário infantil
- Cartas: `aniversario-infantil` (foto1, foto2 e video)

### /lp/super-heroi
- Título: Uma missão secreta em cada mesa.
- Apoio: Os convidados apontam o celular, cumprem três missões de herói e tudo vai para o álbum do seu filho.
- Botão: Quero essa missão na festa
- Missões: Uma foto com o herói da festa / Sua melhor pose de herói / Um recado para ele abrir aos 15
- Estilo da plaquinha: Super-heróis
- Cartas: `aniversario-infantil` (foto1, foto2 e video)

### /lp/princesa
- Título: O baile acaba. Os recados ficam para ela abrir aos 15.
- Apoio: Os convidados apontam o celular para a mesa, cumprem três missões reais e deixam um desejo para a princesa.
- Botão: Quero na festa dela
- Missões: Uma foto com a princesa / Sua melhor reverência / Um desejo para ela abrir aos 15
- Estilo da plaquinha: o de princesa ou fadas; se não existir, crie um estilo original em roxo e lilás com coroa e estrelas, sem personagem conhecido
- Cartas: `aniversario-infantil` foto1 e video, `15-anos` foto2 (a coroa)

### /en/lp/kids-birthday
- Título: They won't remember this party. They'll get to watch it.
- Apoio: Guests point their phones at the table and leave photos and messages for your child to open years from now.
- Botão: I want this at our party
- Missões: A photo with the birthday kid / Your silliest pose / A message to open at 15
- Preço, moeda, passos, perguntas e formulário: os da página `/en/kids-birthday`
- Cartas: `aniversario-infantil` (foto1, foto2 e video)

## 4. O que não pode ter

Personagem, uniforme, escudo ou nome de herói ou princesa de estúdio. Depoimento, nota, número de clientes ou "últimas vagas": ainda não temos esses dados. Contagem regressiva.

## 5. Medição

Crie `src/config/anuncios.ts` com `META_PIXEL_ID` e `GA4_ID` vazios. Vazios, nada é carregado e nenhum aviso aparece.

Quando um deles for preenchido: aviso de cookies simples no rodapé da tela, com "Aceitar" e "Recusar" do mesmo tamanho, e os scripts só carregam depois de aceitar. Eventos: visualização da página, uso da demonstração (ViewContent) e abertura do WhatsApp (Lead). Nunca envie nome, telefone, nome da criança ou data nos eventos.

A mensagem do WhatsApp ganha uma última linha "Ref: " com o nome da página e, se existirem na URL, `utm_campaign` e `utm_content`. Aceite só letras, números, hífen e sublinhado, até 40 caracteres cada. Exemplo: "Ref: 1-aninho / janeiro / video-a".

## 6. Velocidade e conferência

A imagem principal carrega primeiro; o que está abaixo da dobra carrega depois. Sem biblioteca nova.

Veja as quatro em 375 x 667, 390 x 844 e 1280 px: botão visível sem rolar, barra fixa sem cobrir nada, missões funcionando, formulário gerando a mensagem certa com a linha "Ref" (com e sem UTM), sem enviar mensagem de verdade. Testes e build passando. Me diga o que conferiu. Não publique.
