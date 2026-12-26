# Journal des décisions

Une ligne par décision importante : ce qui a été choisi et pourquoi. Les plus récentes en bas.

| Date | Décision | Pourquoi |
|---|---|---|
| 22/11/2026 | Site statique sur **GitHub Pages**, dépôt public | gratuit, sans serveur à maintenir ; possible car aucune donnée personnelle n'est dans le dépôt |
| 22/11/2026 | Données dans **Supabase** (offre gratuite, Francfort) | base Postgres hébergée en Europe, authentification et temps réel inclus, accessible directement depuis le navigateur |
| 22/11/2026 | **Un seul compte famille** protégé par un mot de passe familial | simple pour les enfants ; RLS limitée à ce compte, inscriptions désactivées |
| 22/11/2026 | **Client ENT écrit maison** (`ed_fetch.py`) plutôt qu'une bibliothèque tierce | la bibliothèque essayée échouait sur la nouvelle poignée de main (GTK) et la double authentification |
| 22/11/2026 | **Synchro sur le PC de la maison** (tâche planifiée Windows), pas sur les serveurs GitHub | l'ENT bloque les adresses de centres de données (faux « mot de passe invalide » + e-mail « connexion bloquée ») |
| 22/11/2026 | Question de sécurité ENT **répondue dans la console du PC** | l'ENT change de question à chaque tentative : il faut répondre pendant la même connexion |
| 22/11/2026 | Identifiants **chiffrés par Windows (DPAPI)** sur le PC | lisibles seulement par la session de l'utilisateur ; jamais dans le dépôt ni sur le site |
| 22/11/2026 | Règles de planning **automatiques et explicables** (voir fonctionnel § 5) | prévisibles pour les enfants, réglables par les parents |
| 23/11/2026 | Les devoirs ajoutés à la main sont datés **« jour où le faire »** par défaut | c'est ainsi que la famille les note |
| 23/11/2026 | Identité **Académie Kizuna** (logo 絆, couleurs de héros, tampons) | univers manga apprécié des enfants, sans reprendre de marque protégée |
| 23/11/2026 | Polices **Unbounded + Atkinson Hyperlegible + Dela Gothic One**, à ne pas changer | caractère + lisibilité ; validées par la famille |
| 23/11/2026 | Navigation **inspirée de Brilliant** (une action principale, chemin du jour, 4 sections) | clarté et prise en main ; inspiration de design, pas de fonctionnalités |
| 23/11/2026 | Devoirs possibles **jusqu'à 21h30** les jours chargés, coucher au plus tard **22h00** | demande des parents, surtout la veille d'un contrôle |
| 23/11/2026 | Les annonces « pas cours / prof absent » **annulent le cours** | éviter de les prendre pour des devoirs ; libérer le créneau |
| 23/11/2026 | **Préversion** sur `/preview/` avant chaque changement visible important | les parents valident avant que les enfants ne voient le changement |
| 23/11/2026 | **Appli installable** (manifeste web) plutôt qu'une appli de magasin | aucun coût, mises à jour instantanées |
| 23/11/2026 | **Page d'accueil des profils** à l'ouverture | appareils partagés ; chaque enfant choisit son profil |
| 23/11/2026 | Dépôt renommé **Academie-KIZUNA** | adresse du site au nom de l'appli |
| 23/11/2026 | Architecture **multi-sources** (EcoleDirecte, Pronote) prévue mais pas développée | besoin futur ; voir feuille de route |
| 26/11/2026 | Refonte de l'interface, direction **« L'Académie, plus assumée »** | l'univers était dans l'emballage, pas dans le fonctionnement ; les enfants (13–15 ans, lecteurs de manga) veulent une école d'élite crédible, sans copie |
| 26/11/2026 | **Grades par semaines tenues** (80 %) au lieu du niveau, des badges et de la flamme ; jamais de grade perdu | un seul système clair ; les enfants cochent après coup, la régularité compte plus que la vitesse |
| 26/11/2026 | **Une promotion par année scolaire** ; coup de pouce possible du parent | renouveler la montée chaque année sans effacer le passé ; l'appli a démarré en novembre |
| 26/11/2026 | Parent = **mentor en retrait**, message ciblé et rare | rôle choisi par le père ; garde aussi le lien pour un parent séparé ou loin |
| 27/11/2026 | Rubrique **« Mon parcours »** (道 en décoration) ; sceaux 努 / 絆 / 継 | nom clair pour les enfants ; kanji vérifiés |
| 29/11/2026 | **Insignes gravés** : bouclier sans chevrons, kanji du grade en filigrane, sombre sur bouclier clair et clair sur bouclier foncé, étoiles dorées aux trois derniers grades | moins « militaire », plus « académie » ; lisible sur les 9 couleurs de héros |
| 30/11/2026 | **Horaires dans Ma semaine**, section **Équipe** à la place | une place de moins dans la barre du téléphone ; le défi d'équipe a sa section |
| 30/11/2026 | **Défi d'équipe** : chaque enfant coche sa part, réussite quand tous l'ont fait (sceau 絆) | travail en équipe voulu par le père, sans classement entre frères et sœurs |
| 30/11/2026 | **Vacances et jours fériés dans la synchro** : zone C, fériés calculés sans internet, vacances depuis l'API officielle avec copie de secours | le planning inventait des journées d'école pendant les vacances ; source officielle, aucune saisie à faire |
| 30/11/2026 | Pendant les vacances : **activités au cas par cas**, mission **« Garder le rythme » de 20 min** en semaine (14 derniers jours de l'été), **semaines neutres** pour le grade | choix du père : garder un petit rythme sans transformer les vacances en semaine de cours |
| 05/12/2026 | **Fiche du carnet de lecture** : un livre à la fois, chapitres et passages rangés par numéro, Word en .doc fabriqué par le site | choix du père : imprimer dans l'ordre du livre même si l'enfant a lu dans le désordre ; .doc simple = rien à ajouter au site, s'ouvre dans Word et LibreOffice |
| 07/12/2026 | **Alerte « À vérifier » traitée = repliée dans l'historique**, réversible ; elle ne revient que si son contenu change ; « Synchro trop ancienne » jamais masquable | choix du père (E2) : ne rien perdre, ne pas revoir une alerte déjà réglée, ne jamais cacher une synchro en panne |
| 26/12/2026 | **Kizuna devient KOTSU** dans l'appli (nom, logo コツ corail à ombre Lagon, icônes), puis dépôt et adresse du site ; 絆 et « Promotion Kizuna » restent à l'intérieur | marque KOTSU déposée ; le nom Kizuna était déjà pris pour des logiciels |
| 24/12/2026 | **Un enfant propose une mission, un parent valide** | demande du père ; les demandes restent dans `ideas` : la synchro ne les voit pas tant qu'elles ne sont pas acceptées |
| 07/12/2026 | **Contre-proposition du mentor** sur une idée d'enfant : la version du parent vaut directement, l'enfant voit les deux versions | choix du père (E6) : dire oui autrement plutôt que non, sans aller-retour |
| 09/12/2026 | Dépôt public sous **« Tous droits réservés »** (fichier `LICENSE`), pas de licence libre | rendre clair que le code n'est pas libre de copie tant que le dépôt reste public ; passage en privé étudié plus tard (GitHub Pro nécessaire pour garder le site, lanceur de la synchro à adapter) |
| 18/12/2026 | **Refonte UX, étape 1** : trois styles de boutons sans ombre (principal à la couleur du bandeau, secondaire à contour, discret pour « Supprimer »), espace des adultes nommé **« Parents »** partout, bouton « Aide » avec son mot, `DESIGN.md` à la racine | choix du père (croquis validés le 15/12) : un seul style par type d'action, moins de brouillon ; l'alignement des tailles et espacements anciens se fait écran par écran (étapes 2 à 6) |
| 21/12/2026 | **Refonte UX, étape 3** : Aujourd'hui = la journée, Ma semaine = la vue d'ensemble sans liste de jours ; « Je fais le point », « Annuler », un seul bloc « C'était comment ? » | choix du père (variante A) : chemin du jour visible tout de suite, un seul endroit pour changer de jour |
| 22/12/2026 | **Refonte UX, étape 5** : carnet et fiche gardés tout seuls, ligne qui s'ouvre avant « Modifier » et « Supprimer », une seule confirmation, carnet modifiable après la fin du livre | choix du père (variantes A et A) : ne rien perdre, ne rien effacer par erreur ; l'enfant retrouve et relit sa fiche |
| 23/12/2026 | **Refonte UX, étape 6** : l'essentiel d'abord dans Mon parcours, semaine en nombre et en pourcentage, Conseils « Du jour », Paramètres en plein écran et gardés tout seuls ; « Ma semaine » suit le compte des grades | choix du père (variantes A, et mélange A + B pour les Conseils) : écrans courts, notion de pourcentage utile au collège, un seul nombre de missions partout sans toucher aux grades |
| 23/12/2026 | **Ajouter un enfant depuis Paramètres**, sans SQL ni mot de passe ; **archiver** au lieu de supprimer ; heures d'école demandées sans ENT ; nouvel enfant dans l'équipe au défi suivant | choix du père : un parent ajoute un enfant seul, en 3 étapes ; rien ne se perd ; un planning juste même sans EcoleDirecte |
| 23/12/2026 | **Pendant les vacances, un essai de connexion à EcoleDirecte par synchro** (remplace la règle du 21/12 : aucune connexion) ; échec dit clairement, avec le conseil de vérifier dans l'appli EcoleDirecte | choix du père : EcoleDirecte rouvre certains jours de vacances ; ne pas manquer un devoir, ni croire à tort que tout est à jour |
| 23/12/2026 | **Primaire : l'atelier d'origami** (un pli par mission, un pliage par jour, 5 couleurs puis le doré, modèles des classes d'avant), écran des grands au choix dès le CM1 ; pliages gardés dans `checks`, sans SQL ; missions des parents visibles tout de suite | choix du père (univers A, pliages validés le 23/12) : montrer l'avancée sans pourcentage ni lecture, donner envie de finir et de revenir |
| 23/12/2026 | **Une base commune, cloisonnée par famille** (remplace « Un seul compte famille ») : `family_id` partout, clé étrangère, règle restrictive dans la base | demande du père : sa famille, celle d'un proche et une famille de démo, puis d'autres ; une base par famille aurait bloqué à deux |
| 23/12/2026 | **La famille crée elle-même son identifiant et son mot de passe**, avec un code d'invitation ; doublon : une lettre en plus | choix du père ; le code évite que n'importe qui crée un compte ; le code postal a été écarté, il disait où habite la famille |
