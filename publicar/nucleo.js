'use strict';
// Funcionamento comum às três opções. O visual de cada uma está em a.css, b.css e c.css.
const ZAP = '5554996997287';
const TAXA_EXEMPLO = 11.19; // % ao ano, só para a demonstração. Trocar pela taxa vigente da Caixa.
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
const pl = (n, s, p) => `${n} ${n === 1 ? s : p}`;
const zap = msg => `https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;
const ico = id => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const local = i => [i.b, i.c].filter(Boolean).join(', ');
const nome = i => `${i.t} ${i.b ? 'no bairro ' + i.b : 'em ' + i.c}`;
const preco = i => i.p ? brl(i.p) + (i.f === 'locacao' ? ' <small>por mês</small>' : '') : 'Sob consulta';
const precoTxt = i => preco(i).replace(/<[^>]+>/g, '');
const specs = i => [i.d && pl(i.d, 'dormitório', 'dormitórios'), i.v && pl(i.v, 'vaga', 'vagas'), i.util && num(i.util) + ' m²', i.terr && num(i.terr) + ' m² de terreno'].filter(Boolean).join(', ');
const msgImovel = i => `Olá! Tenho interesse no imóvel #${i.ref}: ${nome(i)}, ${precoTxt(i)}. Ele ainda está disponível?`;
const linkZap = (msg, origem, dentro, classe = 'bt', ref = '') => `<a class="${classe}" target="_blank" rel="noopener" data-ev="${origem}" data-ref="${ref}" href="${zap(msg)}">${ico('i-zap')}${dentro}</a>`;
const medir = (evento, dados) => (window.dataLayer = window.dataLayer || []).push({ event: evento, ...dados });

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="marca" viewBox="0 0 64 60"><path d="M7 51V29L27 10l20 19v22M7 51h33v6h15V26L41 13l-7 5M20 16V5h11v8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M20 30h6v6h-6zM28.500 30h6v6h-6zM20 38.500h6v6h-6zM28.500 38.500h6v6h-6z" fill="currentColor"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M12 2.500A9.400 9.400 0 0 0 3.900 16.700L2.600 21.400l4.800-1.300A9.400 9.400 0 1 0 12 2.500Zm0 1.700a7.700 7.700 0 1 1-4.200 14.200l-.4-.2-2.300.6.600-2.200-.2-.4A7.700 7.700 0 0 1 12 4.200Zm-3.200 3.400c-.2 0-.5.1-.7.300-.8.8-1.100 1.900-.6 3.200.9 2.300 3.200 4.600 5.700 5.500 1.400.5 2.600.300 3.300-.6.300-.4.500-1.100.4-1.500 0-.2-.2-.3-.4-.4l-1.800-.9c-.3-.1-.5 0-.6.100l-.7.900c-.1.200-.3.200-.5.100-1.300-.5-2.500-1.600-3.200-2.900-.1-.2 0-.4.100-.5l.5-.6c.1-.2.200-.3.100-.5l-.8-1.900c-.1-.3-.4-.3-.8-.3Z" fill="currentColor"/></symbol>
<symbol id="i-cor" viewBox="0 0 24 24"><path d="M12 20.500S3.500 15.600 3.500 9.400A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.500 2.700c0 6.200-8.500 11.100-8.500 11.100Z" fill="var(--cheio,none)" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/></symbol>
<symbol id="i-casa" viewBox="0 0 24 24"><path d="M4 20V10.500L12 4l8 6.500V20h-6v-6h-4v6z" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/></symbol>
<symbol id="i-chave" viewBox="0 0 24 24"><path d="M11.500 12.500 20 4m-3 3 3 3m-6 0 2 2M12.500 15.500a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0Z" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></symbol>
<symbol id="i-placa" viewBox="0 0 24 24"><path d="M6 21V3m0 3h13v9H6" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-predio" viewBox="0 0 24 24"><path d="M5 21V4h9v17M14 10h5v11M3 21h18M8 8h3M8 12h3M8 16h3" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-terreno" viewBox="0 0 24 24"><path d="M3 17 12 21l9-4-9-4zM12 13V4m0 0c-3 0-4 2-4 4h4m0-4c3 0 4 2 4 4h-4" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/></symbol>
<symbol id="i-loja" viewBox="0 0 24 24"><path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/></symbol>
<symbol id="i-busca" viewBox="0 0 24 24"><path d="m20 20-4.500-4.500M17 10.500a6.500 6.500 0 1 1-13 0 6.500 6.500 0 0 1 13 0Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol></svg>
<div class="troca"><span>Protótipo com 41 dos 268 imóveis</span><nav aria-label="Trocar de opção">${['a', 'b', 'c'].map(o => `<a data-op="${o}" href="opcao-${o}.html"${o === document.body.dataset.op ? ' aria-current="page"' : ''}>Opção ${o.toUpperCase()}</a>`).join('')}<a href="index.html">Comparar</a></nav></div>`);

/* salvos */
let salvos = [];
try { salvos = JSON.parse(localStorage.getItem('salvos')) || []; } catch { /* navegador sem armazenamento */ }
const pintarSalvos = () => {
  $$('.n-fav').forEach(e => { e.textContent = salvos.length; });
  $$('.coracao').forEach(b => b.setAttribute('aria-pressed', salvos.includes(+b.dataset.ref)));
};

/* cartão */
const src = i => i.web ? SITE + i.web : `fotos/${i.ref}.jpg`;
const foto = (i, extra = '') => `<div class="foto"><img src="${src(i)}" alt="${nome(i)}" ${extra}></div>`;
const card = i => `<div class="card"><a class="ver" href="#/imovel/${i.ref}">${foto(i, 'loading="lazy"')}<div class="txt"><span class="nome">${i.t}</span><span class="onde">${local(i)}</span><span class="specs">${specs(i)}</span><span class="preco">${preco(i)}</span></div></a>
  <button class="coracao" data-ref="${i.ref}" aria-pressed="false" aria-label="Salvar imóvel ${i.ref}">${ico('i-cor')}</button>
  ${linkZap(msgImovel(i), 'card', 'Chamar no WhatsApp', 'zap-card', i.ref)}</div>`;

/* busca: todo <form data-busca> recebe os mesmos campos e fica sincronizado com o endereço */
const LIMITES = { venda: [150000, 200000, 300000, 400000], locacao: [2000, 3000, 5000] };
const TIPOS = { apartamento: 'Apartamentos', casa: 'Casas e sobrados', terreno: 'Terrenos', comercial: 'Imóveis comerciais', '': 'Imóveis' };
const filtrar = q => IMOVEIS.filter(i => i.f === q.f && (!q.g || i.g === q.g) && (!q.b || i.b === q.b || i.c === q.b) && (!q.max || (i.p && i.p <= +q.max)) && (!q.d || (i.d || 0) >= +q.d));
const opcoes = (sel, itens, valor) => {
  sel.innerHTML = itens.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  sel.value = valor ?? '';
  if (sel.selectedIndex < 0) sel.value = '';
};
const ler = f => Object.fromEntries(new FormData(f));
const irLista = q => { location.hash = '#/imoveis?' + new URLSearchParams(Object.entries(q).filter(([, v]) => v)); };
const naLista = () => location.hash.startsWith('#/imoveis');
function encher(form, q) {
  $(`[name=f][value=${q.f}]`, form).checked = true;
  form.elements.g.value = q.g || '';
  const nomes = [...new Set(IMOVEIS.filter(i => i.f === q.f).map(i => i.c || i.b))].sort((a, b) => a.localeCompare(b, 'pt'));
  if (BAIRROS.some(b => b[0] === q.b) && !nomes.includes(q.b)) nomes.push(q.b);
  opcoes(form.elements.b, [['', 'Todos'], ...nomes.map(b => [b, b])], q.b);
  opcoes(form.elements.max, [['', 'Qualquer valor'], ...LIMITES[q.f].map(v => [v, brl(v)])], q.max);
  if (form.elements.d) form.elements.d.value = q.d || '';
  contar(form);
}
function contar(form) {
  const n = filtrar(ler(form)).length;
  $('button', form).innerHTML = `${ico('i-busca')}<span>${n ? 'Ver ' + pl(n, 'imóvel', 'imóveis') : 'Buscar'}</span>`;
}
$$('form[data-busca]').forEach((form, k) => {
  form.innerHTML = `<div class="fin" role="radiogroup" aria-label="Comprar ou alugar"><label><input type="radio" name="f" value="venda" checked><span>Comprar</span></label><label><input type="radio" name="f" value="locacao"><span>Alugar</span></label></div>
    <label class="campo">Tipo<select name="g" id="g${k}">${Object.entries({ '': 'Todos', apartamento: 'Apartamento', casa: 'Casa ou sobrado', terreno: 'Terreno', comercial: 'Comercial' }).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
    <label class="campo">Bairro ou cidade<select name="b" id="b${k}"></select></label>
    <label class="campo">Valor até<select name="max" id="m${k}"></select></label>
    ${'dorm' in form.dataset ? `<label class="campo">Dormitórios<select name="d" id="d${k}"><option value="">Tanto faz</option><option value="1">1 ou mais</option><option value="2">2 ou mais</option><option value="3">3 ou mais</option></select></label>` : ''}
    <button class="bt"></button>`;
  encher(form, { f: 'venda' });
  form.onsubmit = e => { e.preventDefault(); irLista(ler(form)); };
  form.onchange = e => {
    if (e.target.name === 'f') encher(form, { ...ler(form), b: '', max: '' });
    contar(form);
    if (naLista()) irLista({ ...ler(form), o: $('#ordem').value });
  };
});
$$('form[data-codigo]').forEach((form, k) => {
  form.innerHTML = `<label for="cod${k}">Tem o código?</label><input id="cod${k}" inputmode="numeric" maxlength="4" placeholder="Ex.: 1004"><button>Abrir</button><p role="status"></p>`;
  const campo = $('input', form), aviso = $('p', form);
  campo.oninput = () => { aviso.textContent = ''; };
  form.onsubmit = e => {
    e.preventDefault();
    const c = +campo.value;
    if (IMOVEIS.some(i => i.ref === c)) { campo.value = ''; location.hash = '#/imovel/' + c; }
    else aviso.textContent = 'Código não encontrado nesta amostra. Tente 1004.';
  };
});

/* telas comuns */
$('#v-lista').insertAdjacentHTML('beforeend', `<div class="l-topo"><div><h1 id="l-tit"></h1><p id="l-n" role="status"></p></div><label class="campo" id="l-ordem">Ordem<select id="ordem"><option value="">Destaques</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option></select></label></div><div class="grade" id="lista"></div><div id="l-aviso"></div>`);

function verLista(q) {
  q.f = q.f === 'locacao' ? 'locacao' : 'venda';
  if (!(q.g in TIPOS)) q.g = '';
  $$('form[data-busca]').forEach(f => encher(f, q));
  const ref = $('form[data-busca]');
  q.b = ref.elements.b.value; q.max = ref.elements.max.value;
  $('#ordem').value = q.o || '';
  const r = filtrar(q), peso = i => (i.dest ? 0 : i.g === 'terreno' ? 2 : 1);
  r.sort(q.o === 'menor' ? (a, b) => (a.p || 1e12) - (b.p || 1e12) : q.o === 'maior' ? (a, b) => b.p - a.p : (a, b) => peso(a) - peso(b));
  const titulo = `${TIPOS[q.g]} ${q.f === 'venda' ? 'à venda' : 'para alugar'}${q.b ? ' em ' + q.b : ''}`;
  const noSite = q.f === 'venda' && BAIRROS.find(b => b[0] === q.b);
  $('#l-tit').textContent = titulo;
  $('#l-n').textContent = (r.length ? pl(r.length, 'imóvel encontrado', 'imóveis encontrados') : 'Nenhum imóvel com esses filtros') + (noSite ? ` nesta amostra. O site atual tem ${noSite[1]} neste bairro.` : '.');
  $('#lista').innerHTML = r.map(card).join('');
  const pedido = titulo + (q.max ? ', até ' + brl(+q.max) : '') + (q.d ? `, ${q.d} ou mais dormitórios` : '');
  $('#l-aviso').innerHTML = `<div class="convite"><h2>${r.length ? 'Não achou o que queria?' : 'Podemos procurar para você'}</h2><p>Envie sua busca e um corretor avisa quando entrar um imóvel assim.</p>${linkZap(`Olá! Procuro: ${pedido}. Podem me avisar quando tiver?`, 'aviso', 'Quero ser avisado')}</div>`;
}
function verSalvos() {
  const r = IMOVEIS.filter(i => salvos.includes(i.ref));
  $('#l-tit').textContent = 'Imóveis salvos';
  $('#l-n').textContent = r.length ? pl(r.length, 'imóvel salvo', 'imóveis salvos') + ' neste aparelho.' : 'Toque no coração de um imóvel para guardar aqui.';
  $('#lista').innerHTML = r.map(card).join('');
  $('#l-aviso').innerHTML = r.length ? `<div class="convite"><h2>Quer visitar mais de um?</h2><p>Envie a lista e montamos um roteiro de visitas.</p>${linkZap('Olá! Quero visitar estes imóveis: ' + r.map(i => `#${i.ref} (${i.t}, ${local(i)})`).join('; ') + '.', 'roteiro', 'Enviar minha lista')}</div>` : '<p><a class="bt" href="#/imoveis?f=venda">Ver imóveis à venda</a></p>';
}

/* simulador */
function simulador(el, id, valor, ref) {
  el.innerHTML = `<div class="sim">
    <label class="campo">Valor do imóvel<input id="${id}-v" inputmode="numeric" value="${num(valor)}"></label>
    <label class="campo">Entrada<input id="${id}-e" inputmode="numeric" value="${num(valor * .2)}"></label>
    <label class="campo">Prazo<select id="${id}-a">${[10, 15, 20, 25, 30, 35].map(a => `<option value="${a}"${a === 30 ? ' selected' : ''}>${a} anos</option>`).join('')}</select></label>
    <label class="campo">Juros ao ano (%)<input id="${id}-j" inputmode="decimal" value="${String(TAXA_EXEMPLO).replace('.', ',')}"></label>
    <div class="largo res" role="status"></div>${linkZap('', 'credito', 'Pedir análise de crédito', 'bt largo', ref)}
    <p class="nota largo">Simulação com taxa de exemplo, sem seguros, tarifas e TR. A taxa e a aprovação são definidas pela Caixa.</p></div>`;
  const campo = c => $(`#${id}-${c}`), inteiro = c => +campo(c).value.replace(/\D/g, '');
  const conta = () => {
    const v = inteiro('v'), e = inteiro('e'), n = campo('a').value * 12, j = parseFloat(campo('j').value.replace(',', '.')), fin = v - e;
    const res = $('.res', el), a = $('a', el);
    if (!(fin > 0 && j > 0 && j < 100)) { res.innerHTML = '<p>Confira os valores: a entrada precisa ser menor que o valor do imóvel e os juros, maiores que zero.</p>'; a.href = zap('Olá! Gostaria de ajuda com o financiamento de um imóvel.'); return; }
    const i = (1 + j / 100) ** (1 / 12) - 1, sac = fin / n + fin * i, ult = fin / n * (1 + i), fixa = fin * i / (1 - (1 + i) ** -n);
    res.innerHTML = `<p>Primeira parcela</p><p class="num">${brl(sac)}</p><p>Vai caindo até ${brl(ult)} no último mês. Se preferir parcela fixa, fica em ${brl(fixa)}.</p>`;
    a.href = zap(`Olá! Quero uma análise de crédito${ref ? ` para o imóvel #${ref}` : ''}. Imóvel de ${brl(v)}, entrada de ${brl(e)}, ${campo('a').value} anos.`);
  };
  el.oninput = conta;
  ['v', 'e'].forEach(c => { campo(c).onblur = ev => { ev.target.value = num(inteiro(c)); }; });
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
const escolha = (n, itens) => itens.map((d, k) => `<label class="op"><input type="radio" name="${n}" value="${d}"${k ? '' : ' checked'}><span>${d[0].toUpperCase() + d.slice(1)}</span></label>`).join('');

/* ficha */
function verImovel(ref) {
  const i = IMOVEIS.find(x => x.ref === +ref), el = $('#v-imovel');
  if (!i) { el.innerHTML = '<h1>Esse imóvel saiu do site</h1><p>Ele pode ter sido vendido ou alugado.</p><p><a class="bt" href="#/imoveis?f=venda">Ver imóveis disponíveis</a></p>'; return null; }
  const nums = [[i.d, pl(i.d, 'dormitório', 'dormitórios')], [i.su, pl(i.su, 'suíte', 'suítes')], [i.bn, pl(i.bn, 'banheiro', 'banheiros')], [i.v, pl(i.v, 'vaga', 'vagas')], [i.util, num(i.util || 0) + ' m²'], [i.terr, num(i.terr || 0) + ' m² de terreno']].filter(x => x[0]).map(x => `<li>${x[1]}</li>`).join('');
  const fotos = i.galeria ? [src(i), ...i.galeria.map(g => SITE + g)] : [];
  const parecidos = IMOVEIS.filter(x => x !== i && x.f === i.f && x.g === i.g).sort((a, b) => Math.abs(a.p - i.p) - Math.abs(b.p - i.p)).slice(0, 3);
  const itens = l => `<ul class="pontos">${l.map(p => `<li>${p}</li>`).join('')}</ul>`;
  el.innerHTML = `<a class="volta" href="#/imoveis?f=${i.f}&g=${i.g}">Voltar para ${TIPOS[i.g].toLowerCase()}</a>
  <div class="ficha">
    <header class="f-cab"><h1>${nome(i)}</h1><ul class="nums">${nums}</ul></header>
    <div class="f-midia"><div id="principal">${foto(i)}</div>${fotos.length ? `<div class="mini">${fotos.map((s, k) => `<button data-foto="${s}" aria-label="Foto ${k + 1}" aria-current="${!k}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
    <aside class="painel">
      <div><span class="preco">${preco(i)}</span>${i.cond ? `<span class="linha">Condomínio de ${brl(i.cond)} por mês</span>` : ''}<span class="linha">Código ${i.ref}</span></div>
      ${linkZap(msgImovel(i), 'ficha', 'Chamar no WhatsApp', 'bt', i.ref)}
      <fieldset><legend>Quer visitar? Escolha o dia</legend>${escolha('dia', diasAbertos(6))}</fieldset>
      <fieldset><legend>Período</legend>${escolha('per', ['manhã', 'tarde'])}</fieldset>
      ${linkZap('', 'visita', 'Pedir visita', 'bt vazado visita', i.ref)}
    </aside>
    <div class="f-info">
      <h2>Sobre o imóvel</h2>
      ${i.texto ? `<p>${i.texto}</p>${itens(i.pontos)}<h2>Por perto</h2>${itens(i.perto)}` : '<p>A descrição entra aqui, vinda do cadastro. Neste protótipo, o <a href="#/imovel/1004">imóvel 1004</a> mostra a página completa.</p>'}
      ${i.f === 'venda' ? '<h2>Simule o financiamento</h2><div id="sim-ficha"></div>' : ''}
    </div>
  </div>
  ${parecidos.length ? `<section class="parecidos"><h2>Parecidos com este</h2><div class="grade">${parecidos.map(card).join('')}</div></section>` : ''}`;
  const p = $('.painel', el), marcar = () => {
    const [d, t] = ['dia', 'per'].map(n => $(`[name=${n}]:checked`, p).value);
    $('.visita', p).href = zap(`Olá! Quero visitar o imóvel #${i.ref} (${nome(i)}) em ${d}, de ${t}. Pode ser?`);
  };
  p.onchange = marcar; marcar();
  if (i.f === 'venda') simulador($('#sim-ficha'), 'sf', i.p, i.ref);
  return i;
}

/* partes da home e do rodapé */
const GERAL = 'Olá! Vim pelo site e gostaria de ajuda para encontrar um imóvel.';
$$('[data-zap]').forEach(a => { a.href = zap(GERAL); a.target = '_blank'; a.rel = 'noopener'; a.dataset.ev = 'geral'; a.insertAdjacentHTML('afterbegin', ico('i-zap')); });
$$('[data-ico]').forEach(e => e.insertAdjacentHTML('afterbegin', ico(e.dataset.ico)));
$$('[data-cards]').forEach(e => { e.innerHTML = e.dataset.cards.split(',').map(r => card(IMOVEIS.find(i => i.ref === +r))).join(''); });
$$('[data-bairros]').forEach(e => { e.innerHTML = BAIRROS.map(([b, n]) => `<a href="#/imoveis?f=venda&b=${encodeURIComponent(b)}"><span>${b}</span><small>${n} imóveis</small></a>`).join(''); });
if ($('#sim-home')) simulador($('#sim-home'), 'sh', 280000);
$('#anunciar').innerHTML = `<fieldset><legend>Você quer</legend>${escolha('q', ['vender', 'alugar'])}</fieldset>
  <label class="campo">Tipo do imóvel<select id="a-t"><option>Apartamento</option><option>Casa ou sobrado</option><option>Terreno</option><option>Imóvel comercial</option><option>Chácara</option></select></label>
  <label class="campo">Bairro<input id="a-b" required></label><label class="campo largo">Seu nome<input id="a-n" required autocomplete="name"></label>
  <button class="bt largo">${ico('i-zap')}Pedir avaliação no WhatsApp</button>`;
$('#anunciar').onsubmit = e => {
  e.preventDefault();
  medir('contato_whatsapp', { origem: 'anunciar' });
  window.open(zap(`Olá! Meu nome é ${$('#a-n').value.trim()}. Quero ${$('[name=q]:checked').value} um imóvel: ${$('#a-t').value}, bairro ${$('#a-b').value.trim()}. Podem fazer uma avaliação?`), '_blank', 'noopener');
};
$('.rodape').innerHTML = `<div><a class="logo" href="#/">${ico('marca')}<span>Imobiliária <b>Caxias</b></span></a><p>CRECI 83465F</p></div>
  <p>Rua Emílio Fonini, 358, Cinquentenário<br>Caxias do Sul, RS<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Rua+Emilio+Fonini+358+Cinquentenario+Caxias+do+Sul+RS">Abrir no mapa</a></p>
  <p>Segunda a sexta, 9h às 18h<br>Sábado, 9h às 15h</p>
  <p><a href="tel:+5554996997287">(54) 99699-7287</a><br><a href="mailto:contato@imobiliariacaxias.com.br">contato@imobiliariacaxias.com.br</a><br><a href="https://www.imobiliariacaxias.com.br/politica-de-privacidade">Política de privacidade</a></p>`;
const barra = document.createElement('nav');
barra.className = 'barra'; barra.setAttribute('aria-label', 'Atalhos');
document.body.append(barra);

/* rotas */
function rota() {
  const [caminho, busca] = location.hash.replace(/^#\/?/, '').split('?'), [pag, arg] = caminho.split('/');
  const v = pag === 'imovel' ? 'imovel' : pag === 'imoveis' || pag === 'favoritos' ? 'lista' : 'home';
  ['home', 'lista', 'imovel'].forEach(x => { $('#v-' + x).hidden = x !== v; });
  document.body.dataset.v = pag === 'favoritos' ? 'salvos' : v;
  $('#l-ordem').hidden = pag === 'favoritos';
  let i = null;
  if (pag === 'imoveis') verLista(Object.fromEntries(new URLSearchParams(busca)));
  if (pag === 'favoritos') verSalvos();
  if (v === 'imovel') i = verImovel(arg);
  barra.classList.toggle('um', !!i);
  barra.innerHTML = i ? `<span class="preco">${preco(i)}</span>${linkZap(msgImovel(i), 'barra', 'Chamar no WhatsApp', 'zap', i.ref)}`
    : `<a href="#/imoveis?f=venda">${ico('i-casa')}Comprar</a><a href="#/imoveis?f=locacao">${ico('i-chave')}Alugar</a><a href="#/anunciar">${ico('i-placa')}Anunciar</a>${linkZap(GERAL, 'geral', 'WhatsApp', 'zap')}`;
  $$('.troca [data-op]').forEach(a => { a.href = `opcao-${a.dataset.op}.html${location.hash}`; });
  pintarSalvos();
  const alvo = v === 'home' && $('#sec-' + (pag || 'nada'));
  if (alvo) alvo.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
}
$('#ordem').onchange = () => irLista({ ...Object.fromEntries(new URLSearchParams(location.hash.split('?')[1])), o: $('#ordem').value });
document.addEventListener('click', e => {
  const c = e.target.closest('.coracao'), m = e.target.closest('[data-foto]'), z = e.target.closest('[data-ev]');
  if (c) {
    const ref = +c.dataset.ref;
    salvos = salvos.includes(ref) ? salvos.filter(x => x !== ref) : [...salvos, ref];
    try { localStorage.setItem('salvos', JSON.stringify(salvos)); } catch { /* segue só na memória */ }
    if (document.body.dataset.v === 'salvos') verSalvos();
    pintarSalvos();
  }
  if (m && $('#principal img')) { $('#principal img').src = m.dataset.foto; $$('.mini button').forEach(b => b.setAttribute('aria-current', b === m)); }
  if (z) medir('contato_whatsapp', { origem: z.dataset.ev, imovel: z.dataset.ref });
});
// Foto que não carrega: some da galeria ou vira um aviso discreto.
document.addEventListener('error', e => {
  if (e.target.tagName !== 'IMG') return;
  const b = e.target.closest('[data-foto]'), f = e.target.closest('.foto');
  if (b) b.remove();
  else if (f) { f.classList.add('semfoto'); f.innerHTML = `${ico('marca')}<span>Foto no site atual</span>`; }
}, true);
window.addEventListener('hashchange', rota);
rota();
