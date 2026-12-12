/* ==========================================================================
   CONFIGURATION DU THÈME SAISONNIER (FAÇON GOOGLE DOODLE)
   Modifiez simplement la variable THEME_ACTIF ci-dessous pour changer
   l'ambiance du site selon chaque événement important :
   Options : 'noel' | 'valentin' | 'paques' | 'classique'
   ========================================================================== */
const THEME_ACTIF = 'noel';

const THEMES_CONFIG = {
    noel: {
        stageClass: '',
        badgeText: 'Collection Féerique de Noël',
        plaqueEdition: 'ÉDITION DE NOËL',
        title: "Offrez la magie d'un cadeau unique sous le sapin",
        subtitle: "Boules de Noël gravées, chaussettes personnalisées, mugs d'hiver et décorations artisanales façonnés avec délicatesse dans notre atelier.",
        defaultSelectValue: 'Noël',
        motifSvg: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M18 3V33M3 18H33M7.5 7.5L28.5 28.5M28.5 7.5L7.5 28.5"/>
            <circle cx="18" cy="18" r="3" fill="currentColor"/>
        </svg>`
    },
    valentin: {
        stageClass: 'theme-valentin',
        badgeText: 'Édition Spéciale Saint-Valentin',
        plaqueEdition: 'SAINT-VALENTIN',
        title: 'Célébrez votre amour avec une création sur mesure',
        subtitle: "Cadres souvenirs, porte-clés gravés, duos de tasses et attentions romantiques personnalisées aux noms de votre moitié.",
        defaultSelectValue: 'Saint-Valentin',
        motifSvg: `<svg viewBox="0 0 36 36" fill="currentColor">
            <path d="M18 31C18 31 5 22.5 5 13C5 8.5 8.5 5 12.8 5C15.3 5 17.5 6.3 18 8.3C18.5 6.3 20.7 5 23.2 5C27.5 5 31 8.5 31 13C31 22.5 18 31 18 31Z"/>
        </svg>`
    },
    paques: {
        stageClass: 'theme-paques',
        badgeText: 'Collection Printanière de Pâques',
        plaqueEdition: 'ÉDITION DE PÂQUES',
        title: 'Préparez une chasse aux trésors inoubliable',
        subtitle: "Paniers personnalisés au prénom des enfants, pancartes en bois gravées et petites surprises printanières.",
        defaultSelectValue: 'Pâques',
        motifSvg: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M18 5C12 5 8 14 8 22C8 27.5 12.5 31 18 31C23.5 31 28 27.5 28 22C28 14 24 5 18 5Z"/>
            <path d="M9 20L13.5 17L18 20L22.5 17L27 20"/>
        </svg>`
    },
    classique: {
        stageClass: 'theme-classique',
        badgeText: "L'Atelier S'tee Coeurs Création",
        plaqueEdition: 'ATELIER SUR MESURE',
        title: 'Des objets personnalisés qui racontent votre histoire',
        subtitle: "Mariage, naissance, maison, textile ou décoration : chaque pièce est façonnée avec soin, délicatesse et passion.",
        defaultSelectValue: '',
        motifSvg: `<svg viewBox="0 0 36 36" fill="currentColor">
            <path d="M18 4L20.8 14.2L31 17L20.8 19.8L18 30L15.2 19.8L5 17L15.2 14.2L18 4Z"/>
        </svg>`
    }
};

