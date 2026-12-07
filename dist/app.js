'use strict';

const $ = id => document.getElementById(id);
const WA = '5493794693058';
const waLink = text => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);

/* ---------- Datos ---------- */
const mateStyles = [
  {key: 'simple', title: 'Simple', text: 'Sin iniciales: la calabaza y la virola lucen solas.', cover: 31, ids: [31, 32]},
  {key: 'iniciales', title: 'Con iniciales', text: 'Dos o tres letras cinceladas en un medallón.', cover: 36, ids: [36, 41, 42]},
  {key: 'nombre', title: 'Con nombre', text: 'El nombre que quieras, grabado en la chapa.', cover: 38, ids: [38]},
  {key: 'dibujo', title: 'Con dibujo o escudo', text: 'Tu escudo, un club, un ancla o la figura que elijas.', cover: 47, ids: [47, 43, 45]}
];
const bombillaTypes = [
  {key: 'sin-bola', title: 'Simples, sin bola', ids: [12, 11, 13, 14]},
  {key: 'una-bola', title: 'De una bola', ids: [2, 8, 19, 7, 10, 3, 17, 16, 9, 15, 18, 20, 21, 22, 23, 24]},
  {key: 'dos-bolas', title: 'De dos bolas', ids: [6, 5, 1, 4, 0]}
];
// Subcategorías por pestaña
const subgroups = {mates: mateStyles, bombillas: bombillaTypes};
const subOf = new Map([...mateStyles, ...bombillaTypes].flatMap(s => s.ids.map(id => [id, s.key])));
const mateStyleOf = subOf;
// Fotos repetidas que no se muestran
const hidden = new Set([54, 56, 50]);

const groups = [
  {key: 'todo', title: 'Todo'},
  {key: 'mates', title: 'Mates', cats: ['Mates']},
  {key: 'bombillas', title: 'Bombillas', cats: ['Bombillas']},
  {key: 'hebillas', title: 'Hebillas y rastras', cats: ['Hebillas', 'Rastras']},
  {key: 'accesorios', title: 'Accesorios', cats: ['Sujetadores', 'Cucharitas y accesorios', 'Joyería']},
  {key: 'ponchos', title: 'Ponchos', cats: ['Ponchos']}
];
const catLabel = {'Sujetadores': 'Sujetadores', 'Cucharitas y accesorios': 'Accesorios', 'Joyería': 'Joyería'};

// Orden: mates por estilo, luego el resto en el orden del álbum
const photos = [
  ...mateStyles.flatMap(s => s.ids),
  ...bombillaTypes.flatMap(s => s.ids),
  ...album.filter(p => p.category !== 'Mates' && p.category !== 'Bombillas' && !hidden.has(p.id)).map(p => p.id)
].map(id => album.find(p => p.id === id)).filter(Boolean);

const src = p => 'fotos/pieza-' + String(p.id).padStart(2, '0') + '.webp';

/* ---------- Enlaces de WhatsApp genéricos ---------- */
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = waLink('¡Hola LB Platería! Quería hacer una consulta.');
});

/* ---------- Menú móvil ---------- */
function closeNav() {
  $('nav').classList.remove('open');
  $('nav-toggle').setAttribute('aria-expanded', 'false');
}
$('nav-toggle').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('nav-toggle').setAttribute('aria-expanded', String(open));
});
$('nav').addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });

/* ---------- Tarjetas de estilos ---------- */
mateStyles.forEach(s => {
  const card = document.createElement('article');
  card.className = 'style-card';
  card.innerHTML = '<div class="sc-photo"><img loading="lazy" alt=""></div><h3></h3><p></p><div class="sc-actions"><button class="link see">Ver trabajos →</button></div>';
  card.querySelector('img').src = src({id: s.cover});
  card.querySelector('img').alt = 'Mate ' + s.title.toLowerCase();
  card.querySelector('h3').textContent = s.title;
  card.querySelector('p').textContent = s.text;
  card.querySelector('.see').addEventListener('click', () => { setFilter('mates', s.key); $('galeria').scrollIntoView({behavior: 'smooth'}); });
  card.querySelector('.sc-photo').addEventListener('click', () => { setFilter('mates', s.key); $('galeria').scrollIntoView({behavior: 'smooth'}); });
  $('style-cards').append(card);
});

/* ---------- Galería ---------- */
let filter = {group: 'todo', style: null};
let visible = [];

groups.forEach(g => {
  const b = document.createElement('button');
  b.role = 'tab';
  b.dataset.group = g.key;
  b.textContent = g.title;
  const n = g.cats ? photos.filter(p => g.cats.includes(p.category)).length : photos.length;
  const c = document.createElement('small'); c.textContent = n; b.append(c);
  b.addEventListener('click', () => setFilter(g.key, null));
  $('tabs').append(b);
});

