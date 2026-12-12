/* ==========================================================================
   THÈME SAISONNIER (FAÇON GOOGLE DOODLE)
   'noel' | 'valentin' | 'paques' | 'classique'
   ========================================================================== */
const THEME_ACTIF = 'noel';

const DOODLE_THEMES = {
  noel: {
    badge: 'ÉDITION FÉERIQUE DE NOËL',
    prefix: 'CRÉATIONS DE NOËL',
    accent: 'PERSONNALISÉES',
    subtitle: "S'tee Coeurs Création façonne à la main vos boules de Noël gravées au prénom, coffrets souvenirs, mugs d'hiver et décorations en rose, doré et blanc nacré.",
    selectValue: 'Noël'
  },
  valentin: {
    badge: 'COLLECTION SAINT-VALENTIN',
    prefix: 'CÉLÉBREZ VOTRE AMOUR',
    accent: 'SUR MESURE',
    subtitle: "Cadres souvenirs, porte-clés gravés, duos de mugs et attentions romantiques personnalisées aux prénoms de votre moitié.",
    selectValue: 'Saint-Valentin'
  },
  paques: {
    badge: 'ÉDITION PRINTANIÈRE DE PÂQUES',
    prefix: 'VOS TRÉSORS DE PÂQUES',
    accent: 'FAITS MAIN',
    subtitle: "Paniers personnalisés au prénom des enfants, pancartes en bois gravées et créations printanières.",
    selectValue: 'Pâques'
  },
  classique: {
    badge: "L'ATELIER S'TEE COEURS CRÉATION",
    prefix: 'VOS OBJETS PERSONNALISÉS',
    accent: 'AVEC PASSION',
    subtitle: "Noël, enfant, mariage, maison, textile ou décoration : chaque pièce est imaginée sur mesure selon vos envies.",
    selectValue: ''
  }
};

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Application du thème saisonnier */
  const cfg = DOODLE_THEMES[THEME_ACTIF] || DOODLE_THEMES.noel;
  document.getElementById('doodleEventBadge').textContent = cfg.badge;
  document.getElementById('doodleHeadlinePrefix').textContent = cfg.prefix;
  document.getElementById('doodleHeadlineAccent').textContent = cfg.accent;
  document.getElementById('doodleSubtitle').textContent = cfg.subtitle;

  const themeSelect = document.getElementById('themeSelect');
  if (cfg.selectValue && themeSelect) {
    themeSelect.value = cfg.selectValue;
  }

  /* 2. Menu mobile */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawer');

  function toggleDrawer(open) {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  }

  burger.addEventListener('click', () => toggleDrawer(true));
  closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
  backdrop.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('.drawer-item').forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  /* 3. Filtrage par catégorie (Mosaïque + Boutons + Drawer) */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.product-card');

  function applyFilter(cat) {
    filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === cat));
    workCards.forEach(card => {
      const match = cat === 'all' || card.dataset.category === cat;
      card.classList.toggle('hidden-card', !match);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  document.querySelectorAll('.mosaic-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      applyFilter(tile.dataset.filter);
      document.getElementById('realisations').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.drawer-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.cat);
      toggleDrawer(false);
      document.getElementById('realisations').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* 4. Barre de recherche du header */
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = searchInput.value.trim().toLowerCase();
    filterBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));

    workCards.forEach(card => {
      const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
      card.classList.toggle('hidden-card', term !== '' && !text.includes(term));
    });

    document.getElementById('realisations').scrollIntoView({ behavior: 'smooth' });
  });

  /* 5. Pré-remplissage depuis "Personnaliser ce modèle" */
  const autreField = document.getElementById('autre');
  document.querySelectorAll('.btn-card-action').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.themeValue;
      const title = btn.closest('.product-body').querySelector('h3').textContent;
      if (val) themeSelect.value = val;
      autreField.value = `Bonjour, je souhaite personnaliser le modèle « ${title} » (demande sans obligation d'achat). Mes précisions : `;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* 6. Formulaire & Réponse automatique par mail */
  const contactForm = document.getElementById('contactForm');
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

  /* 7. Animations au scroll */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-scroll').forEach(el => observer.observe(el));
});
