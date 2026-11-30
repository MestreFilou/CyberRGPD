# Récapitulatif d'avancement — site RGPD (CyberGDPR)

Dernière mise à jour : 2026-07-16. Sert de point d'entrée pour reprendre le
projet dans une nouvelle session — lire ce fichier avant de redemander le
contexte.

## 1. Contexte et objectif

Site de vulgarisation du RGPD, réalisé dans le cadre d'un stage, pour
étoffer un portfolio en vue de travailler dans la gouvernance/conformité.
Cible double : des personnes non familières du RGPD, et des professionnels
qui veulent savoir s'ils sont concernés et par où commencer.

Le projet fait partie d'une **suite de sites de conformité recognaissables
comme appartenant à la même famille** : ce dépôt (RGPD/CyberGDPR), et deux
dépôts frères sur la même machine :
- `/home/lucas/website-NIS2` (CyberNIS2) — le dépôt de référence, bien plus
  avancé, dont ce projet reprend délibérément l'architecture.
- `/home/lucas/website-DORA` — un troisième site de conformité, pas encore
  inspecté.

**Quand une question de structure ou de contenu se pose, regarder d'abord
le code de `website-NIS2`** — c'est un précédent concret, pas juste un
guide théorique.

## 2. Décisions de scope actées

- **Réplique complète avec compte utilisateur** : Better-Auth + Neon
  Postgres (Drizzle ORM), pas juste un quiz côté client.
- **Français d'abord** : structure `[lang]/` conservée (pour réintroduire
  le multilingue plus tard), mais `LOCALES = ["fr"]` pour l'instant. Ne pas
  traduire en anglais/espagnol/allemand tant que le contenu français n'est
  pas validé.
- **Le RGPD n'a pas d'équivalent "hors champ" comme NIS2** : le résultat du
  test de qualification est un objet à plusieurs drapeaux indépendants
  (rôle, DPO, AIPD, registre, transferts), pas un slug catégoriel unique.
  Le seul vrai cas hors champ est l'art. 2§2 (usage strictement personnel).
- **Code structurellement calqué sur `website-NIS2`** : même architecture
  de composants, mêmes noms de fichiers/fonctions autant que le modèle
  juridique différent le permet. Voir §5 pour les écarts volontaires.
- **Contenu juridique sourcé, jamais inventé** : toute affirmation
  juridique (seuils, obligations, sanctions) doit venir de
  `RECHERCHE-JURIDIQUE-RGPD.md` (sources CNIL citées) ou être re-recherchée
  avant d'être écrite.

## 3. Ce qui est fait

### Scaffolding technique (auth + DB)
- `better-auth` + `drizzle-orm` + `@neondatabase/serverless`, guardés par
  un flag `authEnabled` (false tant que `DATABASE_URL`/`BETTER_AUTH_SECRET`
  ne sont pas renseignés — les pages affichent un message au lieu de
  planter).
- `db/schema.ts`, `lib/auth.ts`, `lib/auth-client.ts`, `lib/auth/*`
  (politique de mot de passe ANSSI, questions d'onboarding).
- Pages `/login`, `/signup`, `/onboarding`, `/profil` (3 onglets :
  Informations, Sécurité, Export PDF — export encore en `window.print()`,
  pas encore en `@react-pdf/renderer` comme NIS2).
- **Non fait** : Neon et `BETTER_AUTH_SECRET` ne sont pas provisionnés —
  copier `.env.local.example` → `.env.local`, puis `npm run db:push`.

### Recherche juridique
- `RECHERCHE-JURIDIQUE-RGPD.md` : rôles (RT/sous-traitant/conjoints), DPO
  (art. 37), AIPD (art. 35 + les 2 listes CNIL officielles complètes +
  grille des 9 critères CEPD), registre (art. 30), violations (art.
  33/34), droits des personnes, transferts hors UE (art. 44-49), sanctions
  (art. 83, deux paliers). Deux points marqués "à revérifier" : la liste
  des pays sous décision d'adéquation, et des exemples de sanctions CNIL
  récentes à citer.

### Modèle de qualification et questionnaire
- `lib/compliance/types.ts` : `QualificationResult` (rôle + drapeaux DPO/
  AIPD/registre/transferts).
- `lib/compliance/qualification-questions.ts` + `derive.ts` : arbre de
  questions et calcul du résultat (règle CEPD "≥2 critères → AIPD requise").
- Pages `/questionnaire` et `/resultats/[role]` (4 rôles, sections
  dynamiques selon les réponses stockées).

### Test de maturité et plan d'action ("Se conformer")
- Ajout d'un **second niveau**, calqué sur NIS2, qui n'existait pas avant
  cette passe : un auto-diagnostic oui/partiellement/non, noté sur 100%
  avec badge vert/orange/rouge, distinct du test de qualification.
- `lib/compliance/questions.ts` (questions de maturité — attention, ce nom
  de fichier a changé de sens, voir §5), `tasks.ts` (6 phases : Cartographier,
  Documenter, Droits, Sécurité, Gouvernance, International), `scoring.ts`,
  `storage.ts`, `sync-actions.ts` (fusion "le plus avancé gagne" à la
  connexion, en Server Action côté DB).
- `components/compliance/*` : contexte React partagé (`ComplianceContext`),
  barre de progression, point d'entrée du quiz, quiz de maturité, résultats
  badgés, checklist en cartes de phase colorées.
- Pages `/se-conformer` (CTA + checklist) et `/se-conformer/test` (le quiz
  lui-même) — chacune instancie son propre `ComplianceProvider`.

### Glossaire
- 12 définitions RGPD en français dans `content/glossary/fr/*` (CNIL, DPO,
  responsable de traitement, sous-traitant, responsables conjoints, AIPD,
  registre, violation de données, données sensibles, CEPD, clauses
  contractuelles types, base légale).

### Branding et nettoyage
- Nom du site : **CyberGDPR** (`site.config.ts`).
- Page d'accueil et page d'index du glossaire réécrites en français/RGPD
  (le "Glossary" en anglais était codé en dur dans le fichier, hors du
  système de dictionnaire).
- "Blog" et "Recherche" retirés de la nav et de l'accueil (ce n'est pas un
  blog) — les routes `/blog`/`/search` existent toujours en dormant (pas
  supprimées, câblées dans ~20 fichiers : sitemap, RSS, llms.txt...).
