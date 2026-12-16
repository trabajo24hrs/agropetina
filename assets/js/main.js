/**
 * AGROPETTINA S.A.S. — Editorial Agritech Interaction Layer
 * Preloader curtain, scroll manifesto illumination, interactive variety showcase,
 * 3-stage laboratory switcher, agronomic catalog + modal sheet, editorial lightbox,
 * KPI counters, FAQ accordion & contact form.
 */

const BIOCUYO_URL = 'https://biocuyoexportaciones.com.ar';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollChrome();
  initMobileDrawer();
  initScrollReveals();
  initVarietyShowcase();
  initLabSwitcher();
  initProductCatalog();
  initFarmGallery();
  initStatsCounter();
  initFaqAccordion();
  initContactForm();
});

/* ==========================================================================
   00. SIGNATURE PRELOADER CURTAIN
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('sitePreloader');
  const barFill = document.getElementById('preloaderBarFill');
  const counter = document.getElementById('preloaderCounter');

  if (!preloader) {
    document.body.classList.remove('is-loading');
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    preloader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    return;
  }

  const duration = 820;
  const start = performance.now();
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    if (barFill) barFill.style.width = '100%';
    if (counter) counter.textContent = '100%';
    setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      triggerHeroReveals();
    }, 160);
  }

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const pct = Math.round(eased * 100);

    if (barFill) barFill.style.width = `${pct}%`;
    if (counter) counter.textContent = `${String(pct).padStart(2, '0')}%`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      finish();
    }
  }

  requestAnimationFrame(step);
  // Failsafe so the page is never blocked
  setTimeout(finish, 1800);
}

function triggerHeroReveals() {
  document.querySelectorAll('.hero-section [data-reveal]').forEach(el => {
    const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
    setTimeout(() => el.classList.add('is-visible'), delay);
  });
}

/* ==========================================================================
   01. SCROLL CHROME: HEADER STATE, PROGRESS BAR, PARALLAX & MANIFESTO
   ========================================================================== */
function initScrollChrome() {
  const header = document.getElementById('topHeader');
  const progressBar = document.getElementById('scrollProgressBar');
  const heroImg = document.getElementById('heroParallaxImg');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const manifesto = document.getElementById('manifestoReveal');
  const phrases = manifesto ? manifesto.querySelectorAll('.manifesto-phrase') : [];

  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // Header light/dark transition
    if (header) {
      header.classList.toggle('scrolled', scrollY > 70);
    }

    // Reading progress line
    if (progressBar && docHeight > 0) {
      const pct = Math.min((scrollY / docHeight) * 100, 100);
      progressBar.style.width = `${pct}%`;
    }

    // Subtle Hero parallax
    if (heroImg && scrollY < window.innerHeight * 1.25) {
      heroImg.style.transform = `translate3d(0, ${scrollY * 0.16}px, 0) scale(1.03)`;
    }

    // Active navigation tracking
    const probe = scrollY + 160;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (probe >= top && probe < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });

    // Manifesto phrase progressive illumination
    if (manifesto && phrases.length) {
      const rect = manifesto.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewH * 0.82 - rect.top) / (rect.height + viewH * 0.28)));
      const litCount = Math.ceil(progress * phrases.length);
      phrases.forEach((phrase, idx) => {
        phrase.classList.toggle('is-lit', idx < Math.max(1, litCount));
      });
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  onScroll();
}

/* ==========================================================================
   MOBILE FULLSCREEN DRAWER
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const header = document.getElementById('topHeader');
  if (!toggleBtn || !drawer) return;

  function setDrawer(open) {
    toggleBtn.classList.toggle('is-open', open);
    drawer.classList.toggle('is-open', open);
    if (header) header.classList.toggle('drawer-active', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('drawer-open', open);
  }

  toggleBtn.addEventListener('click', () => {
    setDrawer(!drawer.classList.contains('is-open'));
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawer(false);
    }
  });
}

/* ==========================================================================
   SCROLL REVEALS
   ========================================================================== */
function initScrollReveals() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay') || '0', 10);
        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => {
    if (!el.closest('.hero-section')) {
      observer.observe(el);
    }
  });
}

