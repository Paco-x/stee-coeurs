/* =============================================================================
   S'TEE CŒURS CRÉATION — DONNÉES DU SITE
   -----------------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour ajouter des photos, des catégories,
   des occasions, une collection ou une date de marché.
   Ensuite, lancer :   node src/build.mjs
   (le script régénère toutes les pages HTML du site)
   ============================================================================= */

export const SITE = {
  nom: 'S’tee Cœurs Création',
  // Adresse définitive du site (sert aux balises SEO, au sitemap et au partage).
  url: 'https://www.steecoeurscreation.fr',
  // Adresse qui reçoit les demandes du questionnaire et du formulaire de contact.
  email: 'contact@steecoeurscreation.fr',
  ville: 'Labastide-d’Armagnac',
  departement: 'Landes',
  region: 'Nouvelle-Aquitaine',
  createrice: 'Béatrice',
  annee: 2026,
};

/* -----------------------------------------------------------------------------
   LES 10 UNIVERS « NOS CRÉATIONS »
   slug       : nom de la page (creations/<slug>.html) et clé utilisée par le QCM
   couverture : photo de la vignette (id d'une création), ou null
   ----------------------------------------------------------------------------- */
export const CATEGORIES = [
  {
    slug: 'autour-de-la-table',
    nom: 'Autour de la table',
    produits: 'Mugs, gourdes, dessous de verre, dessous de plat, spatules à raclette, couverts, plateaux',
    intro: 'Le mug du café du matin, la gourde qu’on emporte partout, des dessous de verre assortis ou des spatules à raclette pour les soirées entre amis : les objets de la table se personnalisent avec un prénom, une date ou un message qui fait sourire.',
    seoTitre: 'Mug, gourde et accessoires de table personnalisés | S’tee Cœurs Création',
    seoDescription: 'Mugs, gourdes, dessous de verre, dessous de plat et spatules à raclette personnalisés à la main dans les Landes. Un prénom, une date, un message : à vous d’imaginer.',
    couverture: 'dessous-de-plat',
  },
  {
    slug: 'autour-du-vin',
    nom: 'Autour du vin',
    produits: 'Sacs à bouteille, bouchons, tire-bouchons, coffrets, décapsuleurs',
    intro: 'Pour accompagner une bonne bouteille ou faire plaisir à un amateur de vin : bouchons en bois gravés, sacs à bouteille, coffrets et décapsuleurs personnalisés avec un prénom, un millésime ou un clin d’œil.',
    seoTitre: 'Accessoires vin personnalisés, bouchons gravés | S’tee Cœurs Création',
    seoDescription: 'Bouchons en bois gravés, sacs à bouteille, coffrets et décapsuleurs personnalisés : le cadeau idéal pour un amateur de vin. Atelier artisanal dans les Landes.',
    couverture: 'bouchons-vin',
  },
  {
    slug: 'accessoires-du-quotidien',
    nom: 'Accessoires du quotidien',
    produits: 'Porte-clés, jetons de caddie, chiffonnettes à lunettes, miroirs, accroche-sacs, cendriers de poche',
    intro: 'Ces petits objets qu’on garde toujours sur soi deviennent uniques : une chiffonnette à lunettes avec la photo de son animal, un accroche-sac à message, un porte-clés au prénom, un miroir ou un cendrier de poche.',
    seoTitre: 'Porte-clés, chiffonnettes et accessoires personnalisés | S’tee Cœurs Création',
    seoDescription: 'Chiffonnettes à lunettes, accroche-sacs, porte-clés, miroirs, jetons de caddie et cendriers de poche personnalisés à la main. Des petits cadeaux uniques.',
    couverture: 'chiffonnette-nadine',
  },
  {
    slug: 'papeterie-et-lecture',
    nom: 'Papeterie et lecture',
    produits: 'Stylos, marque-pages, cartes porte-billet',
    intro: 'Un marque-page pour une lectrice passionnée, un stylo gravé pour un collègue ou une carte porte-billet pour glisser un cadeau avec style : la papeterie personnalisée, ce sont ces petits détails qui font plaisir.',
    seoTitre: 'Marque-pages, stylos et cartes personnalisés | S’tee Cœurs Création',
    seoDescription: 'Marque-pages, stylos gravés et cartes porte-billet personnalisés : des idées cadeaux pour les lecteurs, les collègues et toutes les occasions.',
    couverture: 'porte-billet-rose',
  },
  {
    slug: 'maison-et-decoration',
    nom: 'Maison et décoration',
    produits: 'Ardoises, plaques décoratives, pancartes, objets en bois, boîtes et coffrets, boules de Noël',
    intro: 'Une plaque pour la porte d’entrée, une ardoise pour la cuisine, une boule de Noël au prénom ou un coffret en bois gravé : la décoration personnalisée raconte l’histoire de la maison et de ceux qui l’habitent.',
    seoTitre: 'Décoration personnalisée, plaques et objets en bois | S’tee Cœurs Création',
    seoDescription: 'Plaques décoratives, ardoises, pancartes, objets en bois et boules de Noël personnalisés. Une décoration unique, créée à la main dans les Landes.',
    couverture: 'boule-premier-noel',
  },
  {
    slug: 'textiles-et-accessoires',
    nom: 'Textiles et accessoires',
    produits: 'T-shirts, tote bags, coussins, chaussettes, boucles d’oreilles',
    intro: 'Un t-shirt pour un événement, un tote bag à message, un coussin tout doux, des chaussettes rigolotes ou des boucles d’oreilles légères en bois : des accessoires à porter ou à offrir, à votre image.',
    seoTitre: 'T-shirts, tote bags et boucles d’oreilles personnalisés | S’tee Cœurs Création',
    seoDescription: 'T-shirts, tote bags, coussins, chaussettes et boucles d’oreilles en bois personnalisés. Des créations artisanales réalisées dans les Landes.',
    couverture: 'boucles-intemporelles',
  },
  {
    slug: 'enfance-et-famille',
    nom: 'Enfance et famille',
    produits: 'Cadeaux de naissance, objets personnalisés pour enfants',
    intro: 'Une boule « Mon premier Noël », un souvenir de naissance au prénom de bébé ou un objet rien qu’à lui pour un enfant : des créations tendres pour célébrer les grands moments de la famille.',
    seoTitre: 'Cadeau de naissance et objets personnalisés enfant | S’tee Cœurs Création',
    seoDescription: 'Cadeaux de naissance personnalisés et objets au prénom de l’enfant : des créations tendres et uniques pour célébrer les moments en famille.',
    couverture: 'suspension-premier-noel',
  },
  {
    slug: 'foi-et-spiritualite',
    nom: 'Foi et spiritualité',
    produits: 'Croix, marque-pages religieux, supports de médailles',
    intro: 'Pour un baptême, une communion, une confirmation ou simplement pour accompagner la foi au quotidien : croix, marque-pages religieux et supports de médailles personnalisés avec un prénom et une date.',
    seoTitre: 'Croix et cadeaux de communion personnalisés | S’tee Cœurs Création',
    seoDescription: 'Croix personnalisées, marque-pages religieux et supports de médailles : des cadeaux de baptême, de communion et de confirmation uniques.',
    couverture: null,
  },
  {
    slug: 'souvenirs-et-hommages',
    nom: 'Souvenirs et hommages',
    produits: 'Objets commémoratifs, plaques et souvenirs personnalisés',
    intro: 'Garder près de soi la mémoire d’un être cher, d’un animal ou d’un moment important : plaques et objets souvenirs personnalisés, réalisés avec délicatesse et beaucoup d’attention.',
    seoTitre: 'Plaques souvenir et objets commémoratifs personnalisés | S’tee Cœurs Création',
    seoDescription: 'Plaques souvenir et objets commémoratifs personnalisés, réalisés avec délicatesse pour garder la mémoire d’un être cher ou d’un moment important.',
    couverture: 'coffret-mariage',
  },
  {
    slug: 'creations-sur-mesure',
    nom: 'Créations sur mesure',
    produits: 'Projets spécifiques ne figurant pas au catalogue',
    intro: 'Votre idée ne rentre dans aucune case ? Tant mieux ! Un support particulier, une technique à associer, un projet un peu fou : racontez-moi votre envie et cherchons ensemble comment lui donner vie.',
    seoTitre: 'Création artisanale sur mesure, objet à la demande | S’tee Cœurs Création',
    seoDescription: 'Un projet qui ne figure pas au catalogue ? Création artisanale sur mesure et objet personnalisé à la demande, imaginés ensemble dans un atelier des Landes.',
    couverture: null,
  },
];

