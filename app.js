const STORAGE_KEY = "wff_state_v1";

/** Fotos stock (Unsplash). Comprobadas contra 404: Unsplash retira fotos y las URLs dejan de servir. */
const IMG = {
  mic: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1400&q=75",
  stage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=75",
  crowd: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=75",
  studio: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=75",
  music: "https://images.unsplash.com/photo-1470229538611-16ba8c7ffbd7?auto=format&fit=crop&w=1400&q=75",
  ticket: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=75",
  merch: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=75",
  phone: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=75",
  coins: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=75",
  coinsAlt: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1200&q=75",
  crew: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=75",
  plaza: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=75",
  headphones: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=75",
  party: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1400&q=75",
  concertHall: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1400&q=75",
  vinyl: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=1400&q=75",
  spotlight: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=75",
  audienceHands: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=75",
  dj: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=1400&q=75",
  graffiti: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=75",
  synth: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1400&q=75"
};

function rewardImage(rw) {
  if (rw.image) return rw.image;
  const fb = { r1: IMG.ticket, r2: IMG.merch, r3: IMG.phone, r4: IMG.coinsAlt };
  return fb[rw.id] || IMG.stage;
}

function creatorImage(c) {
  return c.image || IMG.crew;
}

const initialState = {
  user: {
    name: "Usuario WFF",
    country: "Chile",
    coins: 2000,
    points: 0,
    bets: [],
    redeemedRewards: []
  },
  events: [
    {
      id: "ev1",
      name: "Red Bull Batalla - Clasificatoria Chile",
      status: "Abierto",
      date: "2026-06-05",
      image: IMG.mic,
      battles: [
        { id: "b1", title: "MC A vs MC B", options: ["MC A", "MC B", "Replica"] },
        { id: "b2", title: "MC C vs MC D", options: ["MC C", "MC D", "Replica"] }
      ]
    },
    {
      id: "ev2",
      name: "Nacional Chile - Batallas de Gallos",
      status: "Abierto",
      date: "2026-07-12",
      image: IMG.concertHall,
      battles: [
        { id: "b3", title: "MC E vs MC F", options: ["MC E", "MC F", "Replica"] },
        { id: "b4", title: "MC G vs MC H", options: ["MC G", "MC H", "Replica"] }
      ]
    },
    {
      id: "ev3",
      name: "Regional Sur · Open mic battles",
      status: "Próximamente",
      date: "2026-08-20",
      image: IMG.graffiti,
      battles: [
        { id: "b5", title: "Crew A vs Crew B", options: ["Crew A", "Crew B", "Replica"] }
      ]
    }
  ],
  rewards: [
    { id: "r1", name: "Entrada VIP evento internacional", cost: 5000, stock: 30, image: IMG.ticket },
    { id: "r2", name: "Merchandising oficial WFF", cost: 2200, stock: 80, image: IMG.merch },
    { id: "r3", name: "Smartphone gama media", cost: 16000, stock: 10, image: IMG.phone },
    { id: "r4", name: "Pack Coins 1000", cost: 1000, stock: 999, image: IMG.coinsAlt }
  ],
  rankings: [
    { user: "Freestyler_X", points: 9800 },
    { user: "PunchlineKing", points: 9100 },
    { user: "RimaTotal", points: 8500 }
  ],
  creators: [
    { name: "Liga Plaza Centro", members: 4300, image: IMG.party },
    { name: "Crew Zona Sur", members: 1800, image: IMG.audienceHands }
  ]
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(initialState);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();
const app = document.getElementById("app");
const navButtons = document.querySelectorAll(".nav-btn");
const landingEl = document.getElementById("landing");
const appShellEl = document.getElementById("appShell");
const SESSION_IN_APP = "wff_in_app";

function enterPlatform() {
  sessionStorage.setItem(SESSION_IN_APP, "1");
  if (landingEl) landingEl.hidden = true;
  if (appShellEl) appShellEl.hidden = false;
  updateTopbar();
  setActiveView("inicio");
  render("inicio");
}

function showLandingPage() {
  sessionStorage.removeItem(SESSION_IN_APP);
  if (landingEl) landingEl.hidden = false;
  if (appShellEl) appShellEl.hidden = true;
  window.scrollTo(0, 0);
}

function applyShellFromSession() {
  if (sessionStorage.getItem(SESSION_IN_APP) === "1") {
    if (landingEl) landingEl.hidden = true;
    if (appShellEl) appShellEl.hidden = false;
    updateTopbar();
    setActiveView("inicio");
    render("inicio");
  } else {
    if (landingEl) landingEl.hidden = false;
    if (appShellEl) appShellEl.hidden = true;
  }
}

function updateTopbar() {
  const allRank = [...state.rankings, { user: state.user.name, points: state.user.points }]
    .sort((a, b) => b.points - a.points)
    .findIndex((row) => row.user === state.user.name) + 1;
  document.getElementById("coinsBalance").textContent = String(state.user.coins);
  document.getElementById("userRank").textContent = `#${allRank}`;
}

function renderInicio() {
  const eventCards = state.events
    .map(
      (ev) => `
      <article class="home-event-card">
        <div class="home-event-card__media">
          <img src="${ev.image || IMG.stage}" alt="${ev.name}" width="600" height="360" decoding="async" />
        </div>
        <p class="home-event-card__eyebrow">${ev.status}</p>
        <h3 class="home-event-card__title">${ev.name}</h3>
        <ul class="home-event-card__list">
          <li><strong>Fecha</strong> ${ev.date}</li>
          <li><strong>Batallas</strong> ${ev.battles.length} mercados en el evento</li>
        </ul>
        <div class="home-event-card__include">Entra a Predicciones para cerrar tus picks por batalla.</div>
      </article>`
    )
    .join("");

  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.headphones}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Micrófono listo: tus eventos fantasy y el ranking a un clic.</p>
    </div>
    <section class="pricing-surface home-inicio-surface" aria-labelledby="panel-hoy-title">
      <div class="pricing-surface__inner">
        <header class="pricing-head">
          <p class="pricing-eyebrow">Tu panel WFF</p>
          <h2 class="pricing-title" id="panel-hoy-title">Panel de hoy</h2>
          <p class="pricing-lead">
            Resumen de tu fantasy freestyle: eventos abiertos, Coins y próximas batallas. Usa el menú lateral para
            moverte rápido entre secciones.
          </p>
        </header>
        <div class="pack-info home-inicio-notice" role="note">
          <strong>Importante:</strong> WFF usa moneda virtual interna. No es casa de apuestas y los Coins no son
          convertibles en dinero.
        </div>
        <p class="home-inicio-sub">Eventos destacados</p>
        <div class="home-event-grid">${eventCards}</div>
      </div>
    </section>
  `;
}

function renderEventos() {
  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.concertHall}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Calendario de batallas y ligas: elige dónde quieres competir en fantasy.</p>
    </div>
    <h2 class="section-title">Eventos</h2>
    <div class="cards">
      ${state.events
        .map(
          (ev) => `
          <article class="card">
            <img src="${ev.image || IMG.stage}" alt="${ev.name}" />
            <h3>${ev.name}</h3>
            <p><strong>Fecha:</strong> ${ev.date}</p>
            <p><strong>Estado:</strong> ${ev.status}</p>
            <p><strong>Batallas:</strong></p>
            <ul>${ev.battles.map((b) => `<li>${b.title}</li>`).join("")}</ul>
          </article>
        `
        )
        .join("")}
    </div>
  `;
}

