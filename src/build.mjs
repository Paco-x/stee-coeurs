/* =============================================================================
   S'TEE CŒURS CRÉATION — GÉNÉRATEUR DES PAGES
   Usage :  node src/build.mjs
   Lit src/donnees.mjs et src/textes.mjs, puis écrit toutes les pages HTML,
   le sitemap.xml et le robots.txt à la racine du site.
   Aucune dépendance : Node 18 ou plus suffit.
   ============================================================================= */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CATEGORIES, OCCASIONS, COLLECTIONS, MARCHES, CREATIONS } from './donnees.mjs';
import * as T from './textes.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesEcrites = [];

/* ---------- outils ---------- */
const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const parId = Object.fromEntries(CREATIONS.map(c => [c.id, c]));
const cat = slug => CATEGORIES.find(c => c.slug === slug);
const occ = slug => OCCASIONS.find(o => o.slug === slug);
const creationsDeCategorie = slug => CREATIONS.filter(c => c.categories.includes(slug));
const creationsDOccasion = slug => CREATIONS.filter(c => c.occasions.includes(slug));
const qcmUrl = (r, params = {}) => {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return `${r}personnaliser.html${q ? '?' + q : ''}#questionnaire`;
};
// Typographie française : espace insécable fine avant ! ? : ; et à l'intérieur des guillemets.
const typo = html => html.replace(/(>[^<]*)/g, m => m.replace(/ ([!?:;»])/g, '\u202F$1').replace(/« /g, '«\u202F').replace(/&nbsp;([!?:;])/g, '\u202F$1'));
const resume = (t, max = 158) => t.length <= max ? t : t.slice(0, max).replace(/\s+\S*$/, '…');
const img = (nom, taille = '') => `images/creations/${nom}${taille}.webp`;

/* ---------- icônes (traits fins, couleur du texte) ---------- */
const ICONES = {
  chevron: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  fleche: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  coeur: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  lieu: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  colis: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
  inspiration: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
  crayon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
  oeil: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  etoile: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg>',
  calendrier: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  zoom: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4M11 8v6M8 11h6"/></svg>',
};

