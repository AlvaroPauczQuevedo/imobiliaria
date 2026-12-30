'use strict';
const ZAP = '5554996997287';
const TAXA_EXEMPLO = 11.19; // % ao ano, só para a demonstração. Trocar pela taxa vigente da Caixa.
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
const pl = (n, s, p) => `${n} ${n === 1 ? s : p}`;
const zap = msg => `https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;
const ico = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const local = i => [i.b, i.c].filter(Boolean).join(', ');
const nome = i => `${i.t} ${i.b ? 'no bairro ' + i.b : 'em ' + i.c}`;
const preco = i => i.p ? brl(i.p) + (i.f === 'locacao' ? ' <small>por mês</small>' : '') : 'Valor sob consulta';
const precoTxt = i => preco(i).replace(/<[^>]+>/g, '');
const specs = i => [i.d && pl(i.d, 'dormitório', 'dormitórios'), i.su && pl(i.su, 'suíte', 'suítes'), i.bn && pl(i.bn, 'banheiro', 'banheiros'), i.v && pl(i.v, 'vaga', 'vagas'), i.util && num(i.util) + ' m²', i.terr && num(i.terr) + ' m² de terreno'].filter(Boolean);
const msgImovel = i => `Olá! Tenho interesse no imóvel #${i.ref}: ${nome(i)}, ${precoTxt(i)}. Ele ainda está disponível?`;

// Registra cada contato para medir de onde vêm os clientes (o Google Analytics lê o dataLayer).
const medir = (evento, dados) => (window.dataLayer = window.dataLayer || []).push({ event: evento, ...dados });

/* salvos */
let salvos = [];
try { salvos = JSON.parse(localStorage.getItem('salvos')) || []; } catch { /* navegador sem armazenamento */ }
const pintarSalvos = () => {
  $('#n-fav').textContent = salvos.length;
  $$('.coracao').forEach(b => b.setAttribute('aria-pressed', salvos.includes(+b.dataset.ref)));
};

/* cartão */
const foto = (i, extra = '') => `<div class="foto"><img src="${i.web ? SITE + i.web : `../fotos/${i.ref}.jpg`}" alt="${nome(i)}" ${extra}>${i.excl ? '<span class="selo">Exclusivo</span>' : ''}</div>`;
const card = i => `<div class="card">
  <a href="#/imovel/${i.ref}">${foto(i, 'loading="lazy"')}
    <span class="preco">${preco(i)}</span><span class="onde">${i.t}, ${local(i)}</span><span class="specs">${specs(i).join(' · ')}</span></a>
  <button class="coracao" data-ref="${i.ref}" aria-pressed="false" aria-label="Salvar imóvel ${i.ref}">${ico('i-cor')}</button>
  <div class="acoes"><a class="bt linha" href="#/imovel/${i.ref}">Ver detalhes</a><a class="bt zap" target="_blank" rel="noopener" data-ev="card" data-ref="${i.ref}" href="${zap(msgImovel(i))}">${ico('i-zap')}WhatsApp</a></div>
</div>`;

/* busca */
const LIMITES = { venda: [150000, 200000, 300000, 400000], locacao: [2000, 3000, 5000] };
const filtrar = q => IMOVEIS.filter(i => i.f === q.f && (!q.g || i.g === q.g) && (!q.b || i.b === q.b || i.c === q.b) && (!q.max || (i.p && i.p <= +q.max)) && (!q.d || (i.d || 0) >= +q.d));
const locais = f => [...new Set(IMOVEIS.filter(i => i.f === f).map(i => i.c || i.b))].sort((a, b) => a.localeCompare(b, 'pt'));
const opcoes = (sel, itens, valor) => {
  sel.innerHTML = itens.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  sel.value = valor ?? '';
  if (sel.selectedIndex < 0) sel.value = '';
};
const curto = v => v >= 1000 && v % 1000 === 0 && v >= 100000 ? `R$ ${v / 1000} mil` : brl(v);