/* -----------------------------------------------------------------------------
   LES OCCASIONS
   qcm : la réponse présélectionnée à la question 1 du questionnaire
   ----------------------------------------------------------------------------- */
export const OCCASIONS = [
  { slug: 'anniversaire', nom: 'Anniversaire', qcm: 'anniversaire',
    intro: 'Un prénom, un âge, une passion ou une private joke : un cadeau d’anniversaire personnalisé montre qu’on a pensé à la personne, et à personne d’autre.',
    idees: 'Mug ou gourde au prénom, chiffonnette avec la photo de son animal, boucles d’oreilles, tote bag à message.' },
  { slug: 'naissance-et-bapteme', nom: 'Naissance et baptême', qcm: 'naissance-bapteme',
    intro: 'Pour accueillir un nouveau-né ou célébrer son baptême : des souvenirs tendres au prénom de bébé, avec sa date de naissance, à garder toute une vie.',
    idees: 'Boule « Mon premier Noël », plaque de naissance, objet en bois gravé, croix de baptême.' },
  { slug: 'communion-et-confirmation', nom: 'Communion et confirmation', qcm: 'communion',
    intro: 'Un cadeau qui accompagne une étape importante : croix, marque-pages et souvenirs gravés au prénom et à la date de la cérémonie.',
    idees: 'Croix personnalisée, marque-page religieux, support de médaille, coffret souvenir.' },
  { slug: 'mariage-et-pacs', nom: 'Mariage et PACS', qcm: 'mariage',
    intro: 'Des attentions pour les mariés, les témoins ou les invités : des créations aux prénoms et à la date du grand jour, en un exemplaire ou en série.',
    idees: 'Cadeaux d’invités, pancarte de bienvenue, bouchons gravés, tote bags pour les témoins.' },
  { slug: 'saint-valentin', nom: 'Saint-Valentin', qcm: 'saint-valentin',
    intro: 'Dire « je t’aime » avec un objet unique : un prénom, une date qui compte, un petit mot doux rien que pour vous deux.',
    idees: 'Boucles d’oreilles cœurs, mug duo, plaque gravée, coussin à message.' },
  { slug: 'fete-des-grands-meres', nom: 'Fête des grands-mères', qcm: 'fete-grands-parents',
    intro: 'Pour la Mamie, la Mamounette ou la Granny de la famille : un cadeau qui porte son surnom et la tendresse de ses petits-enfants.',
    idees: 'Chiffonnette à lunettes à son surnom, mug, boucles d’oreilles, plaque avec les prénoms des petits-enfants.' },
  { slug: 'fete-des-meres', nom: 'Fête des mères', qcm: 'fete-meres-peres',
    intro: 'Un cadeau qui lui ressemble, pensé pour elle : son prénom, celui de ses enfants, ou une phrase qui la fera sourire à chaque fois.',
    idees: 'Accroche-sac, boucles d’oreilles en bois, chiffonnette, mug ou tote bag personnalisé.' },
  { slug: 'fete-des-peres', nom: 'Fête des pères', qcm: 'fete-meres-peres',
    intro: 'Pour le papa cuisinier, l’amateur de vin ou le roi du barbecue : un objet personnalisé qui parle de ses passions.',
    idees: 'Bouchons de bouteille gravés, décapsuleur, chiffonnette, mug, cendrier de poche.' },
  { slug: 'fete-des-grands-peres', nom: 'Fête des grands-pères', qcm: 'fete-grands-parents',
    intro: 'Pour Papy, Pépé ou Grand-père : un cadeau à son nom et à celui de ses petits-enfants, qu’il gardera précieusement.',
    idees: 'Bouchon gravé, chiffonnette à lunettes, mug, porte-clés ou plaque personnalisée.' },
  { slug: 'maitresses-et-nounous', nom: 'Maîtresses, maîtres, ATSEM et nounous', qcm: 'maitresse',
    intro: 'Pour dire merci à ceux qui accompagnent les enfants toute l’année : une attention personnalisée, seule ou en série pour toute la classe.',
    idees: 'Marque-page, stylo gravé, tote bag, mug, boucles d’oreilles ou porte-clés.' },
  { slug: 'depart-a-la-retraite', nom: 'Départ à la retraite', qcm: 'retraite',
    intro: 'Pour fêter une nouvelle vie qui commence : un cadeau personnalisé, souvent avec un brin d’humour, de la part des collègues.',
    idees: 'Chiffonnette à lunettes, mug, plaque humoristique, bouchon gravé, tote bag.' },
  { slug: 'remerciements', nom: 'Remerciements', qcm: 'remerciement',
    intro: 'Merci pour un coup de main, un accueil, une amitié : un petit objet personnalisé en dit souvent plus long qu’un long discours.',
    idees: 'Bouchon gravé, marque-page, accroche-sac, carte porte-billet, petit objet en bois.' },
  { slug: 'noel', nom: 'Noël', qcm: 'noel',
    intro: 'Boules de Noël au prénom, cartes porte-billet, bouchons gravés ou boucles d’oreilles festives : des cadeaux personnalisés pour mettre de la magie sous le sapin.',
    idees: 'Boule « Mon premier Noël », carte porte-billet, bouchons gravés, boucles d’oreilles de Noël, accroche-sacs.' },
  { slug: 'juste-pour-faire-plaisir', nom: 'Juste pour faire plaisir', qcm: 'plaisir',
    intro: 'Pas besoin d’occasion pour faire plaisir, ou pour se faire plaisir ! Une petite attention qui ne ressemble à aucune autre.',
    idees: 'Chiffonnette, accroche-sac, boucles d’oreilles, cendrier de poche, porte-clés.' },
];