/* ---------- gabarit commun ---------- */
function entete(r, actif) {
  const lienNav = (href, label, cle) =>
    `<li><a class="nav__lien" href="${r}${href}"${actif === cle ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const menuCreations = CATEGORIES.map(c =>
    `<li><a href="${r}creations/${c.slug}.html">${esc(c.nom)}</a></li>`).join('');
  const menuOccasions = OCCASIONS.map(o =>
    `<li><a href="${r}occasions/${o.slug}.html">${esc(o.nom)}</a></li>`).join('');
  return `
<header class="hd">
  <div class="wrap hd__haut">
    <a class="logo" href="${r}index.html" aria-label="S’tee Cœurs Création, retour à l’accueil">
      <img class="logo__coeur" src="${r}images/logo-coeur.png" width="465" height="480" alt="">
      <span class="logo__mots"><span class="logo__nom">S’tee Cœurs</span><span class="logo__sous">Création</span></span>
    </a>
    <p class="hd__slogan">Personnalisation artisanale sur tout support · Atelier dans les Landes</p>
    <a class="btn btn--plein hd__cta" href="${qcmUrl(r)}">Je personnalise mon projet</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav-principale">
      <span class="burger__barres" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="burger__label">Menu</span>
    </button>
  </div>
  <nav class="nav" id="nav-principale" aria-label="Navigation principale">
    <div class="wrap nav__in">
      <ul class="nav__liste">
        ${lienNav('index.html', 'Accueil', 'accueil')}
        <li class="nav__deroulant">
          <button class="nav__lien nav__bouton" type="button" aria-expanded="false" aria-controls="menu-creations"${actif === 'creations' ? ' data-actif' : ''}>Nos créations ${ICONES.chevron}</button>
          <div class="menu" id="menu-creations">
            <a class="menu__tout" href="${r}creations/index.html">Toutes les créations ${ICONES.fleche}</a>
            <ul class="menu__grille">${menuCreations}</ul>
          </div>
        </li>
        <li class="nav__deroulant">
          <button class="nav__lien nav__bouton" type="button" aria-expanded="false" aria-controls="menu-occasions"${actif === 'occasions' ? ' data-actif' : ''}>Les occasions ${ICONES.chevron}</button>
          <div class="menu" id="menu-occasions">
            <a class="menu__tout" href="${r}occasions/index.html">Toutes les occasions ${ICONES.fleche}</a>
            <ul class="menu__grille">${menuOccasions}</ul>
          </div>
        </li>
        ${lienNav('collections.html', 'Les collections du moment', 'collections')}
        ${lienNav('entreprises-associations.html', 'Entreprises et associations', 'entreprises')}
        ${lienNav('qui-suis-je.html', 'Qui suis-je ?', 'qui')}
        ${lienNav('contact.html', 'Contact', 'contact')}
      </ul>
      <a class="btn btn--plein nav__cta" href="${qcmUrl(r)}">Je personnalise mon projet</a>
    </div>
  </nav>
</header>`;
}

function pied(r) {
  return `
<footer class="pied">
  <div class="wrap pied__grille">
    <div class="pied__marque">
      <img src="${r}images/logo-coeur-blanc.png" width="465" height="480" alt="" class="pied__logo">
      <p class="pied__nom">S’tee Cœurs Création</p>
      <p>Créations personnalisées et artisanales, imaginées et réalisées par ${SITE.createrice} dans son atelier de ${SITE.ville} (${SITE.departement}). Retrait à l’atelier ou expédition dans toute la France.</p>
    </div>
    <div>
      <p class="pied__titre">Nos créations</p>
      <ul>${CATEGORIES.slice(0, 6).map(c => `<li><a href="${r}creations/${c.slug}.html">${esc(c.nom)}</a></li>`).join('')}
        <li><a href="${r}creations/index.html">Tous les univers</a></li></ul>
    </div>
    <div>
      <p class="pied__titre">Le site</p>
      <ul>
        <li><a href="${r}occasions/index.html">Les occasions</a></li>
        <li><a href="${r}collections.html">Les collections du moment</a></li>
        <li><a href="${r}entreprises-associations.html">Entreprises et associations</a></li>
        <li><a href="${r}qui-suis-je.html">Qui suis-je ?</a></li>
        <li><a href="${r}contact.html">Contact</a></li>
      </ul>
    </div>
    <div>
      <p class="pied__titre">Votre projet</p>
      <p>Une idée, une envie, une occasion ? Le questionnaire de personnalisation me permet de préparer votre projet avec vous.</p>
      <a class="btn btn--blanc" href="${qcmUrl(r)}">Je personnalise mon projet</a>
      <p class="pied__mail">${ICONES.mail} <a href="mailto:${SITE.email}">${SITE.email}</a></p>
    </div>
  </div>
  <div class="wrap pied__bas">
    <p>© ${SITE.annee} S’tee Cœurs Création · ${SITE.ville}, ${SITE.departement}</p>
    <p><a href="${r}mentions-legales.html">Mentions légales et confidentialité</a></p>
  </div>
</footer>
<div class="barre-mobile"><a class="btn btn--plein" href="${qcmUrl(r)}">Je personnalise mon projet</a></div>`;
}

function page({ chemin, titre, description, actif, contenu, image = 'images/partage.jpg', noindex = false,
  jsonld = [], scripts = [], classe = '' }) {
  const profondeur = chemin.split('/').length - 1;
  const r = '../'.repeat(profondeur);
  const urlCanon = SITE.url + '/' + chemin.replace(/(^|\/)index\.html$/, '$1');
  if (!noindex) pagesEcrites.push(chemin);
  const ld = jsonld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${urlCanon}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="S’tee Cœurs Création">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${urlCanon}">
<meta property="og:image" content="${SITE.url}/${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#C42B6E">
<link rel="icon" type="image/png" sizes="32x32" href="${r}images/favicon-32.png">
<link rel="apple-touch-icon" href="${r}images/apple-touch-icon.png">
<link rel="preload" href="${r}assets/fonts/fraunces-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${r}assets/fonts/nunito-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/css/style.css">
${ld}
</head>
<body class="${classe}">
<a class="lien-evitement" href="#contenu">Aller au contenu</a>
${entete(r, actif)}
<main id="contenu">
${contenu(r)}
</main>
${pied(r)}
<script src="${r}assets/js/site.js" defer></script>
${scripts.map(s => `<script src="${r}${s}" defer></script>`).join('\n')}
</body>
</html>
`;
  const dest = join(RACINE, chemin);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, typo(html).replace(/\n{3,}/g, '\n\n'));
}

/* ---------- briques réutilisables ---------- */
function filAriane(r, etapes) {
  const items = [['Accueil', 'index.html'], ...etapes];
  const html = `<nav class="ariane" aria-label="Fil d’Ariane"><ol>${items.map(([nom, href], i) =>
    i === items.length - 1
      ? `<li><span aria-current="page">${esc(nom)}</span></li>`
      : `<li><a href="${r}${href}">${esc(nom)}</a></li>`).join('')}</ol></nav>`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(([nom, href], i) => ({
      '@type': 'ListItem', position: i + 1, name: nom,
      item: SITE.url + '/' + href.replace(/(^|\/)index\.html$/, '$1'),
    })),
  };
  return { html, ld };
}

function galerie(r, liste, { vide = '' } = {}) {
  if (!liste.length) {
    return `<div class="galerie-vide">
      <img src="${r}images/logo-coeur.png" width="465" height="480" alt="">
      <p class="galerie-vide__titre">Les photos de cette rubrique arrivent très bientôt.</p>
      <p>${vide || 'L’atelier prépare de nouvelles réalisations à vous montrer. En attendant, rien ne vous empêche d’imaginer la vôtre !'}</p>
    </div>`;
  }
  const donnees = liste.map(c => ({
    id: c.id, titre: c.titre, texte: c.texte, alt: c.alt,
    images: c.images.map(n => r + img(n)),
    qcm: qcmUrl(r, { categorie: c.categories[0], modele: c.titre }),
  }));
  return `<ul class="galerie" role="list">
${liste.map((c, i) => {
    const [w, h] = c.dimensions;
    const lw = Math.min(640, w), lh = Math.round(h * lw / w);
    const srcset = w > 640 ? `${r}${img(c.images[0], '-640')} 640w, ${r}${img(c.images[0])} ${Math.min(w, 1400)}w` : '';
    return `  <li class="galerie__item">
    <a class="galerie__lien" href="${r}${img(c.images[0])}" data-index="${i}">
      <img src="${r}${img(c.images[0], '-640')}"${srcset ? ` srcset="${srcset}" sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"` : ''} width="${lw}" height="${lh}" alt="${esc(c.alt)}" loading="lazy" decoding="async">
      <span class="galerie__survol"><span>${esc(c.titre)}</span>${ICONES.zoom}</span>
    </a>
  </li>`;
  }).join('\n')}
</ul>
<script type="application/json" class="galerie-donnees">${JSON.stringify(donnees).replace(/</g, '\\u003c')}</script>`;
}