function renderPredicciones() {
  const eventOptions = state.events.map((ev) => `<option value="${ev.id}">${ev.name}</option>`).join("");
  app.innerHTML = `
    <div class="page-visual-banner">
      <img src="${IMG.vinyl}" alt="" width="1200" height="360" decoding="async" />
      <p class="page-visual-caption">Elige batallas y deja tu predicción como en un mercado en vivo.</p>
    </div>
    <h2 class="section-title">Predicciones</h2>
    <div class="card">
      <div class="row">
        <label>Evento:</label>
        <select id="eventSelect">${eventOptions}</select>
        <label>Tipo:</label>
        <select id="playType">
          <option value="simple">Simple</option>
          <option value="media">Media</option>
          <option value="avanzada">Avanzada</option>
        </select>
        <label>Coins:</label>
        <input id="coinsInput" type="number" min="50" value="100" />
      </div>
      <div id="battleMarkets"></div>
      <button class="action" id="confirmPrediction">Confirmar predicción</button>
    </div>
    <h3>Historial</h3>
    <table class="table">
      <thead><tr><th>Evento</th><th>Tipo</th><th>Coins</th><th>Puntos</th><th>Estado</th></tr></thead>
      <tbody>
        ${state.user.bets
          .map(
            (b) => `<tr><td>${b.eventName}</td><td>${b.playType}</td><td>${b.coins}</td><td>${b.pointsAwarded}</td><td>${b.status}</td></tr>`
          )
          .join("")}
      </tbody>
    </table>
  `;

  const eventSelect = document.getElementById("eventSelect");
  const battleMarkets = document.getElementById("battleMarkets");

  function paintBattles() {
    const event = state.events.find((ev) => ev.id === eventSelect.value);
    battleMarkets.innerHTML = event.battles
      .map(
        (b) => `
          <div class="row">
            <label>${b.title}</label>
            <select data-battle="${b.id}">
              ${b.options.map((op) => `<option value="${op}">${op}</option>`).join("")}
            </select>
          </div>
        `
      )
      .join("");
  }

  paintBattles();
  eventSelect.addEventListener("change", paintBattles);

  document.getElementById("confirmPrediction").addEventListener("click", () => {
    const selectedEvent = state.events.find((ev) => ev.id === eventSelect.value);
    const playType = document.getElementById("playType").value;
    const coins = Number(document.getElementById("coinsInput").value);
    if (!selectedEvent || coins <= 0) return alert("Ingresa una cantidad válida.");
    if (state.user.coins < coins) return alert("No tienes suficientes Coins.");

    const battleSelections = [...battleMarkets.querySelectorAll("select")].map((sel) => ({
      battleId: sel.dataset.battle,
      pick: sel.value
    }));

    state.user.coins -= coins;

    const multiplier = playType === "simple" ? 1 : playType === "media" ? 1.6 : 2.2;
    const pointsAwarded = Math.floor(coins * multiplier * (0.7 + Math.random() * 0.9));
    state.user.points += pointsAwarded;
    state.user.bets.unshift({
      id: crypto.randomUUID(),
      eventId: selectedEvent.id,
      eventName: selectedEvent.name,
      playType,
      coins,
      battleSelections,
      pointsAwarded,
      status: "Evaluada"
    });

    saveState();
    updateTopbar();
    renderPredicciones();
  });
}

