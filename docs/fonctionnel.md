# Spécifications fonctionnelles

Ce document décrit **ce que fait** l'Académie Kizuna : les écrans, les règles du planning, la progression.
Pour **comment** c'est construit, voir [architecture.md](architecture.md).

> Aucune donnée réelle de la famille ici : les exemples utilisent des prénoms fictifs (Léo, Inès, Sarah),
> ceux du mode démo (`?demo`).

## 1. Objectif

Donner à chaque enfant (collège, lycée) un planning du soir clair, qui se remplit tout seul à partir des devoirs
de l'ENT, et qu'il coche lui-même. Les parents suivent l'avancement, ajoutent ce que l'ENT ne connaît pas
(cours du soir, cours de langue…), et encouragent (tampons, mot du sensei).

## 2. Profils et navigation

| Profil | Accès | Rôle |
|---|---|---|
| Enfant | carte sur l'accueil, pastille ou menu avatar | voit et coche sa journée, sa semaine, ses livres, son parcours (grade, sceaux) |
| Parents | « Parents » | suit les enfants, donne des tampons, écrit le mot du sensei, ajoute des missions, propose des idées |
| Paramètres | roue dentée | une ligne par rubrique avec son état : enfants (0.35), code parent, couleurs de héros, vacances et activités, météo, installation, sauvegarde (et remise), réglages avancés (JSON) |

- Chaque famille a son **identifiant** et son **mot de passe familial** (demandés une fois par appareil, 0.37) et ne voit que ses données.
  Première fois : « Créer mon identifiant », avec un code d'invitation ; identifiant déjà pris : une lettre en plus est proposée.
  Une famille sans enfant arrive sur « Ajouter mon premier enfant ».
- L'appli s'ouvre sur l'**accueil** « Qui ouvre l'Académie ? » : une carte par enfant (couleur, insigne et grade, missions du jour).
- Toucher sa carte sur l'accueil ouvre la page de l'enfant sur **aujourd'hui**. Un autre jour choisi ne vaut que pour
  la journée en cours ; au changement de date, l'appli restée ouverte se recharge seule (0.22.2).
- Adresses : `#accueil`, `#<enfant>`, `#<enfant>/semaine`, `#<enfant>/livres`, `#<enfant>/parcours` (anciennes adresses
  `/tampons` et `/dossier` redirigées), `#<enfant>/equipe` (0.23), `#parents`,
  `#parametres` (une rubrique : `#parametres/enfants` (0.35), `/couleurs`, `/code`, `/vacances`, `/meteo`, `/appareil`, `/sauvegarde`, `/avance`, 0.34), `#conseils`.
- Sections de l'enfant (0.23) : Aujourd'hui, Ma semaine (planning ou horaires), Équipe, Bibliothèque, Mon parcours ;
  l'ancienne adresse `#<enfant>/edt` ouvre Ma semaine sur les horaires.
- Ordinateur : sections en haut, profils en pastilles à droite. Téléphone : sections en barre du bas,
  profils derrière l'avatar en haut à droite.
- Installable comme une appli (« Kizuna », icône 絆) sur iPhone, Android et ordinateur.

## 3. Écrans de l'enfant

Collège, lycée, et primaire avec « l'écran des grands » : § 3.1 à 3.4. Primaire : l'atelier d'origami, § 3.5.

### 3.1 Aujourd'hui
La journée, et rien qu'elle (0.31). Dans l'ordre :
- **Carte d'élève** aux couleurs de l'enfant : date, salutation, missions faites et restantes, grade et promotion.
  Sur ordinateur, aussi l'anneau du jour et « Ma semaine : x % ».
- **Bande des 7 jours**, seul endroit pour changer de jour (✓ bouclé, point aujourd'hui, rond jour passé non terminé),
  avec **‹ ›** pour passer à la semaine d'avant ou d'après.
- **Message du mentor non lu** (téléphone) : deux lignes, « Lire » puis « J'ai lu » (mémorisé sur l'appareil).
- **Le chemin du jour** : toutes les étapes dans l'ordre ; la première mission non faite porte **Commencer**.
- **Je fais le point** (à partir de 2 missions restantes, pas pour un jour à venir) : liste à cases, un seul
  « Valider », puis une seule question « C'était comment ? » (la mission la plus difficile est proposée, modifiable).
- **Nouvelle mission** (0.38.0 : carte corail au-dessus du chemin ; missions pas encore placées par la synchro, donc pas encore cochables).
- **Pour toi aujourd'hui** (téléphone), replié : vacances, épreuve, pour demain, message lu, objectif, conseil.
- **Annuler** : bandeau de quelques secondes après une coche.
- **Écran « mission en cours »** : consigne en grand, barre de progression, **C'est fait** (coche et passe à la suivante),
  **Plus tard** (ferme). Échap ferme aussi.
