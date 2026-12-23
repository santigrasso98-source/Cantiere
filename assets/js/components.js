/* ==========================================================================
   Componentes compartidos: íconos SVG, encabezado, menú celular,
   bloque de contacto con formulario y pie, visor lightbox y tarjeta de obra.
   ========================================================================== */

(function () {
  const DATA = window.CANTIERE_DATA;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function url(base, rel) {
    if (!rel) return base || './';
    return (base || '') + rel;
  }

  const ICONS = {
    pin(size = 15, strokeWidth = 1.8, stroke = 'currentColor') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg>`;
    },
    arrowRight(size = 18, strokeWidth = 1.6) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>`;
    },
    arrowLeft(size = 18, strokeWidth = 1.6) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>`;
    },
    chevronDown(size = 14, strokeWidth = 2) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>`;
    },
    chevronUp(size = 14, strokeWidth = 2) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"></path></svg>`;
    },
    menuLines() {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path></svg>`;
    },
    closeX() {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>`;
    },
    whatsapp(size = 20) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"></path></svg>`;
    },
    mail(size = 20) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>`;
    },
    instagram(size = 20, strokeWidth = 1.6) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"></circle></svg>`;
    },
    expand() {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>`;
    },
    filter() {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"></path></svg>`;
    },
    check(size = 15) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"></path></svg>`;
    }
  };

  function logoMarkup(light) {
    return `
      <span class="logo-wordmark" aria-hidden="true"><span>C</span><span>A</span><span>N</span><span>T</span><span>I</span><span>E</span><span>R</span><span>E</span></span>
      <span class="logo-sub">ARQUITECTURA &amp; CONSTRUCCIÓN</span>
    `;
  }

  function serviceSlugFromTipo(tipo) {
    const found = DATA.servicios.find((s) => s.nombre === tipo);
    return found ? found.slug : 'reforma-ampliacion';
  }

  /* ---------- Header + Mobile Sheet ---------- */

  function mountHeader(container, opts) {
    if (!container) return;
    const base = opts.base || '';
    const isHome = opts.page === 'home';
    const isObras = opts.page === 'obras' || opts.page === 'obra-detalle';
    const isServicios = opts.page === 'servicio';
    const activeService = opts.serviceSlug || '';

    const homeHref = isHome ? '#' : (base || './');
    const obrasHref = isHome ? '#obras' : url(base, 'obras/');
    const serviciosHref = isHome ? '#servicios' : url(base, '#servicios');
    const procesoHref = isHome ? '#proceso' : url(base, '#proceso');
    const estudioHref = isHome ? '#estudio' : url(base, '#estudio');
    const contactoHref = '#contacto';

    const serviceLinksDesktop = DATA.servicios.map((s) => {
      const current = isServicios && activeService === s.slug ? ' aria-current="page"' : '';
      return `<a href="${url(base, 'servicios/' + s.slug + '/')}"${current}>${esc(s.nombre)}</a>`;
    }).join('');

    const serviceLinksMobile = DATA.servicios.map((s) => {
      const current = isServicios && activeService === s.slug ? ' aria-current="page"' : '';
      return `<a class="menu-chip" href="${url(base, 'servicios/' + s.slug + '/')}"${current}>${esc(s.nombre)}</a>`;
    }).join('');

    container.innerHTML = `
      <div class="wrap site-header-inner">
        <a href="${homeHref}" class="logo" aria-label="${isHome ? 'Cantiere' : 'Cantiere, volver al inicio'}">
          ${logoMarkup(false)}
        </a>
        <nav class="header-nav solo-desk" aria-label="Navegación principal">
          <a href="${obrasHref}"${isObras ? ' aria-current="page"' : ''}>Obras</a>
          <div class="dd">
            <a href="${serviciosHref}" class="dd-trigger" aria-haspopup="true"${isServicios ? ' aria-current="page"' : ''}>Servicios${ICONS.chevronDown(14, 2)}</a>
            <div class="dd-menu">
              <div class="dd-box">${serviceLinksDesktop}</div>
            </div>
          </div>
          <a href="${procesoHref}">Cómo trabajamos</a>
          <a href="${estudioHref}">Nosotros</a>
          <a href="${contactoHref}">Contacto</a>
        </nav>
        <a class="header-wa solo-desk" href="${DATA.site.whatsappUrl}" target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp</a>
        <button type="button" class="solo-movil btn-menu-movil" id="btn-menu-open" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-sheet-menu">
          Menú${ICONS.menuLines()}
        </button>
      </div>
    `;

    let menuRoot = document.getElementById('mobile-menu-root');
    if (!menuRoot) {
      menuRoot = document.createElement('div');
      menuRoot.id = 'mobile-menu-root';
      container.insertAdjacentElement('afterend', menuRoot);
    }

    menuRoot.innerHTML = `
      <button type="button" class="menu-fondo" id="btn-menu-backdrop" aria-label="Cerrar menú"></button>
      <div class="menu-hoja" id="mobile-sheet-menu" role="dialog" aria-modal="true" aria-label="Menú">
        <div class="menu-hoja-top">
          <span class="menu-hoja-brand">CANTIERE</span>
          <button type="button" class="btn-circle" id="btn-menu-close" aria-label="Cerrar menú">${ICONS.closeX()}</button>
        </div>
        <nav class="menu-nav" aria-label="Menú principal">
          <a href="${obrasHref}" class="menu-item" data-menu-close${isObras ? ' aria-current="page"' : ''}>Obras${ICONS.arrowRight(22, 1.8)}</a>
          <div class="menu-srv-group">
            <span class="menu-srv-title"${isServicios ? ' aria-current="page"' : ''}>Servicios</span>
            <div class="menu-chips">${serviceLinksMobile}</div>
          </div>
          <a href="${procesoHref}" class="menu-item" data-menu-close>Cómo trabajamos${ICONS.arrowRight(22, 1.8)}</a>
          <a href="${estudioHref}" class="menu-item" data-menu-close>Nosotros${ICONS.arrowRight(22, 1.8)}</a>
          <a href="${contactoHref}" class="menu-item menu-item-last" data-menu-close>Contacto${ICONS.arrowRight(22, 1.8)}</a>
        </nav>
        <a class="menu-wa" href="${DATA.site.whatsappUrl}" target="_blank" rel="noopener noreferrer">
          ${ICONS.whatsapp(20)}Escribinos por WhatsApp
        </a>
        <div class="menu-contact-line">
          <a href="${DATA.site.emailUrl}">${esc(DATA.site.email)}</a>
          <a href="${DATA.site.instagramUrl}" target="_blank" rel="noopener noreferrer">${esc(DATA.site.instagramHandle)}</a>
        </div>
      </div>
    `;

    const openBtn = document.getElementById('btn-menu-open');
    const closeBtn = document.getElementById('btn-menu-close');
    const backdropBtn = document.getElementById('btn-menu-backdrop');

    function setOpen(open) {
      menuRoot.classList.toggle('menu-abierto', open);
      openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      openBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        closeBtn.focus();
      }
    }

    openBtn.addEventListener('click', () => {
      const isOpen = menuRoot.classList.contains('menu-abierto');
      setOpen(!isOpen);
    });
    closeBtn.addEventListener('click', () => {
      setOpen(false);
      openBtn.focus();
    });
    backdropBtn.addEventListener('click', () => {
      setOpen(false);
      openBtn.focus();
    });

    menuRoot.querySelectorAll('[data-menu-close]').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuRoot.classList.contains('menu-abierto')) {
        setOpen(false);
        openBtn.focus();
      }
    });
  }

  /* ---------- Contact + Footer ---------- */

  function mountContact(container, opts) {
    if (!container) return;
    const isHome = opts.page === 'home';
    const defaultService = opts.defaultService || 'Reforma / Ampliación';

    const title = isHome
      ? '¿Tenés un terreno, una casa o una idea?'
      : 'Sumá tu obra a esta lista.';
    const subtitle = isHome
      ? 'Contanos y te respondemos. Sin compromiso.'
      : 'Contanos qué querés hacer y te respondemos. Sin compromiso.';

    const cuandoOpts = DATA.form.cuandoOpciones
      .map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`)
      .join('');

    container.innerHTML = `
      <section id="contacto" class="section-dark panel panel-ultimo">
        <div class="wrap section-pad contacto-grid">
          <div class="contacto-info">
            <h2 class="h h2-contact">${esc(title)}</h2>
            <p class="contacto-sub">${esc(subtitle)}</p>
            <div class="contacto-links">
              <a class="contacto-link contacto-link-wa" href="${DATA.site.whatsappUrl}" target="_blank" rel="noopener noreferrer">
                ${ICONS.whatsapp(20)}${esc(DATA.site.whatsappDisplay)}
              </a>
              <a class="contacto-link" href="${DATA.site.emailUrl}">
                ${ICONS.mail(20)}${esc(DATA.site.email)}
              </a>
              <a class="contacto-link" href="${DATA.site.instagramUrl}" target="_blank" rel="noopener noreferrer">
                ${ICONS.instagram(20, 1.6)}${esc(DATA.site.instagramHandle)}
              </a>
            </div>
          </div>

          <form class="contacto-form" id="cantiere-contact-form" novalidate>
            <label class="field">
              Nombre completo
              <input class="field-input" type="text" name="nombre" autocomplete="name" required>
            </label>
            <label class="field">
              Teléfono
              <input class="field-input" type="tel" name="telefono" autocomplete="tel" required>
            </label>
            <label class="field">
              Correo electrónico
              <input class="field-input" type="email" name="email" autocomplete="email">
            </label>
            <label class="field">
              ¿Dónde sería la obra?
              <input class="field-input" type="text" name="ubicacion" placeholder="Barrio o localidad. Por ejemplo: Palermo, Pilar, Tigre">
            </label>

            <fieldset class="field-group-fieldset">
              <legend>¿Qué querés hacer?</legend>
              <div class="pill-options" id="form-service-pills"></div>
            </fieldset>

            <div class="select-pair">
              <label class="field">
                <span id="form-detalle-label"></span>
                <select class="field-select" name="detalle" id="form-detalle-select"></select>
              </label>
              <label class="field">
                ¿Cuándo te gustaría empezar?
                <select class="field-select" name="cuando">
                  <option value="">Elegí una opción</option>
                  ${cuandoOpts}
                </select>
              </label>
            </div>

            <label class="field">
              Contanos un poco más
              <textarea class="field-textarea" name="mensaje" id="form-mensaje" rows="4"></textarea>
            </label>

            <button type="submit" class="btn btn-white" id="form-submit-btn">Enviar consulta</button>
            <p class="form-privacy">Usamos tus datos para responder tu consulta.</p>
            <div id="form-feedback"></div>
          </form>
        </div>

        <footer class="wrap footer-bar">
          <span class="logo logo-light" aria-label="Cantiere">
            ${logoMarkup(true)}
          </span>
        </footer>
      </section>
    `;

    const form = document.getElementById('cantiere-contact-form');
    const pillsWrap = document.getElementById('form-service-pills');
    const detalleLabel = document.getElementById('form-detalle-label');
    const detalleSelect = document.getElementById('form-detalle-select');
    const mensajeInput = document.getElementById('form-mensaje');
    const submitBtn = document.getElementById('form-submit-btn');
    const feedback = document.getElementById('form-feedback');

    let selectedService = DATA.form.serviciosOrden.includes(defaultService)
      ? defaultService
      : 'Reforma / Ampliación';

    function renderDynamicFields() {
      pillsWrap.innerHTML = DATA.form.serviciosOrden.map((label) => {
        const active = label === selectedService;
        return `<button type="button" class="pill-option" data-service="${esc(label)}" aria-pressed="${active ? 'true' : 'false'}">${esc(label)}</button>`;
      }).join('');

      pillsWrap.querySelectorAll('.pill-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedService = btn.dataset.service;
          renderDynamicFields();
        });
      });

      const det = DATA.form.detalles[selectedService];
      detalleLabel.textContent = det.pregunta;
      detalleSelect.innerHTML = `<option value="">Elegí una opción</option>` +
        det.opciones.map((op) => `<option value="${esc(op)}">${esc(op)}</option>`).join('');
      detalleSelect.value = '';
      mensajeInput.placeholder = DATA.form.pistas[selectedService] || '';
    }

    renderDynamicFields();

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      feedback.innerHTML = '';

      const nombreInput = form.elements.nombre;
      const telInput = form.elements.telefono;
      const nombre = nombreInput.value.trim();
      const telefono = telInput.value.trim();

      if (!nombre) {
        feedback.innerHTML = `<p role="alert" class="form-error">Por favor ingresá tu nombre completo.</p>`;
        nombreInput.focus();
        return;
      }

      if (!telefono) {
        feedback.innerHTML = `<p role="alert" class="form-error">Por favor ingresá un teléfono para que podamos responderte.</p>`;
        telInput.focus();
        return;
      }

      const payload = {
        fecha: new Date().toISOString(),
        pagina: window.location.pathname || '/',
        nombre,
        telefono,
        email: form.elements.email.value.trim(),
        ubicacion: form.elements.ubicacion.value.trim(),
        servicio: selectedService,
        detallePregunta: DATA.form.detalles[selectedService].pregunta,
        detalle: form.elements.detalle.value,
        cuando: form.elements.cuando.value,
        mensaje: form.elements.mensaje.value.trim()
      };

      const endpoint = (DATA.site.formEndpoint || '').trim();
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';

      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          });
          if (!response.ok) {
            throw new Error('HTTP ' + response.status);
          }
        } else {
          // Modo local / previo a configurar Apps Script
          console.info('[Cantiere] Consulta lista para enviar (configurar formEndpoint en assets/js/data.js):', payload);
        }

        form.reset();
        renderDynamicFields();
        feedback.innerHTML = `<p role="status" class="form-status">Gracias, recibimos tu consulta. Te escribimos por WhatsApp a la brevedad.</p>`;
      } catch (err) {
        console.error('[Cantiere] Error al enviar consulta:', err);
        feedback.innerHTML = `<p role="alert" class="form-error">No pudimos enviar tu consulta en este momento. Podés escribirnos directo por WhatsApp al ${esc(DATA.site.whatsappDisplay)}.</p>`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar consulta';
      }
    });

    mountFloatingWhatsApp();
  }

  /* ---------- Botón flotante de WhatsApp al hacer scroll ---------- */

  function mountFloatingWhatsApp() {
    if (document.getElementById('cantiere-wa-float')) return;

    const msg = encodeURIComponent('Hola Cantiere, te escribo desde la web por una consulta.');
    const btn = document.createElement('a');
    btn.id = 'cantiere-wa-float';
    btn.className = 'wa-float';
    btn.href = `${DATA.site.whatsappUrl}?text=${msg}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.setAttribute('aria-label', 'Escribinos por WhatsApp');
    btn.innerHTML = `${ICONS.whatsapp(20)}<span class="wa-float-label">Escribinos por WhatsApp</span>`;
    document.body.appendChild(btn);

    let contactoVisible = false;
    const contactoEl = document.getElementById('contacto');

    function updateVisibility() {
      const scrolled = window.scrollY > 240;
      const show = scrolled && !contactoVisible;
      btn.classList.toggle('is-visible', show);
      btn.setAttribute('aria-hidden', show ? 'false' : 'true');
      btn.tabIndex = show ? 0 : -1;
    }

    if (contactoEl && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        contactoVisible = entries.some((entry) => entry.isIntersecting);
        updateVisibility();
      }, { threshold: 0.15 });
      observer.observe(contactoEl);
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
  }

  /* ---------- Lightbox ---------- */

  const Lightbox = (function () {
    let root = null;
    let state = null; // { base, obra, index, onClose }

    function ensureRoot() {
      if (root) return root;
      root = document.getElementById('site-lightbox');
      if (!root) {
        root = document.createElement('div');
        root.id = 'site-lightbox';
        document.body.appendChild(root);
      }
      root.className = 'lightbox';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.innerHTML = `
        <div class="lightbox-top">
          <div class="lightbox-info">
            <span class="lightbox-title" id="lb-nombre"></span>
            <span class="lightbox-barrio" id="lb-barrio"></span>
          </div>
          <div class="lightbox-top-right">
            <span class="lightbox-counter" id="lb-contador"></span>
            <button type="button" class="btn-circle-dark" id="lb-close" aria-label="Cerrar">${ICONS.closeX()}</button>
          </div>
        </div>
        <div class="lightbox-stage" id="lb-stage">
          <button type="button" class="btn-circle-lb" id="lb-prev" aria-label="Foto anterior">${ICONS.arrowLeft(18, 1.6)}</button>
          <div class="lightbox-img-box">
            <img class="lightbox-img" id="lb-img" src="" alt="">
          </div>
          <button type="button" class="btn-circle-lb" id="lb-next" aria-label="Foto siguiente">${ICONS.arrowRight(18, 1.6)}</button>
        </div>
      `;

      document.getElementById('lb-close').addEventListener('click', close);
      document.getElementById('lb-prev').addEventListener('click', () => move(-1));
      document.getElementById('lb-next').addEventListener('click', () => move(1));
      root.addEventListener('click', (e) => {
        if (e.target === root || e.target.id === 'lb-stage' || e.target.classList.contains('lightbox-img-box')) {
          close();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (!state) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      });

      return root;
    }

    function render() {
      if (!state) return;
      const { base, obra, index } = state;
      const total = obra.fotos.length;
      const foto = obra.fotos[index];

      root.setAttribute('aria-label', 'Fotos de ' + obra.nombre);
      document.getElementById('lb-nombre').textContent = obra.nombre;
      document.getElementById('lb-barrio').textContent = obra.barrio;
      document.getElementById('lb-contador').textContent = `${index + 1} / ${total}`;

      const img = document.getElementById('lb-img');
      img.src = url(base, foto.src);
      img.alt = foto.alt || `${obra.nombre}, foto ${index + 1} de ${total}`;

      const showArrows = total > 1;
      document.getElementById('lb-prev').style.visibility = showArrows ? 'visible' : 'hidden';
      document.getElementById('lb-next').style.visibility = showArrows ? 'visible' : 'hidden';
    }

    function move(delta) {
      if (!state) return;
      const n = state.obra.fotos.length;
      if (n <= 1) return;
      state.index = (state.index + delta + n) % n;
      render();
    }

    function open(obra, startIndex, base, onClose) {
      if (!obra || !obra.fotos || !obra.fotos.length) return;
      ensureRoot();
      state = {
        base: base || '',
        obra,
        index: Math.max(0, Math.min(startIndex || 0, obra.fotos.length - 1)),
        onClose
      };
      render();
      root.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      document.getElementById('lb-close').focus();
    }

    function close() {
      if (!state) return;
      const cb = state.onClose;
      const finalIndex = state.index;
      state = null;
      root.classList.remove('is-open');
      document.body.style.overflow = '';
      if (typeof cb === 'function') cb(finalIndex);
    }

    return { open, close };
  })();

  /* ---------- Tarjeta de obra (listados y páginas de servicio) ---------- */

  function renderObraCard(obra, opts) {
    const base = opts.base || '';
    const showMeta = opts.showMeta !== false;
    const extraClass = opts.extraMobile ? ' extra-movil' : '';
    const n = obra.fotos.length;
    const badgeClass = obra.estado === 'En obra' ? 'badge-en-obra' : 'badge-entregada';
    const href = url(base, 'obras/' + obra.slug + '/');

    const media = n > 0
      ? `<img class="media-4-3" src="${url(base, obra.fotos[0].src)}" alt="${esc(obra.fotos[0].alt || obra.nombre + ', ' + obra.barrio)}" style="object-position: center ${esc(obra.fotos[0].pos || '50%')}" loading="lazy">`
      : `<div class="sin-fotos">Fotos próximamente</div>`;

    const meta = showMeta
      ? `<div class="meta-obra"><span>${esc(obra.tipo)}</span><span>${n ? n + (n === 1 ? ' foto' : ' fotos') : ''}</span></div>`
      : '';

    return `
      <a href="${href}" class="obra-card${extraClass}" aria-label="Ver la obra ${esc(obra.nombre)}">
        <div class="media-wrap">
          ${media}
          <span class="badge-obra ${badgeClass}">${esc(obra.estado)}</span>
        </div>
        <div class="obra-card-foot">
          <div class="obra-card-main">
            <span class="nombre-obra">${esc(obra.nombre)}</span>
            <span class="barrio-line">${ICONS.pin(15, 1.8)}${esc(obra.barrio)}</span>
          </div>
          ${meta}
        </div>
      </a>
    `;
  }

  window.CANTIERE_UI = {
    esc,
    url,
    ICONS,
    serviceSlugFromTipo,
    mountHeader,
    mountContact,
    Lightbox,
    renderObraCard
  };
})();
