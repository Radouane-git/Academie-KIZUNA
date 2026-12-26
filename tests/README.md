# Recette automatique (mode démo)

Scripts Playwright qui déroulent la recette sur la famille fictive de la démo (`?demo`), sans toucher aux vraies données.
Ils servent avant chaque version importante, en complément de la liste `docs/recette.md`.

```bash
cd site && python3 -m http.server 8765 &      # le site en local
python3 tests/recette_mise_en_page.py         # 4 largeurs : débordements, bandeau sur une ligne, zones < 44 px, erreurs JS
python3 tests/recette_contrastes.py           # contraste du texte (4,5:1, ou 3:1 pour les grands titres), puis écrans des enfants dans les 9 couleurs de héros, journée bouclée
python3 tests/recette_clavier.py              # contour visible à chaque élément atteint avec Tab
python3 tests/recette_parcours.py             # 85 parcours : Parents → Semaine sur un écran, chemin du jour sans défiler, Annuler, Je fais le point, tuiles des Actions, A10 (saisie rapide), Commencer, cocher, livres, sceau, message du mentor, mission (ajouter, modifier, supprimer), alerte traitée, contre-proposition…
python3 tests/recette_coches.py               # plus de 1 000 coches : une coche reste cochée après relecture (fausse base)
python3 tests/recette_saisie.py              # ne rien perdre, ne rien effacer : saisie gardée, réseau coupé, deux appareils (fausse base), double toucher, brouillons
python3 tests/recette_secondaires.py         # Mon parcours (semaine tenue recalculée coche après coche), Conseils du jour, Paramètres gardés tout seuls, sauvegarde et remise (fausse base)
python3 tests/recette_enfants.py            # Paramètres → Enfants : ajouter en 3 étapes, modifier, archiver, remettre, défis d’équipe acquis (3 largeurs, puis fausse base)
python3 tests/recette_primaire.py           # primaire et atelier d’origami : 5 classes et 5 largeurs, plis, collection, minuteur, réglages, fausse base et hors ligne
python3 tests/recette_missions_enfant.py    # un enfant propose une mission ou une liste, un parent valide (3 largeurs, fausse base, synchro)
python3 tests/recette_missions_jour.py      # une mission saisie à la main n'apparaît que le jour choisi, une seule fois (fausse base, vraie synchro)
python3 tests/recette_renommage.py           # Kizuna → KOTSU : rien de perdu sur l'appareil, ancienne adresse renvoyée à la nouvelle (sert lui-même le site)
python3 tests/recette_carnet.py              # fiche du carnet de lecture : ordre des chapitres et des pages, impression sans boutons, fichier Word (téléphone et ordinateur)
```

Plusieurs familles (0.37), sur un PostgreSQL local, jamais sur la vraie base : `psql -v ON_ERROR_STOP=1 <base> -f tests/cloison_familles.sql`
(une famille essaie de lire, modifier, effacer chez l'autre) et `python3 tests/recette_familles.py <base>` (site et synchro avec trois
familles, grâce à `tests/mini_base.py` qui imite Supabase). La base d'essai doit d'abord contenir la famille de démo et le
schéma, **sans droits donnés d'office** (pas de « alter default privileges »), comme un vrai projet Supabase (leçon de la 0.37.1).

Préversion : donner son adresse en argument, ex. `python3 tests/recette_parcours.py "http://localhost:8765/preview/?demo"`
(même chose pour les autres scripts) ; comparer avec le résultat sur la production, seules les différences comptent.

Chrome est trouvé tout seul par `tests/navigateur.py` : `/usr/bin/google-chrome` sous Linux, ou les emplacements
habituels sous Windows (`py -m pip install playwright`, puis `py` à la place de `python3`) ; un autre chemin se donne
avec la variable `KOTSU_CHROME`. Les fichiers produits (captures, PDF) vont dans le dossier temporaire du système (`/tmp` sous Linux).
`recette_parcours.py` date les missions ajoutées de la démo par rapport au jour du test (`DECALE`), pour ne pas
dépendre de la date à laquelle `site/demo.json` a été régénéré. Vacances et jours fériés : `python3 tests/simulation_vacances.py` (sans réseau). Enfants ajoutés, archivés ou sans EcoleDirecte : `python3 tests/simulation_enfants.py` (sans réseau). Planning du primaire : `python3 tests/simulation_primaire.py [ancien_planner.py]` (sans réseau). Synchro quand EcoleDirecte est fermé en vacances : `python3 tests/simulation_ent_ferme.py` (sans réseau). Les autres règles du planning se vérifient à part, en simulant
plusieurs semaines avec `scripts/demo_data.py` et `planner.build_week` (voir le skill du projet).
