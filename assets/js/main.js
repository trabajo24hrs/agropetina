/**
 * AGROPETTINA - Primary Agricultural Production Platform Logic
 * Core JS: Agronomic Catalog, Real-time Search, Farm Photo Gallery & Lightbox,
 * Theme Toggle, Stats Counter, FAQ Accordion & Contact Form.
 * Note: Export quotations redirect directly to Bio Cuyo Exportaciones S.A.
 */

const BIOCUYO_URL = 'https://biocuyoexportaciones.com.ar';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initProductCatalog();
  initFarmGallery();
  initStatsCounter();
  initFaqAccordion();
  initContactForm();
});

/* ==========================================================================
   THEME TOGGLER (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('agropetina_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('agropetina_theme', nextTheme);
      showToast(nextTheme === 'dark' ? '🌙 Modo Oscuro activado' : '☀️ Modo Claro activado');
    });
  }
}

/* ==========================================================================
   NAVIGATION & SCROLL EFFECTS
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navWrapper = document.querySelector('.nav-wrapper');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 120;
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navWrapper.classList.toggle('mobile-open');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navWrapper.classList.remove('mobile-open');
    });
  });
}

/* ==========================================================================
   OFFICIAL PRODUCT CATALOG DATA (AGRONOMIC FOCUS — NO LOGISTICS DATA)
   Nota: Textos descriptivos, tenores de aromatización y fincas de origen
   estructurados para actualización directa con los textos definitivos de la cliente.
   ========================================================================== */
