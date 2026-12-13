/* ==========================================================================
   MARCHÉS & ÉVÉNEMENTS DE L'ATELIER (MASQUAGE AUTOMATIQUE APRÈS LA DATE)
   ========================================================================== */
const MARCHES_ATELIER = [
  {
    dateISO: '2026-12-15',
    dateTexte: 'Mardi 15 décembre 2026',
    titre: 'Marché de créateurs — Noël dans les Landes',
    lieu: 'Secteur Mont-de-Marsan & Cazaubon (Landes)',
    infos: 'Retrouvez nos créations personnalisées sur place et récupérez vos commandes.'
  }
  // Pour ajouter une prochaine date, copie simplement un bloc { dateISO: 'YYYY-MM-DD', ... }
];

/* ==========================================================================
   THÈME SAISONNIER — FOCUS DE SAISON + TOUTE PERSONNALISATION
   'noel' | 'valentin' | 'paques' | 'classique'
   ========================================================================== */
const THEME_ACTIF = 'noel';

const DOODLE_THEMES = {
  noel: {
    badge: 'FOCUS NOËL & FÊTES',
    allLabel: '· Atelier dans les Landes (Mont-de-Marsan & Cazaubon)',
    prefix: 'Des créations personnalisées',
    accent: 'qui vous ressemblent.',
    subtitle: "Cadeaux uniques, objets du quotidien, décoration et événements familiaux ou professionnels : chaque pièce est personnalisée à la main dans les Landes, avec aperçu visuel avant fabrication et envoi dans toute la France.",
    cardTag: 'COLLECTION DU MOMENT',
    cardTitle: 'Magie de Noël sur mesure',
    cardDesc: 'Boules gravées au prénom, chaussettes de Noël et coffrets festifs en rose, doré et blanc nacré.',
    selectValue: 'Maison et décoration',
    snow: true
  },
  valentin: {
    badge: 'FOCUS SAINT-VALENTIN',
    allLabel: '· Atelier dans les Landes (Mont-de-Marsan & Cazaubon)',
    prefix: 'Des créations personnalisées',
    accent: 'qui vous ressemblent.',
    subtitle: "En ce moment, focus sur la Saint-Valentin — tout en réalisant vos cadeaux personnalisés dans les Landes et partout en France.",
    cardTag: 'ÉDITION ROMANTIQUE',
    cardTitle: 'Cadeaux Saint-Valentin',
    cardDesc: 'Cadres souvenirs, duos de mugs et attentions personnalisées aux prénoms de votre moitié.',
    selectValue: 'Création sur mesure',
    snow: false
  },
  paques: {
    badge: 'FOCUS PRINTEMPS & PÂQUES',
    allLabel: '· Atelier dans les Landes (Mont-de-Marsan & Cazaubon)',
    prefix: 'Des créations personnalisées',
    accent: 'qui vous ressemblent.',
    subtitle: "Focus du moment sur les créations de Pâques, tout en personnalisant vos objets pour chaque événement de l'année.",
    cardTag: 'ÉDITION PRINTANIÈRE',
    cardTitle: 'Trésors de Pâques',
    cardDesc: 'Paniers personnalisés au prénom des enfants et décorations printanières gravées.',
    selectValue: 'Enfance et famille',
    snow: false
  },
  classique: {
    badge: "L'ATELIER SUR MESURE · LANDES",
    allLabel: '· Secteur Mont-de-Marsan, Cazaubon & toute la France',
    prefix: 'Des créations personnalisées',
    accent: 'qui vous ressemblent.',
    subtitle: "Chaque pièce est imaginée et personnalisée à la main selon votre thème et votre budget, avec aperçu visuel avant création.",
    cardTag: 'CRÉATION ARTISANALE',
    cardTitle: 'Un cadeau unique',
    cardDesc: 'Aperçu visuel envoyé avant chaque création, gratuit et sans obligation d’achat.',
    selectValue: '',
    snow: false
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const cfg = DOODLE_THEMES[THEME_ACTIF] || DOODLE_THEMES.noel;

  /* 0. Gestion automatique de l'encart « À la une » et de la liste des marchés */
  const todayISO = new Date().toISOString().slice(0, 10);
  const prochainsMarches = MARCHES_ATELIER
    .filter(m => m.dateISO >= todayISO)
    .sort((a, b) => a.dateISO.localeCompare(b.dateISO));

  const alauneBanner = document.getElementById('alauneBanner');
  const alauneText = document.getElementById('alauneText');
  if (alauneBanner && alauneText) {
    if (prochainsMarches.length > 0) {
      const prochain = prochainsMarches[0];
      alauneText.innerHTML = `Prochain rendez-vous : <strong>${prochain.dateTexte}</strong> — ${prochain.titre} (${prochain.lieu})`;
    } else {
      alauneBanner.style.display = 'none';
    }
  }

  const marchesList = document.getElementById('marchesList');
  if (marchesList) {
    if (prochainsMarches.length > 0) {
      marchesList.innerHTML = prochainsMarches.map(m => `
        <article class="marche-card">
          <span class="marche-date-pill">${m.dateTexte}</span>
          <h3>${m.titre}</h3>
          <span class="marche-lieu">${m.lieu}</span>
          <p class="marche-infos">${m.infos}</p>
        </article>
      `).join('');
    } else {
      marchesList.innerHTML = `
        <article class="marche-card">
          <span class="marche-date-pill">PROCHAINEMENT</span>
          <h3>Nouvelles dates en préparation</h3>
          <span class="marche-lieu">Secteur Mont-de-Marsan, Cazaubon &amp; Landes</span>
          <p class="marche-infos">Les prochaines participations aux marchés de créateurs seront annoncées ici très bientôt.</p>
        </article>
      `;
    }
  }

  /* 1. Application du thème saisonnier sur l'accueil */
  const badgeEl = document.getElementById('doodleEventBadge');
  if (badgeEl) {
    badgeEl.textContent = cfg.badge;
    const allEl = document.getElementById('doodleAllLabel');
    if (allEl) allEl.textContent = cfg.allLabel;
    document.getElementById('doodleHeadlinePrefix').textContent = cfg.prefix;
    document.getElementById('doodleHeadlineAccent').textContent = cfg.accent;
    document.getElementById('doodleSubtitle').textContent = cfg.subtitle;

    const cardTag = document.getElementById('showcaseTag');
    const cardTitle = document.getElementById('showcaseTitle');
    const cardDesc = document.getElementById('showcaseDesc');
    if (cardTag) cardTag.textContent = cfg.cardTag;
    if (cardTitle) cardTitle.textContent = cfg.cardTitle;
    if (cardDesc) cardDesc.textContent = cfg.cardDesc;
  }

  /* 2. Animation Canvas : Flocons nacrés & paillettes dorées */
  const canvas = document.getElementById('snowCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const particles = [];
    const count = window.innerWidth < 768 ? 32 : 58;

    function resizeCanvas() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    for (let i = 0; i < count; i++) {
      const isGold = i % 3 === 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isGold ? Math.random() * 2.4 + 1.2 : Math.random() * 3.5 + 1.8,
        speedY: Math.random() * 0.8 + 0.35,
        speedX: (Math.random() - 0.5) * 0.45,
        alpha: Math.random() * 0.55 + 0.35,
        gold: isGold
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y > height) {
          p.y = -6;
          p.x = Math.random() * width;
        }
        if (p.x > width) p.x = 0;
        if (p.x < 0) p.x = width;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(197, 155, 66, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha + 0.15})`;
        ctx.fill();
      }
      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  /* 3. Menu mobile fluide */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawer');
  const drawerMarchesLink = document.getElementById('drawerMarchesLink');

  function toggleDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    if (burger) burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  }

  if (burger) burger.addEventListener('click', () => toggleDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));
  if (drawerMarchesLink) drawerMarchesLink.addEventListener('click', () => toggleDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleDrawer(false);
  });

  /* 4. Barre de recherche */
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      window.location.href = q ? `realisations.html?q=${encodeURIComponent(q)}` : 'realisations.html';
    });
  }

  /* 5. Page Réalisations : filtrage par catégorie + recherche tolérante (Fuse.js) */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = Array.from(document.querySelectorAll('.product-card'));

  function applyFilter(cat) {
    filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === cat));
    workCards.forEach(card => {
      const match = cat === 'all' || card.dataset.category === cat;
      card.classList.toggle('hidden-card', !match);
    });
  }

  function applyFuzzySearch(query) {
    const term = query.trim();
    filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));

    if (!term) {
      workCards.forEach(card => card.classList.remove('hidden-card'));
      return;
    }

    if (typeof Fuse !== 'undefined') {
      const items = workCards.map(card => ({
        element: card,
        title: card.querySelector('h3')?.textContent || '',
        description: card.querySelector('p')?.textContent || '',
        keywords: card.dataset.keywords || ''
      }));

      const fuse = new Fuse(items, {
        keys: [
          { name: 'title', weight: 0.5 },
          { name: 'keywords', weight: 0.35 },
          { name: 'description', weight: 0.15 }
        ],
        threshold: 0.4,
        ignoreLocation: true
      });

      const matched = new Set(fuse.search(term).map(r => r.item.element));
      workCards.forEach(card => card.classList.toggle('hidden-card', !matched.has(card)));
    } else {
      const lower = term.toLowerCase();
      workCards.forEach(card => {
        const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
        card.classList.toggle('hidden-card', !text.includes(lower));
      });
    }
  }

  if (workCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        applyFilter(btn.dataset.filter);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => applyFuzzySearch(searchInput.value));
    }

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    const qParam = params.get('q');

    if (catParam) {
      applyFilter(catParam);
    } else if (qParam) {
      if (searchInput) searchInput.value = qParam;
      applyFuzzySearch(qParam);
    }
  }

  /* 6. Page Contact : pré-remplissage & confirmation auto */
  const themeSelect = document.getElementById('themeSelect');
  const autreField = document.getElementById('autre');
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const themeParam = params.get('theme');
    const modeleParam = params.get('modele');

    if (themeParam && themeSelect) {
      themeSelect.value = themeParam;
    } else if (cfg.selectValue && themeSelect) {
      themeSelect.value = cfg.selectValue;
    }

    if (modeleParam && autreField) {
      autreField.value = `Bonjour, je souhaite personnaliser le modèle « ${modeleParam} » (demande sans obligation d'achat). Mes précisions : `;
    }

    const autoReplyBox = document.getElementById('autoReplyBox');
    const replySubtitle = document.getElementById('replySubtitle');
    const replyMailContent = document.getElementById('replyMailContent');
    const newRequestBtn = document.getElementById('newRequestBtn');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const theme = themeSelect.value;
      const budget = document.getElementById('budgetSelect').value;
      const prenom = document.getElementById('prenom').value.trim();
      const nom = document.getElementById('nom').value.trim();
      const email = document.getElementById('email').value.trim();
      const telephone = document.getElementById('telephone').value.trim();
      const autre = autreField.value.trim();

      replySubtitle.textContent = `Une confirmation automatique a été envoyée à ${email}.`;
      replyMailContent.innerHTML = `
        <p><strong>Objet :</strong> Nous avons bien reçu votre mail — S'tee Coeurs Création</p>
        <hr style="border:none;border-top:1px solid rgba(42,27,32,0.1);margin:0.6rem 0;">
        <p>Bonjour <strong>${prenom} ${nom}</strong>,</p>
        <p><strong>Nous avons bien reçu votre mail</strong> concernant votre projet sur le thème <strong>${theme}</strong> (budget indicatif : <strong>${budget}</strong>).</p>
        <p><strong>Vos précisions :</strong> ${autre}<br>
        <strong>Téléphone :</strong> ${telephone}</p>
        <p style="margin-top:0.6rem;">Cette demande est sans obligation d'achat. Je reviens vers vous très rapidement avec un aperçu visuel.<br><em>S'tee Coeurs Création</em></p>
      `;

      contactForm.hidden = true;
      autoReplyBox.hidden = false;
    });

    newRequestBtn.addEventListener('click', () => {
      contactForm.reset();
      if (cfg.selectValue) themeSelect.value = cfg.selectValue;
      autoReplyBox.hidden = true;
      contactForm.hidden = false;
    });
  }
});