/* ==========================================================================
   04. INTERACTIVE VARIETY SHOWCASE (STAGE II — AGRARIAN OLIVE)
   ========================================================================== */
const VARIETY_SHOWCASE_DATA = {
  'ajo-morado': {
    code: 'VAR-01 · VARIEDAD INSIGNIA',
    window: 'NOVIEMBRE — ENERO',
    image: 'assets/images/ajo-morado-10.jpg',
    alt: 'Ajo Morado cosechado en fincas de Agropettina en Valle de Uco',
    intensity: 4,
    origin: 'Mercado Interno & Exportación (vía Bio Cuyo)',
    health: 'Semilla 100% libre de virus · Secado natural'
  },
  'ajo-colorado': {
    code: 'VAR-02 · VARIEDAD INSIGNIA',
    window: 'ENERO — FEBRERO',
    image: 'assets/images/ajo-colorado-14.jpg',
    alt: 'Bulbo de Ajo Colorado de piel rojiza intensa de Agropettina',
    intensity: 5,
    origin: 'Mercado Interno & Exportación (vía Bio Cuyo)',
    health: 'Semilla 100% libre de virus · Alta conservación'
  },
  'cebolla': {
    code: 'VAR-03 · ROTACIÓN AGRONÓMICA',
    window: 'ENERO — ABRIL',
    image: null,
    placeholderCode: 'CEB',
    placeholderTitle: 'Cebolla Amarilla y Roja — Valle de Uco',
    placeholderSub: 'Fotografía real de finca próximamente',
    intensity: 3,
    origin: 'Mercado Interno & Alianzas Comerciales',
    health: 'Rotación sustentable de suelos mendocinos'
  },
  'zanahoria': {
    code: 'VAR-04 · PRODUCCIÓN HORTÍCOLA',
    window: 'COSECHA ESCALONADA',
    image: null,
    placeholderCode: 'ZAN',
    placeholderTitle: 'Zanahoria de Campo — Valle de Uco',
    placeholderSub: 'Fotografía real de finca próximamente',
    intensity: 2,
    origin: 'Mercado Interno — Suelos Seleccionados',
    health: 'Agua pura de deshielo y Buenas Prácticas Agrícolas'
  }
};

function initVarietyShowcase() {
  const rows = document.querySelectorAll('.variety-row[data-variety]');
  const viewerMedia = document.getElementById('viewerMedia');
  const viewerCode = document.getElementById('viewerCode');
  const viewerWindow = document.getElementById('viewerWindow');
  const viewerMeter = document.getElementById('viewerMeter');
  const viewerOrigin = document.getElementById('viewerOrigin');
  const viewerHealth = document.getElementById('viewerHealth');

  if (!rows.length || !viewerMedia) return;

  function selectVariety(key) {
    const data = VARIETY_SHOWCASE_DATA[key];
    if (!data) return;

    rows.forEach(row => {
      const active = row.getAttribute('data-variety') === key;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-selected', String(active));
    });

    if (viewerCode) viewerCode.textContent = data.code;
    if (viewerWindow) viewerWindow.textContent = data.window;
    if (viewerOrigin) viewerOrigin.textContent = data.origin;
    if (viewerHealth) viewerHealth.textContent = data.health;

    if (viewerMeter) {
      const segs = viewerMeter.querySelectorAll('.meter-seg');
      segs.forEach((seg, idx) => {
        seg.classList.toggle('active', idx < data.intensity);
      });
    }

    viewerMedia.classList.add('is-transitioning');
    setTimeout(() => {
      if (data.image) {
        viewerMedia.innerHTML = `<img src="${data.image}" alt="${data.alt}">`;
      } else {
        viewerMedia.innerHTML = `
          <div class="viewer-placeholder">
            <div class="viewer-placeholder-mark">${data.placeholderCode}</div>
            <strong>${data.placeholderTitle}</strong>
            <span>${data.placeholderSub}</span>
          </div>
        `;
      }
      requestAnimationFrame(() => viewerMedia.classList.remove('is-transitioning'));
    }, 150);
  }

  rows.forEach(row => {
    const key = row.getAttribute('data-variety');
    row.addEventListener('click', () => selectVariety(key));
    row.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024) selectVariety(key);
    });
  });
}

/* ==========================================================================
   06. INTERACTIVE 3-STAGE LAB & SANIDAD SWITCHER
   ========================================================================== */