function renderRanking() {
  const table = [...state.rankings, { user: state.user.name, points: state.user.points }]
    .sort((a, b) => b.points - a.points)
    .map((row, idx) => `<tr><td>#${idx + 1}</td><td>${row.user}</td><td>${row.points}</td></tr>`)
    .join("");

  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.graffiti}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Sube en la tabla: cada predicción suma puntos para el top global.</p>
    </div>
    <h2 class="section-title">Ranking Global</h2>
    <table class="table">
      <thead><tr><th>Puesto</th><th>Usuario</th><th>Puntos</th></tr></thead>
      <tbody>${table}</tbody>
    </table>
  `;
}

function renderPremios() {
  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.spotlight}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Canjea tus Coins por experiencias y premios del ecosistema WFF.</p>
    </div>
    <h2 class="section-title">Premios</h2>
    <div class="cards">
      ${state.rewards
        .map(
          (rw) => `
          <article class="card">
            <img src="${rewardImage(rw)}" alt="" class="card-thumb" width="600" height="360" decoding="async" />
            <h3>${rw.name}</h3>
            <p>Costo: ${rw.cost} Coins</p>
            <p>Stock: ${rw.stock}</p>
            <button class="action" data-reward="${rw.id}" ${rw.stock <= 0 ? "disabled" : ""}>Canjear</button>
          </article>
        `
        )
        .join("")}
    </div>
  `;

  app.querySelectorAll("button[data-reward]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const reward = state.rewards.find((rw) => rw.id === btn.dataset.reward);
      if (!reward) return;
      if (reward.stock <= 0) return alert("Sin stock.");
      if (state.user.coins < reward.cost) return alert("Coins insuficientes.");

      state.user.coins -= reward.cost;
      reward.stock -= 1;
      state.user.redeemedRewards.unshift({
        id: crypto.randomUUID(),
        rewardName: reward.name,
        date: new Date().toISOString().slice(0, 10)
      });

      saveState();
      updateTopbar();
      renderPremios();
    });
  });
}

