# Unesstudy

## Migration de l’interface

Cette branche prépare le remplacement de l’accueil et des anciens parcours de cours par un espace de conversation en arabe, français et anglais. La maintenance reste active. Le site officiel conserve sa version actuelle jusqu’à validation et déploiement.

- `index.html`, `css/entry.css` et `js/entry.js` gèrent l’entrée par prénom ou par Google.
- `css/workspace.css` et `js/workspace.js` gèrent les questions, les favoris temporaires, les sources et le menu de compte.
- L’entrée par prénom reste locale. Aucune réponse IA n’est simulée. Les fichiers restent sur l’appareil et seuls leurs noms sont affichés. Le bouton de recherche web est une prévisualisation sans requête.
- L’entrée Google utilise le module Firebase existant. `js/ai-assistant.js` appelle le service configuré pour les réponses et l’historique du compte. Pendant la maintenance, seul l’administrateur vérifié peut accéder à l’interface.
- Les pages de contact, de confidentialité et de conditions restent accessibles depuis l’accueil après le contrôle de maintenance. Les documents dans `docs/` décrivent encore les anciens parcours.

Les contrôles locaux simulent Firebase et les réponses du service. Avant la mise en ligne, vérifier la connexion Google, la persistance des conversations et les limites du service dans un environnement autorisé. Revoir les références aux anciens parcours et au traitement des données dans les textes légaux.

## Exécuter le site en local

Aucune installation de dépendances n’est nécessaire pour lancer le serveur statique de prévisualisation.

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
find js tests \( -name '*.js' -o -name '*.cjs' \) -print0 | xargs -0 -n1 node --check
```

Dans un autre terminal, avec le serveur local en marche, lancer les tests du dépôt.

```bash
npm install --no-save --no-package-lock @playwright/test
npx playwright install chromium
BASE_URL=http://127.0.0.1:4173 npx playwright test tests/ui-smoke.spec.cjs tests/security-sanitizer.spec.cjs --reporter=list --workers=1
```

Les tests d’interface utilisent Playwright et sont exécutés par le workflow **UI smoke tests**. Consultez l’onglet **Actions** du dépôt pour connaître le résultat réel des exécutions.

## Contribuer au projet

Pour préserver la stabilité du site :

1. Lire les consignes de [AGENTS.md](AGENTS.md).
2. Créer une branche dédiée à la modification.
3. Garder les changements limités à l’objectif demandé.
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