/* -----------------------------------------------------------------------------
   LES COLLECTIONS DU MOMENT
   Chaque collection reprend les créations d'une occasion. Mettre active: false
   pour la masquer (ex. à la fin des fêtes) et active: true sur la suivante.
   ----------------------------------------------------------------------------- */
export const COLLECTIONS = [
  { occasion: 'noel', nom: 'La collection de Noël', active: true,
    texte: 'Chaussettes au prénom, suspensions « Mon premier Noël », plateau du Père Noël, rennes en chocolat, cartes porte-billet et bouchons gravés : toutes les créations de Noël, à personnaliser pour chacun de vos proches.' },
  { occasion: 'saint-valentin', nom: 'La collection Saint-Valentin', active: false,
    texte: 'Des attentions tendres et personnalisées pour celle ou celui qui fait battre votre cœur.' },
  { occasion: 'fete-des-grands-meres', nom: 'Fête des grands-mères', active: false,
    texte: 'Des cadeaux à son surnom, avec toute la tendresse de ses petits-enfants.' },
  { occasion: 'fete-des-meres', nom: 'Fête des mères', active: false,
    texte: 'Des créations pensées pour elle, à son image.' },
];

/* -----------------------------------------------------------------------------
   MARCHÉS ET ÉVÉNEMENTS
   Le bloc apparaît sur l'accueil uniquement s'il reste une date à venir ;
   les dates passées disparaissent toutes seules.
   ----------------------------------------------------------------------------- */
