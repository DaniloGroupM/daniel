# Popsulo: nome, logo, cor e o coração que abre

Não publique. Não altere preços, campos do formulário, número do WhatsApp nem as URLs que já existem.

A FestaCapsule passa a se chamar **Popsulo**. A marca agora é um coração em traço único, roxo, que sorri e pisca. O olho que pisca é um botão de play. O tom é de empresa de tecnologia simpática: branco, roxo, muito espaço, formas redondas, nada de dourado, metal ou papel antigo.

## 1. Arquivos

Baixe de `https://raw.githubusercontent.com/DaniloGroupM/daniel/temp-marca/` e grave no projeto. O endereço é temporário: nada no site pode apontar para ele.

- Em `public/brand/`: `logo-roxo.svg`, `logo-branco.svg`, `simbolo-roxo.svg`, `simbolo-branco.svg`, `og-pt.png`, `og-en.png`
- Em `public/`: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` (substituem os atuais)
- Componente pronto: `CoracaoMemorias.tsx` e `coracao.css`

Não redesenhe o logo nem o coração. Acrescente uma versão na URL do favicon e das imagens de compartilhamento para o navegador não mostrar as antigas.

## 2. Nome

Troque FestaCapsule por Popsulo em todo o site: títulos, metadados, dados estruturados, manifesto, rodapé, plaquinha de exemplo, mensagem do WhatsApp e textos alternativos. Mensagem do WhatsApp: "Olá! Quero a Popsulo na minha festa." e, em inglês, "Hi! I want Popsulo at my party.", seguida dos mesmos dados de hoje.

"Cápsula do tempo" continua como descrição do produto em títulos e textos, porque é o que as pessoas procuram.

Domínio principal: `https://popsulo.com`. Atualize canonical, hreflang, og:url, og:image, sitemap e robots.

## 3. Cor e letra, em todas as páginas

Um tema só, igual na inicial e nas seis ocasiões. Remova os temas por ocasião (azul-noite, vinho, petróleo, ameixa, verde, cacau, grafite) e o dourado.

- Roxo da marca: `#7A22E8`
- Texto: `#24104A`
- Lilás claro: `#F4EDFF`; lilás médio: `#E4D4FF`
- Branco: `#FFFFFF`
- Botão principal: fundo roxo, texto branco, sem borda nem sombra dura. Sobre fundo roxo: botão branco, texto roxo.
- Contornos de campos, botões secundários e cartões: 2 px em `#E4D4FF`; ao focar, roxo.

A parede continua mudando com a rolagem, de leve: `#FFFFFF`, `#FBF8FF`, `#F4EDFF`, `#FBF8FF`, `#F4EDFF` e, na abertura final, roxo `#7A22E8` com texto branco e `logo-branco`. A troca para texto branco acontece de uma vez no início da seção final. Contraste mínimo de 4,5:1 em tudo.

Títulos e números da régua em Quicksand 700, com espaçamento entre letras de -0,02em. Corpo em Onest. Saem Bagel Fat One, Young Serif e Gaegu.

As ilustrações da linha do tempo e das missões usam só roxo, lilás e branco. O seletor de Estilo e a plaquinha com o celular em "Experimente agora" continuam mostrando as cores do estilo escolhido.

Na barra do topo: `logo-roxo`, altura de 34 px no celular e 40 px no computador, sem cobrir seletor nem PT/EN em 375 px.

## 4. O coração que abre, no lugar da cápsula 3D

Substitua a cápsula em todos os lugares por `CoracaoMemorias`. Remova o componente antigo e as imagens de base e vidro. As cartas são as que já existem: `foto1`, `foto2` e `video` de cada ocasião e as da inicial.

O componente recebe `abertura` de 0 a 1. A tampa gira como a de um medalhão e as fotos saem de dentro. **Não divida o coração ao meio.**

- **Topo:** começa fechado, piscando. 900 ms depois de a página carregar, abre em 1,4 s com desaceleração suave e fica aberto, flutuando. Tocar ou clicar fecha e abre de novo. A partir de 900 px de largura, fica ao lado do título, com até 520 px; no celular, logo abaixo da frase de apoio e antes do seletor de festas, com até 320 px.
- **As três missões:** começa aberto e vazio (`visiveis` vazio, `abertura` 1). Cada missão cumprida faz a carta dela cair dentro. Com as três, o coração fecha e pisca. Textos: "Faltam 3 missões para encher o coração.", "Faltam 2 missões...", "Falta 1 missão para encher o coração." e "Coração cheio."; em inglês, "3 missions left to fill the heart.", "2 missions left...", "1 mission left to fill the heart." e "Heart full." Troque "Tudo guardado na cápsula." por "Tudo guardado no coração." e "All safe in the heart."
- **Abertura final, sobre roxo** (`tinta="branco"`): `abertura` ligada à rolagem, de 0 a 1, com o coração inteiro visível na tela durante toda a abertura. Rolar de volta fecha. As fotos não cobrem título nem formulário.
- Com `prefers-reduced-motion`: aberto e parado no topo e no final.

Sem partículas e sem confete.

## 5. Conferência

Veja `/pt`, `/en`, as seis ocasiões em português e duas em inglês, em 375, 768 e 1280 px: nenhum "FestaCapsule" sobrando, nenhuma imagem quebrada, coração abrindo sem cortar nas bordas, missões enchendo e fechando, contraste, nada sobreposto. Testes e build passando. Me diga o que conferiu. Não publique.
