'use strict';

const $ = id => document.getElementById(id);
const photos = new Map(album.map(photo => [photo.id, photo]));
const photoModel = new Map(models.flatMap(model => model.views.map(id => [id, model])));
const featured = [31, 19, 28].map(id => photos.get(id));
const sections = [
  {key: 'mates', title: 'Mates', cover: 31},
  {key: 'bombillas', title: 'Bombillas', cover: 6},
  {key: 'joyeria', title: 'Joyería', cover: 30},
  {key: 'otros', title: 'Otros', cover: 51},
  {key: 'hebillas', title: 'Hebillas', cover: 28, parent: 'otros'},
  {key: 'rastras', title: 'Rastras', cover: 51, parent: 'otros'},
  {key: 'ponchos', title: 'Ponchos', cover: 48, parent: 'otros'},
  {key: 'sujetadores', title: 'Sujetadores', cover: 53, parent: 'otros'},
  {key: 'accesorios', title: 'Cucharitas y accesorios', cover: 25, parent: 'otros'}
];
const storageKey = 'lbplateria.modelos-guardados.v1';
let saved = new Set();
try {
  const value = localStorage.getItem(storageKey);
  if (value === null) {
    const previous = JSON.parse(localStorage.getItem('lbplateria.guardadas.v1') || '[]');
    if (Array.isArray(previous)) saved = new Set(previous.map(id => photoModel.get(id)?.id).filter(Boolean));
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } else {
    const ids = JSON.parse(value);
    if (Array.isArray(ids)) saved = new Set(ids.filter(id => models.some(model => model.id === id)));
  }
} catch {}

