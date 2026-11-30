# Portage vers un site RGPD — guide à donner à la nouvelle session

Ce document sert à reproduire la structure technique de ce site (CyberNIS2)
pour un site dédié au **RGPD** (Règlement UE 2016/679), sans repartir de zéro
sur l'infrastructure. À donner tel quel à une nouvelle session Claude Code
dans un **nouveau dépôt vide**, avec l'instruction : *"implémente cette
structure technique pour un site RGPD, en réécrivant entièrement le contenu
métier décrit en section 2 à partir des vrais textes RGPD — ne l'invente
pas."*

## 0. Point important à ne pas survoler

Le RGPD n'est **pas** NIS2 avec un nom différent, et sa logique de
qualification est structurellement différente :

- **NIS2** qualifie des *entités* par secteur (Annexe 1/2) et taille
  (seuils EE/EI) — certaines organisations sont carrément hors champ.
- **Le RGPD s'applique quasi universellement** à toute organisation qui
  traite des données à caractère personnel de personnes situées dans l'UE
  (et même hors UE dans certains cas — art. 3, extraterritorialité). Il n'y
  a pas d'équivalent "hors scope" par défaut : la vraie question n'est pas
  "suis-je soumis ?" mais "**quel est mon rôle** (responsable de traitement /
  sous-traitant / responsables conjoints) **et quelles obligations
  spécifiques j'ai** (DPO obligatoire ou non, AIPD requise ou non, base
  légale, registre, transferts hors UE...)".
- L'autorité de contrôle française est la **CNIL**, pas l'ANSSI. Le régime de
  sanctions est propre (deux paliers : 10 M€ / 2 % du CA mondial, ou
  20 M€ / 4 %), distinct des sanctions NIS2.
- Concepts propres à modéliser (à vérifier/compléter par recherche
  documentaire réelle, ne pas les considérer comme suffisants tels quels) :
  responsable de traitement, sous-traitant, responsables conjoints, base
  légale (art. 6 — consentement, contrat, obligation légale, intérêt vital,
  mission d'intérêt public, intérêt légitime), DPO obligatoire (art. 37 :
  autorité publique, suivi régulier et systématique à grande échelle, ou
  traitement à grande échelle de données sensibles art. 9/10), AIPD/PIA
  obligatoire (art. 35, liste CNIL des traitements concernés), registre des
  traitements (art. 30, exemption partielle <250 salariés), notification de
  violation (72h à la CNIL — art. 33, information des personnes si risque
  élevé — art. 34), droits des personnes (accès, rectification, effacement,
  limitation, portabilité, opposition), transferts hors UE (clauses
  contractuelles types, décisions d'adéquation, BCR).

Le contenu juridique (section 2 ci-dessous) doit être **réécrit à partir des
textes réels** (Règlement UE 2016/679, guides et référentiels CNIL), jamais
adapté par recherche-remplacement de "NIS2"/"ANSSI"/"EE/EI" en
"RGPD"/"CNIL"/autre chose.

## 1. Ce qui se réutilise tel quel (infrastructure générique)

Stack : Next.js 16 (App Router), Tailwind v4, Drizzle ORM + Neon
(serverless Postgres) + Better-Auth, i18n maison via `app/[lang]/`.

- **Auth complet** : `lib/auth.ts`, `lib/auth-client.ts`, `lib/auth/get-user.ts`,
  `lib/auth/password-policy.ts`, `components/auth/*`, `app/[lang]/login/*`,
  `signup/*` (mécanique du formulaire, pas son contenu), `app/[lang]/onboarding/*`
  (mécanique). Le plugin `username()`, le hook de mot de passe fort,
  `deleteUser` activé, `additionalFields` avec `input: false` sur les champs
  dérivés (score, statut) — tout ce pattern de sécurité est générique. Détail
  complet en section 3.
- **Page Profil** : `app/[lang]/profil/page.tsx` + `profile-view.tsx` —
  structure en onglets (Informations/Sécurité/Export PDF), distinction
  "pas encore commencé" vs "résultat réel à 0%" : à garder. Seuls les
  libellés et les `*_LABELS` métier (rôle, secteur, statut) changent.
- **i18n** : `lib/i18n.ts`, `app/[lang]/dictionaries.ts`, `proxy.ts`
  (détection de langue, redirections canoniques).
- **Moteur de blog** : `@next-md-blog/core`, `app/[lang]/blog/*`,
  `components/post-card.tsx`, `pagination.tsx`, `table-of-contents.tsx`,
  `components/markdown/*`, `next-md-blog.config.ts`.
- **SEO** : `components/seo/*`, `lib/seo.ts`, `app/sitemap.ts`,
  `app/robots.ts`, `app/llms.txt`, `app/llms-full.txt`, `feed.xml`,
  `opengraph-image.tsx`.
- **UI de base** : `components/ui/*` (primitives shadcn), `theme-*`,
  `site-header.tsx`/`site-footer.tsx` (structure ; nav items à adapter).
- **Export PDF print-friendly** : le pattern `hidden print:block` +
  `window.print()` dans `profile-view.tsx`, et la règle `@media print` dans
  `app/globals.css` qui masque header/footer.

## 2. Ce qui est spécifique au RGPD et doit être réécrit

C'est le cœur métier — tout ce qui modélise *le RGPD en particulier*, pas la
conformité réglementaire en général :

- **`lib/compliance/*`** : `types.ts` (le type `ComplianceProfile` doit
  devenir les vraies catégories RGPD — par exemple des combinaisons
  rôle × obligations : `"responsable-traitement"`, `"sous-traitant"`,
  `"responsables-conjoints"`, avec des drapeaux annexes DPO
  obligatoire/AIPD requise plutôt qu'un simple "hors scope" — à définir
  précisément avant de coder, voir section 5), `tasks.ts` (phases et tâches
  de checklist RGPD : cartographie des traitements, base légale, registre
  art. 30, mentions d'information, gestion des droits, sécurité/violations,
  DPO, AIPD, transferts...), `questions.ts` (questions du test de
  qualification), `scoring.ts`, `derive.ts`, `results-content.ts` (les
  obligations légales par profil, à écrire à partir du texte réel du RGPD,
  actuellement rempli avec le texte réel de NIS2 — **à remplacer
  intégralement**), `storage.ts` (mécanique réutilisable, clé de stockage à
  renommer), `sync-actions.ts` (mécanique réutilisable).
- **`components/compliance/*` et `components/questionnaire/*`** : toute la
  logique de branchement du test "Suis-je concerné ?" (`QuestionnaireWizard.tsx`)
  encode aujourd'hui les règles de qualification NIS2 (secteurs Annexe 1/2,
  seuils de taille EE/EI). Pour le RGPD, l'arbre de décision est différent
  par nature (voir §0 et §5) : il ne s'agit pas de savoir si on est "dans le
  champ" mais de déterminer le rôle (responsable/sous-traitant/conjoint) et
  les obligations qui en découlent (DPO ? AIPD ? registre allégé ?).
