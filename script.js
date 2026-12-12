document.addEventListener('DOMContentLoaded', () => {
    /* --- 1. MENU DÉROULANT 3 TIRETS --- */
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

    /* --- 2. BANNIÈRE À THÈME FAÇON GOOGLE DOODLE --- */
    const themesData = {
        noel: {
            className: 'banner-noel',
            badge: 'Collection Féerique de Noël',
            title: "Offrez la magie d'un cadeau unique sous le sapin",
            subtitle: "Boules de Noël gravées, chaussettes personnalisées, mugs d'hiver et décorations artisanales créés avec amour dans notre atelier.",
            selectValue: 'Noël',
            icons: ['❄️', '🎄', '✨', '🎁', '⭐', '🦌']
        },
        valentin: {
            className: 'banner-valentin',
            badge: 'Édition Spéciale Saint-Valentin',
            title: 'Célébrez votre amour avec une création sur mesure',
            subtitle: "Cadres souvenirs, porte-clés gravés, duos de tasses et attentions romantiques personnalisées aux noms de votre moitié.",
            selectValue: 'Saint-Valentin',
            icons: ['💖', '🌹', '💌', '✨', '💕', '🕊️']
        },
        paques: {
            className: 'banner-paques',
            badge: 'Douceurs & Créations de Pâques',
            title: 'Préparez une chasse aux trésors inoubliable',
            subtitle: "Paniers personnalisés au prénom des enfants, pancartes en bois gravées et petites surprises printanières.",
            selectValue: 'Pâques',
            icons: ['🐣', '🌷', '🐰', '✨', '🥚', '🌼']
        },
        classique: {
            className: 'banner-classique',
            badge: "L'Atelier S'tee Coeurs Création",
            title: 'Des objets personnalisés qui racontent votre histoire',
            subtitle: "Mariage, naissance, maison, textile ou décoration : chaque pièce est façonnée avec soin, délicatesse et passion.",
            selectValue: '',
            icons: ['🌸', '✨', '🎀', '🤍', '🌿', '💫']
        }
    };

    const doodleBanner = document.getElementById('doodleBanner');
    const doodleBadge = document.getElementById('doodleBadge');
    const doodleTitle = document.getElementById('doodleTitle');
    const doodleSubtitle = document.getElementById('doodleSubtitle');
    const doodleDecorations = document.getElementById('doodleDecorations');
    const themePills = document.querySelectorAll('.theme-pill');
    const drawerThemeBtns = document.querySelectorAll('.drawer-theme-btn');
    const themeSelect = document.getElementById('themeSelect');

    function renderFloatingIcons(icons) {
        doodleDecorations.innerHTML = '';
        const positions = [
            { top: '12%', left: '6%' },
            { top: '16%', right: '8%' },
            { bottom: '15%', left: '9%' },
            { bottom: '14%', right: '7%' },
            { top: '48%', left: '3%' },
            { top: '45%', right: '4%' }
        ];
        icons.forEach((icon, index) => {
            const span = document.createElement('span');
            span.className = 'doodle-float';
            span.textContent = icon;
            span.style.animationDelay = `${index * 0.6}s`;
            Object.assign(span.style, positions[index]);
            doodleDecorations.appendChild(span);
        });
    }

    function applyBannerTheme(themeKey) {
        const data = themesData[themeKey];
        if (!data) return;

        doodleBanner.className = `doodle-banner ${data.className}`;
        doodleBadge.textContent = data.badge;
        doodleTitle.textContent = data.title;
        doodleSubtitle.textContent = data.subtitle;
        renderFloatingIcons(data.icons);

        themePills.forEach(pill => {
            pill.classList.toggle('active', pill.dataset.theme === themeKey);
        });

        if (data.selectValue && themeSelect) {
            themeSelect.value = data.selectValue;
        }
    }

    themePills.forEach(pill => {
        pill.addEventListener('click', () => applyBannerTheme(pill.dataset.theme));
    });

    drawerThemeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            applyBannerTheme(btn.dataset.theme);
            closeDrawer();
            document.getElementById('accueil').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Initialisation sur Noël
    applyBannerTheme('noel');

    /* --- 3. FILTRAGE DES RÉALISATIONS & CATÉGORIES --- */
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

    /* --- 4. PRÉ-REMPLISSAGE DU FORMULAIRE DEPUIS UNE RÉALISATION --- */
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

    /* --- 5. ENVOI DU FORMULAIRE & RÉPONSE AUTOMATIQUE --- */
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
        autoReplyBox.hidden = true;
        contactForm.hidden = false;
    });
});
