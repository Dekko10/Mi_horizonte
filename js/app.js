(() => {
  const STORAGE_KEY = 'horizonte_vital_data_v1';

  const CATEGORIES = {
    lugares: {
      title: 'Lugares que quiero conocer',
      short: 'Lugares',
      eyebrow: 'DESTINOS Y TERRITORIOS',
      subtitle: 'Ciudades, paisajes naturales, rincones escondidos y rutas que quieres pisar alguna vez.'
    },
    experiencias: {
      title: 'Experiencias que quiero vivir',
      short: 'Experiencias',
      eyebrow: 'MOMENTOS INOLVIDABLES',
      subtitle: 'Vivencias sensoriales, culturales o personales que transforman tu manera de mirar el mundo.'
    },
    habilidades: {
      title: 'Habilidades que quiero experimentar',
      short: 'Habilidades',
      eyebrow: 'APRENDIZAJE Y OFICIOS',
      subtitle: 'Artes, deportes, idiomas o destrezas que quieres probar con tus propias manos.'
    },
    libros_peliculas: {
      title: 'Libros y películas pendientes',
      short: 'Libros y Películas',
      eyebrow: 'HISTORIAS POR DESCUBRIR',
      subtitle: 'Obras literarias, ensayos y películas que quieres leer, ver y reflexionar.'
    },
    actividades_nuevas: {
      title: 'Actividades que nunca he realizado',
      short: 'Primera Vez',
      eyebrow: 'SALIR DE LA RUTINA',
      subtitle: 'Pequeños y grandes retos de primera vez para mantener viva la curiosidad.'
    },
    personas: {
      title: 'Compartir con personas',
      short: 'Personas',
      eyebrow: 'ENCUENTROS Y VÍNCULOS',
      subtitle: 'Planes, conversaciones y aventuras pensadas para vivir junto a alguien especial.'
    }
  };

  const MASTER_PROMPT = `Actúa como un investigador y planificador experto de experiencias de vida. Te voy a pasar una lista de cosas que quiero experimentar, conocer, aprender, leer/ver o compartir.

Para cada elemento de mi lista, realiza una búsqueda en internet sobre logística real, mejor época, requisitos, equipo necesario, presupuesto estimado y consejos prácticos, y devuélveme ÚNICAMENTE un arreglo JSON válido (sin texto adicional fuera del bloque) con esta estructura exacta:

[
  {
    "titulo": "Nombre claro de la actividad, lugar, habilidad o libro/película",
    "categoria": "lugares | experiencias | habilidades | libros_peliculas | actividades_nuevas | personas",
    "descripcion": "Por qué vale la pena vivirlo y qué esperar",
    "personas": ["Nombre de persona con quien compartirlo (si aplica)"],
    "mejor_epoca": "Temporada, horario o momento ideal",
    "presupuesto_estimado": "Rango aproximado o recursos necesarios",
    "preparacion": [
      "Qué preparar o llevar antes (elemento 1)",
      "Qué preparar antes (elemento 2)"
    ],
    "recomendaciones": [
      "Recomendación concreta basada en búsqueda en internet (reserva, truco local, edición o recurso)",
      "Segunda recomendación clave"
    ],
    "checklist": [
      { "texto": "Paso accionable 1 para prepararlo y lograrlo", "hecho": false },
      { "texto": "Paso accionable 2", "hecho": false },
      { "texto": "Paso accionable 3", "hecho": false }
    ]
  }
]

Aquí está mi lista:
`;

  const SAMPLE_ITEMS = [
    {
      id: 'sample-1',
      isSample: true,
      titulo: 'Observar una lluvia de estrellas en un cielo oscuro',
      categoria: 'experiencias',
      descripcion: 'Pasar la madrugada lejos de las luces de la ciudad contemplando las Perseidas o Gemínidas y la Vía Láctea.',
      personas: ['Pareja', 'Amigos'],
      mejor_epoca: 'Agosto (Perseidas) o Diciembre (Gemínidas) en luna nueva',
      presupuesto_estimado: 'Bajo (transporte y equipo térmico)',
      preparacion: [
        'Ropa térmica en capas y gorro para el frío nocturno',
        'Linterna de luz roja para no perder la adaptación visual a la oscuridad',
        'Silla reclinable o colchoneta aislante + termo con bebida caliente'
      ],
      recomendaciones: [
        'Consultar el mapa de contaminación lumínica (Dark Site Finder) para elegir un punto Bortle 2 o 3',
        'Descargar la app Stellarium en modo offline antes de salir de cobertura'
      ],
      checklist: [
        { texto: 'Revisar fase lunar y pronóstico de nubosidad', hecho: true },
        { texto: 'Elegir mirador rural o reserva natural segura', hecho: false },
        { texto: 'Preparar mochila con abrigo y termo', hecho: false }
      ],
      completado: false,
      recuerdo: null,
      createdAt: '2026-12-01T10:00:00Z'
    },
    {
      id: 'sample-2',
      isSample: true,
      titulo: 'Aprender a preparar pan de masa madre desde cero',
      categoria: 'habilidades',
      descripcion: 'Crear un fermento natural vivo y hornear una hogaza artesanal con corteza crujiente en casa.',
      personas: ['Familia'],
      mejor_epoca: 'Cualquier fin de semana con tiempo tranquilo',
      presupuesto_estimado: 'Muy bajo (harina de fuerza, agua y frasco de vidrio)',
      preparacion: [
        'Frasco de vidrio de boca ancha y báscula digital de cocina',
        'Harina de trigo sin blanquear y harina integral de centeno',
        'Olla de hierro fundido (Dutch oven) o bandeja resistente a 250 °C'
      ],
      recomendaciones: [
        'Alimentar la masa madre a temperatura estable (24-26 °C) durante los primeros 7 días',
        'Seguir el método de autólisis y pliegues suaves cada 30 minutos para desarrollar gluten sin amasado intenso'
      ],
      checklist: [
        { texto: 'Iniciar cultivo de masa madre (día 1 al 7)', hecho: true },
        { texto: 'Comprobar prueba de flotabilidad del fermento', hecho: true },
        { texto: 'Realizar primer amasado, fermentación en frío y horneado', hecho: false }
      ],
      completado: false,
      recuerdo: null,
      createdAt: '2026-12-02T14:00:00Z'
    },
    {
      id: 'sample-3',
      isSample: true,
      titulo: 'Caminata al amanecer en el Valle de Cocora',
      categoria: 'lugares',
      descripcion: 'Recorrer el bosque de niebla entre palmas de cera gigantes antes de que lleguen los grupos turísticos.',
      personas: ['Andrés'],
      mejor_epoca: 'Temporada seca (diciembre a febrero / julio a agosto) a las 6:30 a. m.',
      presupuesto_estimado: 'Moderado (transporte en Willys y entradas)',
      preparacion: [
        'Botas de senderismo con buen agarre para barro',
        'Chaqueta impermeable ligera y bloqueador solar'
      ],
      recomendaciones: [
        'Tomar el primer Jeep Willys desde la plaza de Salento a las 6:15 a. m.',
        'Hacer el circuito completo pasando por la reserva Acaime para ver colibríes'
      ],
      checklist: [
        { texto: 'Reservar hospedaje cerca de la plaza de Salento', hecho: true },
        { texto: 'Empacar impermeable, agua y snacks energéticos', hecho: true },
        { texto: 'Subir al mirador principal antes de las 8:00 a. m.', hecho: true }
      ],
      completado: true,
      recuerdo: {
        fecha: '2026-08-14',
        compania: 'Andrés',
        puntuacion: 10,
        cronica: 'Llegamos con la primera neblina levantándose entre las palmas de cera. El silencio de la montaña a las 7 de la mañana y el café caliente en la finca hicieron que todo el madrugón valiera la pena.'
      },
      createdAt: '2026-08-14T18:00:00Z'
    }
  ];

  let state = {
    items: [],
    currentView: 'dashboard',
    statusFilter: 'all',
    personFilter: 'all',
    searchQuery: '',
    sortBy: 'recent',
    editingChecklist: [],
    selectedRating: 9
  };

  // Inicialización
  document.addEventListener('DOMContentLoaded', () => {
    registerServiceWorker();
    loadItems();
    renderDate();
    buildRatingPicker();
    bindEvents();
    renderAll();
  });

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.items = parsed;
          return;
        }
      }
    } catch (e) {
      console.warn('Error leyendo localStorage:', e);
    }
    state.items = [...SAMPLE_ITEMS];
    saveItems(false);
  }

  function saveItems(flash = true) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    if (flash) {
      const indicator = document.getElementById('save-indicator');
      if (indicator) {
        indicator.textContent = 'Guardado ahora';
        setTimeout(() => {
          indicator.textContent = 'Guardado localmente';
        }, 1800);
      }
    }
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDate() {
    const el = document.getElementById('today-date');
    if (!el) return;
    const now = new Date();
    const formatted = now.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    el.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

  // Navegación entre vistas
  function switchView(viewName) {
    state.currentView = viewName;

    document.querySelectorAll('#sidebar-nav .page-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    document.querySelectorAll('.mobile-bottom-nav .mobile-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    const vDashboard = document.getElementById('view-dashboard');
    const vCatalog = document.getElementById('view-catalog');
    const vPersonas = document.getElementById('view-personas');
    const vRecuerdos = document.getElementById('view-recuerdos');
    const vImporter = document.getElementById('view-importer');

    vDashboard.hidden = viewName !== 'dashboard';
    vPersonas.hidden = viewName !== 'personas';
    vRecuerdos.hidden = viewName !== 'recuerdos';
    vImporter.hidden = viewName !== 'importer';

    const isCategoryView = Boolean(CATEGORIES[viewName]);
    vCatalog.hidden = !isCategoryView;

    const breadcrumb = document.getElementById('breadcrumb-current');
    if (viewName === 'dashboard') breadcrumb.textContent = 'Resumen Vital';
    else if (viewName === 'personas') breadcrumb.textContent = 'Personas';
    else if (viewName === 'recuerdos') breadcrumb.textContent = 'Recuerdos';
    else if (viewName === 'importer') breadcrumb.textContent = 'Importar código IA';
    else if (CATEGORIES[viewName]) breadcrumb.textContent = CATEGORIES[viewName].short;

    renderAll();
  }

  // Filtros globales
  function getFilteredItems(categoryOverride = null) {
    return state.items.filter((item) => {
      if (categoryOverride && item.categoria !== categoryOverride) return false;

      if (state.personFilter !== 'all') {
        const people = Array.isArray(item.personas) ? item.personas : [];
        const realComp = item.recuerdo?.compania ? [item.recuerdo.compania] : [];
        const combined = [...people, ...realComp].map((p) => p.trim().toLowerCase());
        if (!combined.some((p) => p.includes(state.personFilter.toLowerCase()))) return false;
      }

      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        const haystack = [
          item.titulo,
          item.descripcion,
          item.mejor_epoca,
          ...(item.personas || []),
          ...(item.preparacion || []),
          ...(item.recomendaciones || []),
          ...(item.checklist || []).map((c) => c.texto),
          item.recuerdo?.cronica || ''
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }

  function updateCountersAndPeople() {
    const total = state.items.length;
    const memories = state.items.filter((i) => i.completado).length;
    const pending = total - memories;

    document.getElementById('count-all').textContent = total;
    document.getElementById('count-recuerdos').textContent = memories;
    document.getElementById('footer-stats-summary').textContent = `${total} registradas · ${memories} recuerdos`;

    Object.keys(CATEGORIES).forEach((catKey) => {
      const el = document.getElementById(`count-${catKey}`);
      if (el) {
        el.textContent = state.items.filter((i) => i.categoria === catKey).length;
      }
    });

    // Recopilar personas únicas
    const peopleSet = new Set();
    state.items.forEach((item) => {
      (item.personas || []).forEach((p) => {
        if (p && p.trim()) peopleSet.add(p.trim());
      });
    });

    document.getElementById('count-personas').textContent = peopleSet.size;

    const personSelect = document.getElementById('person-filter');
    const currentVal = state.personFilter;
    personSelect.innerHTML = '<option value="all">Todas las personas</option>';
    Array.from(peopleSet)
      .sort((a, b) => a.localeCompare(b))
      .forEach((person) => {
        const opt = document.createElement('option');
        opt.value = person;
        opt.textContent = person;
        personSelect.appendChild(opt);
      });
    personSelect.value = peopleSet.has(currentVal) ? currentVal : 'all';
    state.personFilter = personSelect.value;

    // Estadísticas del dashboard
    document.getElementById('stat-pending').textContent = pending;
    document.getElementById('stat-memories').textContent = memories;
    document.getElementById('stat-people').textContent = peopleSet.size;

    let totalSteps = 0;
    let doneSteps = 0;
    state.items.forEach((item) => {
      const list = item.checklist || [];
      totalSteps += list.length;
      doneSteps += list.filter((c) => c.hecho).length;
    });
    const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
    document.getElementById('stat-checklist').textContent = `${pct}%`;

    // Botón de borrar ejemplos
    const hasSample = state.items.some((i) => i.isSample);
    document.getElementById('btn-reset-demo').hidden = !hasSample;

    // Resumen de búsqueda
    const searchSummary = document.getElementById('search-summary');
    if (state.searchQuery || state.personFilter !== 'all') {
      const matched = getFilteredItems().length;
      searchSummary.textContent = `${matched} coincidencia${matched === 1 ? '' : 's'} en tu bitácora`;
    } else {
      searchSummary.textContent = '';
    }
  }

  function renderAll() {
    updateCountersAndPeople();

    if (state.currentView === 'dashboard') {
      renderDashboard();
    } else if (CATEGORIES[state.currentView]) {
      renderCatalog(state.currentView);
    } else if (state.currentView === 'personas') {
      renderPersonasView();
    } else if (state.currentView === 'recuerdos') {
      renderRecuerdosView();
    }
  }

  function renderDashboard() {
    const tilesContainer = document.getElementById('dashboard-tiles');
    tilesContainer.innerHTML = Object.entries(CATEGORIES)
      .map(([key, info]) => {
        const catItems = state.items.filter((i) => i.categoria === key);
        const pendingCount = catItems.filter((i) => !i.completado).length;
        return `
          <button type="button" class="cat-tile" data-nav-cat="${key}">
            <div>
              <div class="cat-tile-title">${escapeHTML(info.short)}</div>
              <div class="cat-tile-sub">${pendingCount} por vivir</div>
            </div>
            <div class="cat-tile-count">${catItems.length}</div>
          </button>
        `;
      })
      .join('');

    tilesContainer.querySelectorAll('[data-nav-cat]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.navCat));
    });

    const featuredGrid = document.getElementById('dashboard-featured-grid');
    const filtered = getFilteredItems();
    const prioritized = [
      ...filtered.filter((i) => !i.completado),
      ...filtered.filter((i) => i.completado)
    ].slice(0, 6);

    if (prioritized.length === 0) {
      featuredGrid.innerHTML = `
        <div class="empty-state-box" style="grid-column: 1 / -1;">
          No hay experiencias que coincidan con el filtro actual. Usa <strong>+ Pegar código IA</strong> para agregar tu lista.
        </div>
      `;
    } else {
      featuredGrid.innerHTML = prioritized.map((item) => buildExperienceCardHTML(item)).join('');
      bindCardEvents(featuredGrid);
    }
  }

  function renderCatalog(categoryKey) {
    const meta = CATEGORIES[categoryKey];
    document.getElementById('catalog-eyebrow').textContent = meta.eyebrow;
    document.getElementById('catalog-title').textContent = meta.title;
    document.getElementById('catalog-subtitle').textContent = meta.subtitle;

    let list = getFilteredItems(categoryKey);

    if (state.statusFilter === 'pendiente') {
      list = list.filter((i) => !i.completado);
    } else if (state.statusFilter === 'en_curso') {
      list = list.filter((i) => !i.completado && (i.checklist || []).some((c) => c.hecho));
    } else if (state.statusFilter === 'vivido') {
      list = list.filter((i) => i.completado);
    }

    if (state.sortBy === 'alpha') {
      list.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else if (state.sortBy === 'progress') {
      list.sort((a, b) => getChecklistPct(b) - getChecklistPct(a));
    }

    document.getElementById('catalog-meta-line').textContent =
      `${list.length} experiencia${list.length === 1 ? '' : 's'} en esta sección`;

    const grid = document.getElementById('catalog-grid');
    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state-box" style="grid-column: 1 / -1;">
          Aún no hay elementos aquí. Pega una lista desde la IA o añade uno manualmente.
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((item) => buildExperienceCardHTML(item)).join('');
    bindCardEvents(grid);
  }

  function getChecklistPct(item) {
    const list = item.checklist || [];
    if (list.length === 0) return 0;
    const done = list.filter((c) => c.hecho).length;
    return Math.round((done / list.length) * 100);
  }

  function buildExperienceCardHTML(item) {
    const catInfo = CATEGORIES[item.categoria] || CATEGORIES.experiencias;
    const checklist = item.checklist || [];
    const doneCount = checklist.filter((c) => c.hecho).length;
    const pct = checklist.length > 0 ? Math.round((doneCount / checklist.length) * 100) : 0;

    const statusBadge = item.completado
      ? `<span class="status-badge status-finalizado">Recuerdo vivido</span>`
      : doneCount > 0
      ? `<span class="status-badge status-emision">En marcha (${pct}%)</span>`
      : `<span class="status-badge status-pausa">Por experimentar</span>`;

    const peopleHTML = (item.personas || [])
      .map((p) => `<span class="person-tag">&hearts; ${escapeHTML(p)}</span>`)
      .join('');

    const epocaHTML = item.mejor_epoca
      ? `<span class="context-chip">${escapeHTML(item.mejor_epoca)}</span>`
      : '';

    const checklistPreview =
      checklist.length > 0
        ? `
      <div class="card-checklist-preview" data-stop-card="true">
        <div class="checklist-header-mini">
          <span>Checklist (${doneCount}/${checklist.length})</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track" style="height: 5px;">
          <div class="progress-fill" style="width: ${pct}%;"></div>
        </div>
        <ul class="mini-check-list">
          ${checklist
            .slice(0, 3)
            .map(
              (step, idx) => `
            <li class="mini-check-item ${step.hecho ? 'is-done' : ''}">
              <input type="checkbox" data-toggle-step="${item.id}:${idx}" ${step.hecho ? 'checked' : ''} />
              <span>${escapeHTML(step.texto)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    `
        : '';

    const memorySnippet =
      item.completado && item.recuerdo?.cronica
        ? `<p class="media-review-snippet">"${escapeHTML(item.recuerdo.cronica)}"</p>`
        : '';

    const footerScore = item.completado
      ? `<span class="score-pill">Recuerdo ${item.recuerdo?.puntuacion ?? 9}/10</span>`
      : `<span class="score-pill unrated">${(item.preparacion || []).length} prep &middot; ${(item.recomendaciones || []).length} consejos</span>`;

    return `
      <article class="media-card exp-card ${item.completado ? 'is-memory' : ''}" data-open-id="${item.id}">
        <div class="media-body">
          <div class="media-badges">
            <span class="cat-badge cat-${item.categoria}">${escapeHTML(catInfo.short)}</span>
            ${statusBadge}
          </div>
          <h3 class="media-title">${escapeHTML(item.titulo)}</h3>
          ${item.descripcion ? `<p class="media-ref">${escapeHTML(item.descripcion)}</p>` : ''}
          ${memorySnippet}
          ${(peopleHTML || epocaHTML) ? `<div class="exp-meta-tags">${peopleHTML}${epocaHTML}</div>` : ''}
          ${checklistPreview}
          <div class="media-footer">
            ${footerScore}
            <span class="rate-action-link">Abrir ficha &rarr;</span>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardEvents(container) {
    container.querySelectorAll('[data-open-id]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-card="true"]')) return;
        openDetailModal(card.dataset.openId);
      });
    });

    container.querySelectorAll('[data-toggle-step]').forEach((checkbox) => {
      checkbox.addEventListener('change', (e) => {
        e.stopPropagation();
        const [itemId, idxStr] = checkbox.dataset.toggleStep.split(':');
        const idx = Number(idxStr);
        const target = state.items.find((i) => i.id === itemId);
        if (target && target.checklist && target.checklist[idx]) {
          target.checklist[idx].hecho = checkbox.checked;
          saveItems();
          renderAll();
        }
      });
    });
  }

  // Vista de Personas
  function renderPersonasView() {
    const container = document.getElementById('personas-container');
    const filtered = getFilteredItems();
    const mapByPerson = new Map();

    filtered.forEach((item) => {
      const people = item.personas && item.personas.length > 0 ? item.personas : ['Para vivir en solitario'];
      people.forEach((p) => {
        const key = p.trim();
        if (!mapByPerson.has(key)) mapByPerson.set(key, []);
        mapByPerson.get(key).push(item);
      });
    });

    if (mapByPerson.size === 0) {
      container.innerHTML = `<div class="empty-state-box">Aún no has asignado personas a tus experiencias.</div>`;
      return;
    }

    container.innerHTML = Array.from(mapByPerson.entries())
      .map(([person, list]) => {
        const lived = list.filter((i) => i.completado).length;
        const pending = list.length - lived;
        return `
          <div class="list-card">
            <div class="list-card-header">
              <div>
                <h3 class="list-card-title">&hearts; ${escapeHTML(person)}</h3>
                <p class="list-card-desc">${pending} experiencia${pending === 1 ? '' : 's'} por compartir &middot; ${lived} recuerdo${lived === 1 ? '' : 's'} creado${lived === 1 ? '' : 's'}</p>
              </div>
            </div>
            <div class="media-grid">
              ${list.map((item) => buildExperienceCardHTML(item)).join('')}
            </div>
          </div>
        `;
      })
      .join('');

    bindCardEvents(container);
  }

  // Vista de Recuerdos (Timeline cronológico)
  function renderRecuerdosView() {
    const container = document.getElementById('recuerdos-timeline');
    const memories = getFilteredItems()
      .filter((i) => i.completado)
      .sort((a, b) => {
        const da = a.recuerdo?.fecha || a.createdAt || '';
        const db = b.recuerdo?.fecha || b.createdAt || '';
        return db.localeCompare(da);
      });

    if (memories.length === 0) {
      container.innerHTML = `
        <div class="empty-state-box">
          Todavía no has marcado ninguna experiencia como vivida. Abre cualquier actividad y marca
          <strong>"Marcar como experiencia vivida"</strong> para guardar tu crónica aquí.
        </div>
      `;
      return;
    }

    const groups = new Map();
    memories.forEach((item) => {
      const dateStr = item.recuerdo?.fecha || '';
      let groupLabel = 'Recuerdos atesorados';
      if (dateStr) {
        const d = new Date(dateStr + 'T12:00:00');
        if (!Number.isNaN(d.getTime())) {
          const rawMonth = d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
          groupLabel = rawMonth.charAt(0).toUpperCase() + rawMonth.slice(1);
        }
      }
      if (!groups.has(groupLabel)) groups.set(groupLabel, []);
      groups.get(groupLabel).push(item);
    });

    container.innerHTML = Array.from(groups.entries())
      .map(
        ([month, list]) => `
        <div>
          <div class="timeline-month">${escapeHTML(month)}</div>
          ${list
            .map((item) => {
              const cat = CATEGORIES[item.categoria] || CATEGORIES.experiencias;
              const comp = item.recuerdo?.compania || (item.personas || []).join(', ') || 'Experiencia personal';
              return `
                <div class="timeline-item" data-open-id="${item.id}">
                  <div>
                    <div class="media-badges" style="margin-bottom: 4px;">
                      <span class="cat-badge cat-${item.categoria}">${escapeHTML(cat.short)}</span>
                      <span class="person-tag">&hearts; ${escapeHTML(comp)}</span>
                      ${item.recuerdo?.fecha ? `<span class="context-chip">${escapeHTML(item.recuerdo.fecha)}</span>` : ''}
                    </div>
                    <div class="media-title" style="margin-bottom: 4px;">${escapeHTML(item.titulo)}</div>
                    ${item.recuerdo?.cronica ? `<div class="media-review-snippet" style="margin-bottom: 0;">"${escapeHTML(item.recuerdo.cronica)}"</div>` : ''}
                  </div>
                  <span class="score-pill">${item.recuerdo?.puntuacion ?? 9}/10</span>
                </div>
              `;
            })
            .join('')}
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-open-id]').forEach((row) => {
      row.addEventListener('click', () => openDetailModal(row.dataset.openId));
    });
  }

  // Importador de código JSON de la IA
  function processAICodeImport() {
    const editor = document.getElementById('ai-code-editor');
    const progressCard = document.getElementById('import-progress-card');
    const statusText = document.getElementById('import-status-text');
    const counterText = document.getElementById('import-counter-text');
    const progressFill = document.getElementById('import-progress-fill');
    const logContainer = document.getElementById('import-log');

    const raw = editor.value.trim();
    if (!raw) {
      alert('Pega primero el código JSON generado por la IA.');
      return;
    }

    progressCard.hidden = false;
    logContainer.innerHTML = '';

    let parsed;
    try {
      const cleaned = raw
        .replace(/^```(?:json)?/i, '')
        .replace(/```$/i, '')
        .trim();
      parsed = JSON.parse(cleaned);
    } catch (err) {
      statusText.textContent = 'Error de formato JSON: verifica que hayas copiado el bloque completo.';
      counterText.textContent = '0 / 0';
      progressFill.style.width = '0%';
      logContainer.innerHTML = `<div class="log-row" style="color: #a34e48;">Detalle: ${escapeHTML(err.message)}</div>`;
      return;
    }

    const entries = Array.isArray(parsed) ? parsed : [parsed];
    let added = 0;
    let updated = 0;

    entries.forEach((entry, idx) => {
      if (!entry || !entry.titulo) return;

      const normalizedCat = CATEGORIES[entry.categoria] ? entry.categoria : 'experiencias';
      const normalizedChecklist = Array.isArray(entry.checklist)
        ? entry.checklist.map((step) =>
            typeof step === 'string'
              ? { texto: step, hecho: false }
              : { texto: String(step.texto || 'Paso pendiente'), hecho: Boolean(step.hecho) }
          )
        : [];

      const normalizedPrep = Array.isArray(entry.preparacion) ? entry.preparacion.map(String) : [];
      const normalizedRecs = Array.isArray(entry.recomendaciones) ? entry.recomendaciones.map(String) : [];
      const normalizedPeople = Array.isArray(entry.personas)
        ? entry.personas.map(String).filter(Boolean)
        : typeof entry.personas === 'string' && entry.personas.trim()
        ? entry.personas.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

      const existing = state.items.find(
        (item) => item.titulo.trim().toLowerCase() === String(entry.titulo).trim().toLowerCase()
      );

      let actionBadge = 'Nuevo';
      if (existing) {
        existing.categoria = normalizedCat;
        if (entry.descripcion) existing.descripcion = entry.descripcion;
        if (normalizedPeople.length) existing.personas = normalizedPeople;
        if (entry.mejor_epoca) existing.mejor_epoca = entry.mejor_epoca;
        if (entry.presupuesto_estimado) existing.presupuesto_estimado = entry.presupuesto_estimado;
        if (normalizedPrep.length) existing.preparacion = normalizedPrep;
        if (normalizedRecs.length) existing.recomendaciones = normalizedRecs;
        if (normalizedChecklist.length) existing.checklist = normalizedChecklist;
        updated++;
        actionBadge = 'Actualizado';
      } else {
        state.items.unshift({
          id: 'exp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
          titulo: String(entry.titulo).trim(),
          categoria: normalizedCat,
          descripcion: String(entry.descripcion || '').trim(),
          personas: normalizedPeople,
          mejor_epoca: String(entry.mejor_epoca || '').trim(),
          presupuesto_estimado: String(entry.presupuesto_estimado || '').trim(),
          preparacion: normalizedPrep,
          recomendaciones: normalizedRecs,
          checklist: normalizedChecklist,
          completado: false,
          recuerdo: null,
          createdAt: new Date().toISOString()
        });
        added++;
      }

      const pct = Math.round(((idx + 1) / entries.length) * 100);
      progressFill.style.width = `${pct}%`;
      counterText.textContent = `${idx + 1} / ${entries.length}`;

      const row = document.createElement('div');
      row.className = 'log-row';
      row.innerHTML = `
        <div class="log-row-left">
          <span class="cat-badge cat-${normalizedCat}">${escapeHTML(CATEGORIES[normalizedCat].short)}</span>
          <strong>${escapeHTML(entry.titulo)}</strong>
        </div>
        <span class="score-pill">${actionBadge} &middot; ${normalizedChecklist.length} pasos</span>
      `;
      logContainer.appendChild(row);
    });

    statusText.textContent = `Importación completada: ${added} nueva${added === 1 ? '' : 's'}, ${updated} actualizada${updated === 1 ? '' : 's'}.`;
    saveItems();
    renderAll();
  }

  // Modal de detalle, edición y recuerdos
  function buildRatingPicker() {
    const picker = document.getElementById('rating-picker');
    picker.innerHTML = '';
    for (let n = 0; n <= 10; n++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rate-btn' + (n === state.selectedRating ? ' selected' : '');
      btn.textContent = String(n);
      btn.addEventListener('click', () => {
        state.selectedRating = n;
        updateRatingUI();
      });
      picker.appendChild(btn);
    }
  }

  function updateRatingUI() {
    document.getElementById('rating-live-text').textContent = `${state.selectedRating} / 10`;
    document.querySelectorAll('#rating-picker .rate-btn').forEach((btn) => {
      btn.classList.toggle('selected', Number(btn.textContent) === state.selectedRating);
    });
  }

  function openDetailModal(itemId = null) {
    const modal = document.getElementById('detail-modal');
    const isNew = !itemId;
    const item = isNew
      ? {
          id: '',
          titulo: '',
          categoria: CATEGORIES[state.currentView] ? state.currentView : 'experiencias',
          descripcion: '',
          personas: [],
          mejor_epoca: '',
          presupuesto_estimado: '',
          preparacion: [],
          recomendaciones: [],
          checklist: [],
          completado: false,
          recuerdo: null
        }
      : state.items.find((i) => i.id === itemId);

    if (!item) return;

    document.getElementById('modal-eyebrow').textContent = isNew ? 'NUEVA EXPERIENCIA' : 'FICHA DE EXPERIENCIA';
    document.getElementById('modal-heading').textContent = isNew ? 'Añadir a tu bitácora' : item.titulo;
    document.getElementById('field-id').value = item.id;
    document.getElementById('field-titulo').value = item.titulo;
    document.getElementById('field-categoria').value = item.categoria;
    document.getElementById('field-personas').value = (item.personas || []).join(', ');
    document.getElementById('field-epoca').value = item.mejor_epoca || '';
    document.getElementById('field-presupuesto').value = item.presupuesto_estimado || '';
    document.getElementById('field-descripcion').value = item.descripcion || '';
    document.getElementById('field-preparacion').value = (item.preparacion || []).join('\n');
    document.getElementById('field-recomendaciones').value = (item.recomendaciones || []).join('\n');

    state.editingChecklist = (item.checklist || []).map((c) => ({ ...c }));
    renderModalChecklist();

    const completedCheck = document.getElementById('field-completado');
    completedCheck.checked = Boolean(item.completado);
    document.getElementById('memory-fields-group').hidden = !completedCheck.checked;

    document.getElementById('field-fecha-recuerdo').value =
      item.recuerdo?.fecha || new Date().toISOString().slice(0, 10);
    document.getElementById('field-compania-real').value =
      item.recuerdo?.compania || (item.personas || []).join(', ');
    document.getElementById('field-cronica').value = item.recuerdo?.cronica || '';

    state.selectedRating = item.recuerdo?.puntuacion ?? 9;
    updateRatingUI();

    document.getElementById('btn-delete-item').hidden = isNew;
    modal.hidden = false;
  }

  function renderModalChecklist() {
    const ul = document.getElementById('modal-checklist');
    if (state.editingChecklist.length === 0) {
      ul.innerHTML = `<li class="muted-hint">Aún no hay pasos. Añade uno abajo o impórtalos con la IA.</li>`;
      return;
    }

    ul.innerHTML = state.editingChecklist
      .map(
        (step, idx) => `
      <li class="mini-check-item ${step.hecho ? 'is-done' : ''}" style="justify-content: space-between;">
        <label style="display: flex; align-items: flex-start; gap: 7px; margin: 0; color: inherit; font-size: 12px; cursor: pointer; flex: 1;">
          <input type="checkbox" data-modal-step="${idx}" ${step.hecho ? 'checked' : ''} />
          <span>${escapeHTML(step.texto)}</span>
        </label>
        <button type="button" class="delete-button" data-remove-step="${idx}" style="padding: 0 5px;">&times;</button>
      </li>
    `
      )
      .join('');

    ul.querySelectorAll('[data-modal-step]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const i = Number(cb.dataset.modalStep);
        state.editingChecklist[i].hecho = cb.checked;
        renderModalChecklist();
      });
    });

    ul.querySelectorAll('[data-remove-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.removeStep);
        state.editingChecklist.splice(i, 1);
        renderModalChecklist();
      });
    });
  }

  function closeDetailModal() {
    document.getElementById('detail-modal').hidden = true;
  }

  function saveItemFromModal(e) {
    e.preventDefault();
    const id = document.getElementById('field-id').value;
    const titulo = document.getElementById('field-titulo').value.trim();
    if (!titulo) return;

    const categoria = document.getElementById('field-categoria').value;
    const personas = document
      .getElementById('field-personas')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const mejor_epoca = document.getElementById('field-epoca').value.trim();
    const presupuesto_estimado = document.getElementById('field-presupuesto').value.trim();
    const descripcion = document.getElementById('field-descripcion').value.trim();
    const preparacion = document
      .getElementById('field-preparacion')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const recomendaciones = document
      .getElementById('field-recomendaciones')
      .value.split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const completado = document.getElementById('field-completado').checked;
    const recuerdo = completado
      ? {
          fecha: document.getElementById('field-fecha-recuerdo').value,
          compania: document.getElementById('field-compania-real').value.trim(),
          puntuacion: state.selectedRating,
          cronica: document.getElementById('field-cronica').value.trim()
        }
      : null;

    if (id) {
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        Object.assign(existing, {
          titulo,
          categoria,
          personas,
          mejor_epoca,
          presupuesto_estimado,
          descripcion,
          preparacion,
          recomendaciones,
          checklist: state.editingChecklist,
          completado,
          recuerdo
        });
      }
    } else {
      state.items.unshift({
        id: 'exp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        titulo,
        categoria,
        personas,
        mejor_epoca,
        presupuesto_estimado,
        descripcion,
        preparacion,
        recomendaciones,
        checklist: state.editingChecklist,
        completado,
        recuerdo,
        createdAt: new Date().toISOString()
      });
    }

    saveItems();
    closeDetailModal();
    renderAll();
  }

  function addChecklistStepFromInput() {
    const input = document.getElementById('new-step-input');
    const val = input.value.trim();
    if (!val) return;
    state.editingChecklist.push({ texto: val, hecho: false });
    input.value = '';
    renderModalChecklist();
  }

  // Eventos de interfaz
  function bindEvents() {
    document.querySelectorAll('#sidebar-nav .page-item, .mobile-bottom-nav .mobile-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('btn-go-importer').addEventListener('click', () => switchView('importer'));
    document.getElementById('btn-cat-ai').addEventListener('click', () => switchView('importer'));
    document.getElementById('btn-person-ai').addEventListener('click', () => switchView('importer'));
    document.getElementById('btn-view-all-catalog').addEventListener('click', () => switchView('experiencias'));

    document.getElementById('btn-new-manual').addEventListener('click', () => openDetailModal(null));
    document.getElementById('btn-cat-manual').addEventListener('click', () => openDetailModal(null));

    // Búsqueda y filtro por persona
    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value.trim();
      clearBtn.hidden = !state.searchQuery;
      renderAll();
    });

    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.searchQuery = '';
      clearBtn.hidden = true;
      renderAll();
    });

    document.getElementById('person-filter').addEventListener('change', (e) => {
      state.personFilter = e.target.value;
      renderAll();
    });

    // Filtros dentro del catálogo
    document.querySelectorAll('#status-filter-pills .pill-btn').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#status-filter-pills .pill-btn').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        state.statusFilter = pill.dataset.status;
        renderAll();
      });
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderAll();
    });

    // Importador IA
    document.getElementById('btn-copy-master-prompt').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(MASTER_PROMPT);
        const btn = document.getElementById('btn-copy-master-prompt');
        btn.textContent = 'Prompt copiado';
        setTimeout(() => (btn.textContent = 'Copiar Prompt Maestro'), 2000);
      } catch {
        prompt('Copia este Prompt Maestro:', MASTER_PROMPT);
      }
    });

    document.getElementById('btn-paste-clipboard').addEventListener('click', async () => {
      try {
        const text = await navigator.clipboard.readText();
        document.getElementById('ai-code-editor').value = text;
      } catch {
        alert('Pega el código directamente dentro del cuadro de texto.');
      }
    });

    document.getElementById('btn-clear-editor').addEventListener('click', () => {
      document.getElementById('ai-code-editor').value = '';
      document.getElementById('import-progress-card').hidden = true;
    });

    document.getElementById('btn-run-import').addEventListener('click', processAICodeImport);

    // Modal de detalle y recuerdo
    document.getElementById('btn-close-modal').addEventListener('click', closeDetailModal);
    document.getElementById('btn-cancel-modal').addEventListener('click', closeDetailModal);
    document.getElementById('detail-modal').addEventListener('click', (e) => {
      if (e.target.id === 'detail-modal') closeDetailModal();
    });

    document.getElementById('btn-add-step').addEventListener('click', addChecklistStepFromInput);
    document.getElementById('new-step-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addChecklistStepFromInput();
      }
    });

    document.getElementById('field-completado').addEventListener('change', (e) => {
      document.getElementById('memory-fields-group').hidden = !e.target.checked;
    });

    document.getElementById('item-form').addEventListener('submit', saveItemFromModal);

    document.getElementById('btn-delete-item').addEventListener('click', () => {
      const id = document.getElementById('field-id').value;
      if (!id) return;
      if (confirm('¿Eliminar esta experiencia de tu bitácora?')) {
        state.items = state.items.filter((i) => i.id !== id);
        saveItems();
        closeDetailModal();
        renderAll();
      }
    });

    // Respaldo JSON completo
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.items, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `horizonte-vital-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('import-backup-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (Array.isArray(data)) {
            state.items = data;
            saveItems();
            renderAll();
            alert('Copia de seguridad restaurada correctamente.');
          }
        } catch {
          alert('El archivo seleccionado no es un JSON válido.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Borrar ejemplos iniciales
    document.getElementById('btn-reset-demo').addEventListener('click', () => {
      state.items = state.items.filter((i) => !i.isSample);
      saveItems();
      renderAll();
    });
  }
})();