function blocProchaine(r, params = {}, { titre = 'Et si la prochaine création était la vôtre ?', bouton = 'Je personnalise mon projet', texte } = {}) {
  return `<section class="prochaine" aria-labelledby="prochaine-titre">
  <div class="wrap">
    <div class="prochaine__carte">
      <img class="prochaine__coeur" src="${r}images/logo-coeur-blanc.png" width="465" height="480" alt="">
      <h2 id="prochaine-titre">${titre}</h2>
      <p>${texte || 'Les réalisations présentées ici sont des exemples destinés à vous inspirer. Chaque création peut être reproduite, adaptée ou entièrement imaginée selon vos envies.'}</p>
      <a class="btn btn--blanc btn--grand" href="${qcmUrl(r, params)}">${bouton} ${ICONES.fleche}</a>
    </div>
  </div>
</section>`;
}

function vignette(r, { href, nom, texte, couverture, compteur }) {
  const c = couverture && parId[couverture];
  const visuel = c
    ? `<img src="${r}${img(c.images[0], '-640')}" width="640" height="${Math.round(c.dimensions[1] * Math.min(640, c.dimensions[0]) / c.dimensions[0])}" alt="" loading="lazy" decoding="async">`
    : `<span class="vignette__motif"><img src="${r}images/logo-coeur.png" width="465" height="480" alt="" loading="lazy"></span>`;
  return `<li><a class="vignette" href="${r}${href}">
    <span class="vignette__visuel">${visuel}</span>
    <span class="vignette__corps">
      <span class="vignette__nom">${esc(nom)}</span>
      <span class="vignette__texte">${esc(texte)}</span>
      <span class="vignette__lien">${compteur ? `${compteur} ` : ''}Découvrir ${ICONES.fleche}</span>
    </span>
  </a></li>`;
}

const compteurPhotos = n => n ? `${n} réalisation${n > 1 ? 's' : ''} ·` : '';

function liensAutres(r, liste, dossier, actuel, titre) {
  return `<section class="autres" aria-labelledby="autres-titre">
  <div class="wrap">
    <h2 id="autres-titre" class="titre-section titre-section--petit">${titre}</h2>
    <ul class="pastilles" role="list">${liste.filter(x => x.slug !== actuel).map(x =>
      `<li><a class="pastille" href="${r}${dossier}/${x.slug}.html">${esc(x.nom)}</a></li>`).join('')}</ul>
  </div>
</section>`;
}

const ldEntreprise = {
  '@context': 'https://schema.org', '@type': 'LocalBusiness',
  name: 'S’tee Cœurs Création', url: SITE.url + '/', email: SITE.email,
  image: SITE.url + '/images/partage.jpg', logo: SITE.url + '/images/icon-512.png',
  description: 'Atelier artisanal de personnalisation et de customisation sur tout support : cadeaux et objets personnalisés, créations sur mesure.',
  address: { '@type': 'PostalAddress', addressLocality: 'Labastide-d’Armagnac', addressRegion: 'Landes', addressCountry: 'FR' },
  areaServed: [{ '@type': 'AdministrativeArea', name: 'Landes' }, { '@type': 'Country', name: 'France' }],
  founder: { '@type': 'Person', name: SITE.createrice },
};

/* =============================================================================
   ACCUEIL
   ============================================================================= */