function renderCoins() {
  const packs = [
    {
      coins: 500,
      clp: "4.990",
      tier: "Ideal para empezar",
      name: "Pack Básico",
      desc: "Entrada suave al fantasy: suficiente para primeras predicciones y probar el ranking.",
      features: [
        "Incluye acreditación de 500 Coins",
        "Predicciones simples y medias",
        "Acceso a eventos abiertos",
        "Panel y ranking global",
        "Base para jugar sin apuro"
      ],
      include: "Incluye acreditación inmediata + acceso al panel WFF",
      icon: "coin",
      iconTone: "black"
    },
    {
      coins: 1200,
      clp: "10.990",
      tier: "Mejor equilibrio",
      name: "Pack Medio",
      desc: "El punto dulce para quienes juegan varias batallas por evento y quieren ritmo constante.",
      features: [
        "Incluye acreditación de 1.200 Coins",
        "Más margen para predicciones avanzadas",
        "Mejor costo por Coin del catálogo",
        "Comunidad y premios visibles",
        "Simulación con acreditación al instante"
      ],
      include: "Incluye pack completo + mejor relación Coins / precio",
      icon: "chart",
      iconTone: "orange",
      featured: true
    },
    {
      coins: 2500,
      clp: "19.990",
      tier: "Máximo nivel",
      name: "Pack Pro",
      desc: "Pensado para quienes van en serio: muchas jugadas, canjes y subidas de ranking seguidas.",
      features: [
        "Incluye acreditación de 2.500 Coins",
        "Máxima flexibilidad en mercados",
        "Ideal para varios eventos seguidos",
        "Canjes de premios más ambiciosos",
        "Pensado para jugadores frecuentes"
      ],
      include: "Incluye acreditación máxima del listado + todo el ecosistema WFF",
      icon: "crown",
      iconTone: "purple"
    }
  ];

  const icons = {
    coin: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h4.5a1.5 1.5 0 010 3H9"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19V5M8 19V9M12 19v-6M16 19V7M20 19v-4"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 17l2-9 6 3 4-7 4 7 6-3 2 9H2z"/><path d="M6 17h12"/></svg>`
  };

  const cardsHtml = packs
    .map((p) => {
      const feat = p.features.map((t) => `<li>${t}</li>`).join("");
      const featClass = p.featured ? "pack-card pack-card--featured" : "pack-card";
      return `
        <article class="${featClass}">
          <div class="pack-icon pack-icon--${p.iconTone}" aria-hidden="true">${icons[p.icon]}</div>
          <p class="pack-tier">${p.tier}</p>
          <h3 class="pack-name">${p.name}</h3>
          <div class="pack-price">
            <span class="pack-price__clp">$${p.clp}</span>
            <span class="pack-price__suffix">CLP</span>
          </div>
          <p class="pack-coins-line"><strong>${p.coins.toLocaleString("es-CL")}</strong> Coins</p>
          <p class="pack-desc">${p.desc}</p>
          <ul class="pack-features">${feat}</ul>
          <div class="pack-include">${p.include}</div>
          <button type="button" class="pack-cta ${p.featured ? "pack-cta--gold" : "pack-cta--outline"}" data-pack="${p.coins}">
            Comprar pack
          </button>
          <button type="button" class="pack-secondary" data-scroll-info>Ver detalles</button>
        </article>`;
    })
    .join("");

  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.coinsAlt}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Recarga Coins virtuales y sigue jugando en todos los eventos.</p>
    </div>
    <section class="pricing-surface" aria-labelledby="coins-pricing-title">
      <div class="pricing-surface__inner">
        <header class="pricing-head">
          <p class="pricing-eyebrow">Packs de Coins</p>
          <h2 class="pricing-title" id="coins-pricing-title">Invierte en tu fantasy</h2>
          <p class="pricing-lead">
            Elige el pack que mejor calce con cómo juegas. Los Coins son virtuales y se acreditan al instante en esta demo.
          </p>
        </header>
        <div class="pack-grid">
          ${cardsHtml}
        </div>
        <div class="pack-info" id="pack-info" tabindex="-1">
          <strong>Importante:</strong> simulación MVP — la compra suma Coins al momento. Los Coins no tienen valor monetario ni canje en dinero real.
        </div>
      </div>
    </section>
  `;

  app.querySelectorAll("button[data-pack]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const amount = Number(btn.dataset.pack);
      state.user.coins += amount;
      saveState();
      updateTopbar();
      alert(`Compra completada: +${amount} Coins.`);
    });
  });

  app.querySelectorAll("[data-scroll-info]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("pack-info")?.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("pack-info")?.focus({ preventScroll: true });
    });
  });
}

function renderComunidad() {
  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.dj}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Ligas, crews y creadores que llevan el freestyle a la comunidad.</p>
    </div>
    <h2 class="section-title">Comunidad y Creadores</h2>
    <p>Ligas privadas, creadores y comunidad competitiva de freestyle.</p>
    <div class="cards">
      ${state.creators
        .map(
          (c) => `
          <article class="card">
            <img src="${creatorImage(c)}" alt="" class="card-thumb" width="600" height="360" decoding="async" />
            <h3>${c.name}</h3>
            <p>Miembros: ${c.members}</p>
            <p>Participación de ingresos para creadores: 6%</p>
          </article>`
        )
        .join("")}
    </div>
  `;
}

