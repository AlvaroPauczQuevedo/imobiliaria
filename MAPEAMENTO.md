# Mapeamento: imobiliariacaxias.com.br

Leitura feita em 29/12/2026. Os protótipos estão em `index.html` (abre com dois cliques), com três opções de layout para escolher. A primeira versão, que não foi aprovada, ficou em `versao-anterior/`.

## Resumo

O estoque é bom (268 imóveis), mas o site dificulta o contato. No computador, o telefone do topo não é clicável e o balão de WhatsApp pede nome e telefone antes de abrir a conversa. A prioridade do protótipo é encurtar o caminho entre "gostei deste imóvel" e a conversa com o corretor.

## O que existe hoje

| Item | Situação |
|---|---|
| Plataforma | ImobiBrasil (site + cadastro), modelo pronto "t33" |
| Páginas | Home, busca, ficha do imóvel, sobre, vender/alugar, correspondente bancário, contato, 74 bairros, condomínios |
| Celular | Versão separada em `/mobile/`, com visual diferente do computador |
| Medição | Google Analytics 4 instalado |
| Contato | (54) 99699-7287, contato@imobiliariacaxias.com.br |
| Endereço | Rua Emílio Fonini, 358, Cinquentenário |
| Horário | Segunda a sexta 9h às 18h, sábado 9h às 15h |

### Estoque: 254 à venda e 14 para alugar

| Tipo | Quantidade |
|---|---|
| Apartamento | 150 |
| Casa | 43 |
| Sobrado | 28 |
| Terreno | 19 |
| Sala comercial | 12 |
| Chácara | 7 |
| Outros (kitnet, prédio, ponto, cobertura, studio, em construção) | 9 |

Bairros com mais imóveis: Centro (16), São Luiz (13), Desvio Rizzo (13), Nossa Senhora das Graças (11), Panazzolo (11), Santa Fé (10).

## Problemas, do mais grave ao menos grave

### Perdem contato

1. **Telefone do topo não funciona como link** no computador. É um botão sem destino.
2. **O balão de WhatsApp pede nome e telefone** antes de abrir a conversa.
3. **Formulários pedem para copiar um código de 4 números** para provar que não é robô.
4. **No celular, o logo ocupa quase um quarto da primeira tela** e o aviso de cookies cobre preço e botões.

### Perdem interesse

5. **A lista de venda abre pelo mais barato**: o primeiro resultado é um terreno de R$ 37.100 com foto de estrada de chão.
6. **O visual é todo cinza**, sem o vermelho e o preto da marca.
7. **O logo está com arte de Natal**, com texto pequeno demais para ler.
8. **A área de financiamento é só texto**, apesar de a imobiliária ser correspondente da Caixa.
9. **"Intranet" aparece no menu do cliente.**
10. **Não há link para redes sociais** na home.

### Passam insegurança

11. **O CRECI não aparece no texto das páginas lidas.** Só está em um arquivo técnico (`llms.txt`), como 83465F.
12. **Preço por m² errado em alguns anúncios:**

| Código | Mostra | Conta certa |
|---|---|---|
| 1254 | R$ 1,00 | R$ 104 |
| 1350 | R$ 274 | R$ 2.744 |
| 1185 | R$ 5.531 | R$ 2.979 |
| 1369 | R$ 2.659 | R$ 2.979 |

13. **Bairro divergente no 1342**: cadastrado como São Luiz, mas o texto diz De Zorzi.
14. **8 imóveis parecem estar sem cidade no cadastro** (o 1329 aparece como ", São Luiz"). Podem sumir de buscas filtradas por cidade.

### Google e velocidade

15. **O título da home é uma lista de palavras** ("imóvel/imóveis, venda, apartamento, casa...") em vez de uma frase que convide ao clique.
16. **A lista no celular baixa 7,7 MB** para mostrar 15 imóveis, dos quais 6,4 MB são fotos.
17. **95 das 99 imagens dessa lista não têm descrição**, o que prejudica acessibilidade e busca por imagem.

Os itens 1, 9, 11, 12, 13 e 14 podem ser corrigidos no site atual, sem esperar o novo.

## O que os protótipos mudam

Vale para as três opções. O que muda entre elas é o visual e a posição da busca.

| Problema | Solução |
|---|---|
| Contato difícil | WhatsApp em todo card, na ficha e fixo no celular, com código e preço já na mensagem |
| Busca com 5 campos soltos | Busca curta, com o número de imóveis encontrados no próprio botão |
| Interessado sem próximo passo | Pedido de visita com dia e período, só em dias de atendimento |
| Dúvida se cabe no bolso | Simulador na home e em cada imóvel à venda, com pedido de análise de crédito |
| Busca sem resultado | "Quero ser avisado", que envia o pedido ao corretor |
| Cliente comparando | Salvar imóveis e enviar a lista para montar roteiro de visitas |
| Pouca captação | Formulário curto para quem quer vender ou alugar |
| Duas versões do site | Uma só, que se adapta a qualquer tela |

## Decisões

1. **Contato: WhatsApp direto, sem cadastro antes.** Decidido em 30/12/2026. O contato fica registrado só no próprio WhatsApp, então vale combinar com a equipe uma etiqueta para quem vem do site.
2. **Layout: em aberto.** Escolher entre as opções A, B e C.
3. **Em aberto: continuar com a ImobiBrasil?** O caminho mais simples é manter o cadastro lá e o site novo ler os imóveis de um arquivo de integração. Não achei documentação pública dessa saída. A [MGF Imóveis](https://www.mgfimoveis.com.br/integre-seus-imoveis) lista a ImobiBrasil entre os sistemas que integra, o que sugere que ela existe. **Confirmar com o suporte antes de fechar prazo ou preço.**

## O que pedir ao cliente

- Logo original, em vetor e sem a arte de Natal (o do protótipo é um redesenho aproximado)
- Número e tipo do CRECI que deve aparecer (o final F costuma indicar pessoa física)
- Confirmação de que (54) 99699-7287 é o WhatsApp de atendimento
- Taxa vigente da Caixa para o simulador (11,19% ao ano é só exemplo)
- Fotos originais dos imóveis em destaque, de preferência com interior
- Depoimentos reais de clientes, com autorização
- Acesso ao Google Analytics, para comparar antes e depois

## Como medir se funcionou

O protótipo já marca cada clique de contato com a origem (card, ficha, visita, crédito, anunciar). No site final, compare por mês: conversas iniciadas, visitas pedidas, análises de crédito e imóveis captados.

## Limites deste mapeamento

- A plataforma bloqueia leitura automática. O estoque foi contado pelo mapa do site e a amostra do protótipo tem 41 imóveis.
- As fichas não foram abertas uma a uma, então pode haver outros erros de cadastro além dos listados.
- Não tive acesso a visitas, contatos ou vendas. As prioridades vêm da análise das páginas, não de dados de conversão.
