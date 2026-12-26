# Charte graphique — Académie KOTSU

Planches de référence (maquettes validées) : canevas « Identité visuelle du planning familial », planches 8 à 15.

## 1. Nom et ton

- **Nom** (0.39) : Académie KOTSU, toujours en capitales. *Kotsu* (コツ) = le coup de main ; *kotsukotsu* (こつこつ) = pas à pas, chaque jour.
  « KOTSU² » seulement dans le logo et les visuels. *Kizuna* (絆, le lien) reste dans l'appli : promotion, défi d'équipe, sceau.
- **Accroche** : « Devoirs, missions et organisation ».
- **Affichage** : « ACADÉMIE KOTSU » sur ordinateur (deux lignes : ACADÉMIE en petit, KOTSU en grand) ;
  « KOTSU » seul sur téléphone.
- **Vocabulaire** (0.22, direction « L'Académie, plus assumée ») : l'enfant est un **élève** ; un devoir est une
  **mission** ; une évaluation est une **épreuve** ; le parent est le **mentor** (entraîneur en retrait, peu de mots
  mais qui comptent) ; la progression se fait par **grades** (Recrue, Apprenti, Aspirant, Confirmé, Élite, Maître) ;
  l'année scolaire est une **promotion** ; la récompense rare est un **sceau** ; la fiche de l'enfant est sa
  **carte d'élève**, dans **Mon parcours**.
- **Mots à éviter** (trop liés à des œuvres connues) : ninja, village, bandeau frontal, chakra, jutsu, missions classées
  de D à S, « alter », devises célèbres.
- **Ton** : tutoiement pour les enfants, vouvoiement neutre dans les écrans parents ; phrases courtes ; encourager,
  ne jamais culpabiliser (une série qui s'arrête ne retire rien).
- Inspiration : l'univers manga (académies de héros), **sans** reprendre de nom, personnage ou visuel protégé.

## 2. Logo

Version « ombre bleue » (choisie le 26/12, dans l'appli depuis la 0.39 ; c'est le logo du 06/12 avec une ombre) :
- Carré corail `#FF6B4A` aux coins arrondis (24 % du côté), cadre blanc arrondi (70 % du côté), **コツ** en **Dela Gothic One** blanc avec une
  ombre nette Lagon `#0E5E6F`, en bas à droite (décalage : 1,8 % du côté, jamais floue).
  En petit (44 px et moins) : sans le cadre, décalage de 3 %.
- Nom : « ACADÉMIE » en Unbounded 600 espacé, corail foncé `#B83E25` sur fond clair ; « KOTSU » en Dela Gothic One, bleu nuit `#0D3B45`.
- Tailles : 40 px (bandeau), 64 px (création du compte), 72 px (accueil), 84 px (connexion).
- Icônes `site/icons/kotsu-*.png` : même dessin ; iPhone et « maskable » (Android) : corail jusqu'au bord, cadre réduit à 56 %
  sur « maskable » pour rester entier dans toutes les formes ; 32 px : sans cadre.
- Ne pas : changer la police, déformer コツ, l'utiliser sur un fond qui le fait disparaître.

## 3. Sceaux de l'Académie (ancien tampon)

- Carré arrondi rouge `#C62E3A`, double filet intérieur (rouge puis blanc), légèrement tourné (−8°),
  kanji blanc en **Dela Gothic One** : **努** (l'effort) pour le sceau individuel ; **絆** (le lien) réservé au
  défi d'équipe réussi ; **継** (la persévérance) possible plus tard. Sens vérifiés par le père le 26/11.
- **道** (le chemin) : en filigrane sur la carte de Mon parcours (blanc à 14 %), jamais seul comme libellé.
- Sur les cartes colorées : **contour blanc de 3 px et petite ombre** pour rester visible sur toutes les couleurs.

## 4. Typographie

| Usage | Police | Graisse |
|---|---|---|
| Titres, chiffres, noms sur les cartes | **Unbounded** | 800–900 (très gras sur les cartes) |
| Texte courant, formulaires | **Atkinson Hyperlegible** | 400 / 700 |
| Logo, kanji des sceaux et des insignes | **Dela Gothic One** | 400 (police naturellement très grasse) |

**Ces trois polices ne doivent pas être changées.** Atkinson Hyperlegible a été choisie pour la lisibilité
(caractères bien distincts, zéro barré). Chargement : Google Fonts.

## 5. Couleurs

### 5.1 Couleurs de l'Académie
| Nom | Code | Usage |
|---|---|---|
| Bleu nuit | `#0D3B45` | texte principal, cartes sombres |
| Lagon | `#0E5E6F` | couleur de marque, ombre du logo |
| Corail | `#FF6B4A` | logo, accent, rangs |
| Corail foncé | `#B83E25` | texte corail **sur fond clair** (contraste suffisant) |
| Corail clair | `#FF8A6E` | texte corail **sur fond sombre** |
| Menthe grise | `#9CC9C2` | bordures de cases à cocher |
| Fond | `#F6F8F8` | fond de page |
| Lignes | `#DCE7E6` | séparateurs, bordures de cartes |
| Rouge tampon | `#C62E3A` | tampon |

### 5.2 Couleurs de héros (une par profil, au choix dans Paramètres)
| Nom | Fond | Accent | Texte |
|---|---|---|---|
| Lagon | `#0E5E6F` | `#FF6B4A` | blanc |
| Sakura | `#C2366C` | `#FFD166` | blanc |
| Améthyste | `#5B3FA8` | `#FF8FB1` | blanc |
| Jade | `#14806D` | `#9FF5E1` | blanc |
| Graphite (parents) | `#3A4250` | `#FF6B4A` | blanc |
| Ombre | `#16181D` | `#E9C46A` | blanc |
| Brasier | `#C62E3A` | `#FFC93C` | blanc |
| Émeraude | `#1E7A4E` | `#F2C94C` | blanc |
| Éclair | `#F2B705` | `#16181D` | `#2B2100` |

Règle pour une nouvelle couleur : contraste d'au moins **4,5:1** entre le texte et le fond
(vérifié avant ajout ; ex. Jade a été foncé à `#14806D` pour cette raison).
Texte posé **sur la couleur d'accent** (0.26.1) : variable `--accfg`, même règle que le chiffre du bouclier
(`#FFE58A` si l'accent est sombre, sinon `#082A31`). Couleur du profil utilisée **comme texte sur fond clair** (liens,
jour en cours dans Semaine) : variable `--childfg` (couleur de texte du héros si son fond est clair, cas Éclair).
Le test de contraste passe sur les 9 couleurs.

## 6. Éléments

- **Carte d'élève / carte de profil** : fond couleur de héros + lignes de vitesse
  (`repeating-conic-gradient`, rayons blancs à 12 %), coins arrondis 24–28 px ; **insigne de grade gravé** (0.23 : bouclier couleur
  d'accent sans chevrons ; kanji du grade en filigrane, Dela Gothic One, 新 学 志 確 精 師, **bleu nuit `#082A31` à 36 %
  si l'accent est clair** (clarté ≥ 0,5), **blanc à 60 % sinon** ; texture de hachures fines ; double filet dès Apprenti ;
  lignes de vitesse dès Aspirant ; 1, 2 puis 3 étoiles dorées `#FFD166` à Confirmé, Élite, Maître ; bordure dorée à
  Maître ; grades non atteints sur fond gris `#E4ECEB` ; le kanji est décoratif, `aria-hidden`, le nom du grade est
  toujours écrit). Planches : canevas « Kizuna — insignes de grade », nom en Unbounded 900, grade
  dans une pastille. Pastilles de la carte : fond assombri (noir à 20 %), jamais éclairci, pour garder 4,5:1 sur toutes
  les couleurs de héros.
- **Cartes** : blanc, coins 22–24 px, ombre douce ; carte d'action principale avec ombre « marche » (6 px, couleur des lignes).
- **Boutons** (0.29) : trois styles seulement, sans ombre, détaillés dans `DESIGN.md` (racine du dépôt, qui fait foi pour les tailles de texte, espacements et coins) : **Principal** plein, couleur du bandeau de l'écran ; **Secondaire** à contour de cette couleur sur fond blanc ; **Discret** en lien souligné (« Supprimer », toujours confirmé). 44 px de haut au moins, texte centré, coins 8 px.
- **Chemin du jour** : ronds de 56 px (48 px sur téléphone) reliés par un trait de 4 px ; étape en cours entourée
  de la couleur d'accent ; étape faite remplie de la couleur de héros avec une coche.
- **Pictogrammes « autocollants »** (série 2) : dessin coloré dans un carré blanc arrondi, contour bleu nuit
  et ombre décalée de 2 px. Jeu : Devoir, Réviser, Lecture, Apprendre, Relire, Sac, Corvée, Rangement, Sport,
  Loisir, Repas, Coucher, Parcours (chemin et drapeau, 0.22). Tous à la même taille dans une liste.
- **Journée bouclée** : bandeau couleur d'accent à lignes de vitesse, titre et sous-titre en `--accfg` (0.26.1 ; avant :
  titre blanc ombré et sous-titre toujours `#082A31`, illisible en Éclair). Contraste de 5,4:1 à 14,2:1 selon la couleur.

## 7. Accessibilité

- Contraste du texte : 4,5:1 minimum (3:1 pour les grands titres gras).
- Zones à toucher : 44 × 44 px minimum.
- Contour de sélection clavier visible (3 px, couleur d'accent).
- Animations courtes et désactivées si le système demande « réduire les animations ».
- Ne jamais transmettre une information par la couleur seule (toujours un mot, un chiffre ou une icône).

## Aujourd'hui et Ma semaine (0.31)

- Bande des 7 jours : ✓ sur fond couleur de héros (bouclé), point (aujourd'hui), rond corail foncé (jour passé non terminé) ;
  la forme change, pas seulement la couleur.
- Bandeau « Annuler » : bleu nuit, en haut de l'écran, quelques secondes.

## Bandeau du haut (0.19)

- Pages enfants : logo, sections (pictogramme + nom), bouton de profil unique (menu), série de jours.
- Sections depuis la 0.22 : Aujourd'hui, Ma semaine, Emploi du temps, Bibliothèque, Mon parcours ; plus de flamme.
  Menu des profils : enfants, Parents, Conseils, puis **Paramètres toujours en dernier**. À droite, le bouton **Aide** (ampoule et mot) relance la visite guidée de l'écran.
- Écran moyen (901 à 1120 px) : pictogrammes seuls sauf la section ouverte ; nom en bulle (`title`) et pour les
  lecteurs d'écran. Téléphone : barre du bas (Aujourd'hui, Semaine, Horaires, Livres, Tampons).
- Ne pas revenir aux pictogrammes seuls partout : le survol n'existe pas sur téléphone et le nom aide les enfants.