const PRODUCTS_DATA = [
  {
    id: 'ajo-morado',
    contactValue: 'ajo-morado',
    name: 'Ajo Morado',
    category: 'ajos',
    categoryName: 'Especialidad en Ajo',
    badge: 'Variedad Insignia',
    badgeType: 'garlic',
    image: 'assets/images/ajo-morado-10.jpg',
    placeholderIcon: '🧄',
    description: 'Una de nuestras dos variedades insignia cultivadas en Mendoza. Bulbos firmes con estrías violáceas intensas, gran equilibrio aromático y cosecha temprana en el Valle de Uco.',
    aroma: 'Aromático equilibrado y penetrante',
    finca: 'Fincas en Valle de Uco, Mendoza',
    harvestTime: 'Noviembre – Enero',
    specs: {
      cultivar: 'Ajo Morado (Cultivo primario Agropettina)',
      fincas: 'Valle de Uco, Mendoza (detalle de fincas de origen provisto por Agropettina)',
      aromaProfile: 'Tenor de aromatización intenso y balanceado, ideal para consumo fresco y gastronomía',
      harvest: 'Noviembre – Enero (cosecha temprana)',
      curing: 'Secado natural cuidando temperatura y humedad para el cierre natural de las túnicas',
      sanidad: 'Semillas 100% libres de virus mediante trabajos en laboratorios especializados'
    }
  },
  {
    id: 'ajo-colorado',
    contactValue: 'ajo-colorado',
    name: 'Ajo Colorado',
    category: 'ajos',
    categoryName: 'Especialidad en Ajo',
    badge: 'Variedad Insignia',
    badgeType: 'garlic',
    image: 'assets/images/ajo-colorado-12.jpg',
    placeholderIcon: '🧄',
    description: 'Segunda variedad insignia de Agropettina adaptada al terruño mendocino. De piel rojiza vibrante, tallo firme y el perfil más intenso y aromático de nuestra producción.',
    aroma: 'Alto tenor aromático e intenso en paladar',
    finca: 'Fincas en Valle de Uco, Mendoza',
    harvestTime: 'Enero – Febrero',
    specs: {
      cultivar: 'Ajo Colorado (Cultivo primario Agropettina)',
      fincas: 'Valle de Uco, Mendoza (detalle de fincas de origen provisto por Agropettina)',
      aromaProfile: 'Alto tenor de aromatización y sabor picante característico del terruño cuyano',
      harvest: 'Enero – Febrero',
      curing: 'Secado natural cuidando temperatura y humedad para evitar la deshidratación prematura',
      sanidad: 'Semillas 100% libres de virus mediante trabajos en laboratorios especializados'
    }
  },
  {
    id: 'cebolla',
    contactValue: 'cebolla',
    name: 'Cebolla (Amarilla y Roja)',
    category: 'cebollas',
    categoryName: 'Cultivos Complementarios',
    badge: 'Producción Primaria',
    badgeType: 'gold',
    image: null, // Reemplazar por fotografía real de cultivo de cebolla provista por la cliente
    placeholderIcon: '🧅',
    placeholderLabel: 'Fotografía real de cebolla próximamente',
    description: 'Cultivada en rotación agronómica en nuestras fincas del Valle de Uco. Bulbos uniformes, túnicas firmes y excelente calidad para abastecer el mercado interno y alianzas comerciales.',
    aroma: 'Perfil aromático fresco y definido',
    finca: 'Fincas en Valle de Uco, Mendoza',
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
    name: 'Zanahoria',
    category: 'zanahorias',
    categoryName: 'Cultivos Complementarios',
    badge: 'Producción de Campo',
    badgeType: 'green',
    image: null, // Reemplazar por fotografía real de cultivo de zanahoria provista por la cliente
    placeholderIcon: '🥕',
    placeholderLabel: 'Fotografía real de zanahoria próximamente',
    description: 'Producida en suelos seleccionados del Valle de Uco con agua pura de deshielo. Raíces firmes, crujientes y de gran dulzor natural orientadas principalmente al mercado interno.',
    aroma: 'Dulzor natural y frescura de campo',
    finca: 'Fincas en Valle de Uco, Mendoza',
    harvestTime: 'Producción escalonada de temporada',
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

function initProductCatalog() {
  renderCatalog();

  const catPills = document.querySelectorAll('#catalogo .cat-pill');
  catPills.forEach(pill => {
    pill.addEventListener('click', () => {
      catPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-category');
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
  if (modalOverlay && modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        modalOverlay.classList.remove('active');
      }
    });
  }
}

function renderPhotoPlaceholderMarkup(icon, label, sublabel = 'Fotografía real de finca provista por Agropettina') {
  return `
    <div class="real-photo-placeholder">
      <div class="placeholder-icon-ring">${icon}</div>
      <span class="placeholder-title">${label}</span>
      <span class="placeholder-sub">${sublabel}</span>
    </div>
  `;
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
      prod.finca.toLowerCase().includes(searchQuery);

    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="catalog-empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <h3>No encontramos productos que coincidan</h3>
        <p>Probá con otros términos como "ajo morado", "ajo colorado", "cebolla" o "zanahoria".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(prod => {
    const badgeClass = prod.badgeType === 'garlic' ? 'badge-garlic' :
                       prod.badgeType === 'gold' ? 'badge-gold' : 'badge-green';

    const mediaHtml = prod.image
      ? `<img src="${prod.image}" alt="${prod.name} - Agropettina Valle de Uco" loading="lazy">`
      : renderPhotoPlaceholderMarkup(prod.placeholderIcon || '🌱', prod.placeholderLabel || 'Fotografía real próximamente');

    return `
      <article class="product-card" data-id="${prod.id}">
        <div class="product-image-container">
          ${mediaHtml}
          <div class="product-badge-overlay">
            <span class="badge ${badgeClass}">${prod.badge}</span>
          </div>
          <div class="product-calibers-tag">${prod.harvestTime}</div>
        </div>
        <div class="product-info">
          <div class="product-category-meta">${prod.categoryName}</div>
          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.description}</p>

          <div class="product-specs-pills">
            <span class="spec-chip">🌿 ${prod.aroma}</span>
            <span class="spec-chip">📍 ${prod.finca}</span>
          </div>

          <div class="product-actions">
            <button class="btn btn-secondary btn-sm btn-detail" onclick="openProductModal('${prod.id}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              Ver Ficha Agronómica
            </button>
            <a
              href="${BIOCUYO_URL}"
              target="_blank"
              rel="noopener"
              class="btn-add-quote"
              title="Cotizar exportación en Bio Cuyo Exportaciones S.A."
              aria-label="Cotizar ${prod.name} en Bio Cuyo Exportaciones S.A."
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Product Agronomic Sheet Modal (No logistics / container quantities)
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
    if (prod.image) {
      modalImageHolder.innerHTML = `<img id="modalProductImg" src="${prod.image}" alt="${prod.name}">`;
    } else {
      modalImageHolder.innerHTML = renderPhotoPlaceholderMarkup(
        prod.placeholderIcon || '🌱',
        prod.placeholderLabel || 'Fotografía real próximamente'
      );
    }
  }

  if (modalTitle) modalTitle.textContent = prod.name;
  if (modalCat) modalCat.textContent = prod.categoryName;
  if (modalDesc) modalDesc.textContent = prod.description;

  if (modalSpecsList) {
    modalSpecsList.innerHTML = `
      <tr><td>Variedad / Cultivo:</td><td>${prod.specs.cultivar}</td></tr>
      <tr><td>Fincas de origen:</td><td>${prod.specs.fincas}</td></tr>
      <tr><td>Tenor de aromatización:</td><td>${prod.specs.aromaProfile}</td></tr>
      <tr><td>Época de cosecha:</td><td>${prod.specs.harvest}</td></tr>
      <tr><td>Secado y curado:</td><td>${prod.specs.curing}</td></tr>
      <tr><td>Sanidad vegetal:</td><td>${prod.specs.sanidad}</td></tr>
    `;
  }

  if (modalContactBtn) {
    modalContactBtn.onclick = () => {
      modal.classList.remove('active');
      const subjectSelect = document.getElementById('contactSubject');
      if (subjectSelect && prod.contactValue) {
        subjectSelect.value = prod.contactValue;
      }
    };
  }

  modal.classList.add('active');
};

/* ==========================================================================
   DEDICATED FARM PHOTO GALLERY & LIGHTBOX (ZERO AI IMAGES)
   ========================================================================== */
const FARM_GALLERY_DATA = [
  {
    id: 'gal-finca-cordillera',
    category: 'fincas',
    categoryLabel: 'Fincas y Montaña',
    title: 'Fincas con Vista a la Cordillera de los Andes',
    caption: 'Espacio reservado para las fotografías reales de nuestras fincas y paisajes cordilleranos en el Valle de Uco.',
    image: null, // Reemplazar por fotografía real provista por la cliente
    placeholderIcon: '🏔️',
    featured: false
  },
  {
    id: 'gal-ajo-morado-campo',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Ajo Morado Recién Cosechado',
    caption: 'Control de calidad en campo durante la cosecha temprana de Ajo Morado en nuestras fincas.',
    image: 'assets/images/ajo-morado-11.jpg',
    featured: false
  },
  {
    id: 'gal-ajo-colorado-mano',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Ajo Colorado — Selección en Finca',
    caption: 'Bulbos firmes de Ajo Colorado con piel rojiza intensa y gran expresión aromática.',
    image: 'assets/images/ajo-colorado-12.jpg',
    featured: false
  },
  {
    id: 'gal-cultivo-riego',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Cultivo y Riego Localizado',
    caption: 'Crecimiento vigoroso de plantas de ajo con manejo preciso de humedad y nutrición.',
    image: 'assets/images/lab-instalacion.jpg',
    featured: false
  },
  {
    id: 'gal-ajo-colorado-detalle',
    category: 'cultivos',
    categoryLabel: 'Cultivos en Campo',
    title: 'Estructura Interna — Ajo Colorado',
    caption: 'Dientes compactos, sanos y de intensa coloración que distinguen al ajo del Valle de Uco.',
    image: 'assets/images/ajo-colorado-10.jpg',
    featured: false
  },
  {
    id: 'gal-labores-suelo',
    category: 'fincas',
    categoryLabel: 'Fincas y Montaña',
    title: 'Labores Agrícolas en Campo',
    caption: 'Espacio reservado para fotografías reales de preparación de suelo, siembra y cosecha en nuestras fincas.',
    image: null, // Reemplazar por fotografía real provista por la cliente
    placeholderIcon: '🚜',
    featured: false
  },
  {
    id: 'gal-invernadero',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Multiplicación Controlada de Plantines',
    caption: 'Lotes en invernadero que protegen el vigor y la sanidad inicial de la semilla.',
    image: 'assets/images/lab-invernadero.jpg',
    featured: false
  },
  {
    id: 'gal-laboratorio-semillas',
    category: 'labores',
    categoryLabel: 'Sanidad y Labores',
    title: 'Semillas 100% Libres de Virus',
    caption: 'Propagación en laboratorio especializado que garantiza sanidad genética desde el origen.',
    image: 'assets/images/lab-semillas.jpg',
    featured: false
  }
];

let activeGalleryFilter = 'todas';

function initFarmGallery() {
  renderFarmGallery();

  const filterButtons = document.querySelectorAll('[data-gallery-filter]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGalleryFilter = btn.getAttribute('data-gallery-filter');
      renderFarmGallery();
    });
  });

  // Lightbox modal handlers
  const lightbox = document.getElementById('galleryLightboxModal');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  if (lightbox && lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }
}

function renderFarmGallery() {
  const grid = document.getElementById('farmGalleryGrid');
  if (!grid) return;

  const items = FARM_GALLERY_DATA.filter(item =>
    activeGalleryFilter === 'todas' || item.category === activeGalleryFilter
  );

  grid.innerHTML = items.map(item => {
    if (item.image) {
      return `
        <figure class="farm-gallery-item ${item.featured && activeGalleryFilter === 'todas' ? 'featured' : ''}" onclick="openGalleryLightbox('${item.id}')" tabindex="0" role="button" aria-label="Ampliar fotografía: ${item.title}">
          <img src="${item.image}" alt="${item.title} - Agropettina" loading="lazy">
          <span class="gallery-cat-badge">${item.categoryLabel}</span>
          <figcaption class="farm-gallery-overlay">
            <h4>${item.title}</h4>
            <p>${item.caption}</p>
          </figcaption>
        </figure>
      `;
    }

    return `
      <div class="farm-gallery-item farm-gallery-pending ${item.featured && activeGalleryFilter === 'todas' ? 'featured' : ''}">
        <span class="gallery-cat-badge">${item.categoryLabel}</span>
        ${renderPhotoPlaceholderMarkup(item.placeholderIcon || '📷', item.title, 'Fotografía real próximamente')}
      </div>
    `;
  }).join('');
}

window.openGalleryLightbox = function(itemId) {
  const item = FARM_GALLERY_DATA.find(g => g.id === itemId);
  if (!item || !item.image) return;

  const lightbox = document.getElementById('galleryLightboxModal');
  const img = document.getElementById('lightboxImg');
  const cat = document.getElementById('lightboxCategory');
  const title = document.getElementById('lightboxTitle');
  const caption = document.getElementById('lightboxCaption');

  if (img) {
    img.src = item.image;
    img.alt = item.title;
  }
  if (cat) cat.textContent = item.categoryLabel;
  if (title) title.textContent = item.title;
  if (caption) caption.textContent = item.caption;

  if (lightbox) lightbox.classList.add('active');
};

/* ==========================================================================
   ANIMATED STATS COUNTER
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
  }, { threshold: 0.5 });

  statsElements.forEach(el => observer.observe(el));
}

function animateCounter(el, target) {
  const duration = 1600;
  const startTime = performance.now();
  const isYear = target >= 1900 && target <= 2100;
  const startValue = isYear ? 1990 : 0;

  function formatNum(val) {
    return isYear ? val.toString() : val.toLocaleString('es-ES');
  }

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(startValue + easeOut * (target - startValue));

    if (el.childNodes[0]) {
      el.childNodes[0].textContent = formatNum(current);
    }

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else if (el.childNodes[0]) {
      el.childNodes[0].textContent = formatNum(target);
    }
  }

  requestAnimationFrame(updateCount);
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(other => other.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* ==========================================================================
   INTERNAL CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg> Enviando consulta...
      `;
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        showToast('🎉 ¡Gracias por escribirnos! Nuestro equipo de Agropettina se comunicará a la brevedad.');
      }, 1100);
    });
  }
}

/* ==========================================================================
   TOAST HELPER
   ========================================================================== */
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
  }, 3500);
}