- **Pages de contenu dédiées** : `app/[lang]/nis2/page.tsx` (à remplacer par
  une page `/rgpd` de présentation générale), `obligations/page.tsx`,
  `formation/page.tsx`, `todo/page.tsx`, `questionnaire/page.tsx`,
  `resultats/[slug]/page.tsx`, `se-conformer/*`.
- **`components/nis2-timeline.tsx`** : à remplacer par une frise adaptée
  (ex. calendrier RGPD depuis 2018, jurisprudences/évolutions majeures) ou à
  retirer si non pertinent. **`components/pdf/Nis2ResultDocument.tsx`** : à
  renommer et adapter au contenu RGPD.
- **`content/glossary/*`** : les ~21 définitions NIS2 (ANSSI, RSSI, OSE,
  EE, EI…) sont à remplacer par le vocabulaire RGPD (CNIL, DPO, RT, AIPD/PIA,
  DPD, données sensibles/catégories particulières, sous-traitant, violation
  de données, EDPB/CEPD, clauses contractuelles types, etc.).
- **`content/blog/*`**, **`site.config.ts`** : contenu éditorial et branding.
- **`db/schema.ts`** : la forme (un statut, un score entier, un jsonb de
  progression, des champs d'onboarding) reste un bon pattern, mais les noms
  `profilNis2` / `nis2Familiarite` doivent être renommés (ex. `profilRgpd`,
  `rgpdFamiliarite`) et les *valeurs* possibles redéfinies pour le RGPD — ne
  pas réutiliser les codes EE/EI tels quels.
- **`app/[lang]/profil/profile-view.tsx`** : les `Record` de libellés
  (`ROLE_LABELS`, `SECTOR_LABELS`, `NIS2_STATUS_LABELS`, etc.) sont du texte
  métier NIS2 à remplacer — la structure du composant (onglets, résumé,
  rapport imprimable) reste.
- **`lib/auth/onboarding-questions.ts`** : les 3 questions d'onboarding sont
  génériques dans l'esprit, mais leurs *options* (rôle, motivation)
  référencent NIS2 — à reformuler pour le RGPD (ex. rôle : DPO / juriste /
  dirigeant / IT ; motivation : mise en conformité, audit, curiosité...).

## 3. Mécanique d'authentification à reproduire à l'identique

Stack : `better-auth` (`^1.6.20`), `drizzle-orm` (`^0.45.2`),
`@neondatabase/serverless` (`^1.1.0`), `drizzle-kit` en devDependency.

Variables d'environnement (`.env.local`, jamais commité, **nouveau secret et
nouvelle base propres au projet RGPD**) :

