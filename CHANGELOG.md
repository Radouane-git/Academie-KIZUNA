# Historique des versions

Numérotation : `MAJEUR.MINEUR.CORRECTIF` (ex. 0.2.1).
- **correctif** (0.1.**1**) : un bug corrigé, rien ne change pour la famille ;
- **mineur** (0.**2**.0) : une nouveauté (un réglage, un écran, une règle de planning) ;
- **majeur** (**1**.0.0) : la version jugée stable après plusieurs semaines d'usage réel.

## [0.39.0] – 2026-12-26

**L'Académie Kizuna devient l'Académie KOTSU.** Aucun bloc SQL.
- Nouveau nom et nouveau logo (コツ sur carré corail, avec une ombre bleu Lagon) partout : bandeau, accueil, connexion, onglet du navigateur, icône de l'appli installée.
  Le sceau 絆, le défi d'équipe et la « Promotion Kizuna » restent.
- Rien à refaire sur l'appareil : code parent, visites déjà vues, brouillons, copie hors ligne et coches en attente sont repris sous le nouveau
  nom. Une ancienne sauvegarde se remet toujours ; les nouvelles s'appellent `kotsu-sauvegarde-<date>.json`.
- Préparation de la nouvelle adresse : une appli installée à l'ancienne adresse sera envoyée vers la nouvelle. La synchro du PC suit toute seule.
- Nouveau test : `tests/recette_renommage.py`.

## [0.38.0] – 2026-12-24

**Un enfant peut proposer une mission, un parent valide.** Aucun bloc SQL.
- **Semaine → « Ajouter à mon planning »** (collège, lycée et après) : l'enfant propose une mission, ou colle toute une liste (même lecteur que
  la saisie rapide des parents). Il suit ses demandes (« En attente », « Acceptée », « Pas cette fois ») et peut retirer une demande en attente.
- **Parents → Enfants → « Missions proposées »** : Accepter, Modifier (matière, consigne, type, jour, petit mot), Refuser, ou « Tout accepter »
  pour une liste entière. Rien n'entre dans le planning avant l'accord ; deux parents ne peuvent pas créer la même mission deux fois.
- **Corrigé (synchro)** : une mission saisie à la main pour le lundi ou le mardi suivant était aussi placée dans la semaine en cours,
  même un jour de fête. Elle n'est plus placée que le jour choisi. La fausse alerte « devoir découvert trop tard » pour une mission
  du dimanche disparaît aussi.
- **Corrigé** : la carte « Pour demain » montrait les missions saisies à la main pour le jour même, et en double. Elle s'appelle
  « À rendre demain » et ne montre plus que les devoirs de l'ENT, les évaluations et les tâches régulières.
- Une mission pas encore placée par la synchro s'affiche dans une **carte corail « Nouvelle mission »**, juste au-dessus du chemin du jour
  (avant : tout en bas de la page).
- Nouveaux tests : `tests/recette_missions_enfant.py`, `tests/recette_missions_jour.py`.

## [0.37.1] – 2026-12-23

Correctif de la synchro. **Un bloc SQL** (« v0.37.1 », fin de `supabase/schema.sql`). Rien ne change à l'écran.
- Corrigé : la famille 0 (démonstration) restait vide, « Synchro en échec ». La clé de la synchro n'avait pas accès aux tables ajoutées
  après la 0.2.0 : les nouveaux projets Supabase ne donnent plus ces droits d'office.
- Corrigé, même cause : les cours marqués « Prof absent » sur le site n'étaient pas lus par la synchro, sans que rien ne le dise.
  Si cela se reproduit, une alerte le signale dans « À vérifier ».
- La fenêtre du PC prévient si le planning d'une autre famille n'a pas pu être recalculé.
- La base d'essai des tests n'accorde plus aucun droit d'office, comme le vrai Supabase.

## [0.37.0] – 2026-12-23

**Plusieurs familles dans la même appli, chacune chez elle.** **Un bloc SQL** (« v0.37.0 », fin de `supabase/schema.sql`), après avoir
téléchargé une sauvegarde. Publiée le 23/12 sur le « go » du père, après la préversion. L'appli et la synchro marchent aussi tant que le
bloc n'est pas lancé.
- **Connexion** : on tape l'identifiant de sa famille et son mot de passe. L'appareil retient l'identifiant.
- **Créer son identifiant** : « Première fois ? », avec un code d'invitation (une seule fois, 14 jours). La famille choisit son
  identifiant et son mot de passe. Identifiant déjà pris : le même est proposé avec une lettre en plus.
- **Cloison entre familles** : chaque ligne de la base porte sa famille (clé étrangère), et la base elle-même refuse de montrer ou de
  changer celles d'une autre.
- **Famille qui arrive** : un accueil, puis « Ajouter mon premier enfant ».
- **Famille 0** : la famille de démonstration (quatre enfants fictifs) existe aussi dans la base ; la synchro la remplit toute seule.
- **Synchro** : une famille après l'autre ; un échec chez l'une n'arrête pas les autres.
- **Appareil partagé** : ce qu'une famille a laissé sur l'appareil (coches en attente, code parent) est mis de côté quand une autre
  se connecte. À la déconnexion, la copie hors ligne et les brouillons sont effacés.
- Une mission décochée arrive sur les autres appareils en une minute au plus (les effacements ne sont plus envoyés en direct : ils
  seraient partis vers toutes les familles).
- Pied de page : « Planning à jour » pour une famille qui n'utilise pas EcoleDirecte.
- Démo de la connexion : `?demo&connexion` (tout identifiant y est accepté ; « martin » y est déjà pris, à la création).
- Nouveaux tests : `tests/recette_familles.py`, `tests/cloison_familles.sql`.

## [0.36.0] – 2026-12-23

**Le primaire (CP à CM2) et l'atelier d'origami.** Aucun bloc SQL. Publiée le 23/12 sur le « go » du père, après la préversion.
- **Paramètres → Enfants** : les classes du CP au CM2 sont ouvertes. On indique le mercredi matin, la fin de l'école, la durée des
  devoirs au plus par soir (15 min à 1 h), qui coche les missions, la couleur du papier et le coucher.
- **L'écran de l'enfant** : trois sections (Aujourd'hui, Ma semaine, Ma collection), de grandes lignes, des mots simples, aucun
  pourcentage. Une mission faite, c'est un pli de plus ; la journée finie, le pliage est gagné.
- **20 pliages**, 4 par classe, de plus en plus riches. Chacun existe en 5 couleurs, puis en doré quand les 5 sont réunies.
  L'enfant plie d'abord ceux de sa classe, puis ceux des classes d'avant.
- **Une mission en grand** : consigne, minuteur, « C'est fait ! ». Avec le réglage « Avec un parent », on la valide ensemble.
- **À partir du CM1**, on peut choisir l'écran des grands. La collection est toujours gardée (Mon parcours → « Mes pliages »).
- **Missions ajoutées par les parents** : visibles tout de suite chez un enfant de primaire, sans attendre la synchro.
- **Défi d'équipe** : le primaire y participe, avec une petite part à sa mesure.
- **Planning** : missions courtes, rien après le dîner, coucher jamais décalé, un contrôle préparé en 2 séances de 10 minutes,
  alerte « trop de devoirs » pour les parents. Le planning du collège et du lycée ne change pas.
- « Installer sur un téléphone » devient **« Installer sur un appareil »** (téléphone, tablette ou ordinateur).
- Corrigé : le trait du bas manquait sur certains boutons au téléphone (« Je fais le point »).
- Démo avec un enfant de primaire : `?demo&primaire` (et `&classe=CP` à `CM2`). Nouveaux tests : `tests/recette_primaire.py`,
  `tests/simulation_primaire.py`. Pliages écrits par `scripts/origami.py`.

## [0.35.1] – 2026-12-23

Correctif, demandé par le père. Aucun bloc SQL. Publié le 23/12 sur son « go », après la préversion.
- **EcoleDirecte pendant les vacances** : la synchro ne s'y connectait plus du tout un jour de vacances (depuis la 0.30.1), donc
  les nouveaux devoirs n'arrivaient pas même quand il était ouvert. Elle essaie maintenant **une fois à chaque synchro**.
  Ouvert : les nouveaux devoirs sont lus. Fermé, ou réponse vide : les devoirs connus et les missions ajoutées sont gardés.
- **Si la connexion échoue, c'est dit** : dans la fenêtre du PC, en haut de Parents → Semaine et en bas de page, avec le conseil
  de regarder directement dans l'appli EcoleDirecte et la date de la dernière lecture.
- **Ma semaine** : « Vue d'ensemble » et « Horaires » de même largeur, texte centré, alignés sur le titre.
- **Aujourd'hui sur ordinateur** : les 7 jours prennent toute la largeur, avec « Cette semaine » dans le même cadre.

## [0.35.0] – 2026-12-23

**Ajouter un enfant depuis l'appli** (6e à terminale). Aucun bloc SQL.
Publiée le 23/12 sur le « go » du père, après la préversion.
- **Paramètres → Enfants** : la liste des enfants, et « Ajouter un enfant » en 3 étapes (prénom et classe, où sont ses devoirs,
  coucher et couleur). Les réponses restent sur l'appareil si on s'arrête en route. Le primaire et Pronote sont affichés « bientôt ».
- **Sans EcoleDirecte** : on ajoute les missions à la main, et on indique ses heures d'école, jour par jour, pour qu'aucun
  devoir ne soit placé pendant l'école.
- **Modifier un enfant** : prénom, classe, source des devoirs, coucher, couleur. Gardé tout seul, avec « Annuler » (le prénom a un bouton).
- **Archiver** au lieu de supprimer : le profil disparaît du menu et la synchro l'ignore ; livres, sceaux et parcours sont gardés,
  et on peut le remettre.
- **Défis d'équipe** : un défi réussi reste acquis quand la famille change. Un nouvel enfant participe à partir du défi suivant.
- **Synchro** : un enfant archivé ou sans EcoleDirecte n'est pas lu et ne bloque jamais les autres ; un compte partagé par deux
  enfants de la même classe reste lu si l'un des deux est archivé ; un prénom introuvable dans EcoleDirecte donne une alerte
  « À vérifier ». Le planning des enfants déjà présents ne change pas.
- Paramètres : les titres des champs passent à 16 px, comme le reste de la charte.
- Visite guidée « Enfants ». Nouveaux tests : `tests/recette_enfants.py`, `tests/simulation_enfants.py`.

## [0.34.0] – 2026-12-23

Refonte UX, **étape 6 : écrans secondaires** (Mon parcours, Conseils, Paramètres). Aucun bloc SQL, rien à faire pour la synchro.
Publiée le 23/12 sur le « go » du père, après la préversion.
- **Mon parcours** : la carte, la semaine, les 6 grades et l'objectif d'abord. Messages du mentor, retours des professeurs,
  sceaux, promotions et règles sont des lignes à ouvrir, avec « Nouveau » sur ce qui n'a pas encore été lu.
- **La semaine en nombre et en pourcentage** : « 3 / 14 missions = 21 % », l'objectif, et le calcul au toucher.
- **Ma semaine** affiche le même nombre de missions que Mon parcours et les grades (« Relire les leçons » compte une
  mission par matière). La règle des grades ne change pas.
- **Conseils** : « Du jour » à l'ouverture (devoirs en semaine, révisions le samedi, organisation le dimanche, lecture en
  vacances), un bouton par thème qui reste en haut, tous les textes déjà lisibles. Un seul lien vers les Conseils à l'accueil.
