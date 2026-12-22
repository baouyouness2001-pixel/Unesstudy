# ASSET-LICENSES — مصادر الموارد ورخصها (الصفحة الرئيسية الجديدة)

Ce fichier inventorie **chaque ressource tierce** utilisée par la nouvelle page
d'accueil (redesign éditorial, branche `feat/editorial-redesign-20261222`),
avec sa source et sa licence, conformément à la règle : aucune ressource dont
la licence n'autorise pas explicitement l'usage commercial, aucune ressource
dont la licence est incertaine.

**Aucune image externe, aucune image générée par IA, aucun asset payant n'est
utilisé.** Toute la décoration (dégradés du héros, grille géométrique,
ornements SVG, icônes) est un travail original en CSS et SVG écrit pour ce
projet, couvert par la licence logicielle du dépôt (Apache-2.0) et exclu de
l'usage de la marque conformément à [TRADEMARKS.md](TRADEMARKS.md).

---

## 1) Polices (typographie de tout le site) — SIL Open Font License 1.1

| Police | Usage | Fichiers | Source | Licence |
|---|---|---|---|---|
| **Cairo** (400/600/700/800, arabe + latin + latin étendu) | Police principale : titres et corps de texte | `vendor/fonts/files/cairo-*.woff2` | [Google Fonts — Cairo](https://fonts.google.com/specimen/Cairo) (projet d'origine : [github.com/google/fonts](https://github.com/google/fonts/tree/main/ofl/cairo)) | **SIL OFL 1.1** — autorise l'usage commercial ; texte joint dans [`vendor/fonts/OFL.txt`](vendor/fonts/OFL.txt) |
| **Caveat** (600/700) | Accents manuscrits (chiffres de chapitres, signature, titre) | `vendor/fonts/files/Caveat-600.ttf`, `Caveat-700.ttf` | [Google Fonts — Caveat](https://fonts.google.com/specimen/Caveat) | **SIL OFL 1.1** — autorise l'usage commercial ; texte joint dans [`vendor/fonts/OFL.txt`](vendor/fonts/OFL.txt) |

Les polices sont servies **localement** (`vendor/fonts/fonts.css`) : aucune
requête réseau tierce, aucune dépendance à un CDN.

## 2) Rendu des formules mathématiques — KaTeX

| Ressource | Usage | Fichiers | Source | Licence |
|---|---|---|---|---|
| **KaTeX** (bundle local) | Rendu des formules dans le QCM express et les cartes de révision | `vendor/katex/` | [katex.org](https://katex.org) — dépôt [KaTeX/KaTeX](https://github.com/KaTeX/KaTeX) | **MIT** — texte joint dans [`vendor/katex/LICENSE`](vendor/katex/LICENSE) |
| Polices KaTeX | Rendu des mathématiques | `vendor/katex/fonts/` | incluses dans KaTeX | **SIL OFL 1.1** — texte joint dans [`vendor/katex/fonts/OFL.txt`](vendor/katex/fonts/OFL.txt) |

## 3) Bibliothèque chess.js (présente dans le dépôt, non utilisée par la page d'accueil)

| Ressource | Fichiers | Licence |
|---|---|---|
| **chess.js** | `vendor/chess/` | **BSD-2-Clause** — licence d'origine conservée (voir [CREDITS.md](CREDITS.md)) |

## 4) Ressources du projet (non tierces, propriété du projet Unesstudy)

| Ressource | Usage dans la nouvelle page | Statut |
|---|---|---|
| `assets/logo.svg`, `assets/favicon.svg` | Logo de la barre supérieure et du pied de page | Identité du projet — exclue de Apache-2.0, voir [TRADEMARKS.md](TRADEMARKS.md) |
| `assets/pdf/Resume_Chap1_Youness_Baou.pdf`, `Resume_Chap2_Youness_Baou.pdf`, `Resume_Algo_Chap1..3_Youness_Baou.pdf` | Liens « Résumé PDF » du catalogue | Contenu pédagogique du projet — voir [CONTENT-LICENSE.md](CONTENT-LICENSE.md) |
| Contenus de cours (`js/content/*.js`) affichés dans le QCM express et la carte de révision | Extraits **authentiques** des fichiers existants | Contenu pédagogique du projet — voir [CONTENT-LICENSE.md](CONTENT-LICENSE.md) |

## 5) Créations originales de ce redesign (aucune licence tierce)

| Élément | Implémentation |
|---|---|
| Atmosphères du héros parallaxe (ivoire nuit, indigo profond, crépuscule terracotta) | Dégradés CSS purs (`css/unes.css`) |
| Grille géométrique du héros | `background-image` CSS (dégradés répétés) + masque radial |
| Ornements SVG (parabole, organigramme de flots, cercles concentriques) | SVG inline dessinés à la main dans `index.html` |
| Icônes d'interface (livre, stylo, coche, couches, PDF, cadenas, loupe, chevrons, retour…) | SVG inline dessinés à la main dans `index.html` / `js/unes-home.js` |
| Cartes flottantes décoratives du héros | HTML + CSS uniquement |

## 6) Vérifications effectuées

- Licences des deux polices vérifiées sur leurs pages Google Fonts (rubrique
  « Licensing & Permissions » → SIL OFL 1.1) et confirmées par les textes OFL
  joints dans le dépôt (`vendor/fonts/OFL.txt`).
- Licence KaTeX confirmée par le fichier `vendor/katex/LICENSE` (MIT).
- Aucun asset provenant d'un site de banque d'images, aucun asset « free
  download » à licence incertaine, aucun personnage ou logo tiers, aucun
  visage reconnaissable, aucun service payant.
