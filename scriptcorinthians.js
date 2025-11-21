// scriptcorinthians.js — versão embutida com DATA gerado a partir de corinthians.json
const DATA = [
  {
    "nome": "Sport Club Corinthians Paulista",
    "descricao": "Clube de futebol brasileiro fundado em 1910, com grande história no futebol paulista e nacional.",
    "link": "https://pt.wikipedia.org/wiki/Sport_Club_Corinthians_Paulista",
    "tags": ["time", "futebol", "brasil"]
  },
  {
    "nome": "Arena Corinthians",
    "descricao": "Estádio inaugurado em 2014, localizado em Itaquera, São Paulo.",
    "link": "https://pt.wikipedia.org/wiki/Arena_Corinthians",
    "tags": ["estádio", "são paulo", "arquitetura"]
  },
  {
    "nome": "Campeonatos e títulos",
    "descricao": "Resumo dos principais títulos do clube, incluindo Campeonatos Brasileiros, Paulistas e a Copa Libertadores da América.",
    "link": "https://pt.wikipedia.org/wiki/Hist%C3%B3ria_do_Sport_Club_Corinthians_Paulista",
    "tags": ["títulos", "história", "torcida"]
  },
  {
    "nome": "Sócio-torcedor",
    "descricao": "Programas de associação que permitem aos torcedores contribuir e receber benefícios do clube.",
    "link": "https://www.corinthians.com.br/socios",
    "tags": ["sócio", "torcida", "associação"]
  },
  {
    "nome": "Categorias de base",
    "descricao": "Estrutura de formação de jogadores das categorias de base do clube, foco na revelação de talentos.",
    "link": "https://pt.wikipedia.org/wiki/Categoria_de_base",
    "tags": ["base", "formação", "jovens"]
  },
  {
    "nome": "Iniciativas sociais",
    "descricao": "Projetos e ações do clube voltados para a comunidade e inclusão social.",
    "link": "https://pt.wikipedia.org/wiki/Sport_Club_Corinthians_Paulista#Identidade",
    "tags": ["social", "comunidade", "valores"]
  }
];

const allItems = DATA.slice();

function createCard(item) {
  const article = document.createElement('article');
  article.className = 'card';

  const h2 = document.createElement('h2');
  h2.textContent = item.nome || 'Sem nome';
  article.appendChild(h2);

  if (item.data_criacao) {
    const small = document.createElement('small');
    small.textContent = 'Fundação: ' + item.data_criacao;
    article.appendChild(small);
  }

  if (item.descricao) {
    const p = document.createElement('p');
    p.textContent = item.descricao;
    article.appendChild(p);
  }

  if (Array.isArray(item.tags) && item.tags.length) {
    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'tags';
    item.tags.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      tagsWrap.appendChild(span);
    });
    article.appendChild(tagsWrap);
  }

  if (item.link) {
    const a = document.createElement('a');
    a.className = 'btn-saiba';
    a.href = item.link;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Saiba mais';
    article.appendChild(a);
  }

  return article;
}

function renderCards(items) {
  const container = document.querySelector('.card-container');
  if (!container) return;
  container.innerHTML = '';
  if (!items || items.length === 0) {
    container.innerHTML = '<p>Nenhum resultado.</p>';
    return;
  }
  const frag = document.createDocumentFragment();
  items.forEach(it => frag.appendChild(createCard(it)));
  container.appendChild(frag);
}

function showResultados(text) {
  const el = document.getElementById('resultadosBusca');
  if (!el) return;
  el.textContent = text;
}

function normalize(v) { return (v || '').toString().toLowerCase(); }

function iniciarBusca() {
  const campo = document.getElementById('campoBusca');
  if (!campo) return;
  const q = (campo.value || '').trim().toLowerCase();
  if (!q) { renderCards(allItems); showResultados(allItems.length + ' resultados'); return; }
  const results = allItems.filter(it => {
    if (!it) return false;
    if (normalize(it.nome).includes(q)) return true;
    if (normalize(it.descricao).includes(q)) return true;
    if (normalize(it.data_criacao).includes(q)) return true;
    if (Array.isArray(it.tags) && it.tags.some(t => normalize(t).includes(q))) return true;
    return false;
  });
  renderCards(results);
  showResultados(results.length + ' resultados');
}

document.addEventListener('DOMContentLoaded', () => {
  renderCards(allItems);
  showResultados(allItems.length + ' resultados');
  const btn = document.getElementById('btnBuscar'); if (btn) btn.addEventListener('click', iniciarBusca);
  const campo = document.getElementById('campoBusca'); if (campo) campo.addEventListener('keydown', e => { if (e.key === 'Enter') iniciarBusca(); });
  window.iniciarBusca = iniciarBusca;
});