export const MARCHES = [
  // { date: '2027-03-14', titre: 'Marché de printemps des créateurs', lieu: 'Labastide-d’Armagnac (Landes)', infos: 'Venez découvrir les créations et récupérer vos commandes.' },
];

/* -----------------------------------------------------------------------------
   LES CRÉATIONS (LA GALERIE)
   Pour ajouter une photo :
     1. déposer la photo dans images/creations/ (format WebP, 1400 px de large
        maximum + une version « -640 » pour les vignettes) ;
     2. ajouter un bloc ci-dessous ;
     3. lancer  node src/build.mjs
   images     : nom(s) du fichier sans extension (la 1re sert de vignette)
   dimensions : largeur x hauteur de la 1re photo (évite que la page « saute »)
   categories : slugs des univers (voir plus haut)
   occasions  : slugs des occasions (voir plus haut)
   ----------------------------------------------------------------------------- */
export const CREATIONS = [
  {
    id: 'bouchons-vin',
    titre: 'Bouchons de bouteille en bois gravés',
    texte: '« Joyeux Noël », « Santé ! » ou « Cuvée de Jules » : un bouchon gravé transforme une simple bouteille en cadeau personnalisé.',
    alt: 'Quatre bouchons de bouteille en bois gravés « Joyeux Noël », « Santé ! » et « Cuvée de Jules »',
    images: ['bouchons-vin-bois-graves'], dimensions: [1122, 1402],
    categories: ['autour-du-vin'],
    occasions: ['noel', 'fete-des-peres', 'fete-des-grands-peres', 'remerciements', 'anniversaire'],
  },
  {
    id: 'accroche-sacs',
    titre: 'Accroche-sacs personnalisés',
    texte: 'Posé au bord de la table, il garde le sac à portée de main. « Pas touche à mon sac ! », « Reine du shopping » ou motif fleuri : à chacune son style.',
    alt: 'Cinq accroche-sacs personnalisés : « Pas touche à mon sac ! », « Toujours avec style », « Reine du shopping », un faon et des fleurs',
    images: ['accroche-sacs-personnalises'], dimensions: [1448, 1086],
    categories: ['accessoires-du-quotidien'],
    occasions: ['noel', 'fete-des-meres', 'anniversaire', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'chiffonnette-nadine',
    titre: 'Chiffonnette à lunettes « Nadine »',
    texte: 'Un chat à lunettes, un prénom et des petites pattes : la chiffonnette microfibre devient un cadeau rien qu’à elle.',
    alt: 'Chiffonnette à lunettes personnalisée avec un chat noir et blanc à lunettes roses et le prénom Nadine',
    images: ['chiffonnette-lunettes-personnalisee-chat'], dimensions: [1200, 1200],
    categories: ['accessoires-du-quotidien'],
    occasions: ['anniversaire', 'remerciements', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'chiffonnette-mamounette',
    titre: 'Chiffonnette à lunettes « Mamounette »',
    texte: 'Pour la mamie fan de Scrabble : ses chats, son jeu préféré et son surnom réunis sur une chiffonnette.',
    alt: 'Chiffonnette à lunettes personnalisée « Mamounette » avec trois chats autour d’un plateau de Scrabble',
    images: ['chiffonnette-lunettes-personnalisee-mamounette'], dimensions: [1200, 1200],
    categories: ['accessoires-du-quotidien'],
    occasions: ['fete-des-grands-meres', 'fete-des-meres', 'anniversaire'],
  },
  {
    id: 'chiffonnette-michel',
    titre: 'Chiffonnette à lunettes « Michel »',
    texte: 'Toque, cocotte et ustensiles : la chiffonnette du chef de la famille, à son prénom.',
    alt: 'Chiffonnette à lunettes personnalisée « Michel » sur le thème de la cuisine avec une toque et une cocotte rouge',
    images: ['chiffonnette-lunettes-personnalisee-cuisine'], dimensions: [1200, 1200],
    categories: ['accessoires-du-quotidien'],
    occasions: ['fete-des-peres', 'fete-des-grands-peres', 'depart-a-la-retraite', 'anniversaire'],
  },
  {
    id: 'chiffonnette-lydie',
    titre: 'Chiffonnette à lunettes « Lydie »',
    texte: 'La photo de son compagnon à quatre pattes, des cœurs et son prénom : un cadeau qui touche à coup sûr.',
    alt: 'Chiffonnette à lunettes personnalisée « Lydie » avec la photo d’un petit chien noir et des cœurs',
    images: ['chiffonnette-lunettes-personnalisee-chien'], dimensions: [1200, 1200],
    categories: ['accessoires-du-quotidien'],
    occasions: ['anniversaire', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'cendriers-poche',
    titre: 'Cendriers de poche personnalisés',
    texte: '« Pause café dispo », « Zéro mégot ! » ou « Pause chic » : le cendrier de poche, pratique et personnalisé.',
    alt: 'Cendriers de poche métalliques personnalisés « Pause café », « Zéro mégot ! » et « Pause chic »',
    images: ['cendriers-de-poche-personnalises'], dimensions: [602, 350],
    categories: ['accessoires-du-quotidien'],
    occasions: ['fete-des-peres', 'depart-a-la-retraite', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'boule-premier-noel',
    titre: 'Boule de Noël « Mon 1er Noël »',
    texte: 'Le prénom de bébé et l’année de son premier Noël, sur une boule transparente à accrocher au sapin chaque année.',
    alt: 'Boule de Noël transparente personnalisée « Mon 1er Noël Gaspard 2025 »',
    images: ['boule-noel-personnalisee-mon-premier-noel'], dimensions: [596, 451],
    categories: ['maison-et-decoration', 'enfance-et-famille'],
    occasions: ['noel', 'naissance-et-bapteme'],
  },
  {
    id: 'porte-billet-rose',
    titre: 'Carte porte-billet de Noël « Que vos rêves prennent vie »',
    texte: 'Une jolie carte rose et or pour glisser un billet roulé : « Un petit cadeau pour de grands projets ».',
    alt: 'Carte porte-billet de Noël rose et or « Que vos rêves prennent vie » avec un cadeau et un ruban',
    images: ['carte-porte-billet-noel-rose-visuel', 'carte-porte-billet-noel-rose'], dimensions: [1024, 1536],
    categories: ['papeterie-et-lecture'],
    occasions: ['noel'],
  },
  {
    id: 'porte-billet-pere-noel',
    titre: 'Carte porte-billet Père Noël',
    texte: 'Le Père Noël et son ourson pour offrir un billet aux enfants, avec les prénoms « Pour » et « De ».',
    alt: 'Carte porte-billet de Noël avec le Père Noël tenant un ourson et un panneau « Joyeux Noël »',
    images: ['carte-porte-billet-pere-noel-visuel', 'carte-porte-billet-pere-noel'], dimensions: [1086, 1448],
    categories: ['papeterie-et-lecture'],
    occasions: ['noel'],
  },
  {
    id: 'boucles-noel',
    titre: 'Boucles d’oreilles de Noël',
    texte: 'Boules de Noël gravées, sapins et flocons ajourés : des boucles festives et légères, environ 3 cm.',
    alt: 'Boucles d’oreilles de Noël en bois : boules de Noël gravées, sapins verts et flocons blancs',
    images: ['boucles-oreilles-noel-boules-sapins-flocons', 'boucles-oreilles-bois-flocons-sapins'], dimensions: [1122, 1402],
    categories: ['textiles-et-accessoires'],
    occasions: ['noel'],
  },
  {
    id: 'boucles-bois-grave',
    titre: 'Boucles d’oreilles en bois gravé',
    texte: 'Feuilles, fleurs gravées et gouttes ajourées : des modèles naturels et délicats, de 2,5 à 4 cm.',
    alt: 'Boucles d’oreilles en bois gravé : feuilles, fleurs gravées et gouttes ajourées',
    images: ['boucles-oreilles-bois-grave-feuilles-fleurs'], dimensions: [1122, 1402],
    categories: ['textiles-et-accessoires'],
    occasions: ['fete-des-meres', 'fete-des-grands-meres', 'maitresses-et-nounous', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'boucles-fantaisie',
    titre: 'Boucles d’oreilles fantaisie',
    texte: 'Chats, papillons et cœurs ajourés : une mini-collection pleine de charme, environ 3 cm.',
    alt: 'Boucles d’oreilles fantaisie en bois : chats noirs, papillons violets et cœurs roses',
    images: ['boucles-oreilles-fantaisie-chats-papillons-coeurs'], dimensions: [1122, 1402],
    categories: ['textiles-et-accessoires'],
    occasions: ['saint-valentin', 'anniversaire', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'boucles-intemporelles',
    titre: 'Boucles d’oreilles « Les intemporelles »',
    texte: 'Ovales fleuris, ronds corail et demi-lunes : des modèles élégants à porter en toute occasion.',
    alt: 'Boucles d’oreilles en bois : ovales fleuris gravés, ronds corail et demi-lunes blanches',
    images: ['boucles-oreilles-intemporelles-bois'], dimensions: [1024, 1536],
    categories: ['textiles-et-accessoires'],
    occasions: ['fete-des-meres', 'fete-des-grands-meres', 'anniversaire', 'remerciements'],
  },
  {
    id: 'chiffonnettes-humour',
    titre: 'Chiffonnettes à lunettes à message',
    texte: '« Je te surveille », « Regarde la vie en couleurs » ou « Quand papa cherche ses lunettes… » : des chiffonnettes pleines d’humour, à adapter avec votre propre phrase.',
    alt: 'Cinq chiffonnettes à lunettes à message : « La vie est plus belle à travers mes lunettes », « Je te surveille » avec un chat, « Regarde la vie en couleurs », « Je ne suis pas distraite… » et une BD « Quand papa cherche ses lunettes »',
    images: ['chiffonnettes-lunettes-humour'], dimensions: [1199, 1312],
    categories: ['accessoires-du-quotidien'],
    occasions: ['noel', 'fete-des-peres', 'anniversaire', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'chiffonnette-remy',
    titre: 'Chiffonnette à lunettes « Rémy, le bricoleur »',
    texte: 'Pour celui qui répare tout : ses outils, son prénom et un clin d’œil, sur une chiffonnette microfibre.',
    alt: 'Chiffonnette à lunettes personnalisée « Rémy, le bricoleur qui répare tout ! » avec des outils sur fond de bois',
    images: ['chiffonnette-lunettes-bricoleur-remy'], dimensions: [1200, 1200],
    categories: ['accessoires-du-quotidien'],
    occasions: ['fete-des-peres', 'fete-des-grands-peres', 'anniversaire', 'depart-a-la-retraite'],
  },
  {
    id: 'chaussettes-noel-famille',
    titre: 'Chaussettes de Noël au prénom',
    texte: 'Une chaussette par membre de la famille, chacune brodée à son prénom : renne, bonhomme de neige ou Père Noël, à suspendre en attendant les cadeaux.',
    alt: 'Cinq chaussettes de Noël rouges personnalisées aux prénoms Tanina, Janel, Hakime, Petit Hugo et Manon',
    images: ['chaussettes-noel-prenoms-famille'], dimensions: [635, 439],
    categories: ['textiles-et-accessoires', 'enfance-et-famille'],
    occasions: ['noel'],
  },
  {
    id: 'chaussette-noel-lutin',
    titre: 'Chaussette de Noël « Lutin »',
    texte: 'Une version douce et poudrée avec son lutin à barbe blanche, au prénom de l’enfant.',
    alt: 'Chaussette de Noël beige avec un lutin à bonnet rouge, personnalisée au prénom Ethan',
    images: ['chaussette-noel-prenom-lutin'], dimensions: [593, 439],
    categories: ['textiles-et-accessoires', 'enfance-et-famille'],
    occasions: ['noel', 'naissance-et-bapteme'],
  },
  {
    id: 'mains-a-salade',
    titre: 'Mains à salade « Arrête de raconter des salades ! »',
    texte: 'Des mains à salade en bambou gravées d’un jeu de mots qui fait sourire à chaque repas.',
    alt: 'Mains à salade en bambou gravées « Arrête de… » et « … raconter des salades ! »',
    images: ['mains-a-salade-bambou-raconter-des-salades'], dimensions: [1122, 1402],
    categories: ['autour-de-la-table'],
    occasions: ['fete-des-meres', 'anniversaire', 'remerciements', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'couverts-salade',
    titre: 'Couverts à salade gravés « Bon appétit »',
    texte: 'Cuillère et fourchette en bambou, gravées au laser d’un « Bon appétit » et de feuillages. Un prénom ou une date peuvent s’y ajouter.',
    alt: 'Couverts à salade en bambou gravés « Bon appétit » et d’un motif de feuillage avec un cœur',
    images: ['couverts-salade-bambou-graves-bon-appetit'], dimensions: [1055, 1491],
    categories: ['autour-de-la-table'],
    occasions: ['mariage-et-pacs', 'fete-des-meres', 'remerciements', 'depart-a-la-retraite'],
  },
  {
    id: 'dessous-de-plat',
    titre: 'Dessous de plat en liège gravé',
    texte: '« Ici, on cuisine avec amour, on partage de bons plats en famille » : un dessous de plat chaleureux pour la cuisine.',
    alt: 'Dessous de plat rond en liège gravé « Ici, on cuisine avec amour, on partage de bons plats en famille »',
    images: ['dessous-de-plat-liege-grave'], dimensions: [1199, 1312],
    categories: ['autour-de-la-table'],
    occasions: ['fete-des-meres', 'fete-des-grands-meres', 'noel', 'remerciements'],
  },
  {
    id: 'dessous-de-verre-apero',
    titre: 'Dessous de verre « Apéro »',
    texte: 'En liège ou en bois, ronds ou carrés : « L’apéro c’est sacré », « Bonne humeur & apéro »… À votre message ou à votre prénom.',
    alt: 'Quatre dessous de verre gravés sur le thème de l’apéro, deux ronds en liège et deux carrés en bois',
    images: ['dessous-de-verre-apero-liege-bois'], dimensions: [1400, 1050],
    categories: ['autour-de-la-table', 'autour-du-vin'],
    occasions: ['noel', 'fete-des-peres', 'anniversaire', 'remerciements'],
  },
  {
    id: 'decapsuleurs',
    titre: 'Décapsuleurs magnétiques',
    texte: 'Un décapsuleur aimanté à coller sur le frigo, avec le visuel de votre choix : rugby, combi, Noël ou bière entre amis.',
    alt: 'Décapsuleurs ronds magnétiques personnalisés : « Bière d’honneur toujours », « 3ème mi-temps », Père Noël et combi au coucher du soleil',
    images: ['decapsuleurs-magnetiques-personnalises'], dimensions: [597, 350],
    categories: ['autour-du-vin'],
    occasions: ['noel', 'fete-des-peres', 'anniversaire', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'gourde-rugby',
    titre: 'Gourde « Mange. Dors. Rugby. Recommence. »',
    texte: 'Une gourde en aluminium pour les passionnés de rugby, à leur prénom, leur numéro ou aux couleurs de leur club.',
    alt: 'Gourde en aluminium personnalisée « Mange. Dors. Rugby. Recommence. »',
    images: ['gourde-rugby-personnalisee'], dimensions: [390, 661],
    categories: ['autour-de-la-table'],
    occasions: ['noel', 'fete-des-peres', 'anniversaire'],
  },
  {
    id: 'plateau-pere-noel',
    titre: 'Plateau du Père Noël',
    texte: 'Un verre pour le Père Noël, des biscuits et des carottes pour les rennes : le plateau à préparer avec les enfants le soir du réveillon.',
    alt: 'Plateau en bois « Cher Père Noël » avec emplacements pour une boisson, des gâteaux et des carottes pour les rennes',
    images: ['plateau-pere-noel-bois'], dimensions: [616, 451],
    categories: ['autour-de-la-table', 'enfance-et-famille'],
    occasions: ['noel'],
  },
  {
    id: 'rennes-chocolat',
    titre: 'Rennes porte-chocolat',
    texte: 'Un petit renne en bois qui garde une bouchée au chocolat dans son museau : une attention de Noël pour la classe, la famille ou les collègues.',
    alt: 'Six rennes en bois portant chacun une bouchée au chocolat dorée',
    images: ['rennes-chocolat-bois'], dimensions: [563, 470],
    categories: ['maison-et-decoration', 'enfance-et-famille'],
    occasions: ['noel', 'maitresses-et-nounous', 'remerciements'],
  },
  {
    id: 'boules-bois-cerfs',
    titre: 'Boules de Noël en bois ajouré',
    texte: 'Une forêt, des cerfs et des arbres découpés en dentelle de bois, suspendus à un ruban rouge.',
    alt: 'Deux boules de Noël en bois ajouré représentant des cerfs dans une forêt, suspendues à des rubans rouges',
    images: ['boules-noel-bois-ajourees-cerfs'], dimensions: [613, 587],
    categories: ['maison-et-decoration'],
    occasions: ['noel'],
  },
  {
    id: 'suspension-premier-noel',
    titre: 'Suspension en bois « Mon premier Noël »',
    texte: 'Le prénom de bébé et l’année gravés dans le bois, avec un ruban rose ou beige : un souvenir à ressortir chaque année.',
    alt: 'Suspension ronde en bois gravée « Mon premier Noël Louise 2026 » avec un ruban rose',
    images: ['suspension-mon-premier-noel-louise', 'suspensions-mon-premier-noel-lea-jules'], dimensions: [1122, 1402],
    categories: ['maison-et-decoration', 'enfance-et-famille'],
    occasions: ['noel', 'naissance-et-bapteme'],
  },
  {
    id: 'coffret-mariage',
    titre: 'Coffret souvenir de mariage',
    texte: 'Les prénoms, la date de la rencontre et celle du mariage gravés sur un coffret en bois, pour garder les souvenirs de votre histoire.',
    alt: 'Coffret en bois gravé « Alexandre & Virginie » avec les dates de leur rencontre et de leur mariage et deux alliances',
    images: ['coffret-souvenir-mariage-grave'], dimensions: [607, 381],
    categories: ['maison-et-decoration', 'souvenirs-et-hommages'],
    occasions: ['mariage-et-pacs', 'saint-valentin', 'anniversaire'],
  },
  {
    id: 'ensemble-bambou',
    titre: 'Petits objets en bambou gravés',
    texte: 'Stylo au prénom, porte-clés, marque-page ajouré, bouchon « Cuvée » et dessous de verre : de petites attentions à composer selon vos envies.',
    alt: 'Ensemble d’objets en bambou gravés : stylo au prénom Virginie, porte-clés à la bécasse, marque-page papillons, bouchon « Cuvée de Perpon » et dessous de verre',
    images: ['ensemble-bambou-grave-stylo-porte-cles-marque-page'], dimensions: [616, 719],
    categories: ['papeterie-et-lecture', 'accessoires-du-quotidien'],
    occasions: ['noel', 'remerciements', 'maitresses-et-nounous', 'depart-a-la-retraite'],
  },
  {
    id: 'coussin-message',
    titre: 'Coussin à message',
    texte: '« Parfois tu oublies que tu es géniale, alors ceci est ton rappel » : un coussin tout doux pour dire à quelqu’un combien il compte.',
    alt: 'Coussin blanc avec le message rouge « Parfois tu oublies que tu es géniale, alors ceci est ton rappel »',
    images: ['coussin-message-parfois-tu-oublies'], dimensions: [1122, 1402],
    categories: ['textiles-et-accessoires', 'maison-et-decoration'],
    occasions: ['noel', 'anniversaire', 'fete-des-meres', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'jetons-caddie-prenoms',
    titre: 'Jetons de caddie au prénom',
    texte: '« Reine du shopping », « Roi du caddie » ou « J’peux pas, j’ai courses ! » : un jeton à accrocher aux clés, qu’on ne cherche plus jamais.',
    alt: 'Quatre jetons de caddie personnalisés : « Christiane, reine du shopping », « Joyeux Noël », « J’peux pas j’ai courses ! » et « Jules, roi du caddie »',
    images: ['jetons-caddie-prenoms'], dimensions: [1086, 1448],
    categories: ['accessoires-du-quotidien'],
    occasions: ['noel', 'anniversaire', 'fete-des-meres', 'juste-pour-faire-plaisir'],
  },
  {
    id: 'jetons-caddie-humour',
    titre: 'Jetons de caddie à message',
    texte: 'Pour rire en faisant les courses : « Papa ours fait ses courses » ou un message encore plus impertinent, selon le caractère de la personne.',
    alt: 'Deux jetons de caddie à message : « Papa ours fait ses courses » avec un ours à lunettes de soleil, et une version humoristique avec une jeune femme dans un caddie',
    images: ['jetons-caddie-humour'], dimensions: [852, 1846],
    categories: ['accessoires-du-quotidien'],
    occasions: ['fete-des-peres', 'anniversaire', 'juste-pour-faire-plaisir'],
  },
];
