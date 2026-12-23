/* ==========================================================================
   Controlador de páginas: Home, Nuestras obras, Detalle de obra y Servicios
   ========================================================================== */

(function () {
  const DATA = window.CANTIERE_DATA;
  const UI = window.CANTIERE_UI;
  const { esc, url, ICONS, Lightbox, renderObraCard, serviceSlugFromTipo } = UI;

  function findObra(slug) {
    return DATA.obras.find((o) => o.slug === slug);
  }

  /* ========================================================================
     1. HOME
     ======================================================================== */

  function renderHome(main, base) {
    const heroDeskFoto = DATA.site.heroDeskFoto;
    const heroMovilFoto = DATA.site.heroMovilFoto;
    const directorFoto = DATA.site.directorFoto;

    const heroDeskMedia = heroDeskFoto
      ? `<img class="foto-hero-desk" src="${url(base, heroDeskFoto)}" alt="${esc(DATA.site.heroDeskAlt)}">`
      : `<div class="foto-hero-placeholder">Fotos próximamente</div>`;

    const heroMovilMedia = heroMovilFoto
      ? `<img class="foto-hero-movil" src="${url(base, heroMovilFoto)}" alt="${esc(DATA.site.heroMovilAlt)}">`
      : `<div class="foto-hero-movil sin-fotos" style="aspect-ratio: 16 / 10">Fotos próximamente</div>`;

    const srvCards = DATA.servicios.map((s) => {
      const media = s.foto
        ? `<img class="card-srv-media" src="${url(base, s.foto)}" alt="${esc(s.fotoAlt)}" style="object-position: center ${esc(s.pos || '50%')}" loading="lazy">`
        : `<div class="card-srv-placeholder">Foto próximamente</div>`;
      return `
        <a href="${url(base, 'servicios/' + s.slug + '/')}" class="card-srv">
          ${media}
          <span class="h card-srv-title">${esc(s.nombre)}</span>
          <span class="card-srv-desc">${esc(s.bajada)}</span>
          <span class="card-srv-ver">Ver más${ICONS.arrowRight(16, 1.8)}</span>
        </a>
      `;
    }).join('');

    const directorMedia = directorFoto
      ? `<img class="estudio-foto" src="${url(base, directorFoto)}" alt="${esc(DATA.site.directorAlt)}" loading="lazy">`
      : `<div class="estudio-foto-placeholder">Foto próximamente</div>`;

    main.innerHTML = `
      <section class="wrap hero-sec">
        <div class="hero-copy">
          <span class="eyebrow">BUENOS AIRES, ARGENTINA</span>
          <h1 class="h h1-home">Diseñamos y construimos tu casa con vos.</h1>
          <p class="lead">Diseñamos y construimos casas, ampliaciones y reformas. El mismo equipo de principio a fin, con un presupuesto claro y la obra siempre a la vista.</p>
          <div class="btn-row">
            <a href="#contacto" class="btn btn-primary btn-movil">Contanos tu proyecto</a>
            <a href="#obras" class="btn btn-outline btn-movil">Ver obras</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stats-grid">
              <div class="hero-stat">
                <span class="h hero-stat-num">15+</span>
                <span class="hero-stat-label">obras terminadas</span>
              </div>
              <div class="hero-stat">
                <span class="h hero-stat-num">5+</span>
                <span class="hero-stat-label">años construyendo</span>
              </div>
            </div>
            <div class="hero-location">
              ${ICONS.pin(18, 2, '#2B2B2B')}
              <span>Trabajamos en <strong>Zona Norte y CABA</strong></span>
            </div>
          </div>
        </div>
        <div class="foto-hero">
          ${heroMovilMedia}
          ${heroDeskMedia}
          <div class="tarjeta-hero">
            <span class="tarjeta-hero-eyebrow">OBRA TERMINADA</span>
            <span class="tarjeta-hero-title">Sevilla 2954 · Barrio Parque, CABA</span>
          </div>
        </div>
      </section>

      <section id="servicios" class="wrap sec-servicios">
        <h2 class="h h2-section">Servicios</h2>
        <div class="grilla-srv">${srvCards}</div>
      </section>

      <section class="section-dark panel">
        <div class="wrap section-pad-md ahora-wrap">
          <div id="ahora-slide-slot"></div>
          <div class="fila-avance">
            <div class="carousel-controls">
              <button type="button" class="btn-circle-dark" id="ahora-prev" aria-label="Obra anterior">${ICONS.arrowLeft(18, 1.6)}</button>
              <span class="carousel-counter" id="ahora-counter">1 / 3</span>
              <button type="button" class="btn-circle-dark" id="ahora-next" aria-label="Obra siguiente">${ICONS.arrowRight(18, 1.6)}</button>
            </div>
            <a href="${DATA.site.instagramUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-movil">
              ${ICONS.instagram(18, 1.8)}Seguí el avance en Instagram
            </a>
          </div>
        </div>
      </section>

      <section id="obras" class="wrap section-pad sec-entregadas">
        <div class="sec-head-row">
          <h2 class="h h2-section">Obras entregadas</h2>
        </div>
        <div class="grilla-entregadas" id="home-entregadas-grid"></div>
        <div class="center-cta">
          <a href="${url(base, 'obras/')}" class="btn btn-outline btn-outline-wide btn-movil">Ver todas las obras</a>
        </div>
      </section>

      <section id="proceso" class="panel panel-light">
        <div class="wrap section-pad proceso-wrap">
          <div class="proceso-intro">
            <h2 class="h h2-section">Así trabajamos, paso a paso.</h2>
            <p class="lead-sm">Sabés en qué etapa está tu obra, qué sigue y cuánto cuesta cada parte.</p>
          </div>
          <ol class="pasos">
            <li class="pasos-card pasos-card-white">
              <span class="h paso-num">01</span>
              <span class="paso-title">Primer contacto</span>
              <span class="paso-desc">Nos contás qué necesitás y vemos el terreno o la casa.</span>
            </li>
            <li class="pasos-card pasos-card-white">
              <span class="h paso-num">02</span>
              <span class="paso-title">Proyecto y presupuesto</span>
              <span class="paso-desc">Diseñamos, lo ves en 3D y te pasamos un presupuesto por etapas.</span>
            </li>
            <li class="pasos-card pasos-card-white">
              <span class="h paso-num">03</span>
              <span class="paso-title">Obra</span>
              <span class="paso-desc">Construimos con nuestro equipo y te mandamos el avance.</span>
            </li>
            <li class="pasos-card pasos-card-white">
              <span class="h paso-num">04</span>
              <span class="paso-title">Entrega</span>
              <span class="paso-desc">Recorremos la obra juntos y te damos las llaves.</span>
            </li>
          </ol>
        </div>
      </section>

      <section id="estudio">
        <div class="wrap section-pad bloque-estudio">
          ${directorMedia}
          <div class="estudio-body">
            <span class="eyebrow">QUIÉN ESTÁ DETRÁS</span>
            <h2 class="h h2-section">Arq. Santiago Grasso</h2>
            <p class="estudio-bio">Arquitecto por la Universidad Torcuato Di Tella y director de Cantiere. Más de 5 años y más de 15 obras entre Capital y Pilar.</p>
            <p class="estudio-quote">“Diseñamos pensando en cómo se va a construir, y construimos respetando lo que se diseñó.”</p>
          </div>
        </div>
      </section>
    `;

    // ---- Carrusel "Ahora en obra" ----
    const activas = DATA.ahoraEnObraSlugs.map(findObra).filter(Boolean);
    let activeSlide = 0;
    const slideSlot = document.getElementById('ahora-slide-slot');
    const slideCounter = document.getElementById('ahora-counter');

    function drawActiveSlide() {
      const ob = activas[activeSlide];
      const foto = ob.fotos && ob.fotos[0];
      const media = foto
        ? `<img class="ahora-media" src="${url(base, foto.src)}" alt="${esc(foto.alt || 'Avance de obra de ' + ob.nombre)}" style="object-position: center ${esc(foto.pos || '50%')}">`
        : `<div class="ahora-placeholder">Foto de obra: ${esc(ob.nombre)}</div>`;

      slideSlot.innerHTML = `
        <div class="ahora-slide">
          ${media}
          <div class="ahora-info">
            <span class="ahora-eyebrow"><span class="ahora-dot" aria-hidden="true"></span>AHORA EN OBRA</span>
            <h2 class="h h2-active">Estamos construyendo<br>en ${esc(ob.barrio)}.</h2>
            <div class="ahora-table">
              <div class="ahora-row"><span class="ahora-row-label">Obra</span><span class="ahora-row-val">${esc(ob.nombre)}</span></div>
              <div class="ahora-row"><span class="ahora-row-label">Etapa</span><span class="ahora-row-val">${esc(ob.etapa || 'En curso')}</span></div>
              <div class="ahora-row"><span class="ahora-row-label">Entrega estimada</span><span class="ahora-row-val">${esc(ob.entrega || 'A confirmar')}</span></div>
            </div>
          </div>
        </div>
      `;
      slideCounter.textContent = `${activeSlide + 1} / ${activas.length}`;
    }

    document.getElementById('ahora-prev').addEventListener('click', () => {
      activeSlide = (activeSlide - 1 + activas.length) % activas.length;
      drawActiveSlide();
    });

    document.getElementById('ahora-next').addEventListener('click', () => {
      activeSlide = (activeSlide + 1) % activas.length;
      drawActiveSlide();
    });

    drawActiveSlide();

    // ---- Grilla "Obras entregadas" con carrusel por tarjeta + lightbox ----
    const entregadas = DATA.entregadasHomeSlugs.map(findObra).filter(Boolean);
    const entregadasGrid = document.getElementById('home-entregadas-grid');
    const photoIndices = entregadas.map(() => 0);

    function drawEntregadas() {
      entregadasGrid.innerHTML = entregadas.map((ob, idx) => {
        const total = ob.fotos.length;
        const fi = photoIndices[idx];
        const detailHref = url(base, 'obras/' + ob.slug + '/');

        if (total === 0) {
          return `
            <div class="card-entregada">
              <a href="${detailHref}" class="media-wrap" style="text-decoration: none" aria-label="Ver la obra ${esc(ob.nombre)}">
                <div class="sin-fotos">Fotos próximamente</div>
              </a>
              <div class="card-entregada-foot">
                <div class="card-entregada-info">
                  <a href="${detailHref}" class="card-entregada-name">${esc(ob.nombre)}</a>
                  <span class="barrio-line">${ICONS.pin(15, 1.8)}${esc(ob.barrio)}</span>
                </div>
              </div>
            </div>
          `;
        }

        const foto = ob.fotos[fi];
        return `
          <div class="card-entregada">
            <div class="media-wrap">
              <img class="media-4-3" src="${url(base, foto.src)}" alt="${esc(ob.nombre + ', ' + ob.barrio + ': foto ' + (fi + 1) + ' de ' + total)}" style="object-position: center ${esc(foto.pos || '50%')}" loading="lazy">
              <button type="button" class="zoom-trigger" data-open-lb="${idx}" aria-label="Ver foto completa de ${esc(ob.nombre)}"></button>
              <span class="zoom-badge" aria-hidden="true">${ICONS.expand()}</span>
            </div>
            <div class="card-entregada-foot">
              <div class="card-entregada-info">
                <a href="${detailHref}" class="card-entregada-name">${esc(ob.nombre)}</a>
                <span class="barrio-line">${ICONS.pin(15, 1.8)}${esc(ob.barrio)}</span>
              </div>
              <div class="carousel-controls">
                <button type="button" class="btn-circle" data-card-prev="${idx}" aria-label="Foto anterior">${ICONS.arrowLeft(18, 1.6)}</button>
                <span class="carousel-counter">${fi + 1} / ${total}</span>
                <button type="button" class="btn-circle" data-card-next="${idx}" aria-label="Foto siguiente">${ICONS.arrowRight(18, 1.6)}</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      entregadasGrid.querySelectorAll('[data-card-prev]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cardPrev);
          const n = entregadas[idx].fotos.length;
          photoIndices[idx] = (photoIndices[idx] - 1 + n) % n;
          drawEntregadas();
        });
      });

      entregadasGrid.querySelectorAll('[data-card-next]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cardNext);
          const n = entregadas[idx].fotos.length;
          photoIndices[idx] = (photoIndices[idx] + 1) % n;
          drawEntregadas();
        });
      });

      entregadasGrid.querySelectorAll('[data-open-lb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.openLb);
          Lightbox.open(entregadas[idx], photoIndices[idx], base, (finalIndex) => {
            photoIndices[idx] = finalIndex;
            drawEntregadas();
          });
        });
      });
    }

    drawEntregadas();
  }

  /* ========================================================================
     2. NUESTRAS OBRAS (/obras/)
     ======================================================================== */

  function renderObrasList(main, base) {
    const obras = DATA.obras;
    const state = {
      estado: '',
      zona: '',
      tipo: '',
      orden: 'destacadas',
      cuantas: 6,
      filtrosAbiertos: false,
      openMenu: null // 'estado' | 'zona' | 'tipo' | 'orden' | null
    };

    const countBy = (campo, val) => obras.filter((o) => o[campo] === val).length;

    const filterDefs = [
      {
        campo: 'estado',
        label: 'Estado',
        valores: [
          ['Entregada', 'Entregadas'],
          ['En obra', 'En obra']
        ]
      },
      {
        campo: 'zona',
        label: 'Ubicación',
        valores: [
          ['CABA', 'CABA'],
          ['Zona Norte', 'Zona Norte']
        ]
      },
      {
        campo: 'tipo',
        label: 'Tipo',
        valores: [
          ['Obra nueva', 'Obra nueva'],
          ['Reforma / Ampliación', 'Reforma / Ampliación'],
          ['Interiorismo', 'Interiorismo']
        ]
      }
    ];

    const ordenDefs = [
      ['destacadas', 'Destacadas'],
      ['nombre', 'Nombre (A–Z)'],
      ['estado', 'En obra primero'],
      ['zona', 'Por ubicación']
    ];

    main.innerHTML = `
      <section class="wrap intro-obras">
        <a href="${url(base, '')}" class="back-link">${ICONS.arrowLeft(16, 1.8)}Volver al inicio</a>
        <div class="intro-obras-head">
          <h1 class="h h1-page">Nuestras obras</h1>
          <p class="lead-md">Obras entregadas y en curso en CABA y Zona Norte. Tocá cualquiera para ver todas sus fotos.</p>
        </div>
        <div id="obras-filter-bar" class="barra-filtros"></div>
      </section>
      <section class="wrap sec-obras-grid" id="obras-grid-section"></section>
    `;

    const filterBar = document.getElementById('obras-filter-bar');
    const gridSection = document.getElementById('obras-grid-section');

    function closeOpenMenu(returnFocus) {
      if (!state.openMenu) return;
      const key = state.openMenu;
      state.openMenu = null;
      draw();
      if (returnFocus) {
        const trigger = filterBar.querySelector(`[data-dd-trigger="${key}"]`);
        if (trigger) trigger.focus();
      }
    }

    document.addEventListener('click', (e) => {
      if (state.openMenu && !filterBar.contains(e.target)) {
        closeOpenMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.openMenu) {
        closeOpenMenu(true);
      }
    });

    function buildDropdownHtml(key, label, currentDisplay, isActive, options, extraClasses) {
      const isOpen = state.openMenu === key;
      const itemsHtml = options.map((op) => {
        const selected = op.selected ? 'true' : 'false';
        const countHtml = op.count != null ? `<span class="filter-option-count">(${op.count})</span>` : '';
        const checkHtml = op.selected ? `<span class="filter-option-check">${ICONS.check(15)}</span>` : '';
        return `
          <button type="button" role="option" class="filter-option" data-dd-key="${key}" data-dd-val="${esc(op.value)}" aria-selected="${selected}">
            <span class="filter-option-main"><span>${esc(op.label)}</span>${countHtml}</span>
            ${checkHtml}
          </button>
        `;
      }).join('');

      return `
        <div class="filter-dd${isOpen ? ' is-open' : ''}${extraClasses ? ' ' + extraClasses : ''}" data-dd="${key}">
          <button type="button" class="filter-pill${isActive ? ' is-active' : ''}" data-dd-trigger="${key}" aria-haspopup="listbox" aria-expanded="${isOpen ? 'true' : 'false'}">
            <span class="filter-pill-label">${esc(label)}</span>
            <span class="filter-pill-value">${esc(currentDisplay)}</span>
            <span class="filter-pill-chevron">${ICONS.chevronDown(14, 2)}</span>
          </button>
          <div class="filter-menu" role="listbox" aria-label="${esc(label)}">
            ${itemsHtml}
          </div>
        </div>
      `;
    }

    function draw() {
      const hayFiltros = !!(state.estado || state.zona || state.tipo);
      const nAct = [state.estado, state.zona, state.tipo].filter(Boolean).length;

      let filtradas = obras
        .map((o, i) => ({ o, i }))
        .filter(({ o }) =>
          (!state.estado || o.estado === state.estado) &&
          (!state.zona || o.zona === state.zona) &&
          (!state.tipo || o.tipo === state.tipo)
        );

      if (state.orden === 'nombre') {
        filtradas.sort((a, b) => a.o.nombre.localeCompare(b.o.nombre, 'es'));
      } else if (state.orden === 'estado') {
        filtradas.sort((a, b) => (a.o.estado === 'En obra' ? 0 : 1) - (b.o.estado === 'En obra' ? 0 : 1) || a.i - b.i);
      } else if (state.orden === 'zona') {
        filtradas.sort((a, b) => a.o.zona.localeCompare(b.o.zona, 'es') || a.o.barrio.localeCompare(b.o.barrio, 'es'));
      }

      const resultado = hayFiltros
        ? `Mostrando ${filtradas.length} de ${obras.length} obras`
        : `${obras.length} obras`;

      filterBar.className = state.filtrosAbiertos ? 'barra-filtros abierto' : 'barra-filtros';

      const selectsHtml = filterDefs.map((f) => {
        const currentVal = state[f.campo];
        const matched = f.valores.find(([v]) => v === currentVal);
        const currentDisplay = matched ? matched[1] : 'Todas';
        const options = [{ value: '', label: 'Todas', count: null, selected: currentVal === '' }]
          .concat(f.valores.map(([val, lbl]) => ({
            value: val,
            label: lbl,
            count: countBy(f.campo, val),
            selected: currentVal === val
          })));
        return buildDropdownHtml(f.campo, f.label, currentDisplay, !!currentVal, options, '');
      }).join('');

      const ordenMatched = ordenDefs.find(([v]) => v === state.orden) || ordenDefs[0];
      const ordenOptions = ordenDefs.map(([v, lbl]) => ({
        value: v,
        label: lbl,
        count: null,
        selected: state.orden === v
      }));
      const ordenHtml = buildDropdownHtml('orden', 'Ordenar', ordenMatched[1], false, ordenOptions, 'pill-orden align-right');

      const filtrosBtnActive = state.filtrosAbiertos || nAct > 0;
      const filtrosLabel = nAct ? `Filtros (${nAct})` : 'Filtros';

      filterBar.innerHTML = `
        <button type="button" class="solo-movil btn-filtros-movil${filtrosBtnActive ? ' is-active' : ''}" id="btn-toggle-filtros" aria-expanded="${state.filtrosAbiertos ? 'true' : 'false'}">
          ${ICONS.filter()}${esc(filtrosLabel)}${state.filtrosAbiertos ? ICONS.chevronUp(14, 2) : ICONS.chevronDown(14, 2)}
        </button>
        <div class="filtros-grupo" role="group" aria-label="Filtrar obras">
          ${selectsHtml}
          ${hayFiltros ? `<button type="button" class="btn-limpiar" id="btn-limpiar-filtros">Limpiar filtros</button>` : ''}
        </div>
        <div class="fila-orden">
          <span class="resultado-count" role="status">${esc(resultado)}</span>
          ${ordenHtml}
        </div>
      `;

      // Adjust alignment if an open menu would overflow viewport edges
      if (state.openMenu) {
        const openDd = filterBar.querySelector(`[data-dd="${state.openMenu}"]`);
        const openMenuEl = openDd && openDd.querySelector('.filter-menu');
        if (openDd && openMenuEl) {
          const rect = openMenuEl.getBoundingClientRect();
          if (rect.right > window.innerWidth - 16) {
            openDd.classList.add('align-right');
          } else if (rect.left < 16) {
            openDd.classList.remove('align-right');
          }
        }
      }

      document.getElementById('btn-toggle-filtros').addEventListener('click', () => {
        state.filtrosAbiertos = !state.filtrosAbiertos;
        if (!state.filtrosAbiertos) state.openMenu = null;
        draw();
      });

      filterBar.querySelectorAll('[data-dd-trigger]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const key = btn.dataset.ddTrigger;
          state.openMenu = state.openMenu === key ? null : key;
          draw();
        });
      });

      filterBar.querySelectorAll('.filter-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          const key = opt.dataset.ddKey;
          const val = opt.dataset.ddVal;
          if (key === 'orden') {
            state.orden = val;
          } else {
            state[key] = val;
            state.cuantas = 6;
          }
          state.openMenu = null;
          draw();
          const trigger = filterBar.querySelector(`[data-dd-trigger="${key}"]`);
          if (trigger) trigger.focus();
        });
      });

      const limpiarBtn = document.getElementById('btn-limpiar-filtros');
      if (limpiarBtn) {
        limpiarBtn.addEventListener('click', () => {
          state.estado = '';
          state.zona = '';
          state.tipo = '';
          state.cuantas = 6;
          state.openMenu = null;
          draw();
        });
      }

      if (filtradas.length === 0) {
        gridSection.innerHTML = `
          <div class="empty-state">
            <span class="empty-state-title">No hay obras con esos filtros</span>
            <button type="button" class="btn btn-outline" id="btn-reset-empty" style="padding: 12px 24px; font-size: 15px">Ver todas las obras</button>
          </div>
        `;
        document.getElementById('btn-reset-empty').addEventListener('click', () => {
          state.estado = '';
          state.zona = '';
          state.tipo = '';
          state.cuantas = 6;
          draw();
        });
        return;
      }

      const cardsHtml = filtradas.map(({ o }, idx) =>
        renderObraCard(o, { base, showMeta: true, extraMobile: idx >= state.cuantas })
      ).join('');

      const hayMas = filtradas.length > state.cuantas;

      gridSection.innerHTML = `
        <div class="grilla-obras">${cardsHtml}</div>
        ${hayMas ? `
          <div class="mas-movil">
            <button type="button" class="btn btn-outline btn-movil" id="btn-ver-mas-movil">
              Ver todas las obras${ICONS.chevronDown(16, 2)}
            </button>
          </div>
        ` : ''}
      `;

      const verMasBtn = document.getElementById('btn-ver-mas-movil');
      if (verMasBtn) {
        verMasBtn.addEventListener('click', () => {
          state.cuantas = 999;
          draw();
        });
      }
    }

    draw();
  }

  /* ========================================================================
     3. DETALLE DE OBRA (/obras/<slug>/)
     ======================================================================== */

  function renderObraDetalle(main, base, slug) {
    const idx = DATA.obras.findIndex((o) => o.slug === slug);
    const obra = idx >= 0 ? DATA.obras[idx] : DATA.obras[0];
    const currentIdx = idx >= 0 ? idx : 0;
    const totalObras = DATA.obras.length;
    const prevObra = DATA.obras[(currentIdx - 1 + totalObras) % totalObras];
    const nextObra = DATA.obras[(currentIdx + 1) % totalObras];

    const n = obra.fotos.length;
    const badgeClass = obra.estado === 'En obra' ? 'badge-en-obra' : 'badge-entregada';
    const tipoHref = url(base, 'servicios/' + serviceSlugFromTipo(obra.tipo) + '/');

    let mobileSlideIdx = 0;

    const desktopGalleryHtml = n > 0
      ? `
        <div class="galeria-detalle">
          <div class="media-wrap">
            <img class="media-16-9" src="${url(base, obra.fotos[0].src)}" alt="${esc(obra.fotos[0].alt || obra.nombre + ', foto 1 de ' + n)}" style="object-position: center ${esc(obra.fotos[0].pos || '50%')}">
            <button type="button" class="zoom-trigger zoom-trigger-lg" data-lb-idx="0" aria-label="Ver foto completa"></button>
          </div>
          ${n > 1 ? `
            <div class="grilla-fotos">
              ${obra.fotos.slice(1).map((ft, j) => `
                <div class="media-wrap">
                  <img class="media-4-3" src="${url(base, ft.src)}" alt="${esc(ft.alt || obra.nombre + ', foto ' + (j + 2) + ' de ' + n)}" style="object-position: center ${esc(ft.pos || '50%')}" loading="lazy">
                  <button type="button" class="zoom-trigger" data-lb-idx="${j + 1}" aria-label="Ver foto completa"></button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `
      : `<div class="sin-fotos-wide">Fotos próximamente</div>`;

    main.innerHTML = `
      <section class="wrap intro-detalle">
        <a href="${url(base, 'obras/')}" class="back-link">${ICONS.arrowLeft(16, 1.8)}Todas las obras</a>

        <div class="detalle-top-row">
          <div class="cabeza-obra">
            <span class="badge-inline ${badgeClass}">${esc(obra.estado)}</span>
            <h1 class="h h1-page">${esc(obra.nombre)}</h1>
            <span class="detalle-barrio">${ICONS.pin(18, 1.8)}${esc(obra.barrio)}</span>
          </div>

          <dl class="ficha-obra">
            <div class="ficha-col">
              <dt>TIPO</dt>
              <dd><a href="${tipoHref}">${esc(obra.tipo)}${ICONS.arrowRight(16, 1.8)}</a></dd>
            </div>
            <div class="ficha-col">
              <dt>ZONA</dt>
              <dd>${esc(obra.zona)}</dd>
            </div>
            <div class="ficha-col">
              <dt>FOTOS</dt>
              <dd>${n ? String(n) : '—'}</dd>
            </div>
          </dl>
        </div>

        <p class="detalle-desc">${esc(obra.descripcion)}</p>

        ${n > 0 ? `<div class="slider-detalle" id="detalle-mobile-slider"></div>` : ''}
        ${desktopGalleryHtml}

        <nav class="obra-nav-bottom" aria-label="Navegación entre obras">
          <a href="${url(base, 'obras/' + prevObra.slug + '/')}" class="obra-nav-link">
            ${ICONS.arrowLeft(18, 1.6)}
            <span class="obra-nav-meta">
              <span class="obra-nav-label">Obra anterior</span>
              <span class="obra-nav-name">${esc(prevObra.nombre)}</span>
            </span>
          </a>
          <a href="${url(base, 'obras/' + nextObra.slug + '/')}" class="obra-nav-link obra-nav-link-next">
            <span class="obra-nav-meta">
              <span class="obra-nav-label">Siguiente obra</span>
              <span class="obra-nav-name">${esc(nextObra.nombre)}</span>
            </span>
            ${ICONS.arrowRight(18, 1.6)}
          </a>
        </nav>
      </section>
    `;

    // Desktop lightbox triggers
    main.querySelectorAll('[data-lb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Lightbox.open(obra, Number(btn.dataset.lbIdx), base);
      });
    });

    // Mobile single-photo slider
    if (n > 0) {
      const sliderEl = document.getElementById('detalle-mobile-slider');

      function drawSlider() {
        const ft = obra.fotos[mobileSlideIdx];
        sliderEl.innerHTML = `
          <div class="media-wrap">
            <img class="media-4-3" src="${url(base, ft.src)}" alt="${esc(ft.alt || obra.nombre + ', foto ' + (mobileSlideIdx + 1) + ' de ' + n)}" style="object-position: center ${esc(ft.pos || '50%')}">
            <button type="button" class="zoom-trigger" id="detalle-slider-zoom" aria-label="Ver foto completa"></button>
            <span class="zoom-badge" aria-hidden="true">${ICONS.expand()}</span>
          </div>
          <div class="slider-detalle-controls">
            <button type="button" class="btn-circle" id="detalle-slider-prev" aria-label="Foto anterior">${ICONS.arrowLeft(18, 1.6)}</button>
            <span class="carousel-counter">${mobileSlideIdx + 1} / ${n}</span>
            <button type="button" class="btn-circle" id="detalle-slider-next" aria-label="Foto siguiente">${ICONS.arrowRight(18, 1.6)}</button>
          </div>
        `;

        document.getElementById('detalle-slider-zoom').addEventListener('click', () => {
          Lightbox.open(obra, mobileSlideIdx, base, (finalIdx) => {
            mobileSlideIdx = finalIdx;
            drawSlider();
          });
        });
        document.getElementById('detalle-slider-prev').addEventListener('click', () => {
          mobileSlideIdx = (mobileSlideIdx - 1 + n) % n;
          drawSlider();
        });
        document.getElementById('detalle-slider-next').addEventListener('click', () => {
          mobileSlideIdx = (mobileSlideIdx + 1) % n;
          drawSlider();
        });
      }

      drawSlider();
    }
  }

  /* ========================================================================
     4. PÁGINAS DE SERVICIO (/servicios/<slug>/)
     ======================================================================== */

  function renderServicio(main, base, slug) {
    const srv = DATA.servicios.find((s) => s.slug === slug) || DATA.servicios[0];
    const otros = DATA.servicios.filter((s) => s.slug !== srv.slug);

    const todasDelTipo = DATA.obras.filter((o) => o.tipo === srv.nombre);
    const total = todasDelTipo.length;
    const cantObras = total === 1 ? '1 obra' : `${total} obras`;
    const obrasDestacadas = todasDelTipo
      .slice()
      .sort((a, b) => (a.fotos.length ? 0 : 1) - (b.fotos.length ? 0 : 1))
      .slice(0, 6);

    const mediaHtml = srv.foto
      ? `<img class="srv-media" src="${url(base, srv.foto)}" alt="${esc(srv.fotoAlt)}" style="object-position: center ${esc(srv.pos || '50%')}">`
      : `<div class="srv-placeholder">Foto de obra próximamente</div>`;

    const pasosHtml = srv.incluye.map((it) => `
      <li class="pasos-card pasos-card-white">
        <span class="h paso-num">${esc(it.n)}</span>
        <span class="paso-title">${esc(it.t)}</span>
        <span class="paso-desc">${esc(it.d)}</span>
      </li>
    `).join('');

    const trabajosHtml = srv.trabajos.map((tr) => `<span class="trabajo-pill">${esc(tr)}</span>`).join('');

    const obrasHtml = obrasDestacadas.map((o) => renderObraCard(o, { base, showMeta: false })).join('');

    const otrosHtml = otros.map((ot) => `
      <a href="${url(base, 'servicios/' + ot.slug + '/')}" class="otro-card">
        <span class="otro-card-body">
          <span class="h otro-card-title">${esc(ot.nombre)}</span>
          <span class="otro-card-desc">${esc(ot.bajada)}</span>
        </span>
        <span class="otro-card-arrow" aria-hidden="true">${ICONS.arrowRight(18, 1.6)}</span>
      </a>
    `).join('');

    main.innerHTML = `
      <section class="wrap intro-srv">
        <a href="${url(base, '')}" class="back-link">${ICONS.arrowLeft(16, 1.8)}Volver al inicio</a>
        <div class="srv-hero-grid">
          <div class="cabeza-srv">
            <span class="eyebrow">${esc(srv.eyebrow)}</span>
            <h1 class="h h1-service">${esc(srv.titulo)}</h1>
            <p class="lead">${esc(srv.intro)}</p>
            <div class="btn-row" style="padding-top: 4px">
              <a href="#contacto" class="btn btn-primary btn-movil">Contanos tu proyecto</a>
              <a href="#obras-servicio" class="btn btn-outline btn-movil">Ver obras</a>
            </div>
          </div>
          <div class="srv-media-col">${mediaHtml}</div>
        </div>
      </section>

      <section class="panel panel-light">
        <div class="wrap section-pad incluye-wrap">
          <div class="incluye-head">
            <h2 class="h h2-section">Qué incluye</h2>
            <p class="lead-sm">${esc(srv.incluyeIntro)}</p>
          </div>
          <ol class="pasos-srv">${pasosHtml}</ol>
          <div class="trabajos-srv">
            <span class="trabajos-label">${esc(srv.trabajosLabel)}</span>
            ${trabajosHtml}
          </div>
        </div>
      </section>

      <section id="obras-servicio" class="wrap section-pad sec-srv-obras">
        <div class="sec-head-row">
          <h2 class="h h2-section">${esc(srv.obrasTitulo)}</h2>
          <span class="resultado-count">${esc(cantObras)}</span>
        </div>
        <div class="grilla-obras">${obrasHtml}</div>
        <div class="center-cta">
          <a href="${url(base, 'obras/')}" class="btn btn-outline btn-outline-wide btn-movil">Ver todas las obras</a>
        </div>
      </section>

      <section class="panel panel-light panel-fin">
        <div class="wrap sec-otros-srv">
          <h2 class="h h2-others">Otros servicios</h2>
          <div class="otros-grid">${otrosHtml}</div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const page = body.dataset.page || 'home';
    const base = body.dataset.base || '';
    const slug = body.dataset.slug || '';
    const serviceSlug = body.dataset.service || '';

    UI.mountHeader(document.getElementById('site-header'), {
      base,
      page,
      serviceSlug
    });

    const main = document.getElementById('page-main');
    if (page === 'home') {
      renderHome(main, base);
    } else if (page === 'obras') {
      renderObrasList(main, base);
    } else if (page === 'obra-detalle') {
      renderObraDetalle(main, base, slug);
    } else if (page === 'servicio') {
      renderServicio(main, base, serviceSlug);
    }

    let defaultService = 'Reforma / Ampliación';
    if (page === 'servicio') {
      const srv = DATA.servicios.find((s) => s.slug === serviceSlug);
      if (srv) defaultService = srv.nombre;
    }

    UI.mountContact(document.getElementById('site-footer'), {
      base,
      page,
      defaultService
    });
  });
})();