/* frase da capa */
const regua = document.createElement('span');
regua.className = 'regua';
regua.setAttribute('aria-hidden', 'true');
$('.hero h1').append(regua);
const ajustar = s => {
  regua.textContent = s.selectedOptions[0]?.text || '';
  s.style.width = `calc(${Math.ceil(regua.getBoundingClientRect().width)}px + .5em + 10px)`;
};
const lerFrase = () => ({ f: $('#h-f').value, g: $('#h-g').value, b: $('#h-b').value, max: $('#h-max').value });
const pintarFrase = () => {
  const n = filtrar(lerFrase()).length;
  $('#h-ir').textContent = n ? `Ver ${pl(n, 'imóvel', 'imóveis')}` : 'Avise quando surgir';
  $$('.hero select').forEach(ajustar);
};
const encherFrase = max => {
  const f = $('#h-f').value;
  opcoes($('#h-b'), [['', 'qualquer bairro'], ...locais(f).map(b => [b, b.replace('Nossa Senhora', 'N. Sra.')])], $('#h-b').value);
  opcoes($('#h-max'), [...LIMITES[f].map(v => [v, curto(v)]), ['', 'qualquer valor']], max);
  pintarFrase();
};

const irLista = q => { location.hash = '#/imoveis?' + new URLSearchParams(Object.entries(q).filter(([, v]) => v)); };

/* lista */
const TIPOS = { apartamento: 'Apartamentos', casa: 'Casas e sobrados', terreno: 'Terrenos', comercial: 'Imóveis comerciais', '': 'Imóveis' };
function verLista(q) {
  q.f = q.f === 'locacao' ? 'locacao' : 'venda';
  if (!(q.g in TIPOS)) q.g = '';
  const doSite = BAIRROS.find(b => b[0] === q.b);
  const nomes = locais(q.f);
  if (doSite && !nomes.includes(q.b)) nomes.push(q.b);
  $('#f-f').value = q.f; $('#f-g').value = q.g; $('#f-d').value = q.d || ''; $('#f-o').value = q.o || '';
  opcoes($('#f-b'), [['', 'Todos'], ...nomes.map(b => [b, b])], q.b);
  opcoes($('#f-max'), [['', 'Qualquer valor'], ...LIMITES[q.f].map(v => [v, brl(v)])], q.max);
  q.b = $('#f-b').value; q.max = $('#f-max').value;

  const r = filtrar(q), peso = i => (i.dest ? 0 : i.g === 'terreno' ? 2 : 1);
  r.sort(q.o === 'menor' ? (a, b) => (a.p || 1e12) - (b.p || 1e12) : q.o === 'maior' ? (a, b) => b.p - a.p : (a, b) => peso(a) - peso(b));
  const titulo = `${TIPOS[q.g]} ${q.f === 'venda' ? 'à venda' : 'para alugar'}${q.b ? ' em ' + q.b : ''}`;
  $('#l-tit').textContent = titulo;
  $('#l-n').textContent = (r.length ? pl(r.length, 'imóvel encontrado', 'imóveis encontrados') : 'Nenhum imóvel com esses filtros') + (doSite && q.f === 'venda' ? ` nesta amostra. O site atual tem ${doSite[1]} neste bairro.` : '.');
  $('#lista').innerHTML = r.map(card).join('');
  const pedido = `${titulo}${q.max ? ', até ' + brl(+q.max) : ''}${q.d ? `, ${q.d} ou mais dormitórios` : ''}`;
  $('#l-aviso').innerHTML = `<div class="vazio"><h2>${r.length ? 'Não achou o que queria?' : 'Ainda não temos esse, mas podemos procurar'}</h2><p>Envie sua busca e um corretor avisa quando entrar um imóvel assim.</p><a class="bt zap" target="_blank" rel="noopener" data-ev="aviso" href="${zap(`Olá! Procuro: ${pedido}. Podem me avisar quando tiver?`)}">${ico('i-zap')}Quero ser avisado</a></div>`;
}

function verSalvos() {
  const r = IMOVEIS.filter(i => salvos.includes(i.ref));
  $('#l-tit').textContent = 'Imóveis salvos';
  $('#l-n').textContent = r.length ? pl(r.length, 'imóvel salvo', 'imóveis salvos') + ' neste aparelho.' : 'Toque no coração de um imóvel para guardar aqui.';
  $('#lista').innerHTML = r.map(card).join('');
  $('#l-aviso').innerHTML = r.length ? `<div class="vazio"><h2>Quer visitar mais de um?</h2><p>Envie a lista e montamos um roteiro de visitas no mesmo dia.</p><a class="bt zap" target="_blank" rel="noopener" data-ev="roteiro" href="${zap('Olá! Quero visitar estes imóveis: ' + r.map(i => `#${i.ref} (${i.t}, ${local(i)})`).join('; ') + '.')}">${ico('i-zap')}Enviar minha lista</a></div>` : '<a class="bt" href="#/imoveis?f=venda">Ver imóveis à venda</a>';
}

