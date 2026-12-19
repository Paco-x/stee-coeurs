/* =============================================================================
   S'TEE CŒURS CRÉATION — MENU, GALERIE ET MARCHÉS
   ============================================================================= */
(() => {
  const ecranLarge = window.matchMedia('(min-width: 1181px)');

  /* ---------- menu principal ---------- */
  const nav = document.getElementById('nav-principale');
  const burger = document.querySelector('.burger');
  const deroulants = [...document.querySelectorAll('.nav__deroulant')];

  const fermerDeroulants = (sauf) => deroulants.forEach(li => {
    if (li === sauf) return;
    li.classList.remove('ouvert');
    li.querySelector('.nav__bouton').setAttribute('aria-expanded', 'false');
  });
  const basculer = (li, ouvrir) => {
    const ouvert = ouvrir ?? !li.classList.contains('ouvert');
    fermerDeroulants(li);
    li.classList.toggle('ouvert', ouvert);
    li.querySelector('.nav__bouton').setAttribute('aria-expanded', String(ouvert));
  };

  deroulants.forEach(li => {
    const bouton = li.querySelector('.nav__bouton');
    let minuterie;
    bouton.addEventListener('click', () => basculer(li));
    li.addEventListener('mouseenter', () => { if (ecranLarge.matches) { clearTimeout(minuterie); basculer(li, true); } });
    li.addEventListener('mouseleave', () => { if (ecranLarge.matches) minuterie = setTimeout(() => basculer(li, false), 160); });
    li.addEventListener('focusout', e => { if (ecranLarge.matches && !li.contains(e.relatedTarget)) basculer(li, false); });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav__deroulant')) fermerDeroulants(); });

  const ouvrirMenu = (ouvrir) => {
    if (!nav || !burger) return;
    nav.classList.toggle('ouvert', ouvrir);
    burger.setAttribute('aria-expanded', String(ouvrir));
    burger.querySelector('.burger__label').textContent = ouvrir ? 'Fermer' : 'Menu';
    document.body.classList.toggle('menu-ouvert', ouvrir);
  };
  burger?.addEventListener('click', () => ouvrirMenu(burger.getAttribute('aria-expanded') !== 'true'));
  ecranLarge.addEventListener('change', () => ouvrirMenu(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const ouvert = deroulants.find(li => li.classList.contains('ouvert'));
    if (ouvert) { basculer(ouvert, false); ouvert.querySelector('.nav__bouton').focus(); }
    else if (nav?.classList.contains('ouvert')) { ouvrirMenu(false); burger.focus(); }
  });

  /* ---------- visionneuse des galeries ---------- */
  const fleche = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  let dialogue, liste = [], index = 0, vue = 0;

  function creerDialogue() {
    dialogue = document.createElement('dialog');
    dialogue.className = 'visionneuse';
    dialogue.setAttribute('aria-labelledby', 'visionneuse-titre');
    dialogue.innerHTML = `
      <div class="visionneuse__image">
        <img alt="">
        <div class="visionneuse__vues"></div>
        <button class="visionneuse__nav visionneuse__nav--prec" type="button" aria-label="Création précédente">${fleche}</button>
        <button class="visionneuse__nav visionneuse__nav--suiv" type="button" aria-label="Création suivante">${fleche}</button>
      </div>
      <div class="visionneuse__infos">
        <h2 id="visionneuse-titre"></h2>
        <p class="visionneuse__texte"></p>
        <p class="visionneuse__note">Ce modèle vous plaît\u202F? Je peux le reproduire, l’adapter ou le personnaliser selon vos envies.</p>
        <a class="btn btn--plein">Je souhaite personnaliser ce modèle ${fleche}</a>
      </div>
      <button class="visionneuse__fermer" type="button" aria-label="Fermer">×</button>`;
    document.body.append(dialogue);
    dialogue.querySelector('.visionneuse__fermer').addEventListener('click', () => dialogue.close());
    dialogue.querySelector('.visionneuse__nav--prec').addEventListener('click', () => afficher(index - 1));
    dialogue.querySelector('.visionneuse__nav--suiv').addEventListener('click', () => afficher(index + 1));
    dialogue.addEventListener('click', e => { if (e.target === dialogue) dialogue.close(); });
    dialogue.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') afficher(index - 1);
      if (e.key === 'ArrowRight') afficher(index + 1);
    });
    dialogue.addEventListener('close', () => document.body.classList.remove('menu-ouvert'));
  }

  function afficher(i, v = 0) {
    index = (i + liste.length) % liste.length;
    vue = v;
    const c = liste[index];
    const image = dialogue.querySelector('.visionneuse__image > img');
    image.src = c.images[vue];
    image.alt = c.alt;
    dialogue.querySelector('h2').textContent = c.titre;
    dialogue.querySelector('.visionneuse__texte').textContent = c.texte;
    dialogue.querySelector('.visionneuse__infos .btn').href = c.qcm;
    const vues = dialogue.querySelector('.visionneuse__vues');
    vues.innerHTML = c.images.length > 1 ? c.images.map((src, k) =>
      `<button type="button" aria-label="Vue ${k + 1}" aria-pressed="${k === vue}"><img src="${src}" alt=""></button>`).join('') : '';
    vues.querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => afficher(index, k)));
    dialogue.querySelectorAll('.visionneuse__nav').forEach(b => { b.hidden = liste.length < 2; });
  }

  document.querySelectorAll('.galerie').forEach(galerie => {
    const donnees = galerie.nextElementSibling;
    if (!donnees?.classList.contains('galerie-donnees') || typeof HTMLDialogElement !== 'function') return;
    const creations = JSON.parse(donnees.textContent);
    galerie.addEventListener('click', e => {
      const lien = e.target.closest('.galerie__lien');
      if (!lien) return;
      e.preventDefault();
      if (!dialogue) creerDialogue();
      liste = creations;
      afficher(Number(lien.dataset.index));
      dialogue.showModal();
      document.body.classList.add('menu-ouvert');
    });
  });

  /* ---------- marchés : n'affiche que les dates à venir ---------- */
  const blocMarches = document.getElementById('marches');
  const donneesMarches = document.getElementById('donnees-marches');
  if (blocMarches && donneesMarches) {
    const aujourdHui = new Date().toISOString().slice(0, 10);
    const aVenir = JSON.parse(donneesMarches.textContent)
      .filter(m => m.date >= aujourdHui)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (aVenir.length) {
      const format = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      blocMarches.querySelector('.marches__liste').innerHTML = aVenir.map(m => `
        <li class="marche">
          <span class="marche__date">${echapper(format.format(new Date(m.date + 'T12:00:00')))}</span>
          <h3>${echapper(m.titre)}</h3>
          <p><strong>${echapper(m.lieu)}</strong></p>
          ${m.infos ? `<p>${echapper(m.infos)}</p>` : ''}
        </li>`).join('');
      blocMarches.hidden = false;
    }
  }
})();
