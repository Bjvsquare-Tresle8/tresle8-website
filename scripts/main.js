// TRESLE8 Editorial Website Runtime
// 1. Silky pause-on-hover clickable 4-column right-slanted hero cards
// 2. Continuous scroll-scrubbed cinematic module theatre (lerp-smoothed 60fps RAF)
// 3. Preloaded instant-swap 18-module directory
// 4. Full-screen image lightbox

(function () {
  'use strict';

  const screens = window.TRESLE8_SCREENS || [];
  const cinemaSteps = window.TRESLE8_CINEMA_STEPS || [];
  const heroColumns = window.TRESLE8_HERO_COLUMNS || [];
  const screenById = new Map(screens.map((s) => [s.id, s]));

  // Preload all 20 screenshots cleanly so directory & lightbox swaps are instant
  screens.forEach((s) => {
    const pre = new Image();
    pre.src = s.screenshot;
  });

  // ── 1. Navbar Scroll & Mobile Drawer ───────────────────────────────────
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const syncHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '×' : '≡';
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '≡';
      });
    });
  }

  // ── 2. 4-Column Right-Slanted Clickable Hero Wall ──────────────────────
  const wallGrid = document.getElementById('hero-wall-grid');

  function makeHeroCard(screen, duplicate) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-card';
    btn.setAttribute('aria-label', `Open ${screen.name}`);
    if (duplicate) btn.tabIndex = -1;

    const img = document.createElement('img');
    img.src = screen.screenshot;
    img.alt = `${screen.name} screen`;
    img.loading = 'eager';
    img.decoding = 'async';

    const cap = document.createElement('div');
    cap.className = 'hero-card-caption';
    cap.innerHTML = `<span>${screen.name}</span><span>View ↗</span>`;

    btn.appendChild(img);
    btn.appendChild(cap);
    btn.addEventListener('click', () => openLightbox(screen.id));
    return btn;
  }

  if (wallGrid) {
    heroColumns.forEach((col) => {
      const colEl = document.createElement('div');
      colEl.className = 'marquee-col';
      colEl.dataset.dir = col.direction;
      colEl.style.setProperty('--dur', col.duration);

      const track = document.createElement('div');
      track.className = 'marquee-track';

      for (let dup = 0; dup < 2; dup += 1) {
        const group = document.createElement('div');
        group.className = 'marquee-group';
        if (dup === 1) group.setAttribute('aria-hidden', 'true');
        col.items.forEach((id) => {
          const s = screenById.get(id);
          if (s) group.appendChild(makeHeroCard(s, dup === 1));
        });
        track.appendChild(group);
      }

      colEl.appendChild(track);
      wallGrid.appendChild(colEl);
    });
  }

  // ── 3. Continuous Scroll-Scrubbed Cinematic Module Theatre ─────────────
  const cinemaSection = document.getElementById('showcase');
  const cinemaRail = document.getElementById('cinema-rail');
  const cinemaCopyStack = document.getElementById('cinema-copy-stack');
  const cinemaStage = document.getElementById('cinema-stage');
  const cinemaMobile = document.getElementById('cinema-mobile');

  const railButtons = [];
  const copyEls = [];
  const slideEls = [];

  if (cinemaSection && cinemaRail && cinemaCopyStack && cinemaStage) {
    const N = cinemaSteps.length;
    cinemaSection.style.height = `${N * 92 + 50}vh`;

    cinemaSteps.forEach((step, idx) => {
      const s = screenById.get(step.id);
      if (!s) return;

      // Left quiet progress bar
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'rail-seg';
      seg.setAttribute('aria-label', `Scroll to ${step.title}`);
      seg.addEventListener('click', () => scrollToCinemaStep(idx));
      cinemaRail.appendChild(seg);
      railButtons.push(seg);

      // Left editorial narrative block (minimal: title + 1 crisp sentence + link)
      const copy = document.createElement('article');
      copy.className = 'cinema-copy-item';
      copy.innerHTML = `
        <h2>${step.title}</h2>
        <p>${step.lead}</p>
        <button type="button" class="cinema-inspect-link">Full screen ↗</button>
      `;
      const inspectBtn = copy.querySelector('.cinema-inspect-link');
      if (inspectBtn) inspectBtn.addEventListener('click', () => openLightbox(step.id));
      cinemaCopyStack.appendChild(copy);
      copyEls.push(copy);

      // Right 3D perspective image frame
      const slide = document.createElement('button');
      slide.type = 'button';
      slide.className = 'cinema-slide';
      slide.setAttribute('aria-label', `Open ${step.title} full screen`);
      slide.innerHTML = `<img src="${s.screenshot}" alt="${step.title} interface" loading="eager" />`;
      slide.addEventListener('click', () => openLightbox(step.id));
      cinemaStage.appendChild(slide);
      slideEls.push(slide);

      // Mobile fallback card
      if (cinemaMobile) {
        const mob = document.createElement('article');
        mob.className = 'cinema-mobile-card';
        mob.innerHTML = `
          <h2>${step.title}</h2>
          <p>${step.lead}</p>
          <img src="${s.screenshot}" alt="${step.title}" loading="lazy" />
        `;
        mob.querySelector('img')?.addEventListener('click', () => openLightbox(step.id));
        cinemaMobile.appendChild(mob);
      }
    });

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

    function getTargetScrollProgress() {
      const rect = cinemaSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = Math.max(1, cinemaSection.offsetHeight - vh);
      const entryOffset = vh * 0.55;
      const raw = (entryOffset - rect.top) / (scrollable + entryOffset);
      return clamp(raw, 0, 1);
    }

    function scrollToCinemaStep(index) {
      const rect = cinemaSection.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const vh = window.innerHeight;
      const scrollable = Math.max(1, cinemaSection.offsetHeight - vh);
      const frac = N > 1 ? index / (N - 1) : 0;
      const targetY = sectionTop + frac * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let currentP = getTargetScrollProgress();
    let targetP = currentP;
    let rafId = null;

    function renderCinemaFrame(p) {
      const introEnd = 0.11;
      const introT = easeOutCubic(clamp(p / introEnd, 0, 1));
      const deckP = clamp((p - introEnd) / (1 - introEnd), 0, 1);
      const floatIdx = deckP * (N - 1);
      const nearestIdx = Math.round(floatIdx);

      railButtons.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === nearestIdx);
      });

      for (let i = 0; i < N; i += 1) {
        const delta = floatIdx - i;
        const slide = slideEls[i];
        const copy = copyEls[i];
        if (!slide || !copy) continue;

        let opacity = 0;
        let tx = 0;
        let ty = 0;
        let scale = 1;
        let rotX = 0;
        let rotY = 0;
        let rotZ = 0;

        let copyOp = 0;
        let copyY = 26;

        if (i === 0 && p < introEnd) {
          // Cinematic opening: File Vault unfolds out of a slanted right-tilted card into full focus
          opacity = 0.15 + 0.85 * introT;
          tx = (1 - introT) * 7;
          ty = (1 - introT) * 70;
          scale = 0.78 + 0.22 * introT;
          rotX = (1 - introT) * 9;
          rotY = (1 - introT) * -12;
          rotZ = (1 - introT) * -5;
          copyOp = easeOutCubic(clamp((introT - 0.2) / 0.8, 0, 1));
          copyY = (1 - copyOp) * 28;
        } else if (Math.abs(delta) < 1.15) {
          if (delta <= 0) {
            const u = clamp(1 + delta, 0, 1);
            const e = easeOutCubic(u);
            opacity = e;
            ty = (1 - e) * 84;
            scale = 0.86 + 0.14 * e;
            rotX = (1 - e) * 10;
            rotY = (1 - e) * -5;
            copyOp = clamp((u - 0.35) / 0.65, 0, 1);
            copyY = (1 - copyOp) * 24;
          } else {
            const u = clamp(1 - delta, 0, 1);
            const out = 1 - u;
            opacity = Math.pow(u, 1.35);
            ty = -out * 64;
            scale = 1 - out * 0.11;
            rotX = -out * 5;
            copyOp = clamp((u - 0.35) / 0.65, 0, 1);
            copyY = -(1 - copyOp) * 20;
          }
        }

        const isActive = i === nearestIdx && opacity > 0.45;
        slide.style.opacity = opacity.toFixed(3);
        slide.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
        slide.style.zIndex = String(isActive ? 10 : Math.max(1, Math.round(opacity * 8)));
        slide.classList.toggle('is-interactive', isActive);

        copy.style.opacity = copyOp.toFixed(3);
        copy.style.transform = `translate3d(0, ${copyY.toFixed(1)}px, 0)`;
        copy.classList.toggle('is-interactive', isActive);
      }
    }

    function tick() {
      const diff = targetP - currentP;
      if (reducedMotion || Math.abs(diff) < 0.0004) {
        currentP = targetP;
        renderCinemaFrame(currentP);
        rafId = null;
        return;
      }
      currentP += diff * 0.14;
      renderCinemaFrame(currentP);
      rafId = window.requestAnimationFrame(tick);
    }

    function requestUpdate() {
      targetP = getTargetScrollProgress();
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    renderCinemaFrame(currentP);
  }

  // ── 4. Instant-Swap 18-Module Directory ────────────────────────────────
  const dirList = document.getElementById('directory-list');
  const dirImg = document.getElementById('dir-img');
  const dirShotBtn = document.getElementById('dir-shot-btn');
  const dirTitle = document.getElementById('dir-title');
  const dirDesc = document.getElementById('dir-desc');
  const dirBullets = document.getElementById('dir-bullets');
  const dirOpenBtn = document.getElementById('dir-open-btn');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));

  const moduleRows = screens.filter((s) => s.id !== 'core-hub' && s.id !== 'marketplace');
  let activeModuleId = moduleRows[0]?.id || '';

  function selectDirectoryModule(id) {
    const s = screenById.get(id);
    if (!s) return;
    activeModuleId = id;
    if (dirImg) {
      dirImg.src = s.screenshot;
      dirImg.alt = `${s.name} interface`;
    }
    if (dirTitle) dirTitle.textContent = s.name;
    if (dirDesc) dirDesc.textContent = s.tagline;
    if (dirOpenBtn) dirOpenBtn.onclick = () => openLightbox(s.id);
    if (dirShotBtn) dirShotBtn.onclick = () => openLightbox(s.id);
    if (dirList) {
      dirList.querySelectorAll('.directory-row').forEach((r) => {
        r.classList.toggle('is-active', r.dataset.id === id);
      });
    }
  }

  function renderDirectory(filter) {
    if (!dirList) return;
    dirList.innerHTML = '';
    const items = moduleRows.filter((s) =>
      filter === 'all' ? true : s.filterGroups.includes(filter)
    );
    items.forEach((s) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'directory-row';
      row.dataset.id = s.id;
      row.innerHTML = `
        <span class="directory-row-name">${s.name}</span>
        <span class="directory-row-cat">${s.category}</span>
      `;
      row.addEventListener('mouseenter', () => selectDirectoryModule(s.id));
      row.addEventListener('focus', () => selectDirectoryModule(s.id));
      row.addEventListener('click', () => selectDirectoryModule(s.id));
      dirList.appendChild(row);
    });
    const nextId = items.some((x) => x.id === activeModuleId) ? activeModuleId : items[0]?.id;
    if (nextId) selectDirectoryModule(nextId);
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-pressed', String(t === tab));
      });
      renderDirectory(tab.dataset.filter || 'all');
    });
  });
  renderDirectory('all');

  // ── 5. Full-Screen Image Viewer Lightbox ───────────────────────────────
  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lb-title');
  const lbCat = document.getElementById('lb-cat');
  const lbImg = document.getElementById('lb-img');
  const lbDesc = document.getElementById('lb-desc');
  const lbList = document.getElementById('lb-list');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let lbIdx = -1;
  let lastFocusEl = null;

  function renderLightbox(idx) {
    lbIdx = (idx + screens.length) % screens.length;
    const s = screens[lbIdx];
    if (lbTitle) lbTitle.textContent = s.name;
    if (lbCat) lbCat.textContent = s.category;
    if (lbImg) {
      lbImg.src = s.screenshot;
      lbImg.alt = `${s.name} full screen`;
    }
    if (lbDesc) lbDesc.textContent = s.tagline;
  }

  function openLightbox(id) {
    const idx = screens.findIndex((s) => s.id === id);
    if (idx === -1 || !lightbox) return;
    lastFocusEl = document.activeElement;
    renderLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') lastFocusEl.focus();
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(lbIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(lbIdx + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(lbIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(lbIdx + 1);
  });
})();