```
DATABASE_URL=            # Neon Postgres, connexion "pooled"
BETTER_AUTH_SECRET=      # openssl rand -base64 32
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

L'auth est considérée "non configurée" tant que `DATABASE_URL` et
`BETTER_AUTH_SECRET` ne sont pas définis — les pages login/signup le
détectent (`authEnabled`) et affichent un message au lieu de planter.

**`db/schema.ts`** — quatre tables attendues par l'adapter Drizzle de
Better-Auth (`user`, `session`, `account`, `verification`), champs métier
ajoutés directement sur `user` :

```ts
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  username: text("username").unique(),
  displayUsername: text("display_username"),

  // ─── Champs métier RGPD (noms à définir précisément avant de coder) ───
  roleFonction: text("role_fonction"),
  entrepriseTaille: text("entreprise_taille"),
  entrepriseSecteur: text("entreprise_secteur"),
  rgpdFamiliarite: text("rgpd_familiarite"),        // réponse onboarding
  objectifSite: text("objectif_site"),               // réponse onboarding
  onboardingCompletedAt: timestamp("onboarding_completed_at"),
  scoreConformite: integer("score_conformite").notNull().default(0),
  tachesCochees: jsonb("taches_cochees")
    .$type<Record<string, boolean>>()
    .notNull()
    .default({}),
  profilRgpd: text("profil_rgpd"), // résultat du test de qualification, cf. §4
});
// + session, account, verification : identiques à ce dépôt, voir db/schema.ts actuel
```

**Règle à garder** : tout champ dérivé/calculé (score, profil, date de
complétion d'onboarding) reste une colonne normale sur `user`, jamais
exposée en écriture libre côté client.

**`lib/auth.ts`** — trois décisions de sécurité à reproduire :

```ts
export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true },
  // Pas de session.cookieCache : les champs dérivés sont écrits en direct
  // via Drizzle, hors du cycle Better-Auth — un cache les rendrait stale.
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // Défense en profondeur : réapplique la règle de mot de passe fort
      // côté serveur pour /sign-up/email et /change-password (voir
      // lib/auth/password-policy.ts, critères ANSSI 12 caractères — à
      // garder ou ajuster).
    }),
  },
  user: {
    additionalFields: {
      roleFonction: { type: "string", required: false },
      entrepriseTaille: { type: "string", required: false },
      entrepriseSecteur: { type: "string", required: false },
      rgpdFamiliarite: { type: "string", required: false },
      objectifSite: { type: "string", required: false },
      // input: false = valeur DÉRIVÉE, jamais saisie par le client.
      scoreConformite: { type: "number", required: false, defaultValue: 0, input: false },
      profilRgpd: { type: "string", required: false, input: false },
      onboardingCompletedAt: { type: "date", required: false, input: false },
      // tachesCochees (jsonb) reste hors additionalFields — lecture/écriture directe via `db`.
    },
    deleteUser: { enabled: true },
  },
  plugins: [username(), nextCookies()], // nextCookies() DOIT rester le dernier plugin
});
```

**Fichiers à copier/adapter tels quels (mécanique générique)** :
`lib/auth-client.ts` (`inferAdditionalFields<typeof auth>()` +
`usernameClient()`), `app/api/auth/[...all]/route.ts` (route catch-all
`toNextJsHandler(auth)`), `lib/auth/get-user.ts` (`getAuthUser()`, retourne
`null` proprement si l'auth n'est pas configurée), `lib/auth/password-policy.ts`
(liste de règles + fonction unique réutilisée client + serveur).

**Pages** : `/login` (identifiant email **ou** username, redirige vers
`/onboarding` si non complété sinon accueil), `/signup` (inscription + 3
questions d'onboarding fusionnées dans un seul formulaire), `/onboarding`
(page de secours pour compte existant non onboardé, mêmes questions/Server
Action que le signup), `/profil` (3 onglets : Informations, Sécurité, Export
PDF — voir §2 pour les libellés à changer, structure à garder).

`login-client.tsx` et `signup-client.tsx` appellent aussi
`bridgeGuestProgress` (cf. §4) pour fusionner la progression d'un visiteur
anonyme dans son compte à la connexion — à ne pas oublier lors du portage.

## 4. Mécanique du test de qualification à reproduire

**Ce qui change fondamentalement par rapport à NIS2** : le wizard NIS2 pose
la question "êtes-vous dans le champ, et si oui EE ou EI ?" avec une sortie
binaire/catégorielle simple. Pour le RGPD, il n'y a normalement pas de
"hors scope" par défaut — le test doit plutôt déterminer :

1. Le **rôle** de l'organisation vis-à-vis des données qu'elle traite
   (responsable de traitement seul, sous-traitant, responsables conjoints —
   une organisation peut cumuler les rôles selon les traitements).
2. Si un **DPO est obligatoire** (autorité/organisme public ; suivi régulier
   et systématique à grande échelle ; traitement à grande échelle de
   données sensibles ou pénales).
3. Si une **AIPD est requise** (traitement présentant un risque élevé, cf.
   liste de la CNIL).
4. Le cas échéant, des obligations particulières (transferts hors UE,
   secteur réglementé...).

Le résultat n'est donc probablement pas un slug unique mais **plusieurs
drapeaux combinés** (rôle + DPO oui/non + AIPD oui/non) — à concevoir
explicitement avant de coder l'arbre de décision (voir checklist §5), plutôt
que de forcer le modèle NIS2 (`ee`/`ei`/`hors-scope`) sur un sujet qui ne
s'y prête pas nativement.

**Ce qui se reproduit tel quel (architecture, indépendante du contenu
juridique)** :

- **Machine à états du wizard** (`components/questionnaire/QuestionnaireWizard.tsx`) :
  `stepHistory` (pile de steps visités) pour le bouton retour et la barre de
  progression, `goTo`/`finish`/`goBack`, pas de persistance entre
  rechargements (parcours linéaire en mémoire, seul le résultat final est
  durable).
- **Trois patterns d'étape réutilisables** : choix unique → routage direct
  (`RadioCard`), choix multiple avec option exclusive "Aucun" → bouton
  Continuer (`CheckCard`), sélection hiérarchique longue → accordéon
  (`SectorAccordion` — pourrait servir par ex. à choisir un secteur d'activité
  si pertinent pour moduler le conseil RGPD, sans que cela conditionne le
  "champ d'application" comme sous NIS2).
- **Type du résultat et état partagé** (`lib/compliance/types.ts`) : garder la
  forme `ComplianceState { version, profile, quiz, tasks }`, mais adapter
  `ComplianceProfile` à la structure retenue en point 4 ci-dessus (objet
  structuré plutôt qu'un simple union de strings, si le résultat est
  multi-dimensionnel).
- **Persistance** (`lib/compliance/storage.ts`, `PersistNis2Profile.tsx` à
  renommer, `lib/compliance/sync-actions.ts`) : invité → `sessionStorage`,
  connecté → `localStorage` + écriture en base via Server Action ;
  `bridgeGuestProgress` fusionne "le plus avancé gagne" à la connexion.
- **Page de résultat statique par slug** (`resultats/[slug]/page.tsx`,
  `results-content.ts`) : structure `ResultData` (title, headline, severity,
  intro, whySections, obligations, sanctions, resources) à garder, contenu
  à réécrire intégralement à partir du RGPD réel et des positions CNIL —
  **recherche documentaire obligatoire**, ne pas transposer le texte NIS2
  actuellement présent.
- Étape optionnelle de type `EntrepriseSearch` (pré-remplissage via API
  SIRENE) : à ne garder que si un préremplissage a un sens pour le RGPD (ex.
  taille d'entreprise pour moduler l'exemption partielle de registre <250
  salariés) ; sinon l'omettre (`onSkip` direct) plutôt que d'inventer une
  API fictive.

## 5. Pour démarrer la nouvelle session

1. Copier ce dépôt dans un nouveau répertoire/dépôt vide.
2. Donner ce fichier à Claude Code dans la nouvelle session.
3. **Avant tout code sur `lib/compliance/*`**, définir avec l'utilisateur la
   structure exacte du résultat de qualification (rôle / DPO / AIPD / autres
   drapeaux — voir §4) : c'est une décision de modélisation qui ne doit pas
   être laissée à l'improvisation en cours de route.
4. Demander explicitement la recherche du contenu réglementaire réel (texte
   du Règlement UE 2016/679, guides et référentiels CNIL, jurisprudence
   CEPD/EDPB pertinente) avant de remplir `lib/compliance/results-content.ts`
   et le glossaire — ne pas laisser Claude inventer des obligations légales
   ou des seuils.
5. Provisionner une nouvelle base Neon et un nouveau `BETTER_AUTH_SECRET`
   propres au nouveau projet (ne jamais réutiliser ceux de ce site).
6. Renommer intégralement le branding (`site.config.ts`, textes de
   présentation, `content/blog/*`) — aucun texte NIS2 ne doit subsister.