- Header réécrit pour ressembler visuellement à celui de NIS2 (icône +
  nom, nav centrée avec état actif, sélecteur de langue en bouton bordé,
  icônes de connexion).

## 4. Ce qui reste à faire

Par ordre de proximité avec ce que NIS2 a déjà :
1. **`/sources`** — facile, on a déjà toutes les URLs CNIL citées dans
   `RECHERCHE-JURIDIQUE-RGPD.md`.
2. **`/rgpd`** — page de présentation générale, équivalent de `/nis2`.
3. **`/obligations`** — vue d'ensemble des obligations (contenu déjà
   disponible dans la recherche juridique).
4. **Page d'accueil enrichie** — hero + stats + cartes colorées avec icônes
   (NIS2 en a une, la nôtre est encore un simple hero).
5. **`/formation`** — ressources pédagogiques (pas de contenu préparé).
6. **Frise chronologique** — équivalent de `nis2-timeline.tsx` (jalons RGPD
   depuis 2016/2018, jurisprudences majeures).
7. **Export PDF via `@react-pdf/renderer`** — remplacer le `window.print()`
   actuel par le même mécanisme que
   `components/pdf/Nis2ResultDocument.tsx` + `PdfDownloadButton` de NIS2.
8. **`/privacy`, `/terms`, `/contact`** — actuellement en anglais avec le
   texte juridique générique du template. Nécessite des faits réels
   (hébergeur, données collectées...) avant réécriture — ne pas inventer.
9. **Contenu du blog** — les 2 articles sont encore les articles de démo
   du template (non liés dans la nav, mais toujours accessibles).
10. **Multilingue** — une fois le contenu français validé.

## 5. Écarts volontaires par rapport à NIS2 (ne pas "corriger" par erreur)

- **Pas de raccourci "choisir son profil"** dans `maturity-quiz.tsx` : NIS2
  propose un sélecteur de profil si le test n'a pas été fait, mais notre
  résultat est multi-dimensionnel (rôle + DPO + AIPD + transferts) — un
  raccourci inventerait potentiellement un mauvais "pas de DPO requis". On
  renvoie vers le vrai test `/questionnaire` à la place.
- **`registreAllege` simplifié** (`lib/compliance/derive.ts`) : la vraie
  exemption art. 30§5 exige aussi un traitement "occasionnel" (non vérifié
  par le quiz) — on la restreint donc aux profils sans DPO ni AIPD, comme
  proxy prudent plutôt que de l'accorder trop largement.
- **`lib/compliance/questions.ts` a changé de sens** en cours de route :
  contenait d'abord les questions du test de qualification, contient
  maintenant les questions du test de maturité (pour matcher exactement le
  fichier de NIS2). Les questions de qualification sont dans
  `qualification-questions.ts`.

## 6. Pour relancer en local

```bash
cp .env.local.example .env.local   # puis renseigner DATABASE_URL et BETTER_AUTH_SECRET
npm install
npm run db:push                     # une fois DATABASE_URL renseigné
npm run dev
```

Sans `.env.local` rempli, le site tourne quand même (auth désactivée
proprement), utile pour naviguer/tester le contenu.
