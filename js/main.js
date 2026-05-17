/* ============================================================
   TECSTRYDE – GLOBAL SHARED JS
   ============================================================ */

// ── LOADER ──
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const bar    = document.querySelector('.loader-bar-fill');
  if (!loader) return;
  if (bar) { setTimeout(() => { bar.style.width = '100%'; }, 60); }
  setTimeout(() => { loader.classList.add('hidden'); }, 1800);
});

// ── CUSTOM CURSOR (REMOVED) ──

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── ACTIVE NAV LINK ──
(function() {
  const links = document.querySelectorAll('.nav-links a, #mobile-nav a');
  const cur = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === cur || (cur === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ── MOBILE NAV ──
const burger  = document.querySelector('.nav-hamburger');
const mobileN = document.getElementById('mobile-nav');
const overlay = document.getElementById('overlay');
if (burger && mobileN && overlay) {
  const toggle = () => {
    burger.classList.toggle('open');
    mobileN.classList.toggle('open');
    overlay.classList.toggle('show');
  };
  burger.addEventListener('click', toggle);
  overlay.addEventListener('click', toggle);
  mobileN.querySelectorAll('a').forEach(a => a.addEventListener('click', toggle));
}

// ── BACK TO TOP ──
const backTop = document.getElementById('back-top');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 400);
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── REVEAL ON SCROLL & STAGGER CHILDREN (REMOVED) ──

// ── PARTICLES (REMOVED) ──

// ── COUNTER ──
document.querySelectorAll('[data-target]').forEach(c => {
  c.textContent = c.dataset.target;
});

// ── 3D TILT & PARALLAX (REMOVED) ──

// ── TABS (for filter/categories) ──
document.querySelectorAll('[data-tab-group]').forEach(group => {
  const id  = group.dataset.tabGroup;
  const btns = document.querySelectorAll(`[data-tab="${id}"]`);
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      group.querySelectorAll('[data-cat]').forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? '' : 'none';
      });
    });
  });
});

// ── TESTIMONIAL SLIDER ──
(function() {
  const track  = document.getElementById('testi-track');
  const prev   = document.getElementById('testi-prev');
  const next   = document.getElementById('testi-next');
  const dots   = document.querySelectorAll('.testi-dot');
  if (!track) return;
  let idx = 0;
  const cards = track.querySelectorAll('.testi-card');
  const total = cards.length;

  const go = (n) => {
    idx = (n + total) % total;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };
  if (prev) prev.addEventListener('click', () => go(idx - 1));
  if (next) next.addEventListener('click', () => go(idx + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  setInterval(() => go(idx + 1), 5500);
})();