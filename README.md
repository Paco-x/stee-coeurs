# S’tee Cœurs Création — site vitrine

Site statique (HTML, CSS, JavaScript), sans dépendance : il s’héberge tel quel (GitHub Pages, OVH, Netlify…).

## Modifier le contenu

Les pages HTML sont **générées** : ne pas les modifier à la main, elles seraient écrasées.

| Je veux… | Fichier à modifier |
|---|---|
| ajouter une photo de création, changer un titre, une catégorie ou une occasion | `src/donnees.mjs` |
| activer / désactiver une collection du moment (Noël, Saint-Valentin…) | `src/donnees.mjs` → `COLLECTIONS` |
| annoncer un marché (disparaît tout seul une fois la date passée) | `src/donnees.mjs` → `MARCHES` |
| changer l’adresse e-mail qui reçoit les demandes, ou le nom de domaine | `src/donnees.mjs` → `SITE` |
| modifier les textes de Béatrice, le questionnaire, les mentions légales | `src/textes.mjs` |
| modifier la structure des pages | `src/build.mjs` |
| modifier les couleurs, polices, mises en page | `assets/css/style.css` |

Puis régénérer le site :

```bash
node src/build.mjs
```

### Ajouter une photo

1. Déposer la photo dans `images/creations/` au format WebP en deux tailles :
   `nom-de-la-photo.webp` (1400 px de large maximum) et `nom-de-la-photo-640.webp` (640 px).
2. Ajouter un bloc dans `CREATIONS` (`src/donnees.mjs`) avec son titre, sa description, son texte
   alternatif, ses dimensions, ses catégories et ses occasions.
3. `node src/build.mjs`

La photo apparaît alors automatiquement dans chaque catégorie, occasion et collection concernée.

## Fonctionnement du questionnaire

- `personnaliser.html` : 12 questions, une par écran, avec barre de progression et récapitulatif.
- Chaque page de catégorie ou d’occasion envoie vers le questionnaire avec la réponse déjà cochée
  (`?categorie=…` ou `?occasion=…`), et chaque photo de la galerie avec le nom du modèle (`&modele=…`).
- Les demandes partent par e-mail via [FormSubmit](https://formsubmit.co) vers l’adresse `SITE.email`.
  **À la toute première demande, FormSubmit envoie un e-mail d’activation à cette adresse : il faut
  cliquer sur le lien pour recevoir les suivantes.** Le visiteur reçoit aussi un accusé de réception.

## Avant la mise en ligne

- Vérifier `SITE.url` et `SITE.email` dans `src/donnees.mjs`, puis régénérer.
- Compléter les éléments surlignés de `mentions-legales.html` (via `src/textes.mjs`).
- Déclarer `sitemap.xml` dans Google Search Console.