page({
  chemin: 'index.html', actif: 'accueil', classe: 'p-accueil',
  titre: 'S’tee Cœurs Création | Objets personnalisés dans les Landes',
  description: 'Découvrez S’tee Cœurs Création : cadeaux et objets personnalisés, créations artisanales et réalisations sur mesure. Atelier dans les Landes, demandes dans toute la France.',
  jsonld: [ldEntreprise],
  contenu: r => {
    const mosaique = ['bouchons-vin', 'accroche-sacs', 'chiffonnette-nadine'].map(id => parId[id]);
    const collection = COLLECTIONS.find(c => c.active);
    const photosCollection = collection ? creationsDOccasion(collection.occasion).slice(0, 4) : [];
    return `
<section class="hero-accueil" aria-labelledby="titre-accueil">
  <div class="wrap hero-accueil__grille">
    <div class="hero-accueil__texte" data-entree>
      <h1 id="titre-accueil">Bienvenue dans l’univers de <span class="sans-coupure">S’tee Cœurs Création</span></h1>
      <p class="accroche-or">Mes créations vous inspirent, vos envies les rendent uniques&nbsp;!</p>
      <div class="hero-accueil__intro">
        ${T.ACCUEIL_INTRO.map(p => `<p>${p}</p>`).join('\n        ')}
      </div>
      <p class="devise">Découvrir, imaginer, personnaliser… Donnons ensemble vie à vos envies.</p>
      <div class="boutons">
        <a class="btn btn--contour" href="${r}creations/index.html">Je découvre les créations</a>
        <a class="btn btn--plein" href="${qcmUrl(r)}">Je personnalise mon projet</a>
      </div>
    </div>
    <div class="mosaique" data-entree="photo">
      ${mosaique.map((c, i) => `<a class="mosaique__case mosaique__case--${i + 1}" href="${r}creations/${c.categories[0]}.html">
        <img src="${r}${img(c.images[0], '-640')}" srcset="${r}${img(c.images[0], '-640')} 640w, ${r}${img(c.images[0])} 1400w" sizes="(max-width: 900px) 50vw, 30vw" width="640" height="${Math.round(c.dimensions[1] * 640 / c.dimensions[0])}" alt="${esc(c.alt)}"${i === 0 ? ' fetchpriority="high"' : ''}>
      </a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="titre-univers">
  <div class="wrap">
    <div class="entete-section">
      <h2 id="titre-univers" class="titre-section">Des créations personnalisées qui vous ressemblent</h2>
      <p>Dix univers pour trouver l’inspiration, de la table à la décoration, des accessoires du quotidien aux grands moments de la vie.</p>
    </div>
    <ul class="vignettes vignettes--10" role="list">
      ${CATEGORIES.map(c => vignette(r, { href: `creations/${c.slug}.html`, nom: c.nom, texte: c.produits, couverture: c.couverture })).join('\n      ')}
    </ul>
  </div>
</section>

${collection ? `<section class="section section--poudre" aria-labelledby="titre-collection">
  <div class="wrap">
    <div class="entete-section entete-section--ligne">
      <div>
        <p class="surtitre">Les collections du moment</p>
        <h2 id="titre-collection" class="titre-section">${esc(collection.nom)}</h2>
      </div>
      <a class="lien-fleche" href="${r}collections.html">Voir toute la collection ${ICONES.fleche}</a>
    </div>
    <ul class="bandeau-photos" role="list">
      ${photosCollection.map(c => `<li><a href="${r}collections.html"><img src="${r}${img(c.images[0], '-640')}" width="640" height="${Math.round(c.dimensions[1] * Math.min(640, c.dimensions[0]) / c.dimensions[0])}" alt="${esc(c.alt)}" loading="lazy" decoding="async"></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>` : ''}

<section class="section" aria-labelledby="titre-occasions">
  <div class="wrap">
    <div class="entete-section">
      <h2 id="titre-occasions" class="titre-section">Une création pour chaque occasion</h2>
      <p>Anniversaire, naissance, fête des mères ou simple envie de faire plaisir : trouvez l’idée qui correspond à votre moment.</p>
    </div>
    <ul class="pastilles pastilles--grandes" role="list">
      ${OCCASIONS.map(o => `<li><a class="pastille" href="${r}occasions/${o.slug}.html">${esc(o.nom)}</a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="section section--poudre" aria-labelledby="titre-etapes">
  <div class="wrap">
    <div class="entete-section">
      <h2 id="titre-etapes" class="titre-section">Comment se passe votre projet ?</h2>
      <p>De l’inspiration à la création finie, chaque étape se fait avec vous.</p>
    </div>
    <ol class="etapes" role="list">
      ${T.ETAPES.map((e, i) => `<li class="etape">
        <span class="etape__num">${i + 1}</span>
        <span class="etape__icone">${ICONES[e.icone]}</span>
        <h3>${e.titre}</h3>
        <p>${e.texte}</p>
      </li>`).join('\n      ')}
    </ol>
    <div class="boutons boutons--centre">
      <a class="btn btn--plein" href="${qcmUrl(r)}">Je personnalise mon projet</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="titre-beatrice">
  <div class="wrap duo">
    <figure class="duo__photo">
      <img src="${r}images/atelier/enseigne-stee-coeurs-creation-640.webp" srcset="${r}images/atelier/enseigne-stee-coeurs-creation-640.webp 640w, ${r}images/atelier/enseigne-stee-coeurs-creation.webp 1448w" sizes="(max-width: 900px) 92vw, 560px" width="640" height="480" alt="Enseigne S’tee Cœurs Création dans un cadre ovale crème orné de roses" loading="lazy" decoding="async">
    </figure>
    <div class="duo__texte">
      <p class="surtitre">Qui suis-je ?</p>
      <h2 id="titre-beatrice" class="titre-section">Derrière S’tee Cœurs Création, il y a Béatrice…</h2>
      <p>Une aventure née d’une passion pour la créativité, la personnalisation et le plaisir de faire plaisir. De la gravure à la découpe, de la sublimation à la personnalisation, j’aime transformer un objet du quotidien en une création qui ne ressemble à aucune autre.</p>
      <p>Je travaille dans mon atelier, au cœur des Landes, où chaque projet est imaginé et réalisé avec attention, passion et une bonne dose de créativité.</p>
      <a class="lien-fleche" href="${r}qui-suis-je.html">Découvrir mon histoire ${ICONES.fleche}</a>
    </div>
  </div>
</section>

<section class="section section--fuchsia" aria-labelledby="titre-pro">
  <div class="wrap pro-bandeau">
    <div>
      <p class="surtitre surtitre--clair">Entreprises et associations</p>
      <h2 id="titre-pro" class="titre-section">Des objets à votre logo, à l’unité ou en série</h2>
      <p>Cadeaux aux collaborateurs, aux partenaires ou aux donateurs, objets pour un club ou un événement : je réalise vos commandes personnalisées avec le même soin qu’une pièce unique.</p>
    </div>
    <div class="boutons">
      <a class="btn btn--blanc" href="${r}entreprises-associations.html">Découvrir l’offre pro</a>
      <a class="btn btn--contour-clair" href="${qcmUrl(r, { occasion: 'pro', pour: 'entreprise' })}">Demander un devis</a>
    </div>
  </div>
</section>

<section class="section marches" id="marches" aria-labelledby="titre-marches" hidden>
  <div class="wrap">
    <div class="entete-section">
      <h2 id="titre-marches" class="titre-section">Retrouvez-moi sur les marchés</h2>
      <p>Venez découvrir les créations en vrai, toucher les matières et récupérer vos commandes en main propre.</p>
    </div>
    <ul class="marches__liste" role="list"></ul>
  </div>
  <script type="application/json" id="donnees-marches">${JSON.stringify(MARCHES)}</script>
</section>`;
  },
});

/* =============================================================================
   NOS CRÉATIONS (vue d'ensemble + galerie complète)
   ============================================================================= */
page({
  chemin: 'creations/index.html', actif: 'creations',
  titre: 'Objets et cadeaux personnalisés | S’tee Cœurs Création',
  description: 'Découvrez nos créations personnalisées : accessoires, décoration, textiles, cadeaux et objets du quotidien. Des réalisations artisanales selon vos envies.',
  jsonld: [filAriane('../', [['Nos créations', 'creations/index.html']]).ld],
  contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Nos créations', 'creations/index.html']]).html}
    <h1>Objets et cadeaux personnalisés</h1>
    <p class="intro-page__texte">Voici mon univers, classé en dix familles d’objets. Chaque réalisation est une source d’inspiration : un modèle vous plaît, je peux le reproduire, l’adapter ou le personnaliser selon vos envies.</p>
  </div>
</section>
<section class="section section--serree" aria-labelledby="titre-familles">
  <div class="wrap">
    <h2 id="titre-familles" class="titre-section titre-section--petit">Les dix univers</h2>
    <ul class="vignettes vignettes--10" role="list">
      ${CATEGORIES.map(c => vignette(r, { href: `creations/${c.slug}.html`, nom: c.nom, texte: c.produits, couverture: c.couverture, compteur: compteurPhotos(creationsDeCategorie(c.slug).length) })).join('\n      ')}
    </ul>
  </div>
</section>
<section class="section section--serree" aria-labelledby="titre-toutes">
  <div class="wrap">
    <h2 id="titre-toutes" class="titre-section titre-section--petit">Toutes les réalisations</h2>
    ${galerie(r, CREATIONS)}
  </div>
</section>
${blocProchaine(r)}`,
});

/* ---------- une page par univers ---------- */
for (const c of CATEGORIES) {
  const liste = creationsDeCategorie(c.slug);
  const ariane = [['Nos créations', 'creations/index.html'], [c.nom, `creations/${c.slug}.html`]];
  page({
    chemin: `creations/${c.slug}.html`, actif: 'creations',
    titre: c.seoTitre, description: c.seoDescription,
    image: liste[0] ? img(liste[0].images[0]) : 'images/partage.jpg',
    jsonld: [filAriane('../', ariane).ld],
    contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, ariane).html}
    <h1>${esc(c.nom)}</h1>
    <p class="intro-page__texte">${esc(c.intro)}</p>
    <p class="intro-page__produits"><strong>Exemples d’objets :</strong> ${esc(c.produits)}.</p>
  </div>
</section>
<section class="section section--serree" aria-label="Galerie ${esc(c.nom)}">
  <div class="wrap">
    ${galerie(r, liste)}
  </div>
</section>
${blocProchaine(r, { categorie: c.slug })}
${liensAutres(r, CATEGORIES, 'creations', c.slug, 'Les autres univers')}`,
  });
}

/* =============================================================================
   LES OCCASIONS
   ============================================================================= */
page({
  chemin: 'occasions/index.html', actif: 'occasions',
  titre: 'Cadeaux personnalisés pour toutes les occasions | S’tee Cœurs Création',
  description: 'Trouvez une idée cadeau personnalisée pour chaque occasion : anniversaire, naissance, baptême, mariage, communion, fêtes et remerciements.',
  jsonld: [filAriane('../', [['Les occasions', 'occasions/index.html']]).ld],
  contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Les occasions', 'occasions/index.html']]).html}
    <h1>Cadeaux personnalisés pour toutes les occasions</h1>
    <p class="intro-page__texte">Un anniversaire, une naissance, une fête ou un simple merci : choisissez votre occasion pour découvrir des idées de créations, puis imaginons ensemble celle qui vous ressemble.</p>
  </div>
</section>
<section class="section section--serree" aria-labelledby="titre-liste-occasions">
  <div class="wrap">
    <h2 id="titre-liste-occasions" class="titre-section titre-section--petit">Choisissez votre occasion</h2>
    <ul class="vignettes" role="list">
      ${OCCASIONS.map(o => {
        const l = creationsDOccasion(o.slug);
        return vignette(r, { href: `occasions/${o.slug}.html`, nom: o.nom, texte: o.idees, couverture: l[0]?.id, compteur: compteurPhotos(l.length) });
      }).join('\n      ')}
    </ul>
  </div>
</section>
${blocProchaine(r)}`,
});

for (const o of OCCASIONS) {
  const liste = creationsDOccasion(o.slug);
  const ariane = [['Les occasions', 'occasions/index.html'], [o.nom, `occasions/${o.slug}.html`]];
  page({
    chemin: `occasions/${o.slug}.html`, actif: 'occasions',
    titre: `${o.nom} : idées cadeaux personnalisés | S’tee Cœurs Création`,
    description: resume(`${o.intro} Idées : ${o.idees}`),
    image: liste[0] ? img(liste[0].images[0]) : 'images/partage.jpg',
    jsonld: [filAriane('../', ariane).ld],
    contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, ariane).html}
    <h1>${esc(o.nom)}</h1>
    <p class="intro-page__texte">${esc(o.intro)}</p>
    <p class="intro-page__produits"><strong>Quelques idées :</strong> ${esc(o.idees)}</p>
  </div>
</section>
<section class="section section--serree" aria-label="Galerie ${esc(o.nom)}">
  <div class="wrap">
    ${galerie(r, liste)}
  </div>
</section>
${blocProchaine(r, { occasion: o.qcm })}
${liensAutres(r, OCCASIONS, 'occasions', o.slug, 'Les autres occasions')}`,
  });
}

/* =============================================================================
   COLLECTIONS DU MOMENT
   ============================================================================= */
{
  const actives = COLLECTIONS.filter(c => c.active);
  page({
    chemin: 'collections.html', actif: 'collections',
    titre: 'Collections et nouveautés | S’tee Cœurs Création',
    description: 'Retrouvez les collections saisonnières, nouveautés et créations originales de S’tee Cœurs Création. Des idées cadeaux personnalisées toute l’année.',
    jsonld: [filAriane('', [['Les collections du moment', 'collections.html']]).ld],
    contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Les collections du moment', 'collections.html']]).html}
    <h1>Les collections du moment</h1>
    <p class="intro-page__texte">Au fil de l’année, l’atelier vit au rythme des fêtes et des saisons : Noël, Saint-Valentin, fête des grands-mères, fête des mères… Retrouvez ici les nouveautés et les petites collections thématiques.</p>
  </div>
</section>
${actives.length ? actives.map((c, i) => `<section class="section section--serree" aria-labelledby="collection-${i}">
  <div class="wrap">
    <div class="entete-section entete-section--gauche">
      <h2 id="collection-${i}" class="titre-section">${esc(c.nom)}</h2>
      <p>${esc(c.texte)}</p>
    </div>
    ${galerie(r, creationsDOccasion(c.occasion))}
  </div>
</section>`).join('\n') : `<section class="section section--serree"><div class="wrap">${galerie(r, [], { vide: 'La prochaine collection est en préparation à l’atelier.' })}</div></section>`}
${blocProchaine(r, actives[0] ? { occasion: occ(actives[0].occasion).qcm } : {})}`,
  });
}

