# DESIGN.md — Académie Kizuna

La charte de l'appli en un seul fichier, lisible par une personne comme par une IA. Elle résume `docs/charte-graphique.md`
(la référence détaillée : logo, sceaux, grades) et fixe les règles de mise en page. Les variables correspondantes sont
déclarées au début de `site/index.html` (`--fs-*`, `--sp-*`, `--r-*`).

## Polices (rien d'autre)

- **Unbounded** : titres courts et chiffres des cartes.
- **Atkinson Hyperlegible** : tout le texte.
- **Dela Gothic One** : kanji, sceaux, logo.

## Tailles de texte (5)

| Nom | Taille | Variable | Usage |
|---|---|---|---|
| Grand titre | 28 px | `--fs-xl` | titre d'un écran |
| Titre | 22 px | `--fs-l` | titre d'une carte |
| Sous-titre | 18 px | `--fs-m` | titre d'une partie |
| Texte | 16 px | `--fs` | texte courant, champs, boutons |
| Petit texte | 14 px | `--fs-s` | précisions, étiquettes (jamais moins) |

Interligne 1,5. Majuscules espacées pour de courtes étiquettes seulement.

## Espacements

4 · 8 · 12 · 16 · 24 · 32 px (`--sp-1` à `--sp-6`), rien entre les deux.

## Coins arrondis

8 px pour les boutons et les champs (`--r-s`), 16 px pour les cartes (`--r-m`), complètement rond pour les pastilles.

## Boutons : trois styles, pas un de plus, jamais d'ombre

- Hauteur de 44 px au moins, texte **toujours centré** (même si le bouton est étiré par son voisin).
- **Principal** (`.btn`, `.cta`) : plein, **couleur du bandeau de l'écran** (couleur du héros de l'enfant ; graphite dans Parents),
  texte `--ctxt` (blanc, ou bleu nuit sur les couleurs claires). Un seul par écran, ou un seul par formulaire ouvert.
- **Secondaire** (`.btn.sec`, `.cta.sec`) : fond blanc, contour et texte de la même couleur.
- **Discret** (`.linkbtn`) : lien souligné. « Supprimer » (`.linkbtn.del`) est toujours discret, éloigné de « Modifier »,
  et demande la confirmation commune (voir « Ne rien perdre, ne rien effacer »).
- Variante **corail** (`.btn.coral`, essai sur « Accepter » des idées proposées) : corail profond `#D1432A`, texte blanc
  (4,6:1). Le corail clair `#FF6B4A` avec du blanc ne passe pas (2,8:1), et avec du texte sombre il alourdit la navigation.
- Le rouge `#C62E3A` est réservé aux sceaux. Le bouton de confirmation d'une suppression est corail foncé `#B83E25`.

## Tuiles d'action et onglets (0.30.0)

- **Tuile** : carte blanche, coins de 16 px, pictogramme maison de 44 px **au-dessus** du mot (sur une ligne seulement pour
  une tuile en pleine largeur, avec sa phrase d'explication). 2 colonnes sur téléphone, 4 sur ordinateur, regroupées sous
  de courts titres en majuscules espacées.
- **Une tuile ouverte prend tout l'écran** et commence par « ← Retour » ; une seule ouverte à la fois.
- **Onglets et choix à deux options** (« Une mission » / « Coller une liste », « À faire le… » / « À rendre le… ») :
  deux boutons côte à côte de même largeur, le choix actif au style Principal, l'autre au style Secondaire.
- **Pictogrammes** : uniquement ceux de l'appli (traits bleu nuit `#0D3B45` de 2,2, aplats jaune `#FFC93C`, rose `#FF8FB1`,
  lagon `#9CC9C2`, accent corail `#FF6B4A`), jamais une icône d'une autre collection.

## Aujourd'hui et Ma semaine (0.31.0)