- **Paramètres** : l'état sous chaque titre, chaque rubrique en plein écran ; le « retour » du téléphone ramène à la liste.
- **Couleurs, vacances et météo gardées toutes seules** ; les couleurs se choisissent en pastilles, avec « Annuler ».
  Un réglage changé en même temps sur un autre appareil n'est pas écrasé.
- **Sauvegarde** : date de la dernière, rappel dans Parents → Semaine au-delà de 3 mois. Remettre une sauvegarde montre un
  résumé et demande confirmation ; le code parent n'est jamais changé.
- Bouton du haut dans Paramètres : l'icône seule, au lieu de « Paramètr… » coupé.
- Visites guidées mises à jour. Nouveaux tests : `tests/recette_secondaires.py`.

## [0.33.0] – 2026-12-22

Refonte UX, **étape 5 : ne rien perdre, ne rien effacer par erreur**. Aucun bloc SQL, rien à faire pour la synchro.
Publiée le 22/12 sur le « go » du père, après la préversion.
- **Carnet et fiche de lecture gardés tout seuls** : plus de bouton « Enregistrer », la ligne « ✓ Tout est gardé » le dit.
  Sans réseau, la saisie reste sur l'appareil et part au retour du réseau. Deux appareils qui écrivent en même temps ne
  s'effacent pas.
- **Bibliothèque** : « Je lis en ce moment », puis « Mes livres lus ». Chaque livre a « Mon carnet » et « Ma fiche »,
  dès le début de la lecture.
- **Mon carnet** s'ouvre en lecture, avec un bouton par partie (personnages, lieux, chapitres, passages clés). Il reste
  modifiable quand le livre est fini, et la fiche suit.
- **Ma fiche** s'ouvre en lecture ; elle se remplit **une partie à la fois** (« 2 / 5 »).
- Le **« retour » du téléphone** ramène au livre, puis à la bibliothèque.
- « Retirer » une note et « J'ai fini ce livre » se rattrapent avec **« Annuler »** pendant 8 secondes.
- **Listes de Parents** (missions, idées, sceaux, messages, défis, retours, conseils) : une ligne fermée n'a aucun bouton ;
  ouverte, elle montre le détail, « Modifier », puis « Supprimer » plus bas.
- **Une seule confirmation partout** : ce qui va disparaître et pour qui, « Garder » sous le doigt. Un double toucher
  n'efface plus rien. Une suppression refusée (réseau coupé) est signalée.
- **Brouillons** : un formulaire commencé (mission, retour, message, sceau, conseil, idée…) reste 14 jours sur l'appareil ;
  rien n'est envoyé avant son bouton.
- Visites guidées de la bibliothèque et de Parents mises à jour. Nouveaux tests : `tests/recette_saisie.py`.

## [0.32.0] – 2026-12-22

Refonte UX, **étape 4 : Parents → Semaine**. Aucun bloc SQL, rien à faire pour la synchro.
Publiée le 22/12 sur le « go » du père, après la préversion.
- Sur téléphone, les **alertes et les cartes des trois enfants tiennent sur le premier écran**.
- **La semaine en haut**, avec ‹ › (remplace le grand bandeau « Bureau du mentor » et les boutons de semaine).
- **Une ligne par alerte** ; détail et « Traitée » au toucher ; au-delà de 3, « Voir les autres ». L'explication
  est passée dans « Aide ».
- **Cartes des enfants en deux lignes** : à faire aujourd'hui, prochaine épreuve.
- **Bilan de la semaine** remonté sous les cartes le week-end, plus bas en semaine.
- « Points difficiles » et « Méthodes de travail » repliés en une ligne ; code parent en bas ; avertissements de
  synchro en haut.
- Retirés de cet écran : nombre de sceaux, liste « Autres semaines », pourcentage et missions difficiles sur les cartes.
- Visite guidée de l'onglet Semaine mise à jour.

## [0.31.0] – 2026-12-21

Refonte UX, **étape 3 : Aujourd'hui et Ma semaine** (côté enfant). Aucun bloc SQL, rien à faire pour la synchro.
Publiée le 21/12 sur le « go » du père, après la préversion.
- **Aujourd'hui = la journée** : carte d'élève réduite, bande des 7 jours juste dessous avec ‹ › pour changer de
  semaine, puis **Le chemin du jour**, visible sans faire défiler sur un téléphone.
- « Prochaine mission » n'est plus un bloc à part : la première mission non faite porte le bouton **Commencer** dans le chemin.
- **Je fais le point** : cocher d'un coup ce qui est déjà fait (rien n'est enregistré avant « Valider »), puis une seule
  question « C'était comment ? » pour la mission la plus difficile.
- **Annuler** : un bandeau reste quelques secondes après une coche.
- **Un seul bloc « C'était comment ? »** partout ; dans la mission en grand : « C'est fait », puis la question.
- **Pour toi aujourd'hui** (téléphone), replié : épreuve, devoirs à rendre demain, message, objectif, conseil.
  Un message du mentor non lu reste visible (« Lire », puis « J'ai lu », mémorisé sur l'appareil).
- Bande des 7 jours : ✓ journée bouclée, point pour aujourd'hui, rond pour un jour passé non terminé.
- **Ma semaine = la vue d'ensemble** (onglets « Vue d'ensemble » / « Horaires ») : « En un coup d'œil » (journées bouclées,
  missions faites sur le total), épreuves à venir, idées, « Mes propositions » repliées. La liste des jours est retirée.
- Visites guidées « Aujourd'hui » et « Ma semaine » mises à jour.

## [0.30.1] – 2026-12-21

**Correctif de la synchro** : EcoleDirecte est fermé pendant les vacances scolaires (erreur 70018 à la connexion).
Avant, la synchro s'arrêtait en « échec » (point rouge « Synchro en échec ») et **les missions ajoutées à la main
n'étaient pas planifiées**. Aucun bloc SQL, rien ne change à l'écran.
- **Un jour de vacances, la synchro ne se connecte pas à EcoleDirecte.** Ce n'est plus une erreur : le journal
  affiche « Vacances scolaires : EcoleDirecte n'est pas interrogé », le point reste vert et l'alerte « Synchro trop
  ancienne » ne se déclenche pas. Un jour férié seul ne ferme pas EcoleDirecte : la connexion est tentée comme avant.
- **Les devoirs déjà récupérés sont gardés** : la synchro réutilise la copie de la dernière synchro réussie, puis
  recalcule le planning avec les missions ajoutées à la main, les annulations, les tâches récurrentes et le rythme des vacances.
- **Copie « ed_cache »** (table privée `private_kv`, invisible depuis le site) : enregistrée à chaque synchro réussie.
  La toute première fois (aucune copie), les devoirs sont relus depuis les plannings déjà enregistrés
  (« à rendre », évaluations, cours) ; les missions ajoutées à la main et les tâches récurrentes en sont retirées.
  Limite : un devoir de la rentrée que le planning n'affichait pas encore n'est pas retrouvé (la copie normale, elle, le garde).
- Un jour d'école (hors vacances), une erreur EcoleDirecte reste une erreur, comme avant.
- Nouveau test sans réseau : `tests/simulation_ent_ferme.py`.