/* =============================================================================
   ENTREPRISES ET ASSOCIATIONS
   ============================================================================= */
page({
  chemin: 'entreprises-associations.html', actif: 'entreprises',
  titre: 'Objets personnalisés pour entreprises et associations | S’tee Cœurs Création',
  description: 'Entreprises, clubs et associations : découvrez nos objets personnalisés avec logo, cadeaux aux collaborateurs, partenaires et donateurs.',
  jsonld: [filAriane('', [['Entreprises et associations', 'entreprises-associations.html']]).ld],
  contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Entreprises et associations', 'entreprises-associations.html']]).html}
    <h1>Objets personnalisés pour entreprises et associations</h1>
    <p class="intro-page__texte">Entreprises, clubs sportifs, associations, écoles : je réalise vos objets personnalisés avec votre logo ou vos couleurs, à l’unité comme en série, avec le même soin qu’une création unique.</p>
  </div>
</section>
<section class="section section--serree" aria-labelledby="titre-offre-pro">
  <div class="wrap">
    <h2 id="titre-offre-pro" class="titre-section titre-section--petit">Ce que je peux réaliser pour vous</h2>
    <ul class="cartes" role="list">
      ${T.PRO_OFFRES.map(o => `<li class="carte"><span class="carte__icone">${ICONES[o.icone]}</span><h3>${o.titre}</h3><p>${o.texte}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>
<section class="section section--poudre section--serree" aria-labelledby="titre-methode-pro">
  <div class="wrap">
    <h2 id="titre-methode-pro" class="titre-section titre-section--petit">Comment ça se passe ?</h2>
    <ol class="etapes" role="list">
      ${T.PRO_ETAPES.map((e, i) => `<li class="etape"><span class="etape__num">${i + 1}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>
${blocProchaine(r, { occasion: 'pro', pour: 'entreprise' }, { titre: 'Parlons de votre projet', bouton: 'Je demande un devis', texte: 'Décrivez votre besoin dans le questionnaire : objet, logo, quantité, délai. Je vous réponds avec une proposition et un visuel adaptés.' })}`,
});

/* =============================================================================
   QUI SUIS-JE ?
   ============================================================================= */
page({
  chemin: 'qui-suis-je.html', actif: 'qui', classe: 'p-qui',
  titre: 'Votre créatrice artisanale dans les Landes | S’tee Cœurs Création',
  description: 'Découvrez S’tee Cœurs Création, un atelier artisanal de personnalisation dans les Landes. Des créations originales imaginées et réalisées avec passion.',
  image: 'images/partage.jpg',
  jsonld: [filAriane('', [['Qui suis-je ?', 'qui-suis-je.html']]).ld, ldEntreprise],
  contenu: r => `
<section class="intro-page intro-page--duo">
  <div class="wrap duo duo--hero">
    <div class="duo__texte" data-entree>
      ${filAriane(r, [['Qui suis-je ?', 'qui-suis-je.html']]).html}
      <p class="surtitre">Qui suis-je ?</p>
      <h1>Derrière S’tee Cœurs Création, il y a Béatrice…</h1>
      <p class="intro-page__texte">${T.BIO_ACCROCHE}</p>
    </div>
    <div class="duo__visuel" data-entree="photo">
      <figure class="duo__photo">
        <img src="${r}images/atelier/enseigne-stee-coeurs-creation-640.webp" srcset="${r}images/atelier/enseigne-stee-coeurs-creation-640.webp 640w, ${r}images/atelier/enseigne-stee-coeurs-creation.webp 1448w" sizes="(max-width: 900px) 92vw, 560px" width="640" height="480" alt="Enseigne S’tee Cœurs Création dans un cadre ovale crème orné de roses" fetchpriority="high">
      </figure>
      <figure class="portrait">
        <img src="${r}images/atelier/beatrice-portrait.webp" width="400" height="500" alt="Portrait de Béatrice, créatrice de S’tee Cœurs Création, souriante, en pull rose">
      </figure>
    </div>
  </div>
</section>
<section class="section section--serree">
  <div class="wrap recit">
    ${T.BIO_1.map(p => `<p>${p}</p>`).join('\n    ')}
    <p class="citation">Mon terrain de jeu ? Il n’a presque pas de limites&nbsp;!</p>
    ${T.BIO_2.map(p => `<p>${p}</p>`).join('\n    ')}
    <h2 class="titre-section">Ma vision de la création</h2>
    ${T.BIO_VISION.map(p => `<p>${p}</p>`).join('\n    ')}
    <h2 class="titre-section">Et si on donnait vie à vos idées ?</h2>
    ${T.BIO_FIN.map(p => `<p>${p}</p>`).join('\n    ')}
    <p class="signature">À très bientôt dans mon atelier !<span>Béatrice</span></p>
    <div class="boutons">
      <a class="btn btn--contour" href="${r}creations/index.html">Je découvre les créations</a>
      <a class="btn btn--plein" href="${qcmUrl(r)}">Je personnalise mon projet</a>
    </div>
  </div>
</section>`,
});

/* =============================================================================
   QUESTIONNAIRE DE PERSONNALISATION (QCM)
   ============================================================================= */
page({
  chemin: 'personnaliser.html', actif: 'qcm', classe: 'p-qcm',
  titre: 'Questionnaire de personnalisation | S’tee Cœurs Création',
  description: 'Créons ensemble votre objet personnalisé : répondez à quelques questions pour décrire votre projet. Un visuel vous est proposé avant toute fabrication.',
  jsonld: [filAriane('', [['Je personnalise mon projet', 'personnaliser.html']]).ld],
  scripts: ['assets/js/qcm.js'],
  contenu: r => T.qcm(r, { SITE, CATEGORIES, ICONES, esc }),
});

/* =============================================================================
   CONTACT
   ============================================================================= */
page({
  chemin: 'contact.html', actif: 'contact',
  titre: 'Contact et demande de personnalisation | S’tee Cœurs Création',
  description: 'Une idée, un projet ou une envie de cadeau personnalisé ? Contactez S’tee Cœurs Création pour imaginer ensemble votre prochaine création.',
  jsonld: [filAriane('', [['Contact', 'contact.html']]).ld],
  scripts: ['assets/js/qcm.js'],
  contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Contact', 'contact.html']]).html}
    <h1>Contact et demande de personnalisation</h1>
    <p class="intro-page__texte">Une idée, un projet ou une simple question ? Écrivez-moi : je vous réponds avec plaisir pour imaginer ensemble votre prochaine création.</p>
  </div>
</section>
<section class="section section--serree">
  <div class="wrap contact">
    <div class="contact__infos">
      <div class="carte carte--accent">
        <span class="carte__icone">${ICONES.crayon}</span>
        <h2>Vous avez un projet de création ?</h2>
        <p>Le questionnaire de personnalisation est le moyen le plus simple de me décrire votre envie : occasion, objet, textes, couleurs, quantité, délai… Vous pouvez même y joindre une photo.</p>
        <a class="btn btn--plein" href="${qcmUrl(r)}">Je personnalise mon projet</a>
      </div>
      <ul class="infos" role="list">
        <li>${ICONES.mail}<span><strong>Par e-mail</strong><a href="mailto:${SITE.email}">${SITE.email}</a></span></li>
        <li>${ICONES.lieu}<span><strong>L’atelier</strong>${SITE.ville}, au cœur des ${SITE.departement}</span></li>
        <li>${ICONES.colis}<span><strong>Retrait ou envoi</strong>Retrait à l’atelier ou expédition dans toute la France</span></li>
      </ul>
    </div>
    <form class="formulaire" id="form-contact" action="https://formsubmit.co/${SITE.email}" method="POST" data-formulaire>
      <h2 class="titre-section titre-section--petit">Envoyer un message</h2>
      <input type="hidden" name="_subject" value="Nouveau message depuis le site S’tee Cœurs Création">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_next" value="${SITE.url}/merci.html" data-suivant>
      <input type="text" name="_honey" class="pot-de-miel" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="champ">
        <label for="c-nom">Prénom et nom <span class="obligatoire">(obligatoire)</span></label>
        <input id="c-nom" name="Nom" type="text" autocomplete="name" required>
      </div>
      <div class="champ">
        <label for="c-email">Adresse e-mail <span class="obligatoire">(obligatoire)</span></label>
        <input id="c-email" name="email" type="email" autocomplete="email" required>
      </div>
      <div class="champ">
        <label for="c-tel">Numéro de téléphone <span class="facultatif">(facultatif)</span></label>
        <input id="c-tel" name="Téléphone" type="tel" autocomplete="tel">
      </div>
      <div class="champ">
        <label for="c-message">Votre message <span class="obligatoire">(obligatoire)</span></label>
        <textarea id="c-message" name="Message" rows="6" required></textarea>
      </div>
      <div class="champ champ--case">
        <input id="c-rgpd" type="checkbox" required>
        <label for="c-rgpd">J’accepte que mes informations soient utilisées pour répondre à ma demande (voir la <a href="${r}mentions-legales.html#donnees">politique de confidentialité</a>).</label>
      </div>
      <button class="btn btn--plein btn--grand" type="submit">Envoyer mon message</button>
    </form>
  </div>
</section>`,
});

/* =============================================================================
   PAGES TECHNIQUES
   ============================================================================= */
page({
  chemin: 'merci.html', actif: '', noindex: true,
  titre: 'Merci pour votre demande | S’tee Cœurs Création',
  description: 'Votre demande a bien été envoyée à S’tee Cœurs Création.',
  contenu: r => `
<section class="intro-page intro-page--centre merci">
  <div class="wrap">
    <img class="merci__coeur" src="${r}images/logo-coeur.png" width="465" height="480" alt="">
    <h1>Merci, votre demande est bien partie&nbsp;!</h1>
    <p class="intro-page__texte">Je l’ai bien reçue et je reviens vers vous très vite pour en parler et vous proposer un visuel. Pensez à vérifier vos courriers indésirables si vous n’avez pas de nouvelles d’ici quelques jours.</p>
    <p class="devise">Parce que chaque personne est unique, chaque création peut l’être aussi.</p>
    <div class="boutons boutons--centre">
      <a class="btn btn--contour" href="${r}creations/index.html">Je découvre les créations</a>
      <a class="btn btn--plein" href="${r}index.html">Retour à l’accueil</a>
    </div>
  </div>
</section>`,
});

page({
  chemin: 'mentions-legales.html', actif: '',
  titre: 'Mentions légales et confidentialité | S’tee Cœurs Création',
  description: 'Mentions légales, politique de confidentialité et informations sur les données personnelles du site S’tee Cœurs Création.',
  contenu: r => `
<section class="intro-page">
  <div class="wrap">
    ${filAriane(r, [['Mentions légales', 'mentions-legales.html']]).html}
    <h1>Mentions légales et confidentialité</h1>
  </div>
</section>
<section class="section section--serree">
  <div class="wrap recit">${T.mentions(SITE)}</div>
</section>`,
});

/* ---------- anciennes adresses → nouvelles pages ---------- */
for (const [ancien, nouveau] of [['realisations.html', 'creations/index.html'], ['categories.html', 'creations/index.html']]) {
  writeFileSync(join(RACINE, ancien), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Nos créations | S’tee Cœurs Création</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}/${nouveau.replace(/index\.html$/, '')}">
<meta http-equiv="refresh" content="0; url=${nouveau}"></head>
<body><p><a href="${nouveau}">Voir nos créations</a></p></body></html>
`);
}

/* ---------- sitemap.xml et robots.txt ---------- */
const aujourdHui = new Date().toISOString().slice(0, 10);
writeFileSync(join(RACINE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagesEcrites.map(p => `  <url><loc>${SITE.url}/${p.replace(/(^|\/)index\.html$/, '$1')}</loc><lastmod>${aujourdHui}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(RACINE, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`✔ ${pagesEcrites.length} pages générées (+ merci, redirections, sitemap.xml, robots.txt)`);
