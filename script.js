/* ============================================
   PORTFOLIO SCRIPT — Yacine
   ============================================ */

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mX = 0, mY = 0, fX = 0, fY = 0;

document.addEventListener('mousemove', e => {
  mX = e.clientX; mY = e.clientY;
  cursor.style.left = mX + 'px';
  cursor.style.top  = mY + 'px';
});
(function animateCursor() {
  fX += (mX - fX) * 0.12;
  fY += (mY - fY) * 0.12;
  cursorFollower.style.left = fX + 'px';
  cursorFollower.style.top  = fY + 'px';
  requestAnimationFrame(animateCursor);
})();

document.querySelectorAll('a, button, [data-tilt], .fb, .tnb, .ti').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    cursorFollower.style.width  = '54px';
    cursorFollower.style.height = '54px';
    cursorFollower.style.borderColor = 'rgba(168,85,247,.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorFollower.style.width  = '34px';
    cursorFollower.style.height = '34px';
    cursorFollower.style.borderColor = 'rgba(124,58,237,.55)';
  });
});

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightNav();
});
function highlightNav() {
  const scrollY = window.scrollY + 120;
  document.querySelectorAll('section[id]').forEach(sec => {
    const link = document.querySelector(`.nl[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight);
  });
}

// ---- HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const [s1, s2, s3] = hamburger.querySelectorAll('span');
  s1.style.transform = open ? 'rotate(45deg) translate(5px,5px)'  : '';
  s2.style.opacity   = open ? '0' : '';
  s3.style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
navLinks.querySelectorAll('.nl').forEach(l => l.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ---- PARTICLES ----
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 45; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 2.5 + 1;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      --dur:${Math.random()*14+10}s;
      --op:${Math.random()*.4+.1};
      --dx:${(Math.random()-.5)*180}px;
      animation-delay:${Math.random()*14}s;
    `;
    container.appendChild(p);
  }
})();

// ---- SCROLL REVEAL ----
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// ---- COUNTER ANIMATION ----
function animateCount(el) {
  const target = +el.dataset.target;
  const start  = performance.now();
  const dur    = 1800;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  })(start);
}
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.hs-num').forEach(animateCount);
    }
  }, { threshold: 0.6 }).observe(statsSection);
}

// ---- SKILL BARS ----
document.querySelectorAll('.sb').forEach(bar => {
  const skill = bar.dataset.skill;
  const pct   = bar.dataset.pct;
  bar.innerHTML = `
    <div class="sbr">
      <div class="sbr-lbl"><span>${skill}</span><span>${pct}%</span></div>
      <div class="sbr-track"><div class="sbr-fill" data-w="${pct}"></div></div>
    </div>`;
});
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sbr-fill').forEach(f => {
        setTimeout(() => { f.style.width = f.dataset.w + '%'; }, 150);
      });
    }
  });
}, { threshold: 0.2 }).observe(document.querySelector('.skills-grid') || document.body);

// ---- PROJECT FILTER ----
document.querySelectorAll('.fb').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.fb').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.proj-card').forEach(card => {
      const show = filter === 'all' || (card.dataset.category || '').includes(filter);
      card.style.opacity    = show ? '1' : '0';
      card.style.transform  = show ? 'scale(1)'  : 'scale(0.93)';
      card.style.pointerEvents = show ? 'auto' : 'none';
      card.style.transition = 'opacity .35s ease, transform .35s ease';
    });
  });
});

// ---- TESTIMONIALS SLIDER ----
const track  = document.getElementById('testTrack');
const tPrev  = document.getElementById('tPrev');
const tNext  = document.getElementById('tNext');
const dotsEl = document.getElementById('tDots');

if (track && tPrev && tNext && dotsEl) {
  const cards   = track.querySelectorAll('.test-card');
  const perView = window.innerWidth < 700 ? 1 : 2;
  const maxIdx  = Math.ceil(cards.length / perView) - 1;
  let   cur     = 0;

  for (let i = 0; i <= maxIdx; i++) {
    const d = document.createElement('div');
    d.className = 'tdot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(d);
  }

  function goTo(idx) {
    cur = Math.max(0, Math.min(idx, maxIdx));
    const w = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${cur * w * perView}px)`;
    dotsEl.querySelectorAll('.tdot').forEach((d, i) => d.classList.toggle('active', i === cur));
  }

  tNext.addEventListener('click', () => goTo(cur + 1 > maxIdx ? 0 : cur + 1));
  tPrev.addEventListener('click', () => goTo(cur - 1 < 0 ? maxIdx : cur - 1));

  let ap = setInterval(() => goTo(cur + 1 > maxIdx ? 0 : cur + 1), 5000);
  track.addEventListener('mouseenter', () => clearInterval(ap));
  track.addEventListener('mouseleave', () => { ap = setInterval(() => goTo(cur + 1 > maxIdx ? 0 : cur + 1), 5000); });
}

// ---- CONTACT FORM ----
const cForm   = document.getElementById('contactForm');
const formOk  = document.getElementById('formOk');
const sbmBtn  = document.getElementById('submitBtn');
const btnTxt  = document.getElementById('btnTxt');

if (cForm) {
  cForm.addEventListener('submit', e => {
    e.preventDefault();
    btnTxt.textContent = '⏳ Sending...';
    sbmBtn.disabled = true;
    setTimeout(() => {
      formOk.classList.add('show');
      cForm.reset();
      btnTxt.textContent = 'Send Request 🚀';
      sbmBtn.disabled = false;
      setTimeout(() => formOk.classList.remove('show'), 5000);
    }, 1500);
  });
}

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// ---- 3D TILT ON SERVICE CARDS ----
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - .5) * 12;
    const y = ((e.clientY - r.top)  / r.height - .5) * 12;
    el.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// ---- FADE IN ON LOAD ----
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity .5s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});