/* simulador */
function simulador(el, id, valor, ref) {
  el.innerHTML = `<div class="sim">
    <label>Valor do imóvel<input id="${id}-v" inputmode="numeric" value="${num(valor)}"></label>
    <label>Entrada<input id="${id}-e" inputmode="numeric" value="${num(valor * .2)}"></label>
    <label>Prazo<select id="${id}-a">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a}"${a === 30 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></label>
    <label>Juros ao ano (%)<input id="${id}-j" inputmode="decimal" value="${String(TAXA_EXEMPLO).replace('.', ',')}"></label>
    <div class="largo res" role="status"></div>
    <a class="bt zap largo" target="_blank" rel="noopener" data-ev="credito">${ico('i-zap')}Pedir análise de crédito</a>
    <p class="nota largo">Simulação com taxa de exemplo, sem seguros, tarifas e TR. A taxa e a aprovação são definidas pela Caixa.</p></div>`;
  const campo = c => $(`#${id}-${c}`), inteiro = c => +campo(c).value.replace(/\D/g, '');
  const conta = () => {
    const v = inteiro('v'), e = inteiro('e'), n = campo('a').value * 12, j = parseFloat(campo('j').value.replace(',', '.')), fin = v - e;
    const ok = fin > 0 && j > 0 && j < 100, res = $('.res', el), a = $('a', el);
    if (!ok) { res.innerHTML = '<p>Confira os valores: a entrada precisa ser menor que o valor do imóvel e os juros, maiores que zero.</p>'; a.href = zap('Olá! Gostaria de ajuda com o financiamento de um imóvel.'); return; }
    const i = (1 + j / 100) ** (1 / 12) - 1, sac = fin / n + fin * i, ult = fin / n * (1 + i), fixa = fin * i / (1 - (1 + i) ** -n);
    res.innerHTML = `<p>Primeira parcela</p><p class="num">${brl(sac)}</p><p>Vai caindo até ${brl(ult)} no último mês. Se preferir parcela fixa, fica em ${brl(fixa)}.</p><p>Renda familiar de referência: ${brl(sac / .3)}, com a parcela em até 30%.</p>`;
    a.href = zap(`Olá! Quero uma análise de crédito${ref ? ` para o imóvel #${ref}` : ''}. Imóvel de ${brl(v)}, entrada de ${brl(e)}, ${campo('a').value} anos.`);
  };
  el.oninput = conta;
  ['v', 'e'].forEach(c => campo(c).onblur = ev => { ev.target.value = num(inteiro(c)); });
  conta();
}

/* visita: próximos dias em que a imobiliária abre */
const FECHADO = ['1-1', '21-4', '1-5', '7-9', '12-10', '2-11', '15-11', '20-11', '25-12'];
function diasAbertos(qtd) {
  const r = [], d = new Date();
  while (r.length < qtd) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() && !FECHADO.includes(`${d.getDate()}-${d.getMonth() + 1}`)) r.push(d.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'numeric' }).replace('.', ''));
  }
  return r;
}

/* ficha */
function verImovel(ref) {
  const i = IMOVEIS.find(x => x.ref === +ref), el = $('#v-imovel');
  if (!i) { el.innerHTML = '<div><h1>Esse imóvel saiu do site</h1><p>Ele pode ter sido vendido ou alugado.</p><p><a class="bt" href="#/imoveis?f=venda">Ver imóveis disponíveis</a></p></div>'; return null; }
  const caros = [[i.d, 'dormitório', 'dormitórios'], [i.su, 'suíte', 'suítes'], [i.bn, 'banheiro', 'banheiros'], [i.v, 'vaga', 'vagas']].filter(x => x[0]).map(([n, s, p]) => `<div><b>${n}</b>${n === 1 ? s : p}</div>`);
  if (i.util) caros.push(`<div><b>${num(i.util)}</b>m²</div>`);
  if (i.terr) caros.push(`<div><b>${num(i.terr)}</b>m² de terreno</div>`);
  const fotos = i.galeria ? [`../fotos/${i.ref}.jpg`, ...i.galeria.map(g => SITE + g)] : [];
  const parecidos = IMOVEIS.filter(x => x !== i && x.f === i.f && x.g === i.g).sort((a, b) => Math.abs(a.p - i.p) - Math.abs(b.p - i.p)).slice(0, 3);
  el.innerHTML = `<a class="volta" href="#/imoveis?f=${i.f}&g=${i.g}">Voltar para ${TIPOS[i.g].toLowerCase()}</a>
  <div class="ficha"><div>
    <div id="principal">${foto(i)}</div>
    ${fotos.length ? `<div class="mini">${fotos.map((s, k) => `<button data-foto="${s}" aria-label="Foto ${k + 1}" aria-current="${!k}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
    <h1>${nome(i)}${i.b && !i.c ? ', Caxias do Sul' : ''}</h1>
    <div class="nums">${caros.join('')}</div>
    ${i.texto ? `<h2>Sobre o imóvel</h2><p>${i.texto}</p><ul class="pontos">${i.pontos.map(p => `<li>${p}</li>`).join('')}</ul><h2>Por perto</h2><ul class="pontos">${i.perto.map(p => `<li>${p}</li>`).join('')}</ul>` : '<h2>Sobre o imóvel</h2><p>A descrição entra aqui, vinda do cadastro. Neste protótipo, o <a href="#/imovel/1004">imóvel #1004</a> mostra a página completa.</p>'}
    ${i.f === 'venda' ? '<h2>Simule o financiamento</h2><div id="sim-ficha"></div>' : ''}
  </div>
  <aside class="painel">
    <div><span class="preco">${preco(i)}</span>${i.cond ? `<span>Condomínio de ${brl(i.cond)} por mês</span><br>` : ''}<span class="specs">Código ${i.ref}</span></div>
    <a class="bt zap" target="_blank" rel="noopener" data-ev="ficha" data-ref="${i.ref}" href="${zap(msgImovel(i))}">${ico('i-zap')}Falar sobre este imóvel</a>
    <hr>
    <fieldset><legend>Agende uma visita</legend>${diasAbertos(6).map((d, k) => `<label class="op"><input type="radio" name="dia" value="${d}"${k ? '' : ' checked'}><span>${d}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Período</legend>${['manhã', 'tarde'].map((d, k) => `<label class="op"><input type="radio" name="per" value="${d}"${k ? '' : ' checked'}><span>${d[0].toUpperCase() + d.slice(1)}</span></label>`).join('')}</fieldset>
    <a class="bt" id="visita" target="_blank" rel="noopener" data-ev="visita" data-ref="${i.ref}">Pedir visita pelo WhatsApp</a>
    <p class="nota">Um corretor confirma o horário com você.</p>
  </aside></div>
  ${parecidos.length ? `<section class="parecidos"><h2>Parecidos com este</h2><div class="grade">${parecidos.map(card).join('')}</div></section>` : ''}`;
  const painel = $('.painel', el), marcar = () => {
    const [d, p] = ['dia', 'per'].map(n => $(`[name=${n}]:checked`, painel).value);
    $('#visita').href = zap(`Olá! Quero visitar o imóvel #${i.ref} (${nome(i)}) em ${d}, de ${p}. Pode ser?`);
  };
  painel.onchange = marcar; marcar();
  if (i.f === 'venda') simulador($('#sim-ficha'), 'sf', i.p, i.ref);
  return i;
}

/* rotas */
const barraPadrao = $('#barra').innerHTML;
const ligarZap = () => $$('[data-zap]').forEach(a => { a.href = zap(a.dataset.zap); a.target = '_blank'; a.rel = 'noopener'; a.dataset.ev = 'geral'; });
function rota() {
  const [caminho, busca] = location.hash.replace(/^#\/?/, '').split('?'), [pag, arg] = caminho.split('/');
  const v = pag === 'imovel' ? 'imovel' : pag === 'imoveis' || pag === 'favoritos' ? 'lista' : 'home';
  ['home', 'lista', 'imovel'].forEach(x => { $('#v-' + x).hidden = x !== v; });
  $('#filtros').hidden = pag === 'favoritos';
  let i = null;
  if (pag === 'imoveis') verLista(Object.fromEntries(new URLSearchParams(busca)));
  if (pag === 'favoritos') verSalvos();
  if (v === 'imovel') i = verImovel(arg);
  const barra = $('#barra');
  barra.classList.toggle('um', !!i);
  barra.innerHTML = i ? `<span class="preco">${preco(i)}</span><a class="zap" target="_blank" rel="noopener" data-ev="barra" data-ref="${i.ref}" href="${zap(msgImovel(i))}">${ico('i-zap')}Falar sobre este</a>` : barraPadrao;
  ligarZap(); pintarSalvos();
  if (v === 'home') pintarFrase();
  const alvo = v === 'home' && $('#sec-' + (pag || 'nada'));
  if (alvo) alvo.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
}

/* eventos */
$('#h-f').onchange = () => encherFrase('');
['#h-g', '#h-b', '#h-max'].forEach(s => { $(s).onchange = pintarFrase; });
$('#frase').onsubmit = e => {
  e.preventDefault();
  const cod = $('#h-cod').value.trim();
  if (!cod) return irLista(lerFrase());
  if (IMOVEIS.some(i => i.ref === +cod)) location.hash = '#/imovel/' + (+cod);
  else $('#h-erro').textContent = 'Código não encontrado nesta amostra. Tente 1004.';
};
$('#h-cod').oninput = () => { $('#h-erro').textContent = ''; $('#h-cod').value.trim() ? $('#h-ir').textContent = 'Ver pelo código' : pintarFrase(); };
$('#filtros').onsubmit = e => e.preventDefault();
$('#filtros').onchange = e => irLista({ f: $('#f-f').value, g: $('#f-g').value, b: e.target.id === 'f-f' ? '' : $('#f-b').value, max: e.target.id === 'f-f' ? '' : $('#f-max').value, d: $('#f-d').value, o: $('#f-o').value });
$('#anunciar').onsubmit = e => {
  e.preventDefault();
  medir('contato_whatsapp', { origem: 'anunciar' });
  window.open(zap(`Olá! Meu nome é ${$('#a-n').value.trim()}. Quero ${$('[name=a-q]:checked').value} um imóvel: ${$('#a-t').value}, bairro ${$('#a-b').value.trim()}. Podem fazer uma avaliação?`), '_blank', 'noopener');
};
document.addEventListener('click', e => {
  const c = e.target.closest('.coracao'), m = e.target.closest('[data-foto]'), z = e.target.closest('[data-ev]');
  if (c) {
    const ref = +c.dataset.ref;
    salvos = salvos.includes(ref) ? salvos.filter(x => x !== ref) : [...salvos, ref];
    try { localStorage.setItem('salvos', JSON.stringify(salvos)); } catch { /* segue só na memória */ }
    if (location.hash.startsWith('#/favoritos')) verSalvos();
    pintarSalvos();
  }
  if (m) { $('#principal img').src = m.dataset.foto; $$('.mini button').forEach(b => b.setAttribute('aria-current', b === m)); }
  if (z) medir('contato_whatsapp', { origem: z.dataset.ev, imovel: z.dataset.ref });
});
// Foto que não carrega: some da galeria ou vira um aviso discreto.
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName !== 'IMG') return;
  const b = im.closest('[data-foto]');
  if (b) return b.remove();
  const f = im.closest('.foto');
  if (f) { f.classList.add('semfoto'); f.innerHTML = `${ico('marca')}<span>Foto no site atual</span>`; }
}, true);

/* início */
$('#destaques').innerHTML = IMOVEIS.filter(i => i.dest).map(card).join('');
$('#bairros').innerHTML = BAIRROS.map(([b, n]) => `<a href="#/imoveis?f=venda&b=${encodeURIComponent(b)}"><span>${b}</span><b>${n}</b><i style="--w:${n / BAIRROS[0][1] * 100}%"></i></a>`).join('');
simulador($('#sim-home'), 'sh', 280000);
encherFrase('300000');
window.addEventListener('hashchange', rota);
rota();
document.fonts?.ready.then(pintarFrase);
window.addEventListener('resize', () => $$('.hero select').forEach(ajustar));