function renderPerfil() {
  app.innerHTML = `
    <div class="page-visual-banner page-visual-banner--short">
      <img src="${IMG.synth}" alt="" width="1200" height="280" decoding="async" />
      <p class="page-visual-caption">Tu cuenta WFF: stats, canjes y actividad en el fantasy.</p>
    </div>
    <h2 class="section-title">Perfil</h2>
    <div class="card">
      <p><strong>Nombre:</strong> ${state.user.name}</p>
      <p><strong>País:</strong> ${state.user.country}</p>
      <p><strong>Coins:</strong> ${state.user.coins}</p>
      <p><strong>Puntos:</strong> ${state.user.points}</p>
      <p><strong>Predicciones realizadas:</strong> ${state.user.bets.length}</p>
      <p><strong>Premios canjeados:</strong> ${state.user.redeemedRewards.length}</p>
    </div>
    <h3>Canjes recientes</h3>
    <table class="table">
      <thead><tr><th>Premio</th><th>Fecha</th></tr></thead>
      <tbody>
      ${state.user.redeemedRewards.map((r) => `<tr><td>${r.rewardName}</td><td>${r.date}</td></tr>`).join("")}
      </tbody>
    </table>
  `;
}

function render(view) {
  const renderers = {
    inicio: renderInicio,
    eventos: renderEventos,
    predicciones: renderPredicciones,
    ranking: renderRanking,
    premios: renderPremios,
    coins: renderCoins,
    comunidad: renderComunidad,
    perfil: renderPerfil
  };
  renderers[view]();
}

function setActiveView(view) {
  navButtons.forEach((b) => b.classList.toggle("active", b.dataset.view === view));
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setActiveView(btn.dataset.view);
    render(btn.dataset.view);
  });
});

const depositBtn = document.getElementById("headerDeposit");
if (depositBtn) {
  depositBtn.addEventListener("click", () => {
    setActiveView("coins");
    render("coins");
  });
}

["landingEnterTop", "landingEnterTopMain", "landingEnterHero", "landingEnterFooter"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", enterPlatform);
});

document.getElementById("backToLanding")?.addEventListener("click", showLandingPage);

document.getElementById("landingScrollFeatures")?.addEventListener("click", () => {
  document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("sidebarGoPredicciones")?.addEventListener("click", () => {
  setActiveView("predicciones");
  render("predicciones");
});

applyShellFromSession();
