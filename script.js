'use strict';

/* ================================================================
   CONFIGURAÇÃO DO CLIENTE
   Para reutilizar o modelo, edite apenas este bloco.
   Os valores abaixo são DEMONSTRATIVOS (não são dados reais).
   WhatsApp: código do país + DDD + número, só dígitos. Ex.: 5521999999999
   ================================================================ */
const CONFIG = {
  empresa: 'PRIME PINTURAS',
  whatsapp: '5500000000000',               // DEMONSTRATIVO: troque pelo número real
  telefoneExibido: '(00) 00000-0000 (demonstrativo)',
  endereco: 'Endereço demonstrativo, 000. Cidade/UF',
  mensagemFlutuante: 'Olá! Vim pelo site e gostaria de um orçamento de pintura.'
};

/* Ícones dos serviços (traços simples 24x24) */
const ICONES = {
  rolo: '<rect x="3" y="3" width="14" height="6" rx="1"/><path d="M17 6h3v5h-9v4"/><rect x="9" y="15" width="4" height="6" rx="1"/>',
  predio: '<path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M8 9h1M8 13h1M8 17h1M16 13h1M16 17h1"/>',
  camadas: '<path d="M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5"/>',
  brilho: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',
  fachada: '<path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6"/>',
  reparo: '<path d="M14 7a4 4 0 0 0 5 5l-9 9a2.100 2.100 0 0 1-3-3l9-9a4 4 0 0 0-2-2Z"/>'
};

const SERVICOS = [
  ['rolo', 'Pintura residencial', 'Apartamentos e casas, internas e externas, com preparo completo das paredes.'],
  ['predio', 'Pintura comercial', 'Lojas, escritórios e salões, com planejamento para não parar sua operação.'],
  ['camadas', 'Textura e grafiato', 'Acabamentos decorativos aplicados com ferramentas e técnicas adequadas.'],
  ['brilho', 'Efeitos decorativos', 'Cimento queimado, marmorato e outros acabamentos de alto padrão.'],
  ['fachada', 'Fachadas e áreas externas', 'Pintura de fachadas, muros e portões com proteção contra o tempo.'],
  ['reparo', 'Reparos e massa corrida', 'Correção de trincas, umidade e imperfeições antes da pintura.']
];

/* Galeria: coloque as fotos na pasta images/ (mesma proporção 4:3, ex.: 1200x900).
   demo:true exibe o aviso "imagem demonstrativa". Use demo:false só com obras reais da empresa.
   Na 2ª etapa, esta lista virá do banco de dados e será gerenciada pelo painel administrativo. */
const GALERIA = [
  { titulo: 'Sala de estar', alt: 'Parede da sala', antes: 'images/antes-1.jpg', depois: 'images/depois-1.jpg', demo: true },
  { titulo: 'Fachada comercial', alt: 'Fachada de loja', antes: 'images/antes-2.jpg', depois: 'images/depois-2.jpg', demo: true },
  { titulo: 'Quarto', alt: 'Parede do quarto', antes: 'images/antes-3.jpg', depois: 'images/depois-3.jpg', demo: true }
];

const $ = (s, el = document) => el.querySelector(s);
const WA_DEMO = !/^55[1-9]\d{9,10}$/.test(CONFIG.whatsapp);   // número ainda não configurado
const waLink = texto => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
const AVISO_DEMO = 'O número de WhatsApp é demonstrativo. Configure CONFIG.whatsapp no script.js antes da utilização comercial.';

let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 5000);
}

/* Dados da empresa */
document.querySelectorAll('[data-empresa]').forEach(el => (el.textContent = CONFIG.empresa));
$('#footTel').textContent = CONFIG.telefoneExibido;
$('#footEnd').textContent = CONFIG.endereco;
$('#ano').textContent = new Date().getFullYear();
const waFloat = $('#waFloat');
waFloat.href = waLink(CONFIG.mensagemFlutuante);
if (WA_DEMO) {
  const av = $('#avisoDemo');
  av.textContent = AVISO_DEMO; av.hidden = false;
  waFloat.addEventListener('click', e => { e.preventDefault(); toast(AVISO_DEMO); });
}