const LAB_STAGES = [
  {
    hudIndex: 'PROTOCOLO 01 / 03',
    hudStatus: '● SANEAMIENTO MERISTEMÁTICO ACTIVO',
    image: 'assets/images/lab-semillas.jpg',
    alt: 'Propagación in vitro de semillas libres de virus en laboratorio',
    title: 'PROPAGACIÓN IN VITRO EN LABORATORIO',
    caption: 'Frascos de cultivo meristemático que certifican material vegetal 100% libre de virus antes de pasar a invernadero.'
  },
  {
    hudIndex: 'PROTOCOLO 02 / 03',
    hudStatus: '● BARRERA ANTIVECTORES VERIFICADA',
    image: 'assets/images/lab-invernadero.jpg',
    alt: 'Lotes de multiplicación sanitaria controlada en invernadero',
    title: 'MULTIPLICACIÓN EN INVERNADERO CONTROLADO',
    caption: 'Lotes numerados en invernadero protegido que conservan el vigor inicial y la pureza genética de cada generación.'
  },
  {
    hudIndex: 'PROTOCOLO 03 / 03',
    hudStatus: '● CONTROL HÍDRICO Y CURADO NATURAL',
    image: 'assets/images/lab-instalacion.jpg',
    alt: 'Plantines de ajo con riego localizado en suelo del Valle de Uco',
    title: 'CAMPO, RIEGO LOCALIZADO Y SECADO NATURAL',
    caption: 'Seguimiento agronómico de precisión seguido de secado tradicional que permite el cierre natural de las túnicas.'
  }
];

function initLabSwitcher() {
  const stepBtns = document.querySelectorAll('.lab-step-card[data-lab-step]');
  const thumbBtns = document.querySelectorAll('.lab-thumb[data-lab-step]');
  const imgWrap = document.querySelector('.lab-frame-img-wrap');
  const mainImg = document.getElementById('labMainImg');
  const hudIndex = document.getElementById('labHudIndex');
  const hudStatus = document.getElementById('labHudStatus');
  const captionTitle = document.getElementById('labCaptionTitle');
  const captionText = document.getElementById('labCaptionText');

  if (!stepBtns.length || !mainImg) return;

  function setLabStage(index) {
    const stage = LAB_STAGES[index];
    if (!stage) return;

    stepBtns.forEach(btn => {
      const active = Number(btn.getAttribute('data-lab-step')) === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    thumbBtns.forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-lab-step')) === index);
    });

    if (hudIndex) hudIndex.textContent = stage.hudIndex;
    if (hudStatus) hudStatus.textContent = stage.hudStatus;
    if (captionTitle) captionTitle.textContent = stage.title;
    if (captionText) captionText.textContent = stage.caption;

    if (imgWrap) imgWrap.classList.add('is-swapping');
    setTimeout(() => {
      mainImg.src = stage.image;
      mainImg.alt = stage.alt;
      requestAnimationFrame(() => {
        if (imgWrap) imgWrap.classList.remove('is-swapping');
      });
    }, 140);
  }

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => setLabStage(Number(btn.getAttribute('data-lab-step'))));
  });

  thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => setLabStage(Number(btn.getAttribute('data-lab-step'))));
  });
}

/* ==========================================================================
   05. OFFICIAL PRODUCT CATALOG (AGRONOMIC FOCUS — NO LOGISTICS DATA)
   ========================================================================== */