- **Emploi du temps du jour** (repliable) : cours, salles, cours annulés barrés, bouton **Prof absent** / **Rétablir**.
- **Le chemin du jour** : toutes les étapes de la soirée dans l'ordre. On coche en touchant le **rond** ;
  toucher le **nom** ouvre l'écran mission. Les pauses, repas et coucher sont des repères non cochables.
- **Relire les leçons** : une pastille par matière du jour et du lendemain ; message
  « Pas de leçon à relire pour demain » si le lendemain n'a pas cours. Compte pour **une** mission.
- **Pas de place avant le coucher** : encadré des missions qui ne rentrent pas dans la journée (voir § 5.4).
- Colonne de droite sur ordinateur (dans « Pour toi » sur téléphone) : **message du mentor** (« Pour toi » s'il vise l'enfant,
  « Pour toute la promotion » s'il vise tous ; le plus récent des 4 derniers jours, le message personnel d'abord),
  objectif, **À rendre demain** (devoirs de l’ENT et évaluations ; une mission saisie à la main n’y figure pas : elle est dans la journée choisie), **prochaine épreuve** (évaluation), **conseil du jour**
  (pendant une semaine sans cours : rappel pour garder le rythme).
- **Journée bouclée** : bandeau quand toutes les missions du jour sont cochées.
- **Difficulté ressentie** : en cochant un devoir, une leçon, une révision ou une lecture, l'enfant note de 1 (très facile)
  à 5 (très difficile), ou passe ; pastille colorée sur le rond, modifiable.
- **Méthode de travail** : après une révision ou une leçon, l'enfant indique comment il a travaillé (méthodes, temps) ;
  un coup de pouce propose une méthode plus efficace si les dernières révisions se limitent à relire le cours.
- **Retours quand on coche** : petit rebond du rond, vibration courte, message tous les 3 cochés et à la fin.
- **Aide** à la première visite : « Touche le rond quand une mission est faite » (bouton Compris).

### 3.2 Ma semaine
La vue d'ensemble (0.31), sans liste de jours. En haut, le choix **Vue d'ensemble** ou **Horaires** (l'emploi du temps
de la semaine, § 4 quinquies) et **‹ ›** pour changer de semaine.
- **En un coup d'œil** : journées bouclées, en retard, à venir ; missions faites sur le total. Depuis la 0.34.0, même compte que Mon parcours et les
  grades : « Relire les leçons » compte une mission par matière, un loisir daté compte aussi.
- **Épreuves à venir** avec un compte à rebours (Auj., J-1, J-4…), les épreuves passées repliées.
- **Idées pour toi** (loisirs proposés par les parents, cochables) ; **Mes propositions** repliées (ouvertes s'il y a
  une contre-proposition) ; l'enfant peut **proposer une idée**, qui attend l'accord d'un parent.
- **Ajouter à mon planning** (0.38.0, sauf primaire) : l'enfant propose une mission ou colle une liste. Rien n'entre dans le planning avant
  l'accord d'un parent (Parents → Enfants → « Missions proposées » : accepter, modifier, refuser, tout accepter).

### 3.2 bis Équipe (0.23)
Le **défi d'équipe** en cours (lancé par un parent : titre, précisions, date limite, récompense), une **jauge** commune
(« 2 sur 3 ont fait leur part ») et la liste des élèves ; chacun coche « **J'ai fait ma part** » (enregistré dans
`checks` sous l'identifiant `chal|<défi>|<enfant>`). Quand tous ont coché, le défi est réussi : **sceau 絆** pour
l'équipe, gardé dans « Sceaux de l'équipe ». Pas de classement entre enfants.
Depuis la 0.35, l'équipe d'un défi est celle de son époque : un enfant ajouté après le lancement commence au défi suivant,
un enfant archivé n'est plus attendu pour le défi en cours, et un défi passé garde son résultat.

### 3.3 Bibliothèque
Livres terminés (titre, auteur, pages, date), total de livres et de pages, bouton **J'ai fini un livre**
(formulaire avec Annuler).

