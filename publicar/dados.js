// Amostra real: 41 dos 268 imóveis publicados em imobiliariacaxias.com.br (lidos em 29/12/2026).
// Na versão final estes dados vêm do sistema da imobiliária, não deste arquivo.
const SITE = 'https://www.imobiliariacaxias.com.br/imagens/imoveis/';
const TOTAL_SITE = 268;

// f: venda | locacao   g: grupo usado na busca   util/terr: m²   foto: arquivo em /fotos (padrão) ou web: arquivo no site atual
const IMOVEIS = [
  { ref: 1004, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Floresta', p: 319000, d: 2, bn: 2, v: 1, util: 78, cond: 320, dest: 1,
    pontos: ['Segundo andar', 'Posição solar norte', 'Sala de estar e jantar conjugadas', 'Cozinha individual', 'Área de serviço separada', 'Despensa', 'Box de garagem', 'Aceita permuta'],
    perto: ['Shopping San Pellegrino', 'Supermercado', 'Escola', 'Farmácia', 'Bares e restaurantes'],
    texto: 'Apartamento claro e bem ventilado, na rua do Shopping San Pellegrino, perto do centro e com mercado, escola e comércio por perto.',
    galeria: ['202604181631293838.jpeg', '202604181631296213.jpeg', '202604181631296294.jpeg', '202604181631298466.jpeg', '202604181631299725.jpeg', '202604181631302221.jpeg', '202604181631303215.jpeg', '202604181631304053.jpeg', '202604181631306762.jpeg', '202604181631307670.jpeg', '202604181631308081.jpeg'] },
  { ref: 1018, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Centro', p: 297000, d: 2, bn: 1, v: 1, util: 62.93, dest: 1 },
  { ref: 1019, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 260000, d: 2, bn: 1, v: 1, util: 55, dest: 1 },
  { ref: 1006, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Panazzolo', p: 385000, d: 2, bn: 1, v: 1, util: 55.61, dest: 1 },
  { ref: 1007, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 265000, d: 2, bn: 1, v: 1, util: 63, dest: 1 },
  { ref: 1129, f: 'venda', t: 'Casa', g: 'casa', b: 'Planalto', p: 280000, d: 2, bn: 2, v: 2, util: 205, dest: 1, excl: 1 },
  { ref: 1009, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Jardim América', p: 294000, d: 3, bn: 1, v: 1, web: '202604191052078955.jpg' },
  { ref: 1227, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Nossa Senhora do Rosário', p: 264000, d: 2, bn: 1, v: 1, su: 1, util: 55, web: '202608301201587512.jpeg' },
  { ref: 1062, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Leopoldo', p: 320000, d: 2, bn: 2, v: 1, su: 1, web: '202605241223566345.jpeg' },
  { ref: 1207, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Madureira', p: 345000, d: 2, bn: 1, v: 1, web: '202609090932404284.jpeg' },
  { ref: 1119, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'Sanvitto', p: 380000, d: 1, bn: 1, v: 1, web: '202607041818496598.jpeg' },
  { ref: 1256, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 340000, d: 2, bn: 1, v: 1, web: '202609171353214240.jpeg' },
  { ref: 1350, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 135000, d: 2, bn: 1, v: 1, util: 49.2 },
  { ref: 1351, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 135000, d: 2, bn: 1, v: 1, util: 42.72 },
  { ref: 1316, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'De Zorzi', p: 140000, d: 2, bn: 1, v: 1, util: 47 },
  { ref: 1185, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'De Zorzi', p: 140000, d: 2, bn: 1, v: 1, util: 47 },
  { ref: 1369, f: 'venda', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 140000, d: 2, bn: 1, v: 1, util: 47 },
  { ref: 1326, f: 'venda', t: 'Casa', g: 'casa', b: 'Ana Rech', p: 132500, d: 2, bn: 1, util: 63 },
  { ref: 1355, f: 'venda', t: 'Casa', g: 'casa', b: 'Brandalise', p: 150000, d: 3, bn: 2, v: 3, util: 56 },
  { ref: 1359, f: 'venda', t: 'Casa', g: 'casa', b: 'Santa Bárbara', p: 130000, d: 2, bn: 1, v: 1, terr: 375 },
  { ref: 1329, f: 'venda', t: 'Terreno', g: 'terreno', b: 'São Luiz', p: 148800, terr: 200 },
  { ref: 1142, f: 'venda', t: 'Terreno', g: 'terreno', b: 'Nossa Senhora das Graças', p: 145000, terr: 420 },
  { ref: 1244, f: 'venda', t: 'Terreno', g: 'terreno', c: 'Arroio do Sal', p: 106000, terr: 154 },
  { ref: 1254, f: 'venda', t: 'Terreno', g: 'terreno', c: 'Harmonia', p: 96000, terr: 920 },
  { ref: 1247, f: 'venda', t: 'Terreno', g: 'terreno', b: 'Vila São João', c: 'Torres', p: 96000, terr: 360 },
  { ref: 1146, f: 'venda', t: 'Terreno', g: 'terreno', b: 'São Giácomo', p: 55000, terr: 420 },
  { ref: 1347, f: 'venda', t: 'Terreno', g: 'terreno', b: 'Ana Rech', p: 37100, terr: 360 },
  { ref: 1342, f: 'locacao', t: 'Apartamento', g: 'apartamento', b: 'São Luiz', p: 1800, d: 2, bn: 1, v: 1, util: 48, web: 'thumb15-20261103090752839.jpg' },
  { ref: 1377, f: 'locacao', t: 'Sobrado', g: 'casa', b: 'Charqueadas', p: 2000, d: 2, bn: 2, v: 2, util: 85, web: 'thumb15-202612010914438885.jpeg' },
  { ref: 1187, f: 'locacao', t: 'Apartamento', g: 'apartamento', b: 'Madureira', p: 4300, d: 3, bn: 2, v: 2, su: 1, util: 118, web: 'thumb15-20260810222000212.jpg' },
  { ref: 1334, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Exposição', p: 2120, bn: 1, util: 32, web: 'thumb15-202611011144218610.jpeg' },
  { ref: 1335, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Exposição', p: 2120, bn: 1, util: 32, web: 'thumb15-202611011148555646.jpeg' },
  { ref: 1265, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Santa Catarina', p: 2800, bn: 1, util: 60, web: 'thumb15-202609211103001940.jpeg' },
  { ref: 1336, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Pio X', p: 3000, bn: 1, util: 55, web: 'thumb15-202611011158209103.jpeg' },
  { ref: 1375, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Santa Corona', p: 3300, bn: 1, util: 180, web: 'thumb15-202611301057565184.jpeg' },
  { ref: 1234, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Centro', p: 4500, bn: 2, util: 140, web: 'thumb15-202609030834194832.jpeg' },
  { ref: 1191, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Centro', p: 4800, util: 190, web: 'thumb15-202608121640184390.jpeg' },
  { ref: 1233, f: 'locacao', t: 'Sala comercial', g: 'comercial', b: 'Centro', p: 10000, v: 2, util: 451, web: 'thumb15-202609021850127423.jpeg' },
  { ref: 1298, f: 'locacao', t: 'Ponto comercial', g: 'comercial', b: 'Charqueadas', p: 10000, util: 440, web: 'thumb15-202610071732135053.jpg' },
  { ref: 1268, f: 'locacao', t: 'Prédio', g: 'comercial', b: 'Cinquentenário', p: 12000, util: 700, web: 'thumb15-202609231647536548.jpeg' },
  { ref: 1130, f: 'locacao', t: 'Prédio', g: 'comercial', b: 'Sagrada Família', p: 0, util: 2500, web: 'thumb15-20260710105953117.jpeg' },
];

// Quantidade publicada hoje no site, por bairro de Caxias do Sul
const BAIRROS = [
  ['Centro', 16], ['São Luiz', 13], ['Desvio Rizzo', 13], ['Nossa Senhora das Graças', 11],
  ['Panazzolo', 11], ['Santa Fé', 10], ['Nossa Senhora do Rosário', 9], ['São Giácomo', 7],
  ['Charqueadas', 7], ['Santa Catarina', 6], ['Sanvitto', 6], ['Nossa Senhora de Lourdes', 6],
];
