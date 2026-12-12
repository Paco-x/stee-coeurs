/* ==========================================================================
   THÈME SAISONNIER — FOCUS DE SAISON + TOUTE PERSONNALISATION
   'noel' | 'valentin' | 'paques' | 'classique'
   ========================================================================== */
const THEME_ACTIF = 'noel';

const DOODLE_THEMES = {
  noel: {
    badge: 'FOCUS NOËL & FÊTES',
    allLabel: '· Mais aussi Naissance, Mariage, Maison & Textile',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'DU QUOTIDIEN AUX FÊTES.',
    subtitle: "En ce moment, focus sur vos cadeaux et boules de Noël gravées — et toute l'année, S'tee Coeurs Création façonne sur mesure vos créations pour naissance, mariage, maison et textile.",
    cardTag: 'COLLECTION DU MOMENT',
    cardTitle: 'Magie de Noël sur mesure',
    cardDesc: 'Boules gravées au prénom, chaussettes de Noël et coffrets festifs en rose, doré et blanc nacré.',
    selectValue: 'Noël',
    snow: true
  },
  valentin: {
    badge: 'FOCUS SAINT-VALENTIN',
    allLabel: '· Et toutes vos créations sur mesure',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'AVEC AMOUR.',
    subtitle: "En ce moment, focus sur la Saint-Valentin — tout en réalisant vos cadeaux de naissance, mariage, maison, textile et décoration.",
    cardTag: 'ÉDITION ROMANTIQUE',
    cardTitle: 'Cadeaux Saint-Valentin',
    cardDesc: 'Cadres souvenirs, duos de mugs et attentions personnalisées aux prénoms de votre moitié.',
    selectValue: 'Saint-Valentin',
    snow: false
  },
  paques: {
    badge: 'FOCUS PRINTEMPS & PÂQUES',
    allLabel: '· Et toutes vos créations sur mesure',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'FAITS À LA MAIN.',
    subtitle: "Focus du moment sur les créations de Pâques, tout en personnalisant vos objets pour chaque événement de l'année.",
    cardTag: 'ÉDITION PRINTANIÈRE',
    cardTitle: 'Trésors de Pâques',
    cardDesc: 'Paniers personnalisés au prénom des enfants et décorations printanières gravées.',
    selectValue: 'Pâques',
    snow: false
  },
  classique: {
    badge: "L'ATELIER SUR MESURE",
    allLabel: '· Noël, Naissance, Mariage, Maison & Textile',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'FAÇONNÉS AVEC PASSION.',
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

  /* 2. Animation Canvas : Flocons nacrés & paillettes dorées de Noël */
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

  /* 5. Page Réalisations : filtrage */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.product-card');

  function applyFilter(cat) {
    filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === cat));
    workCards.forEach(card => {
      const match = cat === 'all' || card.dataset.category === cat;
      card.classList.toggle('hidden-card', !match);
    });
  }

  if (workCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    const qParam = params.get('q');

    if (catParam) {
      applyFilter(catParam);
    } else if (qParam) {
      if (searchInput) searchInput.value = qParam;
      const term = qParam.toLowerCase();
      filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));
      workCards.forEach(card => {
        const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
        card.classList.toggle('hidden-card', !text.includes(term));
      });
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

document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  // 1. Quand on valide la recherche depuis n'importe quelle page -> redirection vers realisations.html
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (!query) return;
      window.location.href = `realisations.html?q=${encodeURIComponent(query)}`;
    });
  }

  // 2. Sur realisations.html : filtrage intelligent avec Fuse.js
  const productCards = Array.from(document.querySelectorAll(".product-card"));
  const params = new URLSearchParams(window.location.search);
  const queryParam = params.get("q");

  if (productCards.length > 0 && queryParam) {
    if (searchInput) searchInput.value = queryParam;

    // On prépare les données de chaque carte pour Fuse.js
    const items = productCards.map((card) => ({
      element: card,
      title: card.querySelector("h3")?.textContent || "",
      description: card.querySelector("p")?.textContent || "",
      tags: card.dataset.tags || ""
    }));

    const fuse = new Fuse(items, {
      keys: [
        { name: "title", weight: 0.5 },
        { name: "tags", weight: 0.3 },
        { name: "description", weight: 0.2 }
      ],
      threshold: 0.4, // 0 = exact, 0.4 = tolère les fautes de frappe, 1 = tout
      ignoreLocation: true
    });

    const results = fuse.search(queryParam);
    const matchedElements = new Set(results.map((r) => r.item.element));

    productCards.forEach((card) => {
      card.classList.toggle("hidden-card", !matchedElements.has(card));
    });
  }
});