### 3.4 Mon parcours (0.22, refait en 0.34)
Visible sans défiler sur un téléphone : la **carte d'élève** (insigne, grade, promotion, barre vers le grade suivant, kanji 道 en
filigrane) ; **la semaine** en nombre et en pourcentage (« 3 / 14 missions = 21 % », objectif, calcul au toucher), avec la même
règle que les grades (80 %, pourcentage arrondi ; vacances ou semaine sans mission : « ne compte pas ») ; **les 6 grades** sur une
ligne (en toucher un dit ce qu'il demande) ; **l'objectif** (bouton « Cette semaine, je l'ai tenu »).
Puis des lignes à ouvrir : messages du mentor, retours des professeurs (version pour l'enfant), sceaux (努), promotions,
« Comment monter en grade ». « Nouveau » : reçu depuis moins de 14 jours et pas encore ouvert sur cet appareil.

### 3.5 Primaire : l'atelier d'origami (0.36)
- **Trois sections** : Aujourd'hui, Ma semaine, Ma collection. Ni pourcentage, ni grade, ni « C'était comment ? », ni bibliothèque.
- **Aujourd'hui** : le pliage du jour et « Encore 2 plis ! », les missions, puis message du mentor, défi d'équipe et « Bon à savoir »
  (contrôle, activité, coucher). Le rond coche, le nom ouvre la mission en grand (consigne, minuteur, « C'est fait ! »).
- **Un pli par mission** : jusqu'à 8 missions, chacune change le dessin (pli marqué en pointillé, puis plié) ; au-delà, certaines ne
  font avancer que la barre. Le pliage n'est fini qu'à la dernière mission.
- **Un pliage par jour fini**, gardé le jour même. Décocher le retire, refinir rend le même. Un jour à venir terminé d'avance donne
  son pliage quand il arrive.
- **Ordre** : 4 modèles de sa classe dans son papier préféré, puis les 4 autres couleurs, puis le doré ; ensuite les classes d'avant.
  Total : 24 en CP, 48 en CE1, 72 en CE2, 96 en CM1, 120 en CM2. Tout trouvé : on recommence.
- **Avec un parent** : le rond ouvre la mission au lieu de la cocher ; on la valide ensemble (pas de code demandé).
- **Écran des grands** : au choix dès le CM1. La collection est gardée (Mon parcours → « Mes pliages »).

## 4. Parents

Depuis la 0.21, quatre onglets (adresses `#parents`, `#parents/enfants`, `#parents/retours`, `#parents/actions`) :

- **Semaine** :
  Depuis la 0.32.0, sur téléphone, les alertes et les cartes des trois enfants tiennent sur le premier écran
  (hors avertissement de synchro, affiché tout en haut). Dans l'ordre :
  - **la semaine**, avec ‹ › pour en changer : part des missions faites et épreuves à 7 jours ;
  - **À vérifier** (0.22.2) : les alertes du planning (devoir découvert trop tard, journée trop chargée, évaluation
    saisie deux fois, devoirs identiques à la semaine passée), réservées aux parents ; chiffre sur l'onglet Semaine ;
    une ligne par alerte (« Prénom · le problème »), le détail et « Traitée » s'ouvrent au toucher ; au-delà de
    3 alertes, les suivantes sont sous « Voir les autres » ;
    alertes passées dans « Historique » replié (3 dernières semaines). Jamais dans l'écran Conseils.
    **Alerte traitée** (0.28.0) : le bouton « Traitée » range une alerte en cours dans l'historique (« Remettre à
    vérifier » l'en ressort) ; choix partagé entre les appareils. L'alerte reste traitée tant que son titre et son
    texte ne changent pas ; si la synchro en produit une différente, elle réapparaît dans « À vérifier ».
    « Synchro trop ancienne » ne peut pas être marquée traitée.
    **Synchro trop ancienne** (0.26.0) : si la dernière synchro réussie (table `sync_log`, statut `ok`) date de plus
    de 24 h, une alerte s'affiche en tête, avec le jour et l'heure de cette synchro et le geste à faire (PC allumé,
    « Synchro planning ») ; elle disparaît d'elle-même à la synchro réussie suivante, ne passe jamais dans
    l'historique et n'apparaît pas hors ligne. En démo : `?demo&synchro-ancienne` simule une synchro vieille de 30 h ;
  - **une carte courte par enfant** : ce qui reste à faire aujourd'hui et la prochaine évaluation ; un clic ouvre sa
    journée ;
  - alerte « idées à valider » ;
  - **Bilan de la semaine** : sous les cartes le samedi et le dimanche, plus bas en semaine ;
  - **Avancement de la semaine** (ordinateur) : tableau enfant × jour ;
  - **Points difficiles** (missions notées 4 ou 5) et **Méthodes de travail**, repliés en une ligne, chacun avec un
    « Conseil pour vous » ;
  - en bas, le code parent (le créer ou verrouiller l'espace).
- **Enfants** (chiffre rouge = idées à valider) : **Idées proposées** (accepter / refuser, ou **Modifier** pour une contre-proposition (0.28.0) : titre, précisions,
  date et petit mot facultatif ; la version du parent vaut directement, l'enfant voit dans « Mes propositions »
  son idée d'origine, la version du mentor et le mot, sous la mention « Contre-proposition du mentor »), **Bibliothèque des
  enfants**, **Missions ajoutées à la main** (0.22.4 : à venir et passées, filtre par enfant, date « à faire », « En double ? »
  quand le même enfant a la même matière et la même consigne le même jour « à faire » (règle de la 0.26.2), 6 lignes à venir puis « Voir les autres », **Modifier** sur place, **Supprimer** ; la journée de
  l'enfant change tout de suite, sans attendre la synchro), **Sceaux et messages du
  mentor** (0.22.1 : Modifier ouvre le formulaire prérempli dans Actions).
  Depuis la 0.33.0, dans toutes les listes de Parents, une ligne fermée n'a aucun bouton ; ouverte, elle montre le détail,
  « Modifier », puis « Supprimer » plus bas. La confirmation est la même partout : ce qui va disparaître, pour qui, « Garder »
  ou « Oui, supprimer » (inactif pendant une demi-seconde, contre le double toucher).
- **Retours et conseils** :
  - **Retours des professeurs** par enfant : les 3 plus récents, puis « Voir les autres retours » (privé / visible
    par l'enfant, objectif et suivi, message d'origine repliable ; Modifier, En faire un conseil, Supprimer) ;
  - **Conseils pour les parents** et **Conseils de la famille**.
- **Actions** (refonte 0.30.0) : 8 tuiles en 3 groupes titrés, pictogramme au-dessus du mot, 2 colonnes sur téléphone
  et tablette, 4 sur ordinateur : **Ajouter du travail** (« Mission », sur toute la largeur), **Encourager** (Message du
  mentor, Sceau de l'effort, Défi d'équipe, Coup de pouce), **Transmettre** (Retour de professeur, Conseil, Idée de
  loisir) ; « Paramètres » est un simple lien sous les tuiles. Une tuile ouverte prend tout l'écran (les autres se
  cachent) ; « ← Retour » la referme. Une seule tuile ouverte à la fois. « Modifier » ou « En faire un
  conseil » depuis les onglets Enfants ou Retours ouvre directement le bon formulaire ici.
  - **Retour de professeur** (message d'origine privé + version pour l'enfant en trois parties + objectif +
    case « Montrer à l'enfant ») ; ne jamais y écrire le nom d'un autre élève ;
  - **Conseil** ; **Sceau de l'effort** (enfant, pour quoi, note facultative, date, message) ; **Message du mentor**
    (pour un enfant ou tous) ;
  - **Mission**, à deux onglets (0.30.0) : **« Une mission »** (enfant, deux gros boutons « À faire le… » /
    « À rendre le… », « à faire » par défaut, date, matière, consigne, type ; après « Ajouter », le message dit qui la
    fera, quel jour, et qu'elle apparaîtra après la prochaine synchronisation) et **« Coller une liste »** (ci-dessous) ;
  - **Coller une liste** (ancienne « Saisie rapide ») : plusieurs missions collées en texte (prénom, puis dates, puis une mission par ligne
    « Matière : consigne », ou une mission par ligne « date ; devoirs de … ; Matière : consigne » ou « date ; M. X. - Français : consigne » ; la matière est tout ce qui précède le
    premier « : », initiales et tiret compris, et la consigne garde ses propres « : » (0.26.2) ; exemple en filigrane dans la
    zone de saisie ; sans prénom dans le texte, choisir l'enfant dans la liste ; aperçu, puis « Enregistrer »).
    **Lecture des dates (0.30.0, anomalie A10)** : seule la date placée avant la consigne (avant le premier « : »)
    fixe le jour ; une date dans la consigne (« dernier délai dimanche 03/01/2027 ») et un horaire (« 19h10-20h10 »)
    restent dans le texte ; une date avec tiret (« 04-01 ») ne compte qu'en début de ligne ; l'année peut être écrite ;
    sans année, une date passée de plus de 60 jours est lue l'année suivante (« lundi 04/01 » saisi en décembre =
    janvier suivant). Une ligne qui n'a pas de date (ni au début, ni au-dessus) est montrée dans l'aperçu, en orange,
    « Ligne non comprise », avec la façon de la corriger ; elle n'est jamais oubliée sans prévenir ni enregistrée ;
  - **Idée de loisir ou de sortie** (datée ou non) ;
  - **Coup de pouce** (0.23) : fait monter un enfant au grade suivant (les semaines manquantes sont accordées), après
    confirmation ; « Annuler le dernier coup de pouce » ; historique dans `grade_boosts` (réglages de la famille) ;
  - **Défi d'équipe** (0.23) : lancer ou modifier un défi ; la liste des défis (Modifier, Supprimer avec confirmation)
    est dans l'onglet Enfants.

## 4 bis. Conseils

- Écran **Conseils** : conseils de l'Académie + conseils de la famille (professeurs, fiches de livres reformulées).
  Depuis la 0.34, « Du jour » est choisi à l'ouverture : 3 conseils au plus, qui tournent, sur le thème du moment (devoirs du
  lundi au vendredi, révisions le samedi, organisation le dimanche, lecture en vacances). Un bouton par thème (organisation,
  devoirs, révisions, leçons, lecture) ; les textes sont lisibles sans toucher ; la source n'apparaît que si elle est particulière.
- Un conseil adapté s'affiche dans l'écran « mission en cours » ; « Conseil de la semaine » sur l'accueil.
- Les parents ajoutent, modifient, suppriment les conseils (Parents) ; un retour de professeur peut devenir un conseil.
- Règle : écrire les conseils avec ses mots, ne jamais recopier de passages de livres.
- **Conseils pour les parents** (0.13) : rubrique de l’espace Parents, jamais affichée aux enfants (ni onglet Conseils,
  ni missions, ni accueil). Conseils par défaut dans le code (`PARENT_TIPS`) + conseils de la famille saisis avec
  « Pour : Les parents » (`tips.child = 'parents'`, `tips.moments` = endroits : general, diff, meth, notes).
  Un conseil s'affiche aussi sous « Points difficiles », « Méthodes de travail » et « Retours des professeurs ».

## 4 ter. Code parent (0.14)

- Facultatif. S'il existe, l’espace Parents et les Paramètres affichent d'abord l'écran de saisie du code.
- Toujours ouverts sans code : accueil, pages des enfants (y compris « Proposer une idée »), Conseils.
- Déverrouillage valable jusqu'à la fermeture de l'appli, ou durablement sur l'appareil si la case est cochée.
- Changer le code reverrouille les autres appareils. 5 codes faux : 30 secondes d'attente.

## 4 quater. Bilan de la semaine (0.15)

- Parents → « Bilan de la semaine » (ligne mise en avant et remontée le samedi et le dimanche). Protégé par le code parent.
- Par enfant : missions faites / prévues par catégorie, jours passés seulement (jusqu'à la veille en cours de
  semaine, toute la semaine le dimanche) ; les loisirs et les pauses ne comptent pas.
- « À en parler ensemble » : au plus 4 points calculés (tampons ou régularité ≥ 85 % → féliciter ; < 70 % sur une
  semaine finie → ce qui a coincé ; mission notée 4 ou 5 ; révisions surtout « relu le cours » ; évaluations des
  7 jours suivants ; objectif de retour de professeur pas encore tenu).
- « Préparer la semaine » : 5 gestes cochables, enregistrés dans `checks` (`sunday|<lundi suivant>|<geste>`).

## 4 quinquies. Emploi du temps de la semaine (0.16)

- Section « Emploi du temps » de chaque enfant (5e section, « Horaires » sur téléphone).
- Sources : cours d'EcoleDirecte (`plans.data.children[id].lessons`, annulations comprises) et activités de
  `settings.famille.children[].activities` (jour, début, fin, libellé, `sport`).
- Couleurs : École ; Cours et soutien (toute activité non sportive) ; Sport (`sport: true` ou libellé sportif).
- Les cours consécutifs de la même matière forment un seul bloc.

## 4 sexies. Carnet et fiche de lecture (0.18, fiche du carnet 0.27, refonte 0.33)

- **Bibliothèque (0.33.0)** : « Je lis en ce moment » puis « Mes livres lus » (le plus récent d'abord, 3 puis « Voir les
  autres »). Chaque livre a deux onglets, « Mon carnet » et « Ma fiche », dès le début de la lecture. Les deux s'ouvrent en
  lecture ; « Modifier » ou « Compléter » ouvre l'écriture. Chaque écran a son adresse, donc le « retour » du téléphone
  ramène au livre puis à la bibliothèque.
- **Saisie gardée toute seule (0.33.0)** : à chaque lettre sur l'appareil, une seconde après dans la base. Sans réseau, elle
  part plus tard. Avant l'envoi, la version de la base est relue et réunie champ par champ avec celle de l'appareil.
- La fiche affiche ce que l'enfant a écrit et, pour les champs qu'il n'a pas touchés, ce que dit son carnet au moment où on la
  regarde. Le carnet reste modifiable quand le livre est fini. Fiches des livres finis avant la 0.33.0 : les champs déjà
  enregistrés ne suivent pas le carnet.
- « Retirer » une note et « J'ai fini ce livre » : « Annuler » pendant 8 secondes. « Abandonner ce livre » : confirmation.

- Bibliothèque → « Je commence un livre » : un livre en cours avec son carnet (époque, narrateur, personnages, lieux,
  résumé des chapitres, passages clés). Plusieurs livres en cours possibles ; « Abandonner ce livre » le retire.
- « J'ai fini ce livre » : ajoute le livre aux livres lus (même règle que « J'ai fini un livre ») et ouvre la fiche.
- Fiche en 5 parties, pré-remplie depuis le carnet ; une partie est « complète » quand ses champs principaux sont
  remplis (titre et genre ; narrateur et résumé ; personnage et but ; lieux et époque ; trois raisons).
- Les parents voient les livres en cours, le nombre de notes du carnet et l'avancement de la fiche.
- Inspirée d'une méthode transmise par une professeure de français (reformulée).
- **Fiche du carnet (0.27.0)** : « Mon carnet » affiche le carnet d'un livre, une partie à la fois à l'écran,
  en entier à l'impression : en-tête (titre, auteur, « Fiche rédigée par [prénom] »), puis époque et narrateur, résumé
  des chapitres trié par numéro, personnages, lieux, passages clés triés par page (sans numéro : ordre de saisie).
  Boutons Imprimer, Enregistrer en PDF (impression du navigateur) et Enregistrer en Word (fichier .doc fabriqué par le
  site). Un livre à la fois. Les parents passent par l'espace de l'enfant (pas de bouton dans l'espace Parent).

## 4 septies. Visites guidées (0.20)

- Une visite par écran (table `TOURS` dans `site/app.js` : sélecteur, titre, texte). Les étapes dont l'élément est
  absent (par exemple pas de livre en cours) sont sautées.
- Lancement automatique à la première ouverture de l'écran sur l'appareil (`localStorage` `kizuna-tour-<écran>`),
  jamais sur l'écran du code parent ; relance par le bouton « Aide » (ampoule) du bandeau.
- Quand un écran change, mettre à jour ses étapes dans `TOURS`.

## 5. Règles du planning

Le planning est recalculé à chaque synchronisation (7h et 18h). Réglages dans Paramètres → Réglages (avancé).

### 5.1 Quand faire quoi
- Les dates de l'ENT sont des dates **de rendu** ; un devoir se fait **la veille**
  (pour un lundi : samedi pour l'écrit, dimanche pour l'oral).
- Les missions ajoutées à la main sont par défaut datées du **jour où les faire** et sont placées **ce jour-là exactement**
  (jamais plus tôt), sans récitation automatique le lendemain. Une évaluation ajoutée à la main est datée du jour de
  l'épreuve. Modifiée ou supprimée par un parent, la mission change tout de suite dans la journée de l'enfant (0.22.4).
- **Évaluation** : préparation sur 3 jours (fiche, exercices, se faire interroger) + 10 minutes le matin même ;
  un DS ajoute une séance.
- **À apprendre** : apprendre la veille, réciter le lendemain matin.
- **Lecture** : de préférence au lit, avant de dormir.
- Une durée écrite dans la consigne (« 15 min ») est respectée.

### 5.2 Organisation de la soirée
- Goûter et pause sans écran en rentrant, puis le travail par blocs avec pauses.
- Avant le dîner : relire les leçons, préparer le sac, une corvée (elles tournent entre les enfants).
- **Météo du lendemain** (0.24) : sous « Préparer le sac de demain » (et « Préparer la semaine » le dimanche), une
  pastille : pictogramme du temps, températures du matin et de l'après-midi, risque de pluie s'il dépasse 20 %.
  Source Open-Meteo (citée en petit), gratuite et sans compte. Un seul point, le centre du département, réglé dans
  Paramètres → « Météo du lendemain » (jamais de commune ni de coordonnées dans le dépôt). Copie gardée 3 h sur l'appareil ; sans réseau, la dernière copie ; sans réglage, rien ne s'affiche.
- Grand rangement le mercredi, draps le samedi.
- **Aucun devoir après le sport.**
- Écrans coupés 45 minutes avant le coucher.

### 5.3 Coucher
- Coucher habituel réglé par enfant ; plus tard les soirs de sport (22h au plus tard).
- Journée chargée : devoirs possibles **jusqu'à 21h30** (`work_until`), en commençant par les révisions
  d'évaluation ; le coucher est alors décalé, **22h00 au plus tard** (`bedtime_max`).

### 5.4 Journées trop chargées
1. Le travail peut aller jusqu'à 25 minutes avant le dîner (la corvée passe après).
2. Puis après le dîner, jusqu'à 21h30, les plus courtes et les révisions d'abord.
3. Ce qui ne rentre toujours pas va dans l'encadré **Pas de place avant le coucher**, et une alerte prévient les parents
   (Parents → Semaine → « À vérifier »).

### 5.4 bis Échéances et doublons
- Rien n'est jamais placé après les cours le jour de l'échéance (sauf la relecture du matin même).
- S'il ne reste aucune soirée avant l'échéance, le devoir n'est pas placé et une remarque prévient les parents.
- Une séance déjà prévue un jour passé n'est pas reprogrammée.
- Une évaluation saisie à la main en double d'une évaluation de l'ENT (même matière, même date) est ignorée.

### 5.5 Cours annulés
Un cours est annulé s'il est :
- marqué annulé dans l'ENT ;
- annoncé dans les devoirs (« pas cours », « cours annulé », « professeur absent »…) — l'annonce n'est alors ni un devoir
  ni une évaluation ;
- annulé sur le site (« Prof absent »), ce qui vaut aussi pour un frère ou une sœur de la même classe.
Le planning en tient compte (heure de retour, leçons à relire) à la synchronisation suivante.

### 5.6 Semaines verrouillées
Une semaine importée d'un historique (faite à la main) garde ses jours passés et leurs coches ;
les jours à venir sont recalculés à chaque synchronisation.

### 5.7 Vacances scolaires et jours fériés (0.25)
- La synchro du PC lit le **calendrier officiel des vacances scolaires** (API data.education.gouv.fr, zone réglée dans
  Paramètres → « Vacances et activités », zone C par défaut) et **calcule les jours fériés** (Pâques, Ascension,
  Pentecôte compris) sans internet. Si le site officiel ne répond pas, la dernière copie enregistrée sert ; sans copie,
  seuls les fériés comptent et un avertissement apparaît dans « À vérifier ».
- Un jour de vacances ou férié est une **journée libre**, même sans emploi du temps (avant 0.25, l'horaire de secours
  `school_fallback` pouvait inventer une journée d'école pendant les vacances). Si EcoleDirecte affiche quand même des
  cours ce jour-là, ils sont ignorés : la journée reste libre, et des devoirs peuvent y être placés comme un week-end.
- Le jour est **nommé** : « Vacances de Noël », « Jour férié · Armistice » ; la journée de l'enfant affiche aussi
  « Rentrée lundi 4 janvier · dans 6 jours ».
- **Activités** : retirées pendant les vacances et les jours fériés, sauf celles cochées « continuent pendant les
  vacances » (champ `vacances: true` de l'activité).
- **Rappel de rythme** : mission « Garder le rythme (20 min) » le matin, du lundi au vendredi des vacances, jamais un jour
  férié ; pendant les grandes vacances, seulement les 14 derniers jours (`rythme_vacances` : `min`, `ete_jours`, `off`).
- **Veille de la rentrée** : « Relire les leçons de la rentrée » (ou « Relire les cours d'avant les vacances » si
  l'emploi du temps n'est pas encore connu) et « Préparer le sac de la rentrée », avec la météo du lendemain.
- Les devoirs pour la rentrée se placent comme d'habitude (la veille, ou les jours libres d'avant).
- **EcoleDirecte pendant les vacances** (0.30.1, revu en 0.35.1) : il est parfois fermé, parfois ouvert. La synchro essaie
  **une fois** à chaque passage. Ouvert : les nouveaux devoirs sont lus. Fermé, ou réponse vide : elle réutilise les devoirs de la
  dernière lecture (copie `ed_cache` dans `private_kv`), recalcule le planning avec les missions ajoutées à la main, et le dit :
  fenêtre du PC, Parents → Semaine (« EcoleDirecte n'a pas répondu », avec la date de la dernière lecture) et pied de page.
  Première fois, sans copie : relecture des plannings enregistrés. Un jour d'école, un échec reste un échec.
- **Horaires des vacances** (0.26.1) : les jours de vacances scolaires, **lever à 9h30** (le travail commence 45 minutes
  après) et **coucher à 23h30** (« Écrans coupés » 45 minutes avant), pour tous les enfants. Le coucher tardif vaut
  seulement les soirs suivis d'un jour de vacances : **la veille de la rentrée, le coucher habituel revient**. Un jour
  férié isolé (hors vacances) garde les horaires habituels. Réglage : Paramètres → « Vacances et activités » →
  « Horaires des vacances » (`horaires_vacances` : `lever`, `coucher` ; 9h30 et 23h30 par défaut).

### 5.8 Primaire (0.36)
- Missions ajoutées par les parents, faites le jour choisi ; durée écrite dans la consigne, sinon 10 min (15 pour un devoir écrit).
- Durée au plus par soir réglée par les parents (départ : 15 min CP-CE1, 20 CE2-CM1, 30 CM2). Au-delà : alerte « trop de devoirs ».
- Contrôle : « je m'entraîne » puis « on m'interroge », 10 min chacun, dans les 3 jours d'avant.
- Chaque jour : préparer le sac s'il y a école le lendemain, sinon ranger la chambre ; mettre la table.
- Rien après le dîner, coucher jamais décalé ; pas de devoir après le sport. Vacances : coucher une heure plus tard au plus,
  « Mon petit travail de vacances » (20 min au plus).

## 6. Progression et récompenses

- **Grades** (0.22) : Recrue, Apprenti (3 semaines tenues), Aspirant (7), Confirmé (12), Élite (18), Maître (25).
  Une **semaine tenue** = semaine terminée avec au moins 80 % des missions faites (`TENUE`, table `GRADES` dans
  `site/app.js`). Seules comptent les semaines depuis le 1er septembre. On ne perd jamais un grade.
  Une **semaine de vacances** (au moins 3 jours sans cours du lundi au vendredi, `neutral`) ne compte pas : ni tenue,
  ni manquée (0.25).
- **Coup de pouce** : un parent peut accorder des semaines (`grade_bonus` d'un enfant dans les réglages de la famille),
  pour faire monter un enfant d'un grade de façon exceptionnelle : action « Coup de pouce » de l’espace Parents (0.23).
- **Promotion** : une par année scolaire (classe lue dans `meta`, ex. « 13 ans · 4e »). En septembre, on repart Recrue ;
  l'insigne de l'année reste dans Mon parcours (remis au dernier bilan de juin ; enregistrement à venir).
- Le niveau chiffré, les badges et la série de jours (flamme) ont été retirés en 0.22.
- **Sceau de l'effort** (ancien tampon) : donné par un parent pour un vrai effort ; kanji 努.
- **Message du mentor** (ancien mot du sensei) : message d'un parent à un enfant ou à tous.

## 7. Couleurs de héros

Chaque profil choisit sa couleur dans Paramètres : Lagon, Sakura, Améthyste, Jade, Graphite (parents par défaut),
Ombre, Brasier, Émeraude, Éclair. Détails dans [charte-graphique.md](charte-graphique.md).

## 7 bis. Paramètres (0.34)

- Chaque rubrique s'ouvre en plein écran (« ← Paramètres » ou « retour » du téléphone pour revenir).
- **Gardé tout seul** : couleurs, vacances et activités, météo. Chaque choix est appliqué aux réglages relus dans la base :
  un changement fait sur un autre appareil n'est pas écrasé. Sans réseau, rien n'est changé et c'est dit.
  Le code parent, la remise d'une sauvegarde et les réglages avancés demandent un bouton.
- **Sauvegarde** : date de la dernière affichée ; rappel d'une ligne dans Parents → Semaine au-delà de 3 mois.
  Remettre un fichier : résumé, puis « Ne rien changer » ou « Oui, remettre ». Le code parent n'est jamais repris du fichier.

## 7 ter. Enfants (0.35)

- **Ajouter** en 3 étapes : prénom et classe (CP à Tle) ; source des devoirs ; coucher (22h00 au plus
  tard) et couleur. La classe donne le niveau du planning : primaire, collège ou lycée.
- **Primaire (0.36)** : pas d'ENT ; mercredi matin, fin de l'école, durée au plus par soir, qui coche, papier, écran (dès le CM1),
  coucher (20h30 proposé). Passer de CM2 à la 6e change les règles et l'écran ; la source reste « aucune » tant qu'on ne la choisit pas.
- **Source** : EcoleDirecte (le prénom doit être celui du compte des parents), avec « même classe qu'un frère ou une sœur » si besoin ;
  ou aucune : missions ajoutées par les parents, et heures d'école indiquées jour par jour. Jamais de mot de passe sur le site.
- **Modifier** : prénom, classe, devoirs, coucher (soirs d'école, soirs de sport tardif), couleur. Classe, devoirs et coucher agissent
  à la synchro suivante. Deux enfants ne peuvent pas porter le même prénom.
- **Archiver** : l'enfant disparaît des menus, des écrans et du planning à venir ; tout ce qui est enregistré est gardé.
  « Remettre » le fait revenir. Il reste toujours au moins un enfant.
- Les activités et le sport d'un nouvel enfant se règlent encore dans « Réglages (avancé) ».

## 8. Hors périmètre (pour l'instant)

Écouter la consigne (primaire), choisir Pronote comme source, notes de l'ENT, bilan du dimanche :
voir [feuille-de-route.md](feuille-de-route.md).
