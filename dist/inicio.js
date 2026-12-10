'use strict';

/* ---------- Inicio: mini reel (playa + mate Tere) en loop, sin sonido ---------- */
(() => {
  const section = document.getElementById('inicio');
  const video = document.getElementById('giro-video');
  const steps = [...section.querySelectorAll('.giro-step')];
  const fill = document.getElementById('giro-fill');
  const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Los textos acompañan al video: playa → "hechos a mano"; mate Tere → "con tu nombre"; final → precio
  const CORTES = [4.2, 7.0];
  let active = -1;

  function sync() {
    const t = video.currentTime;
    const k = t < CORTES[0] ? 0 : t < CORTES[1] ? 1 : 2;
    if (k !== active) {
      active = k;
      steps.forEach((s, i) => s.classList.toggle('on', i === k));
    }
    if (video.duration) fill.style.transform = 'scaleX(' + (t / video.duration).toFixed(4) + ')';
    if (!video.paused) requestAnimationFrame(sync);
  }
  video.addEventListener('play', () => requestAnimationFrame(sync));
  video.addEventListener('seeked', sync);

  if (quiet) {
    // Con "reducir movimiento" no arranca solo: queda el botón de play
    video.controls = true;
  } else {
    video.play().catch(() => { video.controls = true; });
    // Si el inicio no se ve, se pausa para no gastar batería
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {}); else video.pause();
    }, {threshold: 0.15}).observe(section);
  }
  sync();
})();

/* ---------- Cómo se hace: la línea se llena y los videos se activan ---------- */
(() => {
  const list = document.getElementById('pasos');
  const items = [...list.querySelectorAll('.paso')];
  const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const video = e.target.querySelector('video');
      if (e.isIntersecting) {
        e.target.classList.add('visto');
        if (!quiet) video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, {threshold: 0.45});
  items.forEach(li => io.observe(li));
  // Con "reducir movimiento" activado no arrancan solos: se muestran los controles para darles play
  if (quiet) list.querySelectorAll('video').forEach(v => { v.controls = true; v.preload = 'metadata'; });

  let ticking = false;
  function update() {
    ticking = false;
    const r = list.getBoundingClientRect();
    const mid = window.innerHeight * 0.6;
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    list.style.setProperty('--fill', p.toFixed(4));
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, {passive: true});
  update();
})();