/* Menu mobile e cabeçalho */
const menu = $('#menu'), menuBtn = $('#menuBtn'), header = $('.header');
const fechaMenu = () => { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(aberto));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', fechaMenu));
document.addEventListener('click', e => { if (!header.contains(e.target)) fechaMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fechaMenu(); menuBtn.focus(); } });
window.addEventListener('resize', () => { if (window.innerWidth > 720) fechaMenu(); });
const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Serviços e opções do formulário */
const grid = $('#servicosGrid'), selServ = $('select[name="servico"]');
SERVICOS.forEach(([icone, nome, desc]) => {
  const card = document.createElement('article');
  card.className = 'card';
  const ico = document.createElement('div');
  ico.className = 'ico';
  ico.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[icone] || ''}</svg>`; // conteúdo fixo do próprio código
  const h = document.createElement('h3'); h.textContent = nome;
  const p = document.createElement('p'); p.textContent = desc;
  card.append(ico, h, p);
  grid.append(card);
  selServ.add(new Option(nome, nome));
});
selServ.add(new Option('Outro', 'Outro'));

/* Galeria antes e depois */
function criaImg(src, alt) {
  const img = new Image();
  img.src = src; img.alt = alt; img.width = 1200; img.height = 900;
  img.loading = 'lazy'; img.decoding = 'async';
  return img;
}
function criaItem(g) {
  const fig = document.createElement('figure');
  const ba = document.createElement('div');
  ba.className = 'ba';
  const mk = (cls, rotulo, src, alt) => {
    const l = document.createElement('div');
    l.className = 'ba-layer ' + cls;
    const img = criaImg(src, alt);
    img.addEventListener('error', () => ba.classList.add('falta'));
    const t = document.createElement('span');
    t.className = 'ba-lbl'; t.textContent = rotulo;
    l.append(img, t);
    return l;
  };
  ba.append(mk('ba-after', 'Depois', g.depois, `${g.alt}: depois da pintura`), mk('ba-before', 'Antes', g.antes, `${g.alt}: antes da pintura`));
  const bar = document.createElement('div'); bar.className = 'ba-bar';
  const range = document.createElement('input');
  range.type = 'range'; range.min = 0; range.max = 100; range.step = 1; range.value = 50;
  range.setAttribute('aria-label', `Comparar antes e depois: ${g.titulo}`);
  const atualiza = () => {
    ba.style.setProperty('--pos', range.value + '%');
    range.setAttribute('aria-valuetext', `Antes ${range.value}%, depois ${100 - range.value}%`);
  };
  range.addEventListener('input', atualiza);
  atualiza();
  ba.append(bar, range);
  const cap = document.createElement('figcaption');
  cap.className = 'cap'; cap.textContent = g.titulo;
  if (g.demo) {
    const d = document.createElement('span'); d.className = 'demo-tag'; d.textContent = 'imagem demonstrativa';
    cap.append(d);
  }
  fig.append(ba, cap);
  return fig;
}
function renderGaleria(lista) {
  $('#galeriaGrid').replaceChildren(...lista.map(criaItem));
}
renderGaleria(GALERIA);

/* Telefone: máscara e validação (Brasil) */
const tel = $('input[name="telefone"]');
const soDigitos = v => v.replace(/\D/g, '');
function mascara(v) {
  let d = soDigitos(v).slice(0, 11);
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
}
tel.addEventListener('input', () => { tel.value = mascara(tel.value); });
function telefoneValido(v) {
  let d = soDigitos(v);
  if ((d.length === 12 || d.length === 13) && d.startsWith('55')) d = d.slice(2);
  if (!/^[1-9][1-9]/.test(d)) return false;                 // DDD de 11 a 99
  if (d.length === 11) return d[2] === '9';                 // celular
  if (d.length === 10) return /[2-5]/.test(d[2]);          // fixo
  return false;
}

/* Formulário: valida, monta a mensagem e abre o WhatsApp */
const form = $('#formOrcamento'), erro = $('#formErro');
const limpa = (v, max) => (v || '').replace(/\s+/g, ' ').trim().slice(0, max);
function mostraErro(msg, campo) {
  erro.textContent = msg;
  form.elements[campo].setAttribute('aria-invalid', 'true');
  form.elements[campo].focus();
}
form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));
form.addEventListener('submit', e => {
  e.preventDefault();
  erro.textContent = '';
  const d = Object.fromEntries(new FormData(form).entries());
  const nome = limpa(d.nome, 80);
  const detalhes = (d.mensagem || '').replace(/[ \t]+/g, ' ').trim().slice(0, 600);
  const area = Number(d.area);
  if (nome.length < 2) return mostraErro('Informe seu nome.', 'nome');
  if (!telefoneValido(d.telefone || '')) return mostraErro('Informe um telefone válido com DDD. Exemplo: (21) 99999-9999.', 'telefone');
  if (!d.servico) return mostraErro('Escolha o serviço desejado.', 'servico');
  if (!d.imovel) return mostraErro('Escolha o tipo de imóvel.', 'imovel');
  if (d.area && !(area >= 1 && area <= 100000)) return mostraErro('Informe uma área entre 1 e 100000 m², ou deixe em branco.', 'area');
  const linhas = [
    `*Solicitação de orçamento: ${CONFIG.empresa}*`,
    `Nome: ${nome}`,
    `Telefone: ${d.telefone.trim()}`,
    `Serviço: ${d.servico}`,
    `Imóvel: ${d.imovel}`,
    d.area ? `Área aproximada: ${area} m²` : null,
    detalhes ? `Detalhes: ${detalhes}` : null
  ].filter(Boolean);
  if (WA_DEMO) return toast(AVISO_DEMO);
  const url = waLink(linhas.join('\n'));
  const w = window.open(url, '_blank', 'noopener');
  if (!w) window.location.href = url;   // pop-up bloqueado (comum em celulares)
});