const PRODUCTS_DATA = [
  {
    id: 'ajo-morado',
    contactValue: 'ajo-morado',
    code: 'AGR-01',
    name: 'Ajo Morado',
    category: 'ajos',
    categoryName: 'Especialidad en Ajo',
    badge: 'Variedad Insignia',
    badgeType: 'garlic',
    image: 'assets/images/ajo-morado-10.jpg',
    description: 'Una de nuestras dos variedades insignia cultivadas en Mendoza. Bulbos firmes con estrías violáceas intensas, gran equilibrio aromático y cosecha temprana en el Valle de Uco.',
    aroma: 'Aromático equilibrado y penetrante',
    finca: 'Valle de Uco, Mendoza',
    harvestTime: 'Noviembre – Enero',
    specs: {
      cultivar: 'Ajo Morado (Cultivo primario Agropettina)',
      fincas: 'Valle de Uco, Mendoza (detalle de fincas provisto por Agropettina)',
      aromaProfile: 'Tenor de aromatización intenso y balanceado, ideal para consumo fresco y gastronomía',
      harvest: 'Noviembre – Enero (cosecha temprana)',
      curing: 'Secado natural cuidando temperatura y humedad para el cierre natural de las túnicas',
      sanidad: 'Semillas 100% libres de virus mediante trabajos en laboratorios especializados'
    }
  },
  {
    id: 'ajo-colorado',
    contactValue: 'ajo-colorado',
    code: 'AGR-02',
    name: 'Ajo Colorado',
    category: 'ajos',
    categoryName: 'Especialidad en Ajo',
    badge: 'Variedad Insignia',
    badgeType: 'garlic',
    image: 'assets/images/ajo-colorado-12.jpg',
    description: 'Segunda variedad insignia de Agropettina adaptada al terruño mendocino. De piel rojiza vibrante, tallo firme y el perfil más intenso y aromático de nuestra producción.',
    aroma: 'Alto tenor aromático e intenso',
    finca: 'Valle de Uco, Mendoza',
    harvestTime: 'Enero – Febrero',
    specs: {
      cultivar: 'Ajo Colorado (Cultivo primario Agropettina)',
      fincas: 'Valle de Uco, Mendoza (detalle de fincas provisto por Agropettina)',
      aromaProfile: 'Alto tenor de aromatización y sabor picante característico del terruño cuyano',
      harvest: 'Enero – Febrero',
      curing: 'Secado natural cuidando temperatura y humedad para evitar la deshidratación prematura',
      sanidad: 'Semillas 100% libres de virus mediante trabajos en laboratorios especializados'
    }
  },
  {
    id: 'cebolla',
    contactValue: 'cebolla',
    code: 'AGR-03',
    name: 'Cebolla (Amarilla y Roja)',
    category: 'cebollas',
    categoryName: 'Cultivos Complementarios',
    badge: 'Producción Primaria',
    badgeType: 'olive',
    image: null,
    placeholderCode: 'CEB',
    placeholderLabel: 'Fotografía real de cebolla próximamente',
    description: 'Cultivada en rotación agronómica en nuestras fincas del Valle de Uco. Bulbos uniformes, túnicas firmes y excelente calidad para abastecer el mercado interno y alianzas comerciales.',
    aroma: 'Perfil aromático fresco y definido',
    finca: 'Valle de Uco, Mendoza',
    harvestTime: 'Enero – Abril',
    specs: {
      cultivar: 'Cebolla Amarilla y Cebolla Roja',
      fincas: 'Valle de Uco, Mendoza',
      aromaProfile: 'Aroma característico y equilibrio entre dulzor y picor natural',
      harvest: 'Enero – Abril',
      curing: 'Secado natural cuidando temperatura y humedad para el cierre natural de las túnicas',
      sanidad: 'Manejo agronómico sustentable con rotación de suelos'
    }
  },
  {
    id: 'zanahoria',
    contactValue: 'zanahoria',
    code: 'AGR-04',
    name: 'Zanahoria',
    category: 'zanahorias',
    categoryName: 'Cultivos Complementarios',
    badge: 'Producción de Campo',
    badgeType: 'olive',
    image: null,
    placeholderCode: 'ZAN',
    placeholderLabel: 'Fotografía real de zanahoria próximamente',
    description: 'Producida en suelos seleccionados del Valle de Uco con agua pura de deshielo. Raíces firmes, crujientes y de gran dulzor natural orientadas principalmente al mercado interno.',
    aroma: 'Dulzor natural y frescura de campo',
    finca: 'Valle de Uco, Mendoza',
    harvestTime: 'Temporada escalonada',
    specs: {
      cultivar: 'Zanahoria de campo',
      fincas: 'Valle de Uco, Mendoza',
      aromaProfile: 'Sabor dulce natural, textura crujiente y color naranja intenso',
      harvest: 'Producción escalonada según temporada',
      curing: 'Cosecha fresca cuidando condiciones de temperatura y humedad',
      sanidad: 'Buenas Prácticas Agrícolas y manejo responsable del recurso hídrico'
    }
  }
];