document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. APPLICATION DU THÈME SAISONNIER ACTIF --- */
    const heroStage = document.getElementById('heroStage');
    const doodleBadgeText = document.getElementById('doodleBadgeText');
    const doodleTitle = document.getElementById('doodleTitle');
    const doodleSubtitle = document.getElementById('doodleSubtitle');
    const plaqueEdition = document.getElementById('plaqueEdition');
    const plaqueMotif = document.getElementById('plaqueMotif');
    const themeSelect = document.getElementById('themeSelect');

    const activeConfig = THEMES_CONFIG[THEME_ACTIF] || THEMES_CONFIG.noel;

    if (activeConfig.stageClass) {
        heroStage.classList.add(activeConfig.stageClass);
    }
    doodleBadgeText.textContent = activeConfig.badgeText;
    doodleTitle.textContent = activeConfig.title;
    doodleSubtitle.textContent = activeConfig.subtitle;
    plaqueEdition.textContent = activeConfig.plaqueEdition;
    plaqueMotif.innerHTML = activeConfig.motifSvg;

    if (activeConfig.defaultSelectValue && themeSelect) {
        themeSelect.value = activeConfig.defaultSelectValue;
    }

    /* --- 2. PARALLAXE 3D SUR LES OBJETS FLOTTANTS --- */
    const floatingObjects = document.querySelectorAll('.obj-3d');

    heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        floatingObjects.forEach(obj => {
            const depth = parseFloat(obj.dataset.depth || '15');
            const moveX = relX * depth;
            const moveY = relY * depth;
            if (obj.classList.contains('ring-gold')) {
                obj.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotateX(48deg) rotateY(-22deg)`;
            } else if (obj.classList.contains('glass-prism')) {
                obj.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotate(24deg)`;
            } else {
                obj.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
            }
        });
    });

    /* --- 3. EFFET TILT 3D SUR LE MÉDAILLON ET LES CARTES --- */
    const tiltCards = document.querySelectorAll('.tilt-surface');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const rotateX = (-y * 8).toFixed(2);
            const rotateY = (x * 8).toFixed(2);
            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* --- 4. MENU DÉROULANT 3 TIRETS --- */
    const openMenuBtn = document.getElementById('openMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const navDrawer = document.getElementById('navDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openDrawer() {
        navDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
        navDrawer.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
        navDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        navDrawer.setAttribute('aria-hidden', 'true');
    }

    openMenuBtn.addEventListener('click', openDrawer);
    closeMenuBtn.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

    /* --- 5. FILTRAGE DES RÉALISATIONS & CATÉGORIES --- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    const categoryCards = document.querySelectorAll('.category-card');
    const drawerCatBtns = document.querySelectorAll('.drawer-cat-btn');

    function filterWorks(category) {
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === category);
        });

        workCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.classList.remove('hidden-card');
            } else {
                card.classList.add('hidden-card');
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => filterWorks(btn.dataset.filter));
    });

    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.dataset.filter;
            filterWorks(cat);
            document.getElementById('realisations').scrollIntoView({ behavior: 'smooth' });
        });
    });

    drawerCatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.cat;
            filterWorks(cat);
            closeDrawer();
            document.getElementById('realisations').scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* --- 6. PRÉ-REMPLISSAGE DU FORMULAIRE DEPUIS UNE RÉALISATION --- */
    const personalizeBtns = document.querySelectorAll('.btn-personalize');
    const otherDetails = document.getElementById('otherDetails');

    personalizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const chosenTheme = btn.dataset.themeValue;
            const workTitle = btn.closest('.work-body').querySelector('h3').textContent;

            if (chosenTheme) {
                themeSelect.value = chosenTheme;
            }
            otherDetails.value = `Bonjour, je souhaiterais personnaliser le modèle « ${workTitle} » (demande sans obligation d'achat). Voici mes précisions : `;
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* --- 7. ENVOI DU FORMULAIRE & RÉPONSE AUTOMATIQUE --- */
    const contactForm = document.getElementById('customContactForm');
    const autoReplyBox = document.getElementById('autoReplyBox');
    const replyGreeting = document.getElementById('replyGreeting');
    const emailPreviewBody = document.getElementById('emailPreviewBody');
    const resetFormBtn = document.getElementById('resetFormBtn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const theme = themeSelect.value;
        const budget = document.getElementById('budgetSelect').value;
        const prenom = document.getElementById('firstName').value.trim();
        const nom = document.getElementById('lastName').value.trim();
        const email = document.getElementById('emailInput').value.trim();
        const tel = document.getElementById('phoneInput').value.trim();
        const autre = otherDetails.value.trim();

        replyGreeting.textContent = `Merci ${prenom} ${nom}, une confirmation automatique vient d'être envoyée à ${email}.`;

        emailPreviewBody.innerHTML = `
            <p>Bonjour <strong>${prenom} ${nom}</strong>,</p>
            <p><strong>Nous avons bien reçu votre mail</strong> et nous vous remercions pour l'intérêt porté à <strong>S'tee Coeurs Création</strong>.</p>
            <p>Voici le récapitulatif de votre demande (sans obligation d'achat) :</p>
            <ul style="margin: 0.7rem 0 0.7rem 1.2rem;">
                <li><strong>Thème :</strong> ${theme}</li>
                <li><strong>Budget indicatif :</strong> ${budget}</li>
                <li><strong>Téléphone :</strong> ${tel}</li>
                <li><strong>Vos précisions :</strong> ${autre}</li>
            </ul>
            <p>Je reviens vers vous très rapidement avec une proposition personnalisée.<br>À très bientôt dans l'atelier,<br><em>S'tee Coeurs Création</em></p>
        `;

        contactForm.hidden = true;
        autoReplyBox.hidden = false;
        autoReplyBox.scrollIntoView({ behavior: 'smooth' });
    });

    resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        if (activeConfig.defaultSelectValue) {
            themeSelect.value = activeConfig.defaultSelectValue;
        }
        autoReplyBox.hidden = true;
        contactForm.hidden = false;
    });
});
