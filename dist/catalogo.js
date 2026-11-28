'use strict';

const $ = id => document.getElementById(id);
const categories = ['Todas', 'Mates', 'Bombillas', 'Joyería', 'Hebillas', 'Rastras', 'Ponchos', 'Sujetadores', 'Cucharitas y accesorios'];
const featured = [31, 19, 28].map(id => album.find(photo => photo.id === id));
const storageKey = 'lbplateria.guardadas.v1';
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(ids)) saved = new Set(ids.filter(id => album.some(photo => photo.id === id)));
} catch {}
let category = 'Todas';
let onlySaved = false;
let visibleCount = 12;
let visiblePhotos = [];
let activePhoto;
let gallery = [];
let slide = 0;
let original = false;

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function src(photo, showOriginal = false) {
  return 'fotos/' + (showOriginal ? 'original-' : 'pieza-') + String(photo.id).padStart(2, '0') + '.webp';
}
function icon(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#' + id);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}
function button(text, css, action) {
  const btn = document.createElement('button');
  btn.className = css;
  btn.textContent = text;
  btn.addEventListener('click', action);
  return btn;
}
function selectCategory(next, favorites = false) {
  category = next;
  onlySaved = favorites;
  visibleCount = 12;
  $('query').value = '';
  closeNav();
  render();
}
function closeNav() {
  $('nav').classList.remove('open');
  $('nav-toggle').setAttribute('aria-expanded', 'false');
  $('nav-toggle').setAttribute('aria-label', 'Abrir menú');
}
function refreshSaveButton(btn, photo) {
  const isSaved = saved.has(photo.id);
  btn.setAttribute('aria-pressed', String(isSaved));
  btn.setAttribute('aria-label', (isSaved ? 'Quitar de guardadas: ' : 'Guardar: ') + photo.title);
}
function toggleSave(photo) {
  if (saved.has(photo.id)) saved.delete(photo.id);
  else saved.add(photo.id);
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
  render();
  if ($('viewer').open) updateViewer();
}
function makeCard(photo) {
  const card = document.createElement('article');
  card.className = 'card';
  const open = button('', 'card-open', () => openViewer(photo, visiblePhotos));
  const stage = document.createElement('span');
  stage.className = 'photo';
  const img = new Image();
  img.loading = 'lazy';
  img.decoding = 'async';
  img.alt = '';
  img.src = src(photo);
  stage.append(img);
  const group = document.createElement('small');
  group.textContent = photo.category;
  const title = document.createElement('strong');
  title.textContent = photo.title;
  open.append(stage, group, title);
  const save = button('', 'card-save', () => {
    toggleSave(photo);
    const replacement = document.getElementById('save-' + photo.id);
    (replacement || $('saved')).focus({preventScroll:true});
  });
  save.id = 'save-' + photo.id;
  open.id = 'card-' + photo.id;
  save.append(icon('bookmark'));
  refreshSaveButton(save, photo);
  card.append(open, save);
  return card;
}
function render() {
  const query = normalize($('query').value.trim());
  visiblePhotos = album.filter(photo =>
    (!onlySaved || saved.has(photo.id)) &&
    (category === 'Todas' || photo.category === category) &&
    normalize([photo.title, photo.category, photo.ref].join(' ')).includes(query)
  );
  $('catalog-title').textContent = onlySaved ? 'Fotos guardadas' : 'El catálogo';
  $('saved-count').textContent = saved.size;
  $('saved').setAttribute('aria-label', 'Ver fotos guardadas (' + saved.size + ')');
  $('saved').setAttribute('aria-pressed', String(onlySaved));
  $('filters').querySelectorAll('button').forEach(btn => btn.setAttribute('aria-pressed', String(btn.textContent === category)));
  const items = visiblePhotos.slice(0, visibleCount);
  $('cards').replaceChildren(...items.map(makeCard));
  const total = visiblePhotos.length;
  $('result-count').textContent = total + (total === 1 ? ' fotografía' : ' fotografías');
  $('empty').hidden = total > 0;
  $('empty-title').textContent = onlySaved && !saved.size ? 'Tu selección está vacía' : 'No encontramos fotografías';
  $('empty-copy').textContent = onlySaved && !saved.size ? 'Tocá el marcador de una foto para guardarla en este dispositivo.' : 'Probá con otra categoría o palabra.';
  $('more').hidden = items.length >= total;
  $('progress').textContent = total ? items.length + ' de ' + total + (total === 1 ? ' fotografía' : ' fotografías') : '';
}
function setSlide(index) {
  slide = index;
  const photo = featured[index];
  $('hero-img').src = src(photo);
  $('hero-img').alt = photo.title;
  $('caption-name').textContent = photo.title;
  $('hero-art').setAttribute('aria-label', 'Ver ' + photo.title);
  $('slide-no').textContent = '0' + (index + 1);
  [...$('slide-buttons').children].forEach((btn, i) => btn.setAttribute('aria-pressed', String(index === i)));
}
function updateViewer() {
  const index = gallery.indexOf(activePhoto);
  const img = $('view-image');
  img.src = src(activePhoto, original);
  img.alt = activePhoto.title + (original ? ', fotografía original' : ', presentación sin fondo');
  $('view-title').textContent = activePhoto.title;
  $('view-cat').textContent = activePhoto.category;
  $('view-ref').textContent = 'Foto del álbum · ' + activePhoto.ref;
  $('studio-mode').setAttribute('aria-pressed', String(!original));
  $('original-mode').setAttribute('aria-pressed', String(original));
  $('view-save').querySelector('span').textContent = saved.has(activePhoto.id) ? 'Guardada' : 'Guardar fotografía';
  refreshSaveButton($('view-save'), activePhoto);
  $('view-index').textContent = (index + 1) + ' / ' + gallery.length;
  $('prev-photo').disabled = $('next-photo').disabled = gallery.length < 2;
}
let opener;
function openViewer(photo, list) {
  opener = document.activeElement;
  gallery = list.slice();
  activePhoto = photo;
  original = false;
  updateViewer();
  $('viewer').showModal();
}
function step(direction) {
  const next = (gallery.indexOf(activePhoto) + direction + gallery.length) % gallery.length;
  activePhoto = gallery[next];
  updateViewer();
}
categories.forEach(name => $('filters').append(button(name, 'chip', () => {
  category = name; visibleCount = 12; render();
})));
featured.forEach((photo, i) => {
  const btn = button('', '', () => setSlide(i));
  btn.setAttribute('aria-label', 'Destacar ' + photo.title);
  $('slide-buttons').append(btn);
});
document.querySelectorAll('[data-cat]').forEach(link => link.addEventListener('click', () => selectCategory(link.dataset.cat)));
$('nav-toggle').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('nav-toggle').setAttribute('aria-expanded', String(open));
  $('nav-toggle').setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeNav(); });