## [0.30.0] – 2026-12-18

Refonte UX, **étape 2 : Actions en tuiles**, et correction de l'anomalie **A10** (saisie rapide). Aucun bloc SQL.
Publiée le 18/12 sur le « go » du père, après la préversion.
- **Actions en 3 groupes** : « Ajouter du travail » (Mission), « Encourager » (Message du mentor, Sceau de l'effort,
  Défi d'équipe, Coup de pouce), « Transmettre » (Retour de professeur, Conseil, Idée de loisir). 8 tuiles au lieu de
  10, pictogramme au-dessus du mot, 2 colonnes sur téléphone. « Paramètres » devient un simple lien.
- **Une tuile ouverte prend tout l'écran** : les autres se cachent, « ← Retour » referme. Une seule tuile ouverte à
  la fois (avant, plusieurs formulaires pouvaient rester ouverts l'un sous l'autre).
- **« Mission » et « Saisie rapide » réunies** : une tuile « Mission » à deux onglets, « Une mission » et
  « Coller une liste ». « À faire le… » / « À rendre le… » en deux gros boutons (« à faire » par défaut). Après
  « Ajouter » : « Ajoutée. Inès la fera le samedi 19 décembre ; elle apparaîtra après la prochaine synchronisation. »
  « Voir l'aperçu » devient le bouton principal.
- **Trois nouveaux pictogrammes** dans le style de l'appli : Défi d'équipe et Coup de pouce (qui n'en avaient pas),
  Idée de loisir (un ticket au lieu de la manette de jeu).
- **A10 corrigée** : une ligne qui contenait un horaire (« 19h10-20h10 ») ou une deuxième date dans la consigne
  (« dernier délai dimanche 03/01/2027 ») disparaissait sans prévenir. Seule la date placée avant la consigne compte ;
  l'horaire et la date de la consigne restent dans le texte. Une ligne sans date est montrée dans l'aperçu,
  « Ligne non comprise », avec la façon de la corriger. Passage d'année vérifié (« lundi 04/01 » saisi le 18/12 =
  4 janvier 2027).
- **Boutons secondaires sur téléphone** : ils n'héritent plus de la petite taille de la barre des sections (texte
  minuscule et bord du bas manquant, par exemple « Voir l'aperçu »).
- Visite guidée de l'onglet Actions refaite. Recette : 61 parcours (9 nouveaux : tuiles, A10, passage d'année).

## [0.29.0] – 2026-12-18

Refonte UX, **étape 1 : fondations et petites corrections**. Aucun bloc SQL. Disponible dans `/preview/` seulement.
- **Trois styles de boutons, sans ombre** : Principal (plein, couleur du bandeau de l'écran), Secondaire (contour de la même
  couleur, fond blanc), Discret (lien souligné). 44 px de haut au moins, coins de 8 px. Essai : « Accepter » des idées
  proposées en corail profond avec texte blanc. Le texte est toujours centré, même quand un bouton
  est étiré par son voisin (cause du texte « collé en haut » des boutons gris).
- **« Supprimer »** devient un lien discret, éloigné de « Modifier », avec « Confirmer la suppression » partout
  (la suppression d'une idée proposée n'avait pas de confirmation).
- **Un seul nom pour l'espace des adultes : « Parents »** (menu des profils, titre, bouton « ← Parents », textes,
  visites guidées). Plus de « Parent », « Vue parents » ni « Espace parents ».
- **Bouton « Aide »** : le mot accompagne l'ampoule. Sur téléphone, le rond de l'initiale quitte le menu de profil
  (le nom reste) pour que « Parents » ne soit pas coupé ; sur les très petits écrans, « Aide » ne garde que l'ampoule.
- **Chapitres rangés dans l'ordre** dans la liste du carnet et dans la fiche de lecture préremplie.
- **« ex. »** devant tous les exemples grisés ; quatre exemples trop longs raccourcis, champ « Récompense » du défi
  d'équipe sur toute la largeur.
- **Démo** : professeurs fictifs aux initiales (« M. B. ») ; exemple « ex. M. X. ».
- **`DESIGN.md`** à la racine du dépôt (polices, 5 tailles de texte, espacements, coins, boutons, couleurs) et variables
  CSS `--fs-*`, `--sp-*`, `--r-*` ; `docs/charte-graphique.md` complété. Les anciennes valeurs (une quarantaine de tailles
  de texte) s'alignent écran par écran dans les étapes 2 à 6.

## [0.28.1] – 2026-12-17

Correctif : **des coches se décochaient toutes seules**. La base ne rend que 1 000 lignes par demande ; la table des
coches les ayant dépassées, les plus récentes pouvaient manquer à la relecture. Rien n'était perdu dans la base.
- Les coches (et les missions ajoutées) sont lues par paquets, en entier.
- Une coche faite pendant une relecture en cours n'est plus écrasée par celle-ci.
- La sauvegarde téléchargée contient toutes les lignes (les précédentes pouvaient être incomplètes).
- Aucun bloc SQL, rien ne change à l'écran.

## [0.28.0] – 2026-12-07

