# Recherche juridique RGPD/CNIL — notes de référence sourcées

Compilé le 2026-07-16 à partir du site officiel de la CNIL (cnil.fr) et du texte du
RGPD (Règlement UE 2016/679). Sert de base factuelle pour rédiger
`lib/compliance/results-content.ts`, `content/glossary/*`, et les pages de contenu
(`/rgpd`, `/obligations`...). Ne pas paraphraser au-delà de ce qui est vérifié
ici — si un point precis manque, le rechercher avant de l'écrire dans le site.

## 1. Rôles : responsable de traitement / sous-traitant / responsables conjoints

Source : [Responsable du traitement, sous-traitants : comment bien identifier
son rôle ?](https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role),
[Travailler avec un sous-traitant](https://www.cnil.fr/fr/sous-traitant)

- **Responsable de traitement** : « la personne physique ou morale qui
  détermine à la fois les objectifs et les moyens du traitement » — décide du
  « pourquoi » et du « comment ». La CNIL distingue les « moyens essentiels »
  (décisions clés : nature des données, durée, destinataires) des « moyens non
  essentiels » (choix techniques, laissables au sous-traitant). Peut être
  responsable même sans accès réel aux données.
  - Obligations (chapitre IV RGPD, art. 24-28) : tenir un registre des
    traitements, gérer la sécurité et les violations de données, informer les
    personnes concernées, répondre aux droits individuels.
- **Sous-traitant** : « personne ou organisme qui traite les données
  personnelles pour le compte du responsable du traitement », sur ses
  instructions ; peut choisir les moyens techniques tant que les objectifs
  fixés sont respectés ; n'exerce pas d'influence propre sur les finalités.
  - Encadrement obligatoire par un **contrat écrit** (art. 28), qui peut
    s'appuyer sur les clauses contractuelles types (CCT) proposées par la
    CNIL.
  - **Obligations directes** (propres au sous-traitant, indépendantes du
    responsable) : garanties de compétence/fiabilité/moyens techniques,
    sécurité des données, notification de violation au responsable, registre
    des catégories de traitements effectués pour le compte de chaque client,
    interdiction de sous-traitance ultérieure sans autorisation écrite
    préalable du responsable.
- **Responsables conjoints** (art. 26) : deux organismes ou plus qui
  déterminent ensemble les finalités et moyens du traitement. Critère : « le
  traitement n'aurait pas lieu sans la participation active de chacun » — les
  traitements des deux parties sont indissociables/étroitement liés.
  - Obligations : définir **par écrit** la répartition des obligations,
    clarifier qui répond aux demandes des personnes concernées, rester
    **collectivement responsables** malgré la répartition contractuelle,
    mettre les grandes lignes de cet accord à disposition des personnes
    concernées.
- Point de méthode CNIL : la qualification ne dépend pas d'un choix
  contractuel mais des faits (qui décide de quoi, qui exécute quoi).

## 2. DPO obligatoire (art. 37)

Source : [Le DPO, est-ce obligatoire ?](https://www.cnil.fr/fr/cnil-direct/question/reglement-europeen-le-delegue-la-protection-des-donnees-cest-obligatoire)

Trois cas rendent la désignation d'un DPO **obligatoire** :

1. **Autorité ou organisme public** (ministères, collectivités territoriales,
   établissements publics), à l'exception des juridictions dans l'exercice de
   leurs fonctions juridictionnelles. La CNIL a confirmé par plusieurs mises en
   demeure et une sanction assortie d'astreinte que **toutes les collectivités
   territoriales** sont concernées, quelle que soit leur taille.
2. **Suivi régulier et systématique des personnes à grande échelle** comme
   activité de base (ex. : compagnies d'assurance ou banques pour leurs
   fichiers clients, opérateurs téléphoniques, fournisseurs d'accès internet).
3. **Traitement à grande échelle de données sensibles** (art. 9 : santé,
   origine raciale/ethnique, opinions politiques, convictions
   religieuses/philosophiques, appartenance syndicale, données génétiques,
   biométriques, vie/orientation sexuelle) **ou de données pénales** (art. 10 :
   condamnations et infractions).

Important : la notion de **« grande échelle » n'a pas de seuil chiffré** —
elle s'apprécie au cas par cas (nombre de personnes concernées, volume de
données, durée du traitement, étendue géographique). Le DPO doit être
indépendant, sans conflit d'intérêts, et sa désignation doit être notifiée à
la CNIL pour être effective.

## 3. AIPD / analyse d'impact (art. 35)

Source : [Listes des traitements pour lesquels une AIPD est requise ou
non](https://www.cnil.fr/fr/listes-des-traitements-pour-lesquels-une-aipd-est-requise-ou-non)
et les deux listes PDF officielles (délibération n° 2018-327 du 11/10/2018
pour la liste positive).

**Grille des 9 critères CEPD** (ex-G29, WP248) utilisée pour apprécier le
risque — un traitement remplissant **au moins 2 critères** est présumé à
risque élevé (nécessite en principe une AIPD) : évaluation ou notation ;
prise de décision automatisée avec effet juridique ou effet similaire
significatif ; surveillance systématique ; collecte de données sensibles ou
de données à caractère hautement personnel ; données traitées à grande
échelle ; croisement ou combinaison d'ensembles de données ; personnes
vulnérables (patients, salariés, enfants, demandeurs d'asile...) ; usage
innovant ou application de nouvelles solutions technologiques ; traitement
faisant obstacle à l'exercice d'un droit ou à l'utilisation d'un service ou
d'un contrat (exclusion).

**Liste CNIL des traitements pour lesquels une AIPD EST requise** (extraits,
liste complète dans le PDF officiel) :
- Traitements de données de santé par établissements de santé/médico-sociaux
  pour la prise en charge des personnes.
- Traitements de données génétiques de personnes vulnérables.
- Profilage RH (détection de hauts potentiels, algorithme de recrutement,
  formations personnalisées par algorithme, détection de départs).
- Surveillance constante de l'activité des employés (DLP, vidéosurveillance
  ciblée, chronotachygraphe).
- Gestion des alertes/signalements social-sanitaire et professionnel (y
  compris lanceurs d'alerte, devoir de vigilance).
- Entrepôts de données de santé / registres de recherche.
- Profilage pouvant exclure du bénéfice d'un contrat ou le suspendre (score
  de crédit, détection de comportements interdits, lutte antifraude).
- Traitements mutualisés de manquements contractuels (fichiers impayés
  partagés, résiliations auto partagées entre assureurs).
- Profilage à partir de sources externes (data brokers, publicité
  personnalisée).
- Données biométriques pour identification unique de personnes vulnérables
  (élèves, personnes âgées, patients, demandeurs d'asile).
- Instruction des demandes de logement social.
- Accompagnement social/médico-social (insertion, MDPH, CCAS...).
- Données de géolocalisation à large échelle (appli mobile, mobilité urbaine,
  opérateurs télécom, billettique transport).

**Liste CNIL des traitements pour lesquels une AIPD N'EST PAS requise**
(extraits) — *attention : ne dispense pas des autres obligations RGPD* :
- Gestion RH courante (paye, formation, restaurant d'entreprise, frais,
  contrôle du temps de travail sans biométrie, entretiens annuels,
  messagerie/visio sans profilage ni biométrie) **pour les organismes de
  moins de 250 salariés**, hors profilage.
- Gestion de la relation fournisseurs (contrats, commandes, factures,
  comptabilité fournisseurs).
- Gestion du fichier électoral communal.
- Gestion des comités d'entreprise/d'établissement.
- Gestion des membres/donateurs d'une association/fondation à but non
  lucratif, si données non sensibles.
- Données de santé pour la prise en charge d'un patient par un professionnel
  de santé exerçant à titre individuel (cabinet médical, pharmacie,
  laboratoire).
- Professions réglementées à titre individuel : avocats, greffiers de
  tribunaux de commerce, notaires (pour leurs actes propres).
- Gestion des affaires scolaires/périscolaires/petite enfance par les
  collectivités.
- Contrôle d'accès physique et horaires **sans biométrie**, hors autre
  finalité.
- Éthylotests anti-démarrage dans le transport routier.

Note CEPD/CNIL : ces listes ne sont pas exhaustives ; en cas de doute, la
recommandation est de réaliser une AIPD.

## 4. Registre des traitements (art. 30)

Source : [Le registre des activités de
traitement](https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement)

**Contenu obligatoire, côté responsable de traitement** (8 mentions) :
identité/coordonnées du responsable (et du responsable conjoint le cas
échéant) ; finalités du traitement ; catégories de personnes concernées ;
catégories de données personnelles ; catégories de destinataires (dont
sous-traitants) ; transferts vers pays tiers ; délais/critères d'effacement ;
description générale des mesures de sécurité.

**Contenu obligatoire, côté sous-traitant** (5 mentions) : identité des
clients (responsables de traitement) pour le compte desquels il agit ;
sous-traitants ultérieurs auxquels il fait appel ; catégories de traitements
effectués pour chaque client ; transferts vers pays tiers ; description des
mesures de sécurité.

**Exemption (art. 30§5)** : ne s'applique **qu'aux organismes de moins de 250
salariés**, et uniquement pour les traitements qui cumulent : caractère
non-occasionnel exclu (donc traitement occasionnel), absence de risque pour
les droits et libertés des personnes, et absence de données sensibles (art.
9) ou pénales (art. 10). En pratique cette exemption est **très restrictive**
— la CNIL recommande à toutes les structures de tenir un registre complet,
même les plus petites.

Outil CNIL : modèle de registre simplifié au format ODS, conforme à l'art.
30, enrichissable.

## 5. Violation de données personnelles (art. 33/34)

Source : [Violations de données personnelles : les règles à
suivre](https://www.cnil.fr/fr/violations-de-donnees-personnelles-les-regles-suivre)

**Définition** (art. 4.12) : « violation de la sécurité entraînant, de
manière accidentelle ou illicite, la destruction, la perte, l'altération, la
divulgation non autorisée » de données à caractère personnel (ou l'accès non
autorisé à de telles données).

**Trois niveaux de réaction, selon le risque** :
- **Aucun risque** : documentation interne uniquement (pas de notification
  CNIL requise, mais traçabilité obligatoire).
- **Risque** : notification à la CNIL obligatoire, **délai maximum de 72
  heures** après en avoir pris connaissance (le compteur démarre à la prise de
  connaissance, pas à la survenance de l'incident ; court week-ends/jours
  fériés compris ; tout retard doit être justifié). Procédure via le
  téléservice notifications.cnil.fr.
- **Risque élevé** : notification CNIL **+ information des personnes
  concernées** (art. 34), sauf 3 exceptions : données chiffrées/rendues
  incompréhensibles, risque élevé neutralisé depuis, ou effort disproportionné
  pour contacter individuellement (auquel cas communication publique).

**Contenu minimal de la notification** : nature de la violation ;
catégories et nombre approximatif de personnes/enregistrements concernés ;
identité et coordonnées du DPO ou d'un point de contact ; conséquences
probables ; mesures prises ou envisagées pour y remédier. Une notification
initiale **incomplète est acceptée** — si toutes les informations ne sont pas
disponibles sous 72h, indiquer ce qui est connu, ce qui est en cours
d'investigation, et le délai prévisionnel du complément.

## 6. Droits des personnes concernées

Source : [Les droits pour maîtriser vos données
personnelles](https://www.cnil.fr/fr/les-droits-pour-maitriser-vos-donnees-personnelles),
art. 12§3 RGPD.

- **Droit à l'information** : information claire sur l'usage des données et
  les droits.
- **Droit d'accès** (art. 15) : obtenir la confirmation qu'une donnée est
  traitée et en obtenir une copie.
- **Droit de rectification** (art. 16) : corriger une donnée inexacte.
- **Droit à l'effacement** (« droit à l'oubli », art. 17).
- **Droit au déréférencement** : cas particulier vis-à-vis des moteurs de
  recherche (dissociation nom/résultat).
- **Droit à la limitation du traitement** (art. 18) : geler temporairement
  l'utilisation des données.
- **Droit à la portabilité** (art. 20) : récupérer une copie réutilisable
  ailleurs.
- **Droit d'opposition** (art. 21) : refuser à tout moment un traitement
  (absolu en prospection commerciale).
- **Droit relatif aux décisions individuelles automatisées** (art. 22) :
  contester un profilage/une décision automatisée et demander une
  intervention humaine.

**Délai de réponse** (art. 12§3) : **1 mois maximum**, extensible de **2 mois
supplémentaires** (3 mois au total) en cas de demande complexe ou de nombre
important de demandes — à condition d'informer la personne de cette
prolongation **dans le délai initial d'un mois**.

## 7. Transferts hors UE (art. 44-49)

Source : [Transferts de données hors UE : le cadre général prévu par le
RGPD](https://www.cnil.fr/fr/transferts-de-donnees-hors-ue-le-cadre-general-prevu-par-le-rgpd)

**Hiérarchie des outils** :
1. **Décision d'adéquation** (art. 45) : pays reconnus par la Commission
   européenne comme offrant un niveau de protection adéquat — transfert libre,
   sans formalité supplémentaire. *Liste vivante et sujette à
   changement* (ex. Japon, Suisse, Royaume-Uni, Corée du Sud, et les
   États-Unis depuis juillet 2023 via le **Data Privacy Framework** UE-USA,
   selon les résultats de recherche — **à revérifier sur la carte CNIL /
   liste Commission européenne au moment de la rédaction finale du contenu**,
   ne pas figer une liste de pays dans le site sans révérifier sa date de
   validité).
2. **Garanties appropriées** (art. 46), si pas de décision d'adéquation :
   clauses contractuelles types (CCT — celles en vigueur adoptées par décision
   d'exécution 2021/914 du 4 juin 2021 ; les anciennes CCT ne sont plus
   utilisables depuis le 27/12/2022), règles d'entreprise contraignantes
   (BCR), codes de conduite approuvés, mécanismes de certification approuvés,
   arrangements administratifs contraignants entre autorités publiques.
3. **Dérogations** (art. 49) : situations spécifiques limitées (consentement
   explicite, exécution d'un contrat, motif d'intérêt public...), en dernier
   recours seulement.

**Post-Schrems II** : une analyse d'impact relative au transfert (« Transfer
Impact Assessment ») est nécessaire pour vérifier l'effectivité des garanties
dans le pays de destination, même en cas de CCT/BCR.

**Autorisation CNIL** : non requise pour les transferts via CCT, BCR, codes de
conduite, certification, ou arrangements entre autorités publiques ;
requise uniquement pour des clauses contractuelles ad hoc (non types) ou des
arrangements administratifs sur mesure entre organismes publics.

## 8. Sanctions (art. 83)

Source : [Quelles sanctions peuvent être prononcées par la
CNIL](https://www.cnil.fr/fr/cnil-direct/question/sanctions-quelles-sanctions-peuvent-etre-prononcees-par-la-cnil),
[gdpr-info.eu art. 83](https://gdpr-info.eu/art-83-gdpr/) (texte du règlement).

**Sanctions non-financières** : rappel à l'ordre ; injonction de mise en
conformité (astreinte possible jusqu'à 100 000 €/jour) ; limitation,
interdiction ou retrait d'un traitement ; retrait de certification ;
suspension des flux vers un pays tiers ; suspension de BCR.

**Deux paliers de sanction financière** — le montant retenu est **toujours le
plus élevé** entre le plafond fixe et le pourcentage du chiffre d'affaires :

- **Palier 1 — jusqu'à 10 M€ ou 2 % du CA annuel mondial** (art. 83§4) :
  manquements aux obligations du responsable de traitement et du sous-traitant
  des art. 8, 11, **25 à 39** (dont : sécurité, AIPD, DPO, registre,
  notification de violation), 42 et 43 ; obligations des organismes de
  certification (art. 42-43) ; obligations des organismes de suivi des codes
  de conduite (art. 41§4).
- **Palier 2 — jusqu'à 20 M€ ou 4 % du CA annuel mondial** (art. 83§5) :
  principes de base du traitement et conditions de consentement (**art. 5, 6,
  7, 9**) ; droits des personnes concernées (**art. 12 à 22**) ; transferts
  hors UE (**art. 44 à 49**) ; obligations issues du droit national au titre
  du chapitre IX ; non-respect d'une injonction de l'autorité de contrôle.

**Procédures** : ordinaire (contradictoire, décisions potentiellement
publiques, dossiers complexes) vs simplifiée (rapporteur unique, sanctions
non publiques, plafond réduit à 20 000 € d'amende / 100 €/jour d'astreinte).

## 9. Glossaire — termes à définir dans `content/glossary/fr/*`

CNIL, DPO (Délégué à la Protection des Données / DPD), responsable de
traitement (RT), sous-traitant, responsables conjoints, AIPD/PIA (analyse
d'impact), registre des traitements, violation de données, données sensibles
/ catégories particulières (art. 9), données pénales (art. 10), base légale
(art. 6 : consentement, contrat, obligation légale, intérêt vital, mission
d'intérêt public, intérêt légitime), CEPD/EDPB (Comité européen de la
protection des données — art. 68, réunit les chefs des autorités nationales +
CEPD européen, adopte lignes directrices/recommandations/décisions
contraignantes art. 65 pour une application cohérente du RGPD dans l'UE),
clauses contractuelles types (CCT), règles d'entreprise contraignantes (BCR),
décision d'adéquation, droit d'accès/rectification/effacement/limitation/
portabilité/opposition, Data Privacy Framework (à revérifier), sous-traitance
ultérieure.

## Points à revérifier avant rédaction finale du contenu

- Liste exacte et à jour des pays sous décision d'adéquation (change
  régulièrement — vérifier sur la carte CNIL ou le site de la Commission
  européenne à la date de rédaction, ne pas se fier à cette note passé
  quelques mois).
- Chercher 1-2 sanctions CNIL récentes et significatives à citer en exemple
  concret sur le site (pas fait dans cette passe — recherche ciblée à faire
  au moment de rédiger la page sanctions/`results-content.ts`).
