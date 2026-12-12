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
    selectValue: 'Noël'
  },
  valentin: {
    badge: 'FOCUS SAINT-VALENTIN',
    allLabel: '· Et toutes vos créations sur mesure',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'AVEC AMOUR.',
    subtitle: "En ce moment, focus sur la Saint-Valentin — tout en réalisant vos cadeaux de naissance, mariage, maison, textile et décoration.",
    selectValue: 'Saint-Valentin'
  },
  paques: {
    badge: 'FOCUS PRINTEMPS & PÂQUES',
    allLabel: '· Et toutes vos créations sur mesure',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'FAITS À LA MAIN.',
    subtitle: "Focus du moment sur les créations de Pâques, tout en personnalisant vos objets pour chaque événement de l'année.",
    selectValue: 'Pâques'
  },
  classique: {
    badge: "L'ATELIER SUR MESURE",
    allLabel: '· Noël, Naissance, Mariage, Maison & Textile',
    prefix: 'VOS OBJETS PERSONNALISÉS,',
    accent: 'FAÇONNÉS AVEC PASSION.',
    subtitle: "Chaque pièce est imaginée et personnalisée à la main selon votre thème et votre budget, avec aperçu visuel avant création.",
    selectValue: ''
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const cfg = DOODLE_THEMES[THEME_ACTIF] || DOODLE_THEMES.noel;

  /* 1. Mise à jour du texte saisonnier sur l'accueil si présent */
  const badgeEl = document.getElementById('doodleEventBadge');
  if (badgeEl) {
    badgeEl.textContent = cfg.badge;
    const allEl = document.getElementById('doodleAllLabel');
    if (allEl) allEl.textContent = cfg.allLabel;
    document.getElementById('doodleHeadlinePrefix').textContent = cfg.prefix;
    document.getElementById('doodleHeadlineAccent').textContent = cfg.accent;
    document.getElementById('doodleSubtitle').textContent = cfg.subtitle;
  }

  /* 2. Menu mobile fluide (0 lag) */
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

  /* 3. Barre de recherche -> redirige vers realisations.html?q=... */
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      window.location.href = q ? `realisations.html?q=${encodeURIComponent(q)}` : 'realisations.html';
    });
  }

  /* 4. Page Réalisations : filtrage par catégorie ou recherche URL */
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

  /* 5. Page Contact : pré-remplissage depuis ?theme=...&modele=... */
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