function setFilter(group, style) {
  filter = {group, style};
  renderGallery();
}
function renderGallery() {
  const g = groups.find(x => x.key === filter.group);
  visible = photos.filter(p => (!g.cats || g.cats.includes(p.category)) && (!filter.style || subOf.get(p.id) === filter.style));
  $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.group === filter.group)));
  const subs = subgroups[filter.group];
  $('subtabs').hidden = !subs;
  if (subs) {
    $('subtabs').setAttribute('aria-label', filter.group === 'mates' ? 'Estilo de mate' : 'Tipo de bombilla');
    $('subtabs').replaceChildren(...[{key: null, title: filter.group === 'mates' ? 'Todos los estilos' : 'Todas'}, ...subs].map(s => {
      const b = document.createElement('button');
      b.textContent = s.title;
      if (s.ids) { const c = document.createElement('small'); c.textContent = ' ' + s.ids.length; b.append(c); }
      b.setAttribute('aria-pressed', String(s.key === filter.style));
      b.addEventListener('click', () => setFilter(filter.group, s.key));
      return b;
    }));
  }
  $('gallery-count').textContent = visible.length + (visible.length === 1 ? ' foto' : ' fotos');
  const cards = visible.map((p, i) => {
    const b = document.createElement('button');
    b.className = 'tile';
    b.style.setProperty('--d', Math.min(i, 16) * 25 + 'ms');
    const img = new Image();
    img.loading = 'lazy'; img.decoding = 'async'; img.alt = p.title; img.src = src(p);
    const cap = document.createElement('span');
    cap.textContent = p.title;
    b.append(img, cap);
    b.addEventListener('click', () => openViewer(i));
    return b;
  });
  $('grid').replaceChildren(...cards);
}
renderGallery();

/* ---------- Visor ---------- */
let current = 0;
function labelFor(p) {
  if (p.category === 'Mates') return 'Mate · ' + mateStyles.find(s => s.key === subOf.get(p.id)).title.toLowerCase();
  if (p.category === 'Bombillas') return 'Bombilla · ' + bombillaTypes.find(s => s.key === subOf.get(p.id)).title.toLowerCase();
  return catLabel[p.category] || p.category;
}
function showPhoto(i) {
  current = (i + visible.length) % visible.length;
  const p = visible[current];
  $('lb-img').src = src(p);
  $('lb-img').alt = p.title;
  $('lb-title').textContent = p.title;
  $('lb-cat').textContent = labelFor(p);
  $('lb-ask').href = waLink('¡Hola LB Platería! Me interesa esta pieza: ' + p.title + ' (' + labelFor(p) + ').');
  [...$('lb-thumbs').children].forEach((t, k) => {
    t.setAttribute('aria-current', String(k === current));
    if (k === current) t.scrollIntoView({block: 'nearest', inline: 'center'});
  });
  const multi = visible.length > 1;
  $('lb-prev').hidden = $('lb-next').hidden = !multi;
}
function openViewer(i) {
  $('lb-thumbs').replaceChildren(...visible.map((p, k) => {
    const t = document.createElement('button');
    t.setAttribute('aria-label', p.title);
    const img = new Image(); img.src = src(p); img.alt = ''; img.loading = 'lazy';
    t.append(img);
    t.addEventListener('click', () => showPhoto(k));
    return t;
  }));
  $('viewer').showModal();
  document.body.classList.add('locked');
  history.pushState({viewer: true}, '');
  showPhoto(i);
}
function closeViewer() {
  if (!$('viewer').open) return;
  if (history.state && history.state.viewer) history.back();
  else $('viewer').close();
}
$('viewer').addEventListener('close', () => document.body.classList.remove('locked'));
window.addEventListener('popstate', () => { if ($('viewer').open) $('viewer').close(); });
$('lb-close').addEventListener('click', closeViewer);
$('lb-prev').addEventListener('click', () => showPhoto(current - 1));
$('lb-next').addEventListener('click', () => showPhoto(current + 1));
$('viewer').addEventListener('cancel', e => { e.preventDefault(); closeViewer(); });
$('viewer').addEventListener('click', e => { if (e.target === $('viewer') || e.target.classList.contains('lb')) closeViewer(); });
$('viewer').addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showPhoto(current - 1);
  if (e.key === 'ArrowRight') showPhoto(current + 1);
});
let touchX = null;
$('lb-img').addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, {passive: true});
$('lb-img').addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showPhoto(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