let slide = 0;
let activeModel;
let viewIndex = 0;
let original = false;
let opener;
let currentRoute = '';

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
function routeLink(label, key) {
  const link = document.createElement('a');
  link.href = key ? '#catalogo/' + key : '#catalogo';
  link.textContent = label;
  return link;
}
function closeNav() {
  $('nav').classList.remove('open');
  $('nav-toggle').setAttribute('aria-expanded', 'false');
  $('nav-toggle').setAttribute('aria-label', 'Abrir menú');
}
function syncRoute() {
  const key = location.hash.split('/')[1] || '';
  currentRoute = (key === 'guardados' || sections.some(section => section.key === key)) ? key : '';
  $('query').value = '';
  closeNav();
  render();
  if (location.hash.startsWith('#catalogo')) {
    $('catalogo').scrollIntoView();
    $('catalog-title').focus({preventScroll:true});
  }
}
function refreshSaveButton(btn, model) {
  const isSaved = saved.has(model.id);
  btn.setAttribute('aria-pressed', String(isSaved));
  btn.setAttribute('aria-label', (isSaved ? 'Quitar de guardados: ' : 'Guardar: ') + model.title);
}
function toggleSave(model) {
  if (saved.has(model.id)) saved.delete(model.id);
  else saved.add(model.id);
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
  render();
  if ($('viewer').open) updateViewer();
}
function cardContents(link, cover, label, title) {
  link.className = 'card-open';
  const stage = document.createElement('span');
  stage.className = 'photo';
  const img = new Image();
  img.loading = 'lazy';
  img.decoding = 'async';
  img.alt = '';
  img.src = src(photos.get(cover));
  stage.append(img);
  const meta = document.createElement('small');
  meta.textContent = label;
  const heading = document.createElement('strong');
  heading.textContent = title;
  link.append(stage);
  if (label) link.append(meta);
  link.append(heading);
}
function categoryCard(section) {
  const card = document.createElement('article');
  card.className = 'card category-card';
  const link = routeLink('', section.key);
  const children = sections.filter(child => child.parent === section.key);
  const count = models.filter(model => photos.get(model.views[0]).category === section.title).length;
  const label = children.length ? children.length + ' categorías' : count + (count === 1 ? ' modelo' : ' modelos');
  cardContents(link, section.cover, label, section.title);
  card.append(link);
  return card;
}
function modelCard(model) {
  const card = document.createElement('article');
  card.className = 'card';
  const open = button('', 'card-open', () => openViewer(model));
  const category = photos.get(model.views[0]).category;
  const showCategory = !sections.some(section => section.key === currentRoute && section.title === category);
  cardContents(open, model.views[0], showCategory ? category : '', model.title);
  const save = button('', 'card-save', () => {
    toggleSave(model);
    ($(save.id) || $('saved')).focus({preventScroll:true});
  });
  save.id = 'save-' + model.id;
  open.id = 'card-' + model.id;
  save.append(icon('bookmark'));
  refreshSaveButton(save, model);
  card.append(open, save);
  return card;
}
function render() {
  const section = sections.find(item => item.key === currentRoute);
  const favorites = currentRoute === 'guardados';
  const query = normalize($('query').value.trim());
  const children = sections.filter(child => child.parent === section?.key);
  const categoryIndex = !favorites && !query && children.length > 0;
  const title = favorites ? 'Modelos guardados' : section?.title || (query ? 'Resultados de búsqueda' : 'El catálogo');
  $('catalog-title').textContent = title;
  $('saved-count').textContent = saved.size;
  $('saved').setAttribute('aria-label', 'Ver modelos guardados (' + saved.size + ')');
  $('saved').setAttribute('aria-pressed', String(favorites));
  const crumbs = $('breadcrumbs');
  crumbs.hidden = !currentRoute;
  crumbs.replaceChildren();
  if (currentRoute) {
    crumbs.append(routeLink('Catálogo', ''));
    if (section?.parent) crumbs.append(routeLink('Otros', 'otros'));
    const here = document.createElement('span');
    here.setAttribute('aria-current', 'page');
    here.textContent = title;
    crumbs.append(here);
  }
  let cards;
  if (categoryIndex) {
    cards = children.map(categoryCard);
  } else {
    const results = models.filter(model => {
      const category = photos.get(model.views[0]).category;
      if (favorites && !saved.has(model.id)) return false;
      if (section && section.title !== category && !children.some(child => child.title === category)) return false;
      const terms = [model.title, model.aliases || '', category, ...model.views.flatMap(id => [photos.get(id).title, photos.get(id).ref])];
      return normalize(terms.join(' ')).includes(query);
    });
    cards = results.map(modelCard);
  }
  $('cards').replaceChildren(...cards);
  $('result-count').textContent = cards.length + (categoryIndex ? ' categorías' : cards.length === 1 ? ' modelo' : ' modelos');
  $('empty').hidden = cards.length > 0;
  $('empty-title').textContent = favorites && !saved.size ? 'Tu selección está vacía' : 'No encontramos modelos';
  $('empty-copy').textContent = favorites && !saved.size ? 'Tocá el marcador de un modelo para guardarlo en este dispositivo.' : 'Probá con otro nombre o categoría.';
}
function setSlide(index) {
  slide = index;
  const photo = featured[index];
  $('hero-img').src = src(photo);
  $('hero-img').alt = photo.title;
  $('caption-name').textContent = photoModel.get(photo.id).title;
  $('hero-art').setAttribute('aria-label', 'Ver ' + photoModel.get(photo.id).title);
  $('slide-no').textContent = '0' + (index + 1);
  [...$('slide-buttons').children].forEach((btn, i) => btn.setAttribute('aria-pressed', String(index === i)));
}
function updateViewer() {
  const photo = photos.get(activeModel.views[viewIndex]);
  const total = activeModel.views.length;
  $('view-image').src = src(photo, original);
  $('view-image').alt = photo.title + (original ? ', fotografía original' : ', presentación sin fondo');
  $('view-title').textContent = activeModel.title;
  $('view-cat').textContent = photo.category;
  $('view-ref').textContent = photo.title;
  $('studio-mode').setAttribute('aria-pressed', String(!original));
  $('original-mode').setAttribute('aria-pressed', String(original));
  $('view-save').querySelector('span').textContent = saved.has(activeModel.id) ? 'Modelo guardado' : 'Guardar modelo';
  refreshSaveButton($('view-save'), activeModel);
  $('view-index').textContent = 'Vista ' + (viewIndex + 1) + ' de ' + total;
  $('prev-photo').parentElement.hidden = total < 2;
}
function openViewer(model, photoId = model.views[0]) {
  opener = document.activeElement;
  activeModel = model;
  viewIndex = model.views.indexOf(photoId);
  original = false;
  updateViewer();
  $('viewer').showModal();
}
function step(direction) {
  viewIndex = (viewIndex + direction + activeModel.views.length) % activeModel.views.length;
  updateViewer();
}
featured.forEach((photo, i) => {
  const btn = button('', '', () => setSlide(i));
  btn.setAttribute('aria-label', 'Destacar ' + photoModel.get(photo.id).title);
  $('slide-buttons').append(btn);
});
window.addEventListener('hashchange', syncRoute);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#catalogo"]');
  if (link && link.hash === location.hash) syncRoute();
});
$('nav-toggle').addEventListener('click', () => {
  const open = $('nav').classList.toggle('open');
  $('nav-toggle').setAttribute('aria-expanded', String(open));
  $('nav-toggle').setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeNav(); });
$('saved').addEventListener('click', () => { location.hash = currentRoute === 'guardados' ? 'catalogo' : 'catalogo/guardados'; });
$('query').addEventListener('input', render);
$('reset').addEventListener('click', () => {
  if (location.hash === '#catalogo') syncRoute();
  else location.hash = 'catalogo';
});
function openFeatured() {
  const photo = featured[slide];
  openViewer(photoModel.get(photo.id), photo.id);
}
$('hero-art').addEventListener('click', openFeatured);
$('hero-caption').addEventListener('click', openFeatured);
$('view-save').addEventListener('click', () => toggleSave(activeModel));
$('studio-mode').addEventListener('click', () => { original = false; updateViewer(); });
$('original-mode').addEventListener('click', () => { original = true; updateViewer(); });
$('prev-photo').addEventListener('click', () => step(-1));
$('next-photo').addEventListener('click', () => step(1));
$('close-view').addEventListener('click', () => $('viewer').close());
$('viewer').addEventListener('click', event => { if (event.target === $('viewer')) $('viewer').close(); });
$('viewer').addEventListener('close', () => {
  const target = opener?.isConnected ? opener : $(opener?.id) || $('saved');
  target?.focus({preventScroll:true});
});
$('viewer').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});
setSlide(0);
syncRoute();
