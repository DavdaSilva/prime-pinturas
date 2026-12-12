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

const SERVICOS = [
  ['Pintura residencial', 'Apartamentos e casas, internas e externas, com preparo completo das paredes.'],
  ['Pintura comercial', 'Lojas, escritórios e salões, com planejamento para não parar sua operação.'],
  ['Textura e grafiato', 'Acabamentos decorativos aplicados com ferramentas e técnicas adequadas.'],
  ['Efeitos decorativos', 'Cimento queimado, marmorato e outros acabamentos de alto padrão.'],
  ['Fachadas e áreas externas', 'Pintura de fachadas, muros e portões com proteção contra o tempo.'],
  ['Reparos e massa corrida', 'Correção de trincas, umidade e imperfeições antes da pintura.']
];

/* Galeria: cada item aceita 'antes' e 'depois' como URL de imagem.
   Com valor null, aparece uma ilustração demonstrativa.
   Na 2ª etapa, esta lista será carregada do banco de dados
   (veja README.md) e gerenciada pelo painel administrativo. */
const GALERIA = [
  { titulo: 'Sala de estar', antes: null, depois: null },
  { titulo: 'Fachada comercial', antes: null, depois: null },
  { titulo: 'Quarto', antes: null, depois: null }
];

const $ = (s, el = document) => el.querySelector(s);
const waLink = texto => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

/* Dados da empresa */
document.querySelectorAll('[data-empresa]').forEach(el => (el.textContent = CONFIG.empresa));
$('#footTel').textContent = CONFIG.telefoneExibido;
$('#footEnd').textContent = CONFIG.endereco;
$('#ano').textContent = new Date().getFullYear();
$('#waFloat').href = waLink(CONFIG.mensagemFlutuante);

/* Menu mobile e cabeçalho */
const menu = $('#menu'), menuBtn = $('#menuBtn'), header = $('.header');
const fechaMenu = () => { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(aberto));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', fechaMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') fechaMenu(); });
const onScroll = () => header.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Serviços e opções do formulário */
const grid = $('#servicosGrid'), selServ = $('select[name="servico"]');
SERVICOS.forEach(([nome, desc]) => {
  const card = document.createElement('article');
  card.className = 'card';
  const h = document.createElement('h3'); h.textContent = nome;
  const p = document.createElement('p'); p.textContent = desc;
  card.append(h, p);
  grid.append(card);
  selServ.add(new Option(nome, nome));
});
selServ.add(new Option('Outro', 'Outro'));

/* Galeria antes e depois */
function fundo(url, demo, tom) {
  if (url) return `url("${encodeURI(url)}")`;
  return demo === 'antes'
    ? `linear-gradient(135deg,#5a5a58 0%,#3b3b3a 55%,#2a2a29 100%)`
    : `linear-gradient(135deg,#f6f5f2 0%,#d9c48a ${tom}%,#c8a85a 100%)`;
}
function criaItem(g, i) {
  const fig = document.createElement('figure');
  const ba = document.createElement('div');
  ba.className = 'ba';
  const mk = (cls, rotulo, bg) => {
    const l = document.createElement('div');
    l.className = 'ba-layer ' + cls;
    l.style.backgroundImage = bg;
    const t = document.createElement('span');
    t.className = 'ba-lbl'; t.textContent = rotulo;
    l.append(t);
    return l;
  };
  ba.append(mk('ba-after', 'Depois', fundo(g.depois, 'depois', 60 + i * 10)), mk('ba-before', 'Antes', fundo(g.antes, 'antes')));
  const bar = document.createElement('div'); bar.className = 'ba-bar';
  const range = document.createElement('input');
  range.type = 'range'; range.min = 0; range.max = 100; range.value = 50;
  range.setAttribute('aria-label', `Comparar antes e depois: ${g.titulo}`);
  range.addEventListener('input', () => ba.style.setProperty('--pos', range.value + '%'));
  ba.append(bar, range);
  const cap = document.createElement('figcaption');
  cap.className = 'cap'; cap.textContent = g.titulo;
  if (!g.antes && !g.depois) {
    const d = document.createElement('span'); d.className = 'demo-tag'; d.textContent = 'ilustração demonstrativa';
    cap.append(d);
  }
  fig.append(ba, cap);
  return fig;
}
const galeriaGrid = $('#galeriaGrid');
function renderGaleria(lista) {
  galeriaGrid.replaceChildren(...lista.map(criaItem));
}
renderGaleria(GALERIA);

/* Formulário: monta a mensagem e abre o WhatsApp */
const form = $('#formOrcamento'), erro = $('#formErro');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form).entries());
  const nome = (d.nome || '').trim(), tel = (d.telefone || '').replace(/\D/g, '');
  if (nome.length < 2) return mostraErro('Informe seu nome.', 'nome');
  if (tel.length < 10 || tel.length > 13) return mostraErro('Informe um telefone válido com DDD.', 'telefone');
  if (!d.servico) return mostraErro('Escolha o serviço desejado.', 'servico');
  if (!d.imovel) return mostraErro('Escolha o tipo de imóvel.', 'imovel');
  erro.textContent = '';
  const linhas = [
    `*Solicitação de orçamento: ${CONFIG.empresa}*`,
    `Nome: ${nome}`,
    `Telefone: ${d.telefone.trim()}`,
    `Serviço: ${d.servico}`,
    `Imóvel: ${d.imovel}`,
    d.area ? `Área aproximada: ${d.area} m²` : null,
    d.mensagem && d.mensagem.trim() ? `Detalhes: ${d.mensagem.trim()}` : null
  ].filter(Boolean);
  window.open(waLink(linhas.join('\n')), '_blank', 'noopener');
});
function mostraErro(msg, campo) {
  erro.textContent = msg;
  form.elements[campo].focus();
}