Nouveautés (évolutions E6 et E2, amélioration A9 du backlog). **Bloc SQL « v0.28.0 »** (fin de `supabase/schema.sql`) :
deux colonnes facultatives sur la table `ideas` ; le site marche aussi sans.
- **Contre-proposition sur une idée d'un enfant** (Parent → Enfants → « Idées proposées ») : en plus d'Accepter et
  Refuser, **Modifier** ouvre l'idée (titre, précisions, date) avec un petit mot facultatif pour l'enfant ;
  « Valider ma version » la valide telle que modifiée, sans que l'enfant ait à l'accepter. L'enfant voit, dans
  « Mes propositions », la mention « Contre-proposition du mentor », son idée d'origine, la version du mentor et le mot.
  Colonnes `original` (l'idée telle que proposée) et `mentor_note`. Sans le bloc SQL, la version du parent est
  quand même validée, et un message demande d'exécuter le bloc pour que l'enfant voie aussi son idée d'origine et le mot.
- **Alertes « À vérifier » traitées** (Parent → Semaine) : bouton **« Traitée »** sur chaque alerte en cours ; l'alerte
  se range dans l'historique replié, avec « Remettre à vérifier » pour annuler. Le choix est partagé entre les
  appareils (table `checks`, identifiant `alerte|…` calculé sur le titre et le texte de l'alerte, sans bloc SQL) :
  la même alerte reste traitée aux synchros suivantes, une alerte dont le contenu change réapparaît.
  « Synchro trop ancienne » n'a pas de bouton : elle disparaît seule à la synchro réussie suivante.
- **Le chemin du jour** : les noms de mission cliquables passent de 25 px à 45 px de haut (zone à toucher ≥ 44 px),
  sans changer l'aspect de la carte.
- Visites guidées « Vue parents » et « Enfants » mises à jour.
- Démo : une idée de Léo déjà validée avec contre-proposition. Recette : 52 parcours (7 nouveaux) ; les scripts
  `tests/recette_*.py` acceptent l'adresse à tester (ex. la préversion) en argument.

## [0.27.2] – 2026-12-07

Correctif de la recette et de la démo, sans bloc SQL et sans changement visible pour la famille.
- **Recette des parcours : 2 vérifications fragiles corrigées** (45 parcours sur 45).
  « Cocher un rond fait bouger le compteur » visait le 2ᵉ élément cliquable de la carte « Le chemin du jour » : quand
  « Relire les leçons » et ses pastilles de matières venaient avant, le test cliquait une pastille. Il vise désormais
  le premier vrai rond pas encore coché.
  « Missions ajoutées : date « à faire » et doublon signalé » dépendait des dates fixes de `site/demo.json` : une fois
  passées, les missions d'exemple quittaient « À venir ». Le test date maintenant ces missions par rapport au jour du
  test (demain, et le doublon d'exemple après-demain), sans modifier le site.
- **Démo : missions ajoutées datées par rapport au jour de génération** (`scripts/demo_data.py`) : la mission
  d'exemple de Sarah tombe le lendemain, celle de Léo et son doublon le surlendemain, au lieu de dates calculées depuis
  le lundi de la semaine, déjà passées en fin de semaine. Démo régénérée : elle couvre la semaine du 7 décembre.
- **Documentation** : `docs/exploitation.md` décrit la mise en ligne en deux étapes de GitHub Pages (préparation, puis
  mise en ligne), comment la vérifier avec `gh run list` et que faire si une étape échoue.

## [0.27.1] – 2026-12-06

Correctif de sécurité, sans bloc SQL.
- **La bibliothèque Supabase est vérifiée par son empreinte** : la balise qui la charge depuis jsDelivr porte
  `integrity` (empreinte SHA-384 de la version 2.45.4), `crossorigin="anonymous"` et `referrerpolicy="no-referrer"`.
  Si le fichier reçu était modifié (CDN piraté), le navigateur refuserait de l'exécuter au lieu de lui donner accès
  aux données de la famille. À chaque changement de version de Supabase, l'empreinte doit être recalculée.
- L'adresse du script reçoit `?sri=1` (même fichier, vérifié octet par octet) : la copie déjà gardée par le mode
  hors ligne sur les appareils, sans CORS, n'est ainsi jamais réutilisée, ce qui aurait bloqué l'appli sur
  « Chargement… » à la première ouverture.
- `sw.js` : une copie « opaque » n'est plus servie à une demande qui exige CORS (sans effet sur le site principal).

## [0.27.0] – 2026-12-05

Nouveauté (évolution E5 du backlog), sans bloc SQL.
- **Fiche du carnet de lecture** : dans Livres, le bouton « Lire mon carnet » affiche tout le carnet d'un livre comme
  une fiche à relire, sans boutons de saisie. En-tête : titre du livre, auteur, « Fiche rédigée par [prénom] ».
  Les résumés de chapitres sont rangés par numéro de chapitre et les passages clés par numéro de page, même s'ils ont
  été notés dans le désordre (un élément sans numéro, comme « Prologue », garde sa place dans l'ordre de saisie).
  « Modifier » rouvre le carnet. Une fois le livre fini, le bouton « Mon carnet » reste à côté de « Ma fiche de lecture ».
- **Imprimer, enregistrer en PDF ou en Word**, un livre à la fois. Impression sur fond blanc, sans menus ni boutons,
  avec marges ; le PDF passe par la fenêtre d'impression du navigateur (« Enregistrer au format PDF ») ; le fichier
  Word (« Carnet - [titre] - [prénom].doc ») est fabriqué par le site, sans bibliothèque ajoutée, et s'ouvre dans Word
  ou LibreOffice.
- Visite guidée « Livres » : une étape de plus. Recette : nouveau script `tests/recette_carnet.py` (24 vérifications,
  téléphone et ordinateur). Démo : chapitres et passages du carnet d'exemple saisis dans le désordre.

## [0.26.2] – 2026-12-03

Correctif, sans bloc SQL.
- **Saisie rapide : la matière « M. X. - Français » est gardée entière.** La matière est désormais tout ce qui précède
  le premier « : » (initiales et tiret compris) ; la consigne garde ses propres « : » (« Recopier le verbe n°24 : acheter »).
  Un exemple complet s'affiche en filigrane dans la zone de saisie. Le format « devoirs de M. X.; Français : … » reste accepté.
- **Lignes « M. » dans « Pour demain »** : le planificateur coupait le texte à la première phrase et prenait le point de
  « M. » pour une fin de phrase. Il ne coupe plus après une initiale ni une abréviation (« M. », « Mme », « p. », « ex. »).
  Agit à la synchro suivante. Rien d'autre ne change dans le planning (vérifié sur 60 jours simulés).
- **« En double ? »** ne signale plus que deux missions du même enfant, de même matière, de même consigne et du même
  jour « à faire ». Une lecture répétée chaque jour, ou la même mission donnée à deux enfants, n'est plus signalée.
- **Missions ajoutées à la main** : la liste « À venir » ne remonte plus toute seule quand l'écran se met à jour
  (par exemple quand un enfant coche une mission sur un autre appareil). Même chose pour la liste des conseils.
- Recette : 4 parcours de plus (45). Démo régénérée (les deux missions en double d'exemple tombent le même jour).

## [0.26.1] – 2026-12-02

Correctif et petit ajout, sans bloc SQL.
- **Bandeau « Journée bouclée » lisible dans toutes les couleurs** : avec Éclair, la phrase « Une journée de plus pour
  tenir ta semaine. » était écrite en noir sur fond noir. Le titre et la phrase prennent maintenant la couleur de texte
  adaptée à la couleur du héros (jaune clair sur fond sombre, bleu nuit sur fond clair), de 5,4:1 à 14,2:1.
  Même correction pour les liens et le jour en cours de « Ma semaine », trop pâles en Éclair (jaune sur blanc).
- **Recette** : le test de contraste vérifie désormais les écrans des enfants dans les 9 couleurs de héros, toutes
  missions cochées (la démo n'en utilisait que 3, ce qui avait laissé passer le défaut).
- **Horaires des vacances** : les jours de vacances scolaires, lever à 9h30 et coucher à 23h30 (« Écrans coupés » à
  22h45). La veille de la rentrée, le coucher habituel revient ; un jour férié isolé ne change rien. Réglable dans
  Paramètres → « Vacances et activités » → « Horaires pendant les vacances ». Agit à la synchro suivante.
  Hors vacances, le planning est strictement identique (vérifié sur 12 semaines).
- Démo régénérée (la semaine de vacances d'exemple suit les nouveaux horaires).

## [0.26.0] – 2026-12-01

Étape 5 de la feuille de route : alerte « synchro trop ancienne ».
- **Vue parents → Semaine → « À vérifier »** : si aucune synchro n'a réussi depuis plus de 24 h, l'alerte
  « Synchro trop ancienne » s'affiche en premier, avec le jour et l'heure de la dernière synchro réussie
  (« dimanche 29/11 à 18h00, il y a 30 h ») et le geste à faire : vérifier que le PC de la maison est allumé,
  puis double-cliquer sur « Synchro planning ». Elle compte dans le chiffre de l'onglet Semaine.
- Elle disparaît d'elle-même dès la synchro réussie suivante (au rechargement du site), ne va jamais dans
  l'historique, n'apparaît pas hors ligne et reste invisible pour les enfants.
- Démo : `?demo&synchro-ancienne` simule une synchro vieille de 30 h. Recette : 3 parcours de plus (41).
- Pas de bloc SQL (le journal `sync_log` existait déjà). Rien ne change dans la synchro du PC.

## [0.25.0] – 2026-11-30

Étape 4 de la feuille de route, publiée directement sur le site principal (validée par le père sur captures) : vacances scolaires et jours fériés dans la synchro du PC.
- **Calendrier** : la synchro lit les vacances scolaires sur le site officiel de l'Éducation nationale (zone C par
  défaut) et calcule les jours fériés sans internet. Si le site officiel ne répond pas, la dernière copie enregistrée sert.
- **Correction** : pendant les vacances, quand EcoleDirecte ne donne aucun cours, le planificateur pouvait reprendre
  l'horaire de secours et prévoir une journée d'école. Un jour de vacances ou férié est désormais une journée libre,
  même si EcoleDirecte y affiche des cours ; des devoirs peuvent y être placés, comme un week-end.
- **Vacances nommées** : « Vacances de Noël », « Jour férié · Armistice » dans la semaine et la journée, avec
  « Rentrée lundi 4 janvier · dans 6 jours ».
- **Activités** : retirées pendant les vacances et les jours fériés, sauf celles cochées dans Paramètres →
  « Vacances et activités » (nouvelle rubrique, avec la zone et les dates des prochaines vacances).
- **Rappel de rythme** : mission « Garder le rythme (20 min) » le matin, du lundi au vendredi des vacances
  (jamais un jour férié ; les 14 derniers jours seulement pendant l'été).
- **Veille de la rentrée** : relecture des leçons de la rentrée et « Préparer le sac de la rentrée », avec la météo.
- **Grades** : une semaine de vacances (au moins 3 jours sans cours en semaine) ne compte pas, ni tenue ni manquée ;
  « Vacances : ne compte pas pour le grade » s'affiche à la place de « 80 % pour la tenir ».
- Démo : la semaine précédente devient des vacances d'exemple. Simulation : `tests/simulation_vacances.py`.
- Pas de bloc SQL (copie du calendrier rangée dans `private_kv`). Hors vacances, le planning est strictement identique.

## [0.24.0] – 2026-11-30

Étape 3 de la feuille de route, publiée directement sur le site principal (validée par le père sur captures).
- **Météo du lendemain** sous « Préparer le sac de demain » : une pastille avec le pictogramme du temps, les
  températures du matin et de l'après-midi et, s'il y a lieu, le risque de pluie (source Open-Meteo, en petit).
  Réglage dans Paramètres → « Météo du lendemain » (centre du département ; les coordonnées restent dans les
  réglages de la famille, jamais dans le dépôt). En démo : un exemple fixe.
- **Saisie rapide des missions** : une ligne comme « Faire la question de Corpus : 1ère partie » n'est plus lue
  comme une matière « Faire la question de Corpus » (une matière fait 1 à 3 mots et ne commence pas par un verbe).
  Quand aucun prénom n'est trouvé, le message le dit clairement et rappelle la liste « Enfant si aucun prénom
  n'est écrit » (un nom de professeur ne compte pas comme un prénom).
  Le format « une mission par ligne » est aussi compris : `* mardi 01/12; devoirs de M. X.; Anglais : consigne`
  (le jour de la semaine et « devoirs de … » ne deviennent plus des missions, la matière est gardée), ainsi que le
  prénom écrit dans une ligne d'en-tête « liste des devoirs pour <prénom> du … au … ». « Lire … et faire un
  résumé » est classé en devoir écrit.
- Pas de bloc SQL (le réglage est rangé dans les réglages de la famille) ; pas de changement du planificateur.

## [0.23.0] – 2026-11-30

Validée par le père et publiée sur le site principal. Étape 2 de la refonte « L'Académie ».
- **Insignes gravés** : le bouclier de grade perd ses chevrons ; le kanji du grade y est gravé en grand
  (新 Recrue, 学 Apprenti, 志 Aspirant, 確 Confirmé, 精 Élite, 師 Maître), sur une texture fine. Kanji **sombre** sur un
  bouclier clair, **clair** sur un bouclier foncé (choix automatique selon la clarté de la couleur). Progression :
  double filet dès Apprenti, lignes de vitesse dès Aspirant, 1, 2 puis 3 étoiles dorées à Confirmé, Élite, Maître
  (bordure dorée). Partout : accueil, carte d'élève, Mon parcours, Vue parents.
- **Vue parents** : « Bureau du mentor » ; « épreuves à 7 jours », « sceaux » ; nouvelle action **Coup de pouce**
  (fait monter un enfant au grade suivant, avec confirmation ; « Annuler le dernier coup de pouce ») ; nouvelle action
  **Défi d'équipe** (lancer, modifier) et liste « Défis d'équipe » dans l'onglet Enfants (Modifier, Supprimer avec
  confirmation). L'encadré « À vérifier » reste en tête de l'onglet Semaine.
- **Ma semaine** : choix « Planning » ou « Horaires » (l'emploi du temps n'est plus une section à part ; l'ancienne
  adresse `/edt` ouvre les horaires) ; « Épreuves à venir » avec compte à rebours (J-4, J-1…), les passées repliées.
- **Équipe** (nouvelle section, à la place de « Horaires » dans la barre du téléphone) : le défi en cours, la
  récompense, une jauge commune, chaque élève coche « J'ai fait ma part » ; défi réussi = sceau 絆 pour l'équipe.
- Démo régénérée (`scripts/demo_data.py`) : semaine précédente, en cours et suivante, missions x1 à x3, un défi
  d'équipe.
- Recette : 8 parcours de plus ; le test de contraste ignore le texte décoratif masqué aux lecteurs d'écran
  (`aria-hidden`), comme le kanji en filigrane (le nom du grade reste toujours écrit).
- **Bloc SQL « v0.23.0 »** (table `challenges`) à exécuter dans Supabase. Sans lui, le site fonctionne ; seuls les
  défis d'équipe sont indisponibles (message clair côté parents).

## [0.22.5] – 2026-11-30

Correction de la 0.22.4, publiée directement.
- Une ancienne mission ajoutée à la main restait affichée dans la journée de l'enfant quand une mission **du même
  texte**, datée d'un autre jour (par exemple celle de la semaine précédente), existait encore : le site la prenait
  pour la mission d'origine. Désormais, un bloc d'aujourd'hui ou d'un jour à venir n'est gardé que si une mission
  existe pour **ce jour-là** (pour une évaluation : une épreuve qui n'est pas encore passée). Les jours passés ne
  changent pas (historique et semaines tenues).
- Pas de nouveau bloc SQL ; pas de changement du planificateur.

## [0.22.4] – 2026-11-30

Correction demandée par le père, publiée directement.
- **Missions ajoutées à la main** (Vue parents → Enfants) :
  - la date affichée est le jour où **faire** la mission (comme dans le formulaire), et non plus le jour de rendu, qui
    la décalait d'un jour et poussait à la ressaisir ; pour une évaluation : le jour de l'épreuve ;
  - la liste montre aussi les missions **passées** (repliées) et se filtre par enfant : une ancienne mission encore
    visible chez un enfant se retrouve et se supprime ;
  - **Modifier** sur place (enfant, jour, matière, consigne, type) ; **Supprimer** demande une confirmation ;
  - « **En double ?** » quand la même consigne revient pour le même enfant à moins de 3 jours d'écart ;
  - le bouton « Tout décaler d'un jour » est retiré (remplacé par « Modifier », mission par mission).
- **Effet immédiat** : une mission supprimée, déplacée ou modifiée disparaît tout de suite de la journée de l'enfant ;
  la nouvelle version s'affiche dans « Ajouté par les parents » jusqu'à la synchro suivante, qui la place dans le planning.
- Planificateur : chaque bloc venu d'une mission ajoutée garde l'identifiant et la date de sa mission (`xid`, `xdue`),
  pour ce masquage exact. Effet à la synchro suivante ; d'ici là, le site reconnaît les anciens blocs par leur texte.
- « Ajouter une mission » : une évaluation est datée du jour de l'épreuve, même avec « le jour où le faire ».
- Démo : trois missions ajoutées (dont un doublon). Scripts `tests/` : 4 parcours de plus (modifier, supprimer).
- Pas de nouveau bloc SQL.

## [0.22.3] – 2026-11-28

Petit changement demandé par le père, publié directement.
- **Menu des profils** (téléphone et petits écrans) : « Vue parents » devient « Parent », dans la liste et sur le bouton
  du menu quand on est dans l'espace parents. Le reste de l'appli (titres, visites guidées, bouton « Parents » du
  bandeau sur ordinateur) ne change pas.
- Scripts `tests/` : deux parcours ne dépendent plus du jour de la semaine (week-end).
- Pas de nouveau bloc SQL.

## [0.22.2] – 2026-11-27

Corrections publiées directement.
- **Alertes du planning réservées aux parents** : « À vérifier : … » (devoir découvert trop tard, journée trop chargée,
  devoirs identiques…) ne s'affiche plus dans l'écran Conseils, que les enfants ouvrent sans code parent. Les alertes
  sont maintenant en tête de Vue parents → Semaine, dans un encadré « À vérifier » bien visible, avec un chiffre sur
  l'onglet Semaine.
- **Alertes passées rangées** : une alerte dont la date est passée va dans « Historique » (replié) ; celles sans date
  y vont à la fin de leur semaine. Seules les 3 dernières semaines sont gardées.
- **Page de l'enfant sur la date du jour** : la journée choisie n'était jamais remise à zéro. Une appli restée ouverte
  depuis la veille, ou un jour choisi la veille, rouvrait donc sur ce jour-là. Maintenant : un jour choisi ne vaut que
  pour la journée en cours ; l'appli se recharge seule au changement de date (en arrière-plan ou au retour) ; toucher sa
  carte sur l'accueil ouvre toujours la page sur aujourd'hui.
- Visite guidée de la Vue parents : nouvelle étape « À vérifier ». Scripts `tests/` : 2 parcours de plus ; le test
  « mission ajoutée » ne dépend plus du jour de la semaine.
- Pas de nouveau bloc SQL ; pas de changement du planificateur.

## [0.22.1] – 2026-11-27

Correction côté parents, publiée directement.
- **Modifier ou supprimer un sceau ou un message du mentor** : nouvelle rubrique « Sceaux et messages du mentor » dans
  Vue parents → Enfants (3 plus récents, puis « Voir les autres »). « Modifier » ouvre le formulaire prérempli dans
  l'onglet Actions ; « Supprimer » demande une confirmation.
- Onglet Actions : « Sceau de l'effort » (au lieu de « Tampon ») et « Message du mentor » (au lieu de « Mot du sensei »),
  formulaires renommés ; « tampon » devient « sceau » dans le bilan et dans l'écran mission.
- **Texte perdu en cours de saisie** : un message de confirmation (« Tampon donné… ») qui disparaissait au bout de
  6 secondes redessinait toute la page, et pouvait effacer un formulaire en train d'être rempli. Il disparaît
  maintenant sans toucher au formulaire.
- Scripts `tests/` : 4 parcours de plus (modifier et supprimer un sceau, un message).
- Pas de nouveau bloc SQL.

## [0.22.0] – 2026-11-27

Validée par les parents et publiée sur le site principal. Refonte de l'interface, direction A « L'Académie, plus
assumée » choisie le 26/11 : premiers écrans, Aujourd'hui et Mon parcours.
- **Grades** au lieu du niveau chiffré, des badges et de la flamme : Recrue, Apprenti (3 semaines tenues), Aspirant (7),
  Confirmé (12), Élite (18), Maître (25). Une semaine est tenue avec au moins 80 % des missions faites ; on ne perd
  jamais un grade. Insigne à chevrons (étoile pour Maître) sur l'accueil, la carte d'élève et le parcours.
- **Coup de pouce du mentor** : semaines accordées par un parent (`grade_bonus` dans les réglages de la famille, pas
  de bloc SQL). Le bouton côté parents viendra avec la maquette de la Vue parents.
- **Aujourd'hui** : grade et promotion sur la carte d'élève, « Ma semaine : x % (80 % pour la tenir) », message du
  mentor ciblé (« Pour toi » ou « Pour toute la promotion », affiché 4 jours puis rangé dans le parcours), « Épreuve »
  à la place d'« Évaluation », conseil du jour (rappel de rythme pendant les vacances), « Journée bouclée ».
- **Mon parcours** (remplace Tampons, anciennes adresses redirigées) : carte d'élève (kanji 道, le chemin, en
  décoration), parcours de l'année, objectifs, ce que pensent mes professeurs, messages du mentor, sceaux (kanji 努, l'effort), promotions, règles.
- Pictogramme « Parcours » (chemin et drapeau) ; Paramètres toujours en dernier dans le menu des profils ;
  visites guidées mises à jour ; légende des jours replacée sous la bande des jours sur téléphone.
- Pas encore refaits : Semaine et Vue parents, qui gardent « évaluation », « tampon » et « mot du sensei » ; l'onglet
  Équipe (défi d'équipe) et le bouton « coup de pouce » viendront ensuite.
- Scripts `tests/` : section « parcours » au lieu de « tampons ».
- Pas de nouveau bloc SQL.

## [0.21.2] – 2026-11-26

Recette complète avant la 1.0 (tous les écrans, 4 largeurs d'écran, contrastes, clavier, 20 parcours, planning simulé
sur 4 semaines). Corrections publiées directement.
- **Bibliothèque : « Retirer » un livre ne faisait rien** depuis la 0.18.0 (le bouton ne transmettait pas le livre à
  retirer). Corrigé.
- **Petit téléphone (360 px)** : dans Paramètres, le bandeau du haut dépassait de l'écran. Il tient maintenant sur
  une ligne (bouton de profil plus compact en dessous de 380 px).
- **Contrastes** : chiffre du bouclier un peu plus foncé sur les accents corail (Lagon, Graphite : 4,3 → 5,4:1) ;
  pastille « Encore N missions » sur fond assombri au lieu d'éclairci (Sakura, Jade, Brasier, Émeraude passaient
  sous 4,5:1, désormais 6,8:1 minimum).
- **Zones à toucher d'au moins 44 px** : titres des missions du chemin du jour (zone agrandie sans changer
  l'affichage), cases à cocher hors étiquette, « Retirer », « Abandonner ce livre », « Noter la difficulté ».
- Scripts de recette automatique ajoutés dans `tests/` (mode démo).
- Vérifié sans changement : aucune erreur JavaScript, aucun contour clavier manquant, aucun travail placé après
  21h30, après le coucher ou après un sport du soir (28 simulations de synchro, 1 860 blocs de travail).
- Pas de nouveau bloc SQL.

## [0.21.1] – 2026-11-26

Correction de présentation, publiée directement.
- **Onglet Actions** : tuiles toutes de la même taille. Avant, « Retour de professeur », « Conseil » et « Saisie rapide »
  prenaient toute la largeur parce que leur formulaire est grand ; les autres étaient petites.
- Grille régulière : 4 colonnes sur ordinateur, 2 sur tablette, 1 sur téléphone. Chaque tuile a un pictogramme, un
  nom court et une phrase d'explication.
- Ordre par usage : Mission, Saisie rapide, Mot du sensei, Tampon, Retour de professeur, Conseil, Idée de loisir,
  puis une tuile « Paramètres » qui complète la grille.
- Pas de nouveau bloc SQL.

## [0.21.0] – 2026-11-25

Validée par les parents et publiée sur le site principal. Suite de « Revoir la présentation finale » : moins de défilement sur téléphone.
- **Vue parents en 4 onglets** : Semaine (bureau du sensei, cartes des enfants, avancement, points difficiles,
  méthodes), Enfants (idées proposées en premier, bibliothèque, missions ajoutées à la main), Retours et conseils,
  Actions. Un chiffre rouge sur « Enfants » et une alerte dans « Semaine » signalent les idées à valider.
  Longueur sur téléphone : 6,4 écrans avant, 1,2 à 2,7 écrans par onglet après.
- **Retours des professeurs** : les 3 plus récents par enfant, « Voir les autres retours » déplie la suite.
  « Modifier » et « En faire un conseil » ouvrent directement le formulaire dans l'onglet Actions.
- **Conseils pour vous** sous Points difficiles, Méthodes et Retours : titre seul, « Lire le conseil » pour le texte.
- **Actions** : grandes lignes faciles à toucher ; le formulaire ouvert passe en haut.
- **Conseils** (onglet) : titre et source seulement, on touche un conseil pour le lire (4 écrans → 2,5).
- **Paramètres** : rubriques repliées (2,6 écrans → 1).
- Bandeau du haut sur une seule ligne sur téléphone dans Paramètres et Conseils.
- Visites guidées mises à jour (nouvelle étape « Quatre onglets », une visite par onglet).
- Pas de nouveau bloc SQL.

## [0.20.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Visites guidées** : sur chaque écran (accueil, Aujourd'hui, Ma semaine, Emploi du temps, Bibliothèque, Tampons,
  Conseils, Vue parents, Bilan, Paramètres), une courte visite met en lumière 2 à 7 éléments, un par un, avec une
  phrase d'explication (« Suivant », « Précédent », « Passer », Échap pour fermer, flèches du clavier).
- Elle se lance toute seule à la première ouverture de l'écran sur l'appareil, puis se relance avec le bouton
  **ampoule** du bandeau.
- Textes au tutoiement pour les enfants, au vouvoiement pour les parents. Animations réduites si l'appareil le demande.
- Pas de nouveau bloc SQL.

## [0.19.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Bandeau des pages enfants** : les avatars, Parents, Conseils et la roue dentée laissent place à un seul bouton de
  profil (« L Léo ▾ ») qui ouvre le menu (autres enfants, Vue parents, Conseils, Paramètres). Les sections gardent
  leur pictogramme et leur nom ; sur un écran moyen (petit portable, tablette), seule la section ouverte garde son
  nom, les autres montrent leur pictogramme (nom en bulle au survol).
- **Vue parents** :
  - espace entre « Avancement », « Points difficiles » et « Méthodes de travail » ;
  - « Conseils pour les parents » avant « Conseils de la famille » ;
  - « Conseils de la famille » : nombre de conseils affiché, liste avec ascenseur (3 ou 4 visibles) ;
  - « Actions » : petits boutons sur une ligne (Retour de professeur, Conseil, Tampon, Mot du sensei, Mission,
    Saisie rapide, Idée) ; le formulaire ouvert s'affiche en dessous, sur toute la largeur ;
  - bouton « Bilan de la semaine » sans soulignement ;
  - pictogrammes sur chaque bouton d'action et sur les titres des cartes (Avancement, Points difficiles, Méthodes,
    Missions ajoutées, Idées proposées, Retours des professeurs, Conseils pour les parents, Conseils de la famille) ;
    8 nouveaux pictogrammes dans le style de l'Académie (ampoule, bulle, tampon, parchemin, liste, méthode,
    montagne, graphique).
- Pas de nouveau bloc SQL.

## [0.18.0] – 2026-11-25

Validée par les parents et publiée sur le site principal. **Nouveau bloc SQL « v0.18.0 »** (table `reading`) à exécuter dans Supabase.
- **Carnet de lecture** (Bibliothèque de l'enfant → « Je commence un livre ») : pendant la lecture, l'enfant note
  l'époque, qui raconte, les personnages, les lieux, le résumé de chaque chapitre et les passages clés.
  Un conseil de lecture s'affiche dans le carnet.
- **Fiche de lecture guidée** : « J'ai fini ce livre » range le livre dans la bibliothèque et ouvre une fiche en
  5 parties (carte d'identité, histoire et narration, personnage principal, lieux et époque, avis avec trois raisons),
  pré-remplie à partir du carnet. Enregistrable en plusieurs fois ; vue propre et bouton « Imprimer ».
- Liste des livres : bouton « Ma fiche de lecture · 3/5 ».
- Vue parents, Bibliothèque des enfants : livres en cours et avancement du carnet et de la fiche.
- « J'ai fini un livre (sans carnet) » reste possible.

## [0.17.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Copie hors ligne** : l'appli s'ouvre sans réseau (métro, car, wifi coupé) avec les données de la dernière
  ouverture. Un bandeau indique l'heure de ces données. Les coches faites hors ligne sont gardées sur l'appareil
  et envoyées au retour du réseau ; les autres changements attendent le réseau.
  (Nouveau fichier `site/sw.js` : copie des pages, des scripts et des icônes ; les données ne passent jamais par là.)
- **Sauvegarde** (Paramètres) : bouton « Télécharger une sauvegarde » : un seul fichier JSON avec toutes les données
  (réglages, semaines, coches, missions ajoutées, idées, tampons, mot du sensei, livres, annulations, retours des
  professeurs, conseils). « Restaurer ou importer » relit ce fichier (ajoute ou remplace, ne supprime rien).
- **Bande des 7 jours** : les pastilles ne reposent plus sur la couleur seule (rond vide = rien de coché, demi-rond =
  commencé, rond plein = tout fait), avec une légende ; lecteur d'écran : « tout fait », « 2 sur 5 faits »…
- **Fenêtre « mission en cours »** : la touche Tab reste dans la fenêtre ; Échap la ferme et rend la main à la mission.
- Pas de nouveau bloc SQL.

## [0.16.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Emploi du temps de la semaine** : nouvelle section des pages enfants (« Emploi du temps » sur ordinateur,
  « Horaires » dans la barre du bas du téléphone). Une grille du lundi au dimanche réunit :
  - les cours du collège ou du lycée (EcoleDirecte), cours consécutifs de la même matière regroupés, cours annulés barrés ;
  - les cours et le soutien (anglais, cours du soir, arabe…) et le sport, lus dans les activités des réglages de la famille.
- Trois couleurs (École, Cours et soutien, Sport), légende, total d'heures de la semaine, évaluations signalées
  sous le jour, aujourd'hui mis en avant. Semaine dernière, cette semaine, semaine prochaine.
- Téléphone : la grille défile de gauche à droite, les heures restent visibles et l'écran s'ouvre sur aujourd'hui.
- Pas de nouveau bloc SQL.

## [0.15.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Bilan de la semaine** (Vue parents → « Bilan de la semaine », adresse `#parents/bilan`, protégé par le code parent) :
  - en haut : pourcentage de missions faites, tampons et livres finis de la famille ;
  - une carte par enfant : missions faites par catégorie (devoirs et leçons, révisions, lecture, maison),
    « À en parler ensemble » (3 ou 4 points proposés : féliciter, ce qui a coincé, mission difficile à reprendre,
    méthode à changer, évaluations de la semaine prochaine, objectif à faire le point) ;
  - « Le détail » replié : missions pas cochées, notées difficiles, méthodes, tampons, livres, objectifs,
    évaluations et nombre de missions de la semaine prochaine ;
  - « Préparer la semaine » : 5 gestes à cocher en famille (synchro, évaluations, idées à valider, objectif, sacs).
- En cours de semaine, le bilan compte jusqu'à la veille ; le dimanche, toute la semaine.
- Choix de la semaine (dernière, cette semaine, prochaine) et bouton « Imprimer ».
- Vue parents : bandeau d'accès au bilan, mis en avant le samedi et le dimanche.
- Pas de nouveau bloc SQL (les gestes cochés sont enregistrés comme des coches).

## [0.14.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Code parent** : la Vue parents et les Paramètres peuvent être protégés par un code de 4 à 8 chiffres.
  Les enfants gardent l'accès à leur page, à l'accueil et aux Conseils.
- Créer, changer ou retirer le code : Paramètres → « Code parent ». Rappel dans la Vue parents tant qu'aucun code
  n'est créé.
- Écran « Espace parents » : saisie du code, case « Rester déverrouillé sur cet appareil » (téléphone des parents),
  pause de 30 secondes après 5 codes faux, aide « Code oublié ? ».
- Bouton « Verrouiller l'espace parents » en haut de la Vue parents.
- Seule une empreinte du code est enregistrée (clé `parent_lock` de la table `settings`). Pas de nouveau bloc SQL.

## [0.13.0] – 2026-11-25

Validée par les parents et publiée sur le site principal.
- **Conseils pour les parents** (Vue parents, jamais affichés aux enfants) : une rubrique avec le conseil de la semaine
  et la liste complète (11 conseils reformulés d'après des livres de méthode).
- **Au bon moment** : un conseil pour les parents sous « Points difficiles », « Méthodes de travail » et
  « Retours des professeurs ».
- **Vos propres conseils pour les parents** : dans « + Ajouter un conseil », « Pour : Les parents », puis l'endroit
  où l'afficher. Ces conseils n'apparaissent ni dans l'onglet Conseils ni dans les missions des enfants.
- Pas de nouveau bloc SQL.

## [0.12.0] – 2026-11-24

Validée par les parents et publiée sur le site principal.
- **Conseils enrichis** : l'onglet Conseils devient une bibliothèque de méthodes, filtrable (Organisation, Devoirs,
  Révisions, Leçons, Lecture). Conseils de l'Académie par défaut (14, dont 6 nouveaux sur la façon d'apprendre et de lire)
  + **conseils de la famille** : conseils des professeurs et fiches de livres de méthode, rédigés avec ses mots.
- **Au bon moment** : l'écran « mission en cours » affiche un conseil adapté (révision, leçon, lecture, devoir) ;
  « Conseil de la semaine » sur l'accueil.
- Vue parents : « Conseils de la famille » (Modifier / Supprimer), formulaire « Ajouter un conseil » (source, professeur
  ou livre, matière, moments, enfant concerné), et bouton « En faire un conseil » sur un retour de professeur.
- Base : nouvelle table `tips` (bloc SQL « v0.12.0 »).

## [0.11.0] – 24 novembre 2026

Validée le 24/11 et publiée.
- **Idées proposées par les enfants** : bouton « Proposer une idée » dans « Idées pour toi » (Ma semaine) ; l'idée arrive
  chez les parents dans « À valider » avec **Accepter** (date facultative) ou **Refuser** ; l'enfant voit l'état
  (en attente, acceptée, pas cette fois). Une idée n'apparaît dans le planning qu'une fois acceptée.
- **« Comment as-tu travaillé ? »** : après une révision ou une leçon (et sa note de difficulté), l'enfant coche ses méthodes
  (relu le cours, fiche, exercices, interrogation, cartes mémoire, expliqué à quelqu'un, schéma) et le temps passé ;
  modifiable ensuite. Dans l'écran « mission en cours », la question vient juste après « C'est fait ».
- **Coup de pouce** : si les dernières révisions se limitent à « relu le cours », l'écran de révision propose une méthode
  plus efficace.
- Vue parents : « Méthodes de travail de la semaine » par enfant (après les points difficiles).
- Base : colonnes `ideas.status`, `ideas.proposed_by`, `checks.method`, `checks.minutes` (bloc SQL « v0.11.0 »).

## [0.10.1] – 24 novembre 2026

- Vue parents réordonnée : 1. Avancement de la semaine · 2. Points difficiles · 3. Bibliothèque, missions ajoutées à la main
  et idées proposées · 4. Retours des professeurs · puis les actions (formulaires repliés).

## [0.10.0] – 24 novembre 2026

Validée le 24/11 et publiée.
- **Retours des professeurs** (Vue parents) : ajouter, **modifier** et supprimer un retour (enfant, date, source, matière,
  professeur, type, message d'origine privé) avec une **version pour l'enfant** en trois parties
  (ce que le professeur apprécie, ce qu'il attend, ce qui peut changer) et un **objectif** facultatif.
- Case « Montrer à l'enfant » : sans elle, le retour reste privé aux parents.
- Côté enfant (section Tampons) : « Ce que pensent mes professeurs » et « Mes objectifs » ; l'objectif en cours apparaît
  aussi dans la journée, avec un bouton « Cette semaine, je l'ai tenu » que les parents voient.
- Base : nouvelle table `teacher_notes` (bloc SQL « v0.10.0 » de schema.sql).

## [0.9.4] – 24 novembre 2026

- Journée de l'enfant : encadré « Ajouté par les parents » listant les missions saisies pour ce jour-là
  qui ne sont pas encore placées (elles le seront à la prochaine synchronisation).
- Saisie rapide : « Devoirs M. X : » donne la matière « M. X » ; « vocabulaire », « sourate », « réciter »
  sont reconnus comme « à apprendre » (et plus comme une lecture).

## [0.9.3] – 24 novembre 2026

- Vue parents : le bouton « Dates « à faire » ? Tout décaler d'un jour » ne déborde plus de son encadré.
- Vue parents, Bibliothèque des enfants : « Voir les livres » déplie la liste des livres lus (titre, auteur, pages, date)
  au lieu d'ouvrir la journée de l'enfant ; lien vers sa bibliothèque.

## [0.9.2] – 24 novembre 2026

- Missions ajoutées à la main : placées **exactement le jour saisi** (« jour où le faire »), jamais un jour plus tôt,
  même si la soirée est chargée ; détail « À faire aujourd'hui (ajouté par les parents) » au lieu de « Pour mercredi 25 ».
- Pas de récitation automatique le lendemain matin pour une leçon ajoutée à la main.

## [0.9.1] – 24 novembre 2026

Corrections du planificateur (synchro) :
- Plus de révision ni de devoir placé **après les cours le jour même de l'échéance** (c'était trop tard) ;
  la révision du matin même est conservée. Un devoir découvert trop tard est signalé aux parents.
- Plus de **doublons** : une séance déjà prévue un jour passé (ou la semaine précédente) n'est plus
  reprogrammée sur les jours restants à chaque synchro.
- Une évaluation saisie à la main pour la même matière et la même date qu'une évaluation d'EcoleDirecte
  est ignorée, avec une remarque aux parents (onglet Conseils).

## [0.9.0] – 23 novembre 2026

Validée le 23/11 et publiée.
- Difficulté ressentie : quand un enfant coche un devoir, une leçon, une révision ou une lecture, il note
  de 1 (très facile) à 5 (très difficile), ou passe. La note s'affiche dans une pastille colorée sur le rond coché,
  et se modifie d'un toucher (« Difficulté 4/5 · modifier »).
- Écran « mission en cours » : « C'est fait ! C'était comment ? » avec les 5 notes, ou « C'est fait (sans noter) ».
- Vue parents : « Points difficiles de la semaine » (missions notées 4 ou 5) et rappel sur la carte de chaque enfant.
- Base : nouvelle colonne `checks.difficulty` (bloc SQL « v0.9.0 » de schema.sql).

## [0.8.2] – 23 novembre 2026

- Téléphone : la case du jour (bande des 7 jours) n'est plus décalée ni plus haute que les autres.
- Couleur Éclair (et toute couleur à accent sombre) : chiffre du niveau en jaune clair dans le bouclier noir.

## [0.8.1] – 23 novembre 2026

- « ACADÉMIE KIZUNA » toujours affiché en entier sur ordinateur (seulement « KIZUNA » sur téléphone).
- Tampon : contour blanc et ombre sur toutes les couleurs de héros, kanji 絆 inchangé (Dela Gothic One).
- Synchro du PC : télécharge le code depuis le nouveau nom de dépôt « Academie-KIZUNA », ou l'ancien en secours.

## [0.8.0] – 23 novembre 2026

- Page d'accueil « Qui ouvre l'Académie ? » : une grande carte par enfant (couleur, niveau, missions du jour),
  plus Vue parents et Conseils. L'appli s'ouvre dessus ; le logo y ramène.
- Ordinateur : le bandeau du haut reste sur une ligne quel que soit l'enfant choisi (menus un peu plus compacts).
- Tampon de l'Académie entouré de blanc sur les cartes : bien visible sur Sakura et Brasier.

## [0.7.0] – 23 novembre 2026

Validée le 23/11 et publiée. Corrections issues de l'audit UX du 23/11 :
- Téléphone : la carte d'élève est compacte, la « Prochaine mission » et son bouton Commencer sont visibles
  dès l'ouverture ; évaluation proche, « Pour demain » et mot du sensei juste en dessous.
- Téléphone : menu des profils (enfants, Vue parents, Paramètres, Conseils) derrière l'avatar en haut à droite.
- Aide à la première visite : « Touche le rond quand une mission est faite » (bouton Compris).
- Retour quand on coche : petit rebond du rond, vibration courte, message tous les 3 cochés et à la fin.
- Vue parents : une carte par enfant (missions du jour, semaine, prochaine évaluation) ; formulaires repliés
  (« + Donner un tampon », « + Écrire le mot du sensei »…) ; tableau de la semaine masqué sur téléphone.
- Contrastes corrigés (corail foncé sur fond clair, chiffre du niveau, titres corail sur fond sombre).
- Zones à toucher d'au moins 44 px (roue dentée, matières à relire, Prof absent, emploi du temps, liens).
- Nouvelle couleur de héros « Jade » (#14806D, éclair #9FF5E1).

## [0.6.0] – 23 novembre 2026

- L'Académie s'installe comme une appli (icône 絆 sur l'écran d'accueil, ouverture en plein écran,
  nom « Kizuna ») : manifeste web, icônes iPhone et Android.
- Paramètres : encadré « Installer sur un téléphone » (bouton direct sur Android quand c'est possible,
  marche à suivre pour iPhone et Android).
- Chaque appareil rouvre directement le dernier profil utilisé (le téléphone d'un enfant s'ouvre sur son profil).

## [0.5.2] – 23 novembre 2026

- Nouvelle page « Paramètres » (roue dentée en haut à droite, ou lien en bas de la Vue parents) :
  couleurs de héros, import d'historique et réglages avancés y sont rangés, hors de la Vue parents.

## [0.5.1] – 23 novembre 2026

- Retour de la carte à lignes de vitesse aux couleurs de chaque enfant en haut des sections
  Aujourd'hui (niveau, badges, missions du jour, tampons), Ma semaine et Bibliothèque.
  Polices inchangées (titre en Unbounded très gras, comme avant).

## [0.5.0] – 23 novembre 2026

Validée le 23/11 : la préversion devient le site principal (`/preview/` renvoie vers l'accueil).
Navigation inspirée de Brilliant, polices inchangées (Unbounded, Atkinson Hyperlegible, Dela Gothic One).
- Quatre sections par enfant : Aujourd'hui, Ma semaine, Bibliothèque, Tampons (en haut sur ordinateur,
  barre en bas sur téléphone) ; changement de profil par pastilles en haut à droite.
- Aujourd'hui : salutation, bande des 7 jours, carte « Prochaine mission » avec un bouton « Commencer »,
  « Le chemin du jour » (on coche en touchant le rond), colonne avec avancement, mot du sensei,
  « Pour demain » et prochaine évaluation.
- Écran « mission en cours » : barre de progression, consigne, « C'est fait » passe à la mission suivante,
  « Plus tard » referme (touche Échap aussi).
- Ma semaine : un jour par ligne avec son avancement et ses évaluations, puis évaluations et idées.
- Compteurs par mission (« Relire les leçons » compte pour une mission).

## [0.4.1] – 23 novembre 2026

- « Relire les leçons » : message « Pas de leçon à relire pour demain » quand le lendemain n'a pas cours
  (au lieu d'une pastille vide, qui empêchait aussi d'atteindre 100 %).
- Vue parents : la liste « Missions ajoutées à la main » a une hauteur fixe (environ 5 missions) avec défilement.

## [0.4.0] – 23 novembre 2026

- Emploi du temps du jour (lu sur EcoleDirecte) affiché en haut des missions, avec les salles.
- Cours annulés : ceux marqués annulés sur EcoleDirecte, ceux que le professeur annonce dans les devoirs
  (« pas cours », « cours annulé », « professeur absent »…) et ceux annulés sur le site avec le bouton
  « Prof absent » (pour les jumeaux, l'annulation vaut pour les deux). Le planning en tient compte
  (heures de retour, leçons à relire) à la synchronisation suivante ; « Rétablir » annule l'annulation.
- Une annonce d'annulation n'est plus prise pour un devoir ni une évaluation.
- Correction : « ED.PHYSIQUE & SPORT. » est bien l'EPS (et non la Physique-Chimie).
- Journées chargées : devoirs possibles jusqu'à 21h30 (réglage « work_until »), en commençant par
  les révisions d'évaluation ; le coucher est alors décalé, au plus tard à 22h00 (réglage « bedtime_max »).
- Nouvelle table Supabase : `cancellations` (bloc SQL « v0.4.0 » de schema.sql).

## [0.3.2] – 23 novembre 2026

- Bibliothèque : bouton « Annuler » (et touche Échap) pour refermer le formulaire « J'ai fini un livre ».

## [0.3.1] – 23 novembre 2026

- Plus aucune mission après « écrans coupés » : quand la journée déborde, le travail peut aller jusqu'à 25 min
  avant le dîner, puis après le dîner (jamais après le sport) ; ce qui ne rentre toujours pas s'affiche
  dans un encadré « Pas de place avant le coucher », et une remarque prévient les parents.
- Semaines verrouillées : les jours à venir sont recalculés en entier à chaque synchronisation
  (les jours passés et leurs coches ne bougent pas), pour que les devoirs ajoutés trouvent une vraie place.
- Pictogrammes tous à la même taille (les moments calmes sont juste plus pâles).

## [0.3.0] – 23 novembre 2026

Validée le 23/11 : la préversion devient le site principal (l'adresse `/preview/` renvoie vers l'accueil).
- Nouvelle identité « Académie Kizuna » : logo 絆, carte d'élève avec niveau et badges,
  missions classées par rang (S, A, B, C, D), pictos autocollants.
- Couleurs par profil (Lagon, Sakura, Améthyste, Graphite pour les parents), modifiables dans la Vue parents.
- Tampon de l'Académie : les parents tamponnent une bonne note, l'enfant le voit sur sa carte.
- Mot du sensei : message des parents affiché dans la journée de l'enfant.
- Niveau = 1 + une tranche par 40 missions cochées ; badges « jours de suite » (80 % de la journée faite),
  Lecteur (15 lectures), Stratège (10 révisions), Pilier de la maison (15 tâches de maison), Tamponné.
- Bibliothèque des livres lus : chaque enfant note ses livres terminés (titre, auteur, pages, date),
  avec le total de livres et de pages ; résumé par enfant dans la Vue parents.
  Badge Lecteur aussi à partir de 3 livres, badge « 1 000 pages lues » (puis 2 000…).
- Nouvelles tables Supabase : `stamps`, `sensei_messages` et `books` (blocs SQL « v0.3.0 » de schema.sql).

## [0.2.1] – 23 novembre 2026

- Les devoirs ajoutés à la main sont aussi placés dans les semaines verrouillées (faites à la main),
  sans toucher au reste de la journée.
- Choix « jour où le faire / jour où le rendre » dans « Ajouter un devoir » et dans la saisie rapide
  (par défaut : jour où le faire), et bouton pour décaler d'un jour les devoirs déjà saisis.
- Un devoir dont l'échéance est aujourd'hui est placé le jour même ; une durée écrite (« 15 mins ») est respectée.
- Sans matière, le libellé n'affiche plus « Devoir : ».

## [0.2.0] – 22 novembre 2026

- **Vue à 3 semaines** : boutons « Semaine dernière », « Cette semaine », « Semaine prochaine » ;
  les autres semaines restent accessibles dans « Autres semaines… ».
- La synchro prépare la semaine suivante, et une semaine de plus le week-end
  (la semaine à venir est visible dès le samedi).
- **Saisie rapide de devoirs** (Vue parents) : on colle la liste telle qu'on la reçoit
  (prénom, dates, un devoir par ligne), aperçu avec le type modifiable, enregistrement en une fois.
  Le planificateur respecte le type choisi (devoir, à apprendre, lecture, évaluation).
- **Idées de loisirs et de sorties** : lecture plaisir, sortie, défi construction, échecs…
  Affichées dans l'onglet de chaque enfant (« Idées pour toi »), à cocher, et dans la journée si elles sont datées.

Nécessite d'exécuter une fois dans Supabase le bloc SQL « v0.2.0 » de `supabase/schema.sql` (table `ideas`).

## [0.1.0] – 22 novembre 2026

Première version en service.

- Site en ligne (GitHub Pages), protégé par un mot de passe familial (Supabase).
- Un onglet par enfant, semaines et historique, coches partagées en direct sur tous les appareils.
- Vue parents : avancement de la semaine, évaluations à venir, ajout de devoirs hors EcoleDirecte,
  réglages (enfants, activités, heures de coucher), import d'historique.
- Synchronisation EcoleDirecte depuis le PC de la maison (tâche planifiée Windows, 7h et 18h,
  raccourci « Synchro planning »), avec réponse à la question de sécurité dans la fenêtre.
- Placement automatique des créneaux : devoir la veille, évaluations sur 3 jours, rien après le sport,
  relecture des leçons du jour et du lendemain, corvées et rangement.
- Historique repris : semaines du 16 et du 23 novembre (faites à la main, verrouillées).

Limites connues : le placement automatique n'a pas encore été vérifié sur une vraie semaine
(première semaine automatique : 30 novembre) ; EcoleDirecte n'a pas d'API officielle.