let activeCategory = 'todos';
let searchQuery = '';

function renderPhotoBlueprint(code, title, sub = 'Fotografía real de finca provista por Agropettina') {
  return `
    <div class="photo-blueprint-placeholder">
      <div class="blueprint-crosshair">${code}</div>
      <span class="blueprint-title">${title}</span>
      <span class="blueprint-sub">${sub}</span>
    </div>
  `;
}

function initProductCatalog() {
  renderCatalog();

  const tabBtns = document.querySelectorAll('#catalogo .tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeCategory = btn.getAttribute('data-category');
      renderCatalog();
    });
  });

  const searchInput = document.getElementById('catalogSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderCatalog();
    });
  }

  // Modal close handlers
  const modalOverlay = document.getElementById('productDetailModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function closeProductModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  if (modalOverlay && modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeProductModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeProductModal();
      }
    });
  }
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const filtered = PRODUCTS_DATA.filter(prod => {
    const matchesCat = activeCategory === 'todos' || prod.category === activeCategory;
    const matchesSearch = !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery) ||
      prod.description.toLowerCase().includes(searchQuery) ||
      prod.aroma.toLowerCase().includes(searchQuery) ||
      prod.harvestTime.toLowerCase().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="catalog-empty-state">
        <h3>Sin coincidencias en el catálogo</h3>
        <p>Probá buscando "Ajo Morado", "Ajo Colorado", "Cebolla" o "Zanahoria".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const tagClass = prod.badgeType === 'garlic' ? 'tag-garlic' : 'tag-olive';
    const mediaHtml = prod.image
      ? `<img src="${prod.image}" alt="${prod.name} — Agropettina Valle de Uco" loading="lazy">`
      : renderPhotoBlueprint(prod.placeholderCode || 'AGR', prod.placeholderLabel || 'Fotografía real próximamente');

    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-media">
          ${mediaHtml}
          <div class="product-media-badges">
            <span class="editorial-tag ${tagClass}">${prod.badge}</span>
            <span class="editorial-tag tag-harvest">${prod.harvestTime}</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-cat-line">${prod.code} · ${prod.categoryName}</div>
          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.description}</p>

          <div class="product-spec-rows">
            <div class="product-spec-row">
              <span>Perfil Aromático</span>
              <span>${prod.aroma}</span>
            </div>
            <div class="product-spec-row">
              <span>Origen</span>
              <span>${prod.finca}</span>
            </div>
          </div>

          <div class="product-card-actions">
            <button type="button" class="btn-kinetic btn-outline-dark btn-sm btn-detail" onclick="openProductModal('${prod.id}')">
              <span class="btn-label">Ver Ficha Agronómica</span>
              <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
            <a
              href="${BIOCUYO_URL}"
              target="_blank"
              rel="noopener"
              class="btn-external-icon"
              title="Cotizar exportación en Bio Cuyo Exportaciones S.A."
              aria-label="Cotizar ${prod.name} en Bio Cuyo Exportaciones S.A."
            >↗</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

window.openProductModal = function(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById('productDetailModal');
  const modalImageHolder = document.getElementById('modalImageHolder');
  const modalTitle = document.getElementById('modalProductTitle');
  const modalCat = document.getElementById('modalProductCategory');
  const modalDesc = document.getElementById('modalProductDesc');
  const modalSpecsList = document.getElementById('modalSpecsList');
  const modalContactBtn = document.getElementById('modalContactBtn');

  if (modalImageHolder) {
    modalImageHolder.innerHTML = prod.image
      ? `<img id="modalProductImg" src="${prod.image}" alt="${prod.name}">`
      : renderPhotoBlueprint(prod.placeholderCode || 'AGR', prod.placeholderLabel || 'Fotografía real próximamente');
  }

  if (modalTitle) modalTitle.textContent = prod.name;
  if (modalCat) modalCat.textContent = `${prod.code} · ${prod.categoryName}`;
  if (modalDesc) modalDesc.textContent = prod.description;

  if (modalSpecsList) {
    modalSpecsList.innerHTML = `
      <tr><td>Variedad / Cultivo</td><td>${prod.specs.cultivar}</td></tr>
      <tr><td>Fincas de origen</td><td>${prod.specs.fincas}</td></tr>
      <tr><td>Tenor aromático</td><td>${prod.specs.aromaProfile}</td></tr>
      <tr><td>Época de cosecha</td><td>${prod.specs.harvest}</td></tr>
      <tr><td>Secado y curado</td><td>${prod.specs.curing}</td></tr>
      <tr><td>Sanidad vegetal</td><td>${prod.specs.sanidad}</td></tr>
    `;
  }

  if (modalContactBtn) {
    modalContactBtn.onclick = () => {
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
      const subjectSelect = document.getElementById('contactSubject');
      if (subjectSelect && prod.contactValue) {
        subjectSelect.value = prod.contactValue;
      }
    };
  }

  if (modal) {
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }
};