- Sur téléphone, le chemin du jour se voit sans défiler ; un seul bouton plein (« Commencer »), dans le chemin.
- Le reste se replie (« Pour toi aujourd'hui », emploi du temps, « Mes propositions »).
- Un seul bloc « C'était comment ? » ; une coche se rattrape par « Annuler » (bandeau bleu nuit en haut).
- Changer de jour : la bande des 7 jours seulement ; ‹ › pour changer de semaine.

## Parents → Semaine (0.32.0)

- Sur téléphone, les alertes et les cartes des enfants tiennent sur le premier écran.
- **Une ligne par sujet**, qui s'ouvre au toucher (chevron ›) : alerte, historique, points difficiles, méthodes.
  Au-delà de 3 alertes : 3, puis « Voir les autres ».
- La semaine se change en haut, avec ‹ ›. Les explications vont dans « Aide », pas à l'écran.
- Seule « Synchro trop ancienne » reste ouverte, tout en haut.

## Ne rien perdre, ne rien effacer (0.33.0)

- Ce que l'enfant écrit se garde tout seul (« ✓ Tout est gardé ») : pas de bouton « Enregistrer » dans le carnet et la fiche.
- Un formulaire de Parents garde un brouillon sur l'appareil ; il n'est envoyé qu'avec son bouton.
- Une ligne fermée n'a aucun bouton ; ouverte : le détail, « Modifier », puis « Supprimer » 24 px plus bas.
- Une action faite en un toucher se rattrape avec « Annuler » (8 secondes) ; une vraie suppression demande la confirmation
  commune (`askDel`) : quoi, pour qui, « Garder » sous le doigt, « Oui, supprimer » à contour corail foncé.
- Chaque écran qu'on ouvre a son adresse : le « retour » du téléphone ramène un cran en arrière.

## Écrans secondaires (0.34.0)

- L'essentiel sur le premier écran, le reste en lignes à ouvrir (`.pline`) avec un résumé sous le titre ; « Nouveau » en pastille verte.
- **Un réglage montre son état** sous son titre et s'ouvre en plein écran, à sa propre adresse, avec « ← Paramètres ».
- Un réglage simple se garde tout seul : une seule ligne d'état (`.sst`) en haut de l'écran dit « ✓ C'est gardé ».
- Une couleur se choisit en la voyant : pastille avec son nom dessous, ✓ et cadre sur celle qui est choisie.
- Une heure se choisit dans une liste, elle ne se tape pas.
- Un pourcentage est toujours accompagné du nombre (« 3 / 14 missions = 21 % »).
- Écrire beaucoup de données d'un coup : d'abord un résumé, puis une confirmation.
- Exception voulue : le bouton du haut dans Paramètres montre l'icône seule (son nom reste lu par les lecteurs d'écran).

## Ajouter en plusieurs étapes (0.35.0)

- 3 étapes au plus, une question par carte ; « Étape 2 sur 3 » et trois traits jaunes `#FFE58A` dans le bandeau.
- Un seul bouton plein en bas (« Suivant », puis « Ajouter Zoé »), gris tant qu'il manque une réponse. Résumé avant d'ajouter.
- Ce qui n'existe pas encore est montré en pointillés avec « bientôt », jamais caché ni touchable.
- Un choix entre plusieurs sources : une carte par choix, rond à gauche, une phrase dessous.
- Après une étape, un double toucher n'appuie jamais sur l'écran suivant.

## Primaire : l'atelier d'origami (0.36.0)

- Fond bleu très clair `#E8F4F9`, cartes blanches à coins de 24 px, boutons et repères Lagon, avancée jaune `#FFC93C`.
- Texte de 18 px, lignes de mission de 76 px, rond de 48 px dans une zone de 76 px, boutons de 56 px. Une phrase courte par idée.
- Jamais de pourcentage ni de reproche : « Encore 2 plis ! », « Pas fini : 1 sur 4 ».
- **Papiers** : Soleil `#FFC93C`, Cerise `#FF8FB1`, Ciel `#7CC3E8`, Menthe `#7FD0B5`, Corail `#FF8A6E`, Doré `#D9A93A` ; chacun a une teinte
  claire, une foncée et un envers. Le nom ou l'état est toujours écrit, jamais la couleur seule.
- **Motifs** : CP uni, CE1 rayé, CE2 à pois, CM1 à vagues, CM2 étoilé (motifs japonais traditionnels).
- Pliages dessinés par nous (`scripts/origami.py`), en facettes, sans ombre ; pas encore trouvé = gris avec « ? ».

## Couleurs (règle 60-30-10)

- 60 % : fond `#F6F8F8` et cartes blanches.
- 30 % : bleu nuit `#0D3B45`, Lagon `#0E5E6F` ou la couleur du héros de l'élève.
- 10 % : accents (corail `#FF6B4A` pour les liserés, pastilles et détails). Pas de grands aplats orange ; le bouton principal prend la couleur du bandeau.
- Contraste du texte d'au moins 4,5:1 (3:1 pour les grands titres) ; jamais l'information par la couleur seule.

## Champs et textes

- Exemples grisés toujours précédés de « ex. » (`placeholder="ex. …"`), pour qu'on ne les prenne pas pour une valeur.
- Un exemple doit tenir dans son champ sur 360 px de large ; sinon le raccourcir ou élargir le champ.
- Noms de professeurs : initiales seulement (« M. X. ») dans les exemples et la démo.
- Un pictogramme est toujours accompagné de son mot (le bouton « Aide » porte l'ampoule et le mot).
- Mots de l'Académie : élève, mission, épreuve, mentor, grade, sceau. L'espace des adultes s'appelle **Parents**, partout.
- Les chapitres d'un livre s'affichent toujours dans l'ordre (1, 2, 3, 10).

## État de l'alignement du code (version 0.29.0)

Le code garde beaucoup de valeurs anciennes : une quarantaine de tailles de texte différentes, une quinzaine de
rayons de coins, des espacements hors échelle. Les boutons, les champs et les nouvelles variables suivent déjà ce
fichier ; le reste s'aligne **écran par écran** pendant les étapes 2 à 6 de la refonte, pour ne pas tout déplacer d'un coup.
