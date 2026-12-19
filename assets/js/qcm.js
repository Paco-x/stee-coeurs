/* =============================================================================
   S'TEE CŒURS CRÉATION — QUESTIONNAIRE DE PERSONNALISATION ET FORMULAIRES
   - questionnaire pas à pas, une question par écran, barre de progression
   - présélection depuis l'adresse : ?categorie=… &occasion=… &pour=… &modele=…
   - envoi par FormSubmit, puis retour sur la page merci.html
   ============================================================================= */
(() => {
  /* ---------- commun aux formulaires ---------- */
  document.querySelectorAll('[data-formulaire]').forEach(form => {
    const suivant = form.querySelector('[data-suivant]');
    if (suivant && location.protocol.startsWith('http')) suivant.value = new URL('merci.html', location.href).href;
  });

  const form = document.getElementById('qcm');
  if (!form) return;

  const etapes = [...form.querySelectorAll('[data-etape]')];
  const total = etapes.length;
  const nbQuestions = total - 1;
  const barre = form.querySelector('.qcm__barre span');
  const compteur = form.querySelector('.qcm__compteur');
  const btnPrec = form.querySelector('[data-precedent]');
  const btnSuiv = form.querySelector('[data-suivant-etape]');
  const recap = form.querySelector('[data-recap]');
  let courante = 0;

  /* ---------- présélection depuis la page d'origine ---------- */
  const params = new URLSearchParams(location.search);
  const cocher = (selecteur) => { const el = form.querySelector(selecteur); if (el) el.checked = true; return el; };
  const notes = [];
  const categorie = params.get('categorie');
  if (categorie) {
    const el = cocher(`input[name="Type de création"][data-cle="${CSS.escape(categorie)}"]`);
    if (el) notes.push(`la catégorie <strong>« ${el.value} »</strong> est déjà cochée à la question 2`);
  }
  const occasion = params.get('occasion');
  if (occasion) {
    const el = cocher(`input[name="Occasion"][data-cle="${CSS.escape(occasion)}"]`);
    if (el) notes.push(`l’occasion <strong>« ${el.value} »</strong> est déjà cochée à la question 1`);
  }
  if (params.get('pour') === 'entreprise') cocher('input[name="Destinataire"][data-cle="entreprise"]');
  const modele = params.get('modele');
  const projet = form.querySelector('[data-projet]');
  if (modele && projet) {
    projet.value = `Modèle vu sur le site : « ${modele.slice(0, 120)} ».\n`;
    notes.push('le modèle qui vous a plu est noté à la question 11');
  }
  const note = form.querySelector('[data-preselection]');
  if (notes.length && note) {
    note.innerHTML = `Pour vous faire gagner du temps, ${notes.join(' et ')}. Vous pouvez bien sûr modifier vos réponses.`;
    note.hidden = false;
  }
  const origine = form.querySelector('[data-origine]');
  if (origine && document.referrer) origine.value = document.referrer;

  /* ---------- date souhaitée ---------- */
  const date = form.querySelector('[data-date]');
  const sansDate = form.querySelector('[data-sans-date]');
  if (date) date.min = new Date().toISOString().slice(0, 10);
  sansDate?.addEventListener('change', () => { date.disabled = sansDate.checked; if (sansDate.checked) date.value = ''; });

  /* ---------- fichier joint : 5 Mo maximum ---------- */
  const fichier = form.querySelector('[data-fichier]');
  const erreurFichier = form.querySelector('[data-erreur-fichier]');
  fichier?.addEventListener('change', () => {
    const tropLourd = fichier.files[0] && fichier.files[0].size > 5 * 1024 * 1024;
    erreurFichier.hidden = !tropLourd;
    if (tropLourd) fichier.value = '';
  });

  /* ---------- validation ---------- */
  function champValide(input) {
    const bloc = input.closest('.champ');
    const erreur = bloc?.querySelector('.champ__erreur');
    const ok = input.checkValidity() && (input.type !== 'text' || input.value.trim() !== '' || !input.required);
    bloc?.classList.toggle('erreur', !ok);
    if (erreur) erreur.hidden = ok;
    input.setAttribute('aria-invalid', String(!ok));
    if (erreur) {
      erreur.id ||= input.id + '-erreur';
      if (!ok) input.setAttribute('aria-describedby', erreur.id); else input.removeAttribute('aria-describedby');
    }
    return ok;
  }
  function etapeValide(etape) {
    const requis = [...etape.querySelectorAll('[required]')];
    const invalides = requis.filter(i => !champValide(i));
    if (invalides.length) invalides[0].focus();
    return invalides.length === 0;
  }
  // L'erreur disparaît dès que la saisie devient correcte (pendant la frappe, pas au clic suivant)
  form.querySelectorAll('[required]').forEach(i => i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') champValide(i); }));

  /* ---------- récapitulatif ---------- */
  const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function construireRecap() {
    const lignes = etapes.slice(0, -1).map(etape => {
      const question = etape.querySelector('.qcm__question span:last-child')?.textContent || '';
      const valeurs = [];
      etape.querySelectorAll('input, textarea').forEach(el => {
        if (el.type === 'hidden' || el.disabled) return;
        if ((el.type === 'radio' || el.type === 'checkbox') && el.checked) valeurs.push(el.value === 'Oui' ? el.nextElementSibling.textContent : el.value);
        else if (el.type === 'file' && el.files[0]) valeurs.push(`Fichier joint : ${el.files[0].name}`);
        else if (!['radio', 'checkbox', 'file'].includes(el.type) && el.value.trim()) {
          valeurs.push(el.type === 'date' ? new Date(el.value + 'T12:00:00').toLocaleDateString('fr-FR') : el.value.trim());
        }
      });
      return `<div><dt>${echapper(question)}</dt><dd>${valeurs.length ? echapper(valeurs.join(' · ')) : '<span class="vide">Pas de réponse</span>'}</dd></div>`;
    });
    recap.innerHTML = `<dl>${lignes.join('')}</dl>`;
    recap.hidden = false;
  }

  /* ---------- navigation pas à pas ---------- */
  function aller(i, focus = true) {
    courante = Math.max(0, Math.min(total - 1, i));
    etapes.forEach((e, k) => e.classList.toggle('actif', k === courante));
    form.classList.toggle('premiere', courante === 0);
    form.classList.toggle('derniere', courante === total - 1);
    const fait = courante === total - 1 ? 100 : Math.round((courante / nbQuestions) * 100);
    barre.style.width = `${Math.max(fait, 4)}%`;
    compteur.textContent = courante === total - 1 ? 'Dernière étape : vérification et envoi' : `Question ${courante + 1} sur ${nbQuestions}`;
    if (courante === total - 1) construireRecap();
    if (note && notes.length) note.hidden = courante > 1;
    if (focus) {
      const titre = etapes[courante].querySelector('legend, h2');
      titre.setAttribute('tabindex', '-1');
      titre.focus({ preventScroll: true });
      const haut = form.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > haut) window.scrollTo({ top: haut, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  form.classList.add('pas-a-pas');
  form.querySelector('[data-progression]').hidden = false;
  form.querySelector('[data-nav]').hidden = false;
  aller(0, false);

  btnSuiv.addEventListener('click', () => { if (etapeValide(etapes[courante])) aller(courante + 1); });
  btnPrec.addEventListener('click', () => aller(courante - 1));

  // Entrée dans un champ texte : passe à la question suivante au lieu d'envoyer
  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox]):not([type=radio])') && courante < total - 1) {
      e.preventDefault();
      btnSuiv.click();
    }
  });

  // Une réponse unique (bouton radio) fait avancer automatiquement
  form.addEventListener('change', e => {
    if (e.target.type === 'radio' && !e.target.hasAttribute('data-autre') && courante < total - 2) {
      setTimeout(() => { if (etapes[courante].contains(e.target)) aller(courante + 1); }, 280);
    }
  });

  /* ---------- envoi ---------- */
  form.addEventListener('submit', e => {
    // Les coordonnées (question 12) et la case de consentement sont obligatoires
    const etapeCoord = etapes[total - 2];
    if (!etapeValide(etapeCoord)) { e.preventDefault(); aller(total - 2, false); etapeValide(etapeCoord); return; }
    if (!etapeValide(etapes[total - 1])) { e.preventDefault(); return; }

    // Regroupe les cases cochées d'une même question en une seule ligne lisible dans l'e-mail
    const groupes = {};
    form.querySelectorAll('input[type=checkbox][name]').forEach(c => { (groupes[c.name] ||= []).push(c); });
    Object.entries(groupes).forEach(([nom, cases]) => {
      const valeurs = cases.filter(c => c.checked).map(c => c.value);
      cases.forEach(c => c.removeAttribute('name'));
      const cache = Object.assign(document.createElement('input'), { type: 'hidden', name: nom, value: valeurs.join(' ; ') || '—' });
      form.append(cache);
    });
    const nom = form.querySelector('#q-nom').value.trim();
    form.querySelector('[data-sujet]').value = `Demande de personnalisation de ${nom} — S’tee Cœurs Création`;
    form.querySelector('.qcm__envoyer').disabled = true;
    form.querySelector('.qcm__envoyer').textContent = 'Envoi en cours…';
  });
})();