/* ==========================================================================
   07. EDITORIAL FARM PHOTO GALLERY & LIGHTBOX (ZERO AI IMAGES)
   ========================================================================== */
const FARM_GALLERY_DATA = [
  {
    id: 'gal-cultivo-riego',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Cultivo y Riego Localizado en Valle de Uco',
    caption: 'Crecimiento vigoroso de plantas de ajo con manejo preciso de humedad y nutrición desde los primeros brotes.',
    image: 'assets/images/lab-instalacion.jpg',
    layoutClass: 'span-wide'
  },
  {
    id: 'gal-ajo-morado-campo',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Ajo Morado Recién Cosechado',
    caption: 'Control de calidad en campo durante la cosecha temprana de Ajo Morado bajo el cielo de Mendoza.',
    image: 'assets/images/ajo-morado-11.jpg',
    layoutClass: 'span-tall'
  },
  {
    id: 'gal-ajo-colorado-editorial',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Ajo Colorado — Perfil de Bulbo',
    caption: 'Túnicas firmes y coloración rojiza intensa que distinguen al Ajo Colorado cultivado por Agropettina.',
    image: 'assets/images/ajo-colorado-14.jpg',
    layoutClass: ''
  },
  {
    id: 'gal-ajo-colorado-mano',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Selección Directa en Finca',
    caption: 'Bulbos de Ajo Colorado con excelente sanidad y carácter aromático cuyano.',
    image: 'assets/images/ajo-colorado-12.jpg',
    layoutClass: ''
  },
  {
    id: 'gal-ajo-colorado-detalle',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Estructura Interna y Calibre',
    caption: 'Dientes compactos, sanos y de intensa pigmentación natural en cada lote cosechado.',
    image: 'assets/images/ajo-colorado-10.jpg',
    layoutClass: ''
  },
  {
    id: 'gal-invernadero',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Multiplicación Controlada de Plantines',
    caption: 'Lotes en invernadero protegido que resguardan el vigor y la sanidad inicial de la semilla.',
    image: 'assets/images/lab-invernadero.jpg',
    layoutClass: 'span-half'
  },
  {
    id: 'gal-laboratorio-semillas',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Semillas 100% Libres de Virus',
    caption: 'Propagación in vitro en laboratorio especializado que garantiza sanidad genética desde el origen.',
    image: 'assets/images/lab-semillas.jpg',
    layoutClass: 'span-half'
  },
  {
    id: 'gal-finca-cordillera',
    category: 'fincas',
    categoryLabel: 'Fincas y Montaña',
    title: 'Fincas con Vista a la Cordillera de los Andes',
    caption: 'Espacio reservado para fotografías reales de nuestras fincas y paisajes cordilleranos en el Valle de Uco.',
    image: null,
    placeholderCode: 'FIN',
    layoutClass: 'span-half'
  },
  {
    id: 'gal-labores-suelo',
    category: 'fincas',
    categoryLabel: 'Fincas y Montaña',
    title: 'Labores Agrícolas en Campo',
    caption: 'Espacio reservado para fotografías reales de preparación de suelo, siembra y cosecha en finca.',
    image: null,
    placeholderCode: 'CAM',
    layoutClass: 'span-half'
  }
];

let activeGalleryFilter = 'todas';
let lightboxVisibleItems = [];
let lightboxCurrentIndex = 0;

