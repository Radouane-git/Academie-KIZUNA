# Liste de recette

À dérouler après chaque version, sur un téléphone **et** un ordinateur. Le mode démo (`?demo`) permet de tester
sans toucher aux vraies coches. Compter 10 minutes.

## Accès
- [ ] L'adresse du site s'ouvre (pas de 404) et demande l'identifiant et le mot de passe sur un appareil neuf.
- [ ] Une famille ne voit que ses enfants ; après déconnexion, une autre famille ne retrouve rien de la première.
- [ ] L'appli installée s'ouvre sur l'accueil « Qui ouvre l'Académie ? » avec une carte par enfant.
- [ ] Après un rechargement, la nouvelle version est bien affichée (numéro `?v=` à jour).

## Enfant
- [ ] La carte d'élève a la bonne couleur de héros ; le tampon est visible.
- [ ] Téléphone : **Le chemin du jour** et **Commencer** sont visibles sans faire défiler.
- [ ] **Je fais le point** : rien n'est coché avant « Valider » ; une seule question ensuite. **Annuler** décoche.
- [ ] **Commencer** ouvre l'écran mission ; **C'est fait** coche et passe à la suivante ; **Plus tard** et Échap ferment.
- [ ] Cocher un rond : la coche apparaît, le compteur bouge, un message apparaît tous les 3 cochés.
- [ ] La coche apparaît sur un **autre appareil** en moins d'une minute.
- [ ] Les pastilles « Relire les leçons » se cochent une à une.
- [ ] La bande des jours change de jour, ‹ › change de semaine ; Ma semaine n'a pas de liste de jours.
- [ ] Bibliothèque : ajouter puis retirer un livre (ouvrir la ligne, « Retirer ce livre », puis « Oui, retirer ») ; Annuler referme le formulaire.
- [ ] Carnet : écrire, fermer l'appli sans rien valider, rouvrir : le texte est là. Fiche : la retrouver depuis un livre lu.
- [ ] Aucun horaire après 21h30, coucher au plus tard 22h00 ; rien après une activité sportive le soir.

## Parents
- [ ] Une carte par enfant, chiffres cohérents avec l'écran de l'enfant.
- [ ] Donner un tampon → visible sur la carte d'élève de l'enfant.
- [ ] Mot du sensei → visible dans la journée de l'enfant.
- [ ] Ajouter une mission → visible tout de suite dans la carte corail « Nouvelle mission », au-dessus du chemin du jour, au jour choisi.
- [ ] Parent → Enfants → Missions ajoutées : date « à faire », « En double ? » (seulement même enfant, même matière, même consigne, même jour) ; 6 lignes à venir puis « Voir les autres » ; ouvrir une ligne ; **Modifier** (date, consigne) et
  **Supprimer** (confirmation) changent tout de suite la journée de l'enfant ; les missions passées sont dans « Passées ».
- [ ] Saisie rapide : l'aperçu reconnaît prénoms, dates et matières.
- [ ] Emploi du temps : **Prof absent** barre le cours, **Rétablir** l'annule.

## Paramètres
- [ ] Enfants : ajouter un enfant fictif **en mode démo**, l'ouvrir, l'archiver, le remettre.
- [ ] Primaire (`?demo&primaire#malo`) : finir la journée, voir le pliage dans « Ma collection », « Annuler ».
- [ ] Changer une couleur de héros : « C'est gardé », puis « Annuler ».
- [ ] Ouvrir une rubrique, revenir avec le « retour » du téléphone ; l'état sous le titre a suivi.
- [ ] Le menu des profils (téléphone) ouvre chaque profil, l’espace Parents et les Paramètres.

## Synchro
- [ ] Double-clic **Synchro planning** sur le PC : « Synchronisation réussie ».
- [ ] Le pied de page du site affiche l'heure de la dernière synchro avec un point vert.

## Lisibilité
- [ ] Polices : titres en Unbounded, texte en Atkinson Hyperlegible, logo コツ, « KOTSU » et 絆 en Dela Gothic One.
- [ ] Bandeau du haut sur une seule ligne sur ordinateur, quel que soit le profil.
- [ ] Rien de coupé ni de superposé sur un petit téléphone (largeur 360 px), bandeau compris, dans Paramètres aussi.

## Recette automatique
Avant une version importante : scripts de `tests/` (mise en page sur 4 largeurs, contrastes sur les 9 couleurs de héros, clavier, 85 parcours
en mode démo, saisie gardée et suppressions, écrans secondaires, ajout et archivage d'un enfant, primaire). Voir `tests/README.md`.
