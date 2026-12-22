# Unesstudy

**Plateforme pédagogique pour l'apprentissage des mathématiques.**

Unesstudy est une plateforme pédagogique indépendante proposant des cours, des exercices, des fiches de révision et des outils interactifs.

<p align="center">
  <a href="https://baouyouness2001-pixel.github.io/Unesstudy/"><strong>Ouvrir le site Unesstudy</strong></a>
  ·
  <a href="https://github.com/baouyouness2001-pixel/Unesstudy">Dépôt GitHub</a>
</p>

---

## Présentation

Le dépôt contient le code source du site web Unesstudy, publié avec **GitHub Pages**. Le projet utilise une architecture simple en HTML, CSS et JavaScript, sans framework de build.

Selon les contenus et modules disponibles sur le site, on y trouve notamment :

- des supports de cours et fiches de révision ;
- des exercices et activités pédagogiques ;
- des QCM et des cartes mémoire (*flashcards*) ;
- des résumés de cours au format PDF ;
- une interface adaptée aux écrans d'ordinateur et de téléphone.

## Aperçu du dépôt

| Dossier / fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil (redesign éditorial : héros parallaxe, catalogue bilingue, QCM express, carte de révision) |
| `css/unes.css` | Système visuel de la nouvelle page d'accueil (ivoire, marine, terracotta ; RTL/LTR) |
| `js/unes-i18n.js` | Moteur bilingue arabe (RTL, défaut) / français (LTR) de l'accueil |
| `js/unes-home.js` | Interactions de l'accueil : parallaxe, catalogue, recherche, filtres, QCM express, flashcard |
| `ASSET-LICENSES.md` | Sources et licences des ressources tierces de l'accueil |
| `section.html`, `fiche.html`, `qcm.html`, `flashcards.html` | Pages d'apprentissage et de révision |
| `about.html`, `contact.html` | Présentation et contact |
| `privacy.html`, `terms.html` | Informations de confidentialité et conditions |
| `css/` | Feuilles de style |
| `js/` | Logique du site et configuration |
| `js/content/` | Contenus pédagogiques organisés par chapitre |
| `assets/` | Logos, icônes, images et documents PDF |
| `vendor/` | Bibliothèques et ressources locales tierces |
| `tests/` | Tests automatisés |
| `.github/workflows/` | Workflows de vérification GitHub Actions |
| `docs/` | Documentation technique et listes de vérification |
| `AGENTS.md` | Instructions de contribution et règles de sécurité |

## Technologies

- **HTML5, CSS3 et JavaScript** pour le site.
- **KaTeX** pour l'affichage des expressions mathématiques.
- **GitHub Pages** pour l'hébergement du site.
- Des services externes peuvent être utilisés par certaines fonctionnalités ; leur disponibilité dépend de leur propre configuration.

راجع [دليل المشروع](docs/PROJECT-README.md)، [قائمة التحقق](docs/MANUAL-TEST-CHECKLIST.md)، و[سجل التحقق](docs/VERIFICATION.md).

## إضافة محتوى لمسار الخوارزميات (`Algorithmique`)
لإضافة درس أو تمرين أو سؤال QCM أو بطاقة مراجعة جديدة بدون تعديل منطق الموقع:
1. افتح الملف `js/algo-data.js`.
2. داخل الفصل المناسب (`chapters[0..2]`):
   - لإضافة **درس**: انسخ قالباً من مصفوفة `lessons` وعدّل `id`, `titleFr`, `titleAr`, `defFr`, `syntaxFr`, `arExplain`, `exampleCode`, `quiz`.
   - لإضافة **تمرين TD**: انسخ قالباً في مصفوفة `exercices` (`tag`, `titleFr`, `statementFr`, `solutionCode`, `solutionAr`).
   - لإضافة **سؤال QCM**: انسخ قالباً في مصفوفة `qcm` (`qFr`, `choices`, `correct`, `ar`, `source`).
   - لإضافة **بطاقة مراجعة**: انسخ قالباً في مصفوفة `flashcards` (`fr`, `defFr`, `ar`).
3. لتحديث مسارات ملفات PDF الخاصة بالخوارزميات، عدّل `ALGO_CHAPTERS_CFG` في `js/data.js` فقط.

Les dépendances front-end nécessaires à l'affichage des mathématiques et des polices sont conservées localement dans `vendor/`.

## Exécuter le site en local

Aucune installation de dépendances n'est nécessaire pour lancer le serveur statique de prévisualisation.

Avec Python 3 :

```bash
python3 -m http.server 4173
```

Puis ouvrir :

```text
http://localhost:4173/
```

Arrêter le serveur avec `Ctrl+C`.

## Vérifications

Les principaux contrôles automatisés sont définis dans `.github/workflows/`.

Vérifier la syntaxe JavaScript des fichiers concernés :

```bash
find js tests -name '*.js' -print0 | xargs -0 -n1 node --check
```

Les tests d'interface utilisent Playwright et sont exécutés par le workflow **UI smoke tests**. Consultez l'onglet **Actions** du dépôt pour connaître le résultat réel des exécutions.

## Contribuer au projet

Pour préserver la stabilité du site :

1. Lire les consignes de [AGENTS.md](AGENTS.md).
2. Créer une branche dédiée à la modification.
3. Garder les changements limités à l'objectif demandé.
4. Vérifier le diff et exécuter les contrôles pertinents.
5. Ouvrir une Pull Request vers `main`.
6. Attendre la revue et la validation avant toute fusion.

Ne pas modifier directement `main`. Ne pas supprimer des fichiers, ressources, branches ou configurations sans vérifier leur utilité et leur historique.

## Documentation et politiques

- [Consignes du dépôt](AGENTS.md)
- [Documentation du projet](docs/PROJECT-README.md)
- [Liste de vérification manuelle](docs/MANUAL-TEST-CHECKLIST.md)
- [Vérification des contenus pédagogiques](docs/VERIFICATION.md)
- [Sources et crédits](CREDITS.md)
- [Politique de sécurité](SECURITY.md)
- [Licence du logiciel](LICENSE)
- [Licence et exclusions du contenu pédagogique](CONTENT-LICENSE.md)
- [Avis relatif aux marques](TRADEMARKS.md)

## Licence du logiciel, contenu et marque

Le code logiciel original couvert par le fichier [LICENSE](LICENSE) est distribué sous **Apache License 2.0**. Cela autorise notamment l'utilisation, la modification et la redistribution du code couvert, selon les conditions de cette licence.

Cette licence ne couvre pas tout ce qui se trouve dans le dépôt. Les exclusions sont explicitées dans le fichier LICENSE :

- Les cours, résumés, exercices, corrections, QCM, flashcards et données pédagogiques restent réservés selon [CONTENT-LICENSE.md](CONTENT-LICENSE.md).
- Le nom **Unesstudy**, le nom **Uness**, les logos et l'identité visuelle restent réservés selon [TRADEMARKS.md](TRADEMARKS.md). Le code peut être réutilisé sous un autre nom et avec une autre identité visuelle.
- Les bibliothèques, polices et ressources tierces conservent leurs licences d'origine, indiquées dans [CREDITS.md](CREDITS.md) et dans leurs dossiers respectifs.

La visibilité publique du dépôt ne donne pas, à elle seule, de droits supplémentaires sur les éléments exclus de la licence logicielle.

---

<p align="center">
  <strong>Unesstudy</strong><br>
  Apprendre, comprendre et progresser.
</p>