function initFarmGallery() {
  renderFarmGallery();

  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeGalleryFilter = btn.getAttribute('data-gallery-filter');
      renderFarmGallery();
    });
  });

  const lightbox = document.getElementById('galleryLightboxModal');
  const closeBtn = document.getElementById('lightboxCloseBtn');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  function stepLightbox(delta) {
    if (!lightboxVisibleItems.length) return;
    lightboxCurrentIndex = (lightboxCurrentIndex + delta + lightboxVisibleItems.length) % lightboxVisibleItems.length;
    updateLightboxContent(lightboxVisibleItems[lightboxCurrentIndex]);
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

function renderFarmGallery() {
  const grid = document.getElementById('farmGalleryGrid');
  if (!grid) return;

  const items = FARM_GALLERY_DATA.filter(item =>
    activeGalleryFilter === 'todas' || item.category === activeGalleryFilter
  );

  lightboxVisibleItems = items.filter(item => Boolean(item.image));

  grid.innerHTML = items.map(item => {
    const spanClass = activeGalleryFilter === 'todas' ? (item.layoutClass || '') : 'span-half';

    if (item.image) {
      return `
        <figure class="farm-gallery-item ${spanClass}" onclick="openGalleryLightbox('${item.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openGalleryLightbox('${item.id}')}" tabindex="0" role="button" aria-label="Ampliar fotografía: ${item.title}">
          <img src="${item.image}" alt="${item.title} — Agropettina" loading="lazy">
          <span class="gallery-cat-badge">${item.categoryLabel}</span>
          <figcaption class="farm-gallery-overlay">
            <h4>${item.title}</h4>
            <p>${item.caption}</p>
          </figcaption>
        </figure>
      `;
    }

    return `
      <div class="farm-gallery-item farm-gallery-pending ${spanClass}">
        <span class="gallery-cat-badge">${item.categoryLabel}</span>
        ${renderPhotoBlueprint(item.placeholderCode || 'IMG', item.title, 'Fotografía real próximamente')}
      </div>
    `;
  }).join('');
}

function updateLightboxContent(item) {
  if (!item) return;
  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const caption = document.getElementById('lightboxCaption');

  if (img) {
    img.src = item.image;
    img.alt = item.title;
  }
  if (cat) cat.textContent = `${item.categoryLabel} · ${String(lightboxCurrentIndex + 1).padStart(2, '0')} / ${String(lightboxVisibleItems.length).padStart(2, '0')}`;
  if (title) title.textContent = item.title;
  if (caption) caption.textContent = item.caption;
}

window.openGalleryLightbox = function(itemId) {
  const idx = lightboxVisibleItems.findIndex(g => g.id === itemId);
  if (idx === -1) return;

  lightboxCurrentIndex = idx;
  updateLightboxContent(lightboxVisibleItems[idx]);

  const lightbox = document.getElementById('galleryLightboxModal');
  if (lightbox) {
    lightbox.classList.add('active');
    document.body.classList.add('modal-open');
  }
};

/* ==========================================================================
   ANIMATED KPI COUNTERS
   ========================================================================== */
function initStatsCounter() {
  const statsElements = document.querySelectorAll('.stat-number[data-target]');
  if (!statsElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  statsElements.forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
  const duration = 1400;
  const startTime = performance.now();
  const isYear = target >= 1900 && target <= 2100;
  const startValue = isYear ? 1995 : 0;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(startValue + eased * (target - startValue));
    el.textContent = isYear ? String(current) : current.toLocaleString('es-AR');

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = isYear ? String(target) : target.toLocaleString('es-AR');
    }
  }

  requestAnimationFrame(step);
}

/* ==========================================================================
   09. SWISS FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   10. INTERNAL CONTACT FORM & TOAST
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const labelEl = submitBtn ? submitBtn.querySelector('.btn-label') : null;
    const originalText = labelEl ? labelEl.textContent : '';

    if (labelEl) labelEl.textContent = 'Enviando consulta...';
    if (submitBtn) submitBtn.disabled = true;

    setTimeout(() => {
      if (labelEl) labelEl.textContent = originalText;
      if (submitBtn) submitBtn.disabled = false;
      form.reset();
      showToast('Consulta recibida. Nuestro equipo de Agropettina se comunicará a la brevedad.');
    }, 900);
  });
}

let toastTimeout;
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3800);
}