$('saved').addEventListener('click', () => {
  selectCategory('Todas', !onlySaved);
  $('catalogo').scrollIntoView();
});
$('query').addEventListener('input', () => { visibleCount = 12; render(); });
$('reset').addEventListener('click', () => selectCategory('Todas'));
$('more').addEventListener('click', () => {
  const first = visiblePhotos[visibleCount];
  visibleCount += 12; render();
  if (first) $('card-' + first.id).focus({preventScroll:true});
});
$('hero-art').addEventListener('click', () => openViewer(featured[slide], featured));
$('hero-caption').addEventListener('click', () => openViewer(featured[slide], featured));
$('view-save').addEventListener('click', () => toggleSave(activePhoto));
$('studio-mode').addEventListener('click', () => { original = false; updateViewer(); });
$('original-mode').addEventListener('click', () => { original = true; updateViewer(); });
$('prev-photo').addEventListener('click', () => step(-1));
$('next-photo').addEventListener('click', () => step(1));
$('close-view').addEventListener('click', () => $('viewer').close());
$('viewer').addEventListener('click', e => { if (e.target === $('viewer')) $('viewer').close(); });
$('viewer').addEventListener('close', () => {
  const target = opener?.isConnected ? opener : document.getElementById(opener?.id) || $('saved');
  target?.focus({preventScroll:true});
});
$('viewer').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});
setSlide(0);
render();
