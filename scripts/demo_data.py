"""Famille fictive pour tester le planificateur et alimenter le mode démo du site.
Usage : python scripts/demo_data.py  -> écrit site/demo.json
"""
from __future__ import annotations

import json
import os
import sys
from datetime import date, timedelta

sys.path.insert(0, os.path.dirname(__file__))
import calendrier  # noqa: E402
import ed_fetch  # noqa: E402
import planner  # noqa: E402

CFG = {
    "dinner": "19h30",
    "big_clean_wd": 3,
    "sheets_wd": 6,
    "chores": ["Mettre la table", "Débarrasser + lave-vaisselle", "Aider à préparer le dîner"],
    "children": [
        {"id": "leo", "name": "Léo", "meta": "13 ans · 4e", "color": "#16788a", "level": "college", "sibling": "ines",
         "commute_min": 30, "bedtime": "21h15", "bedtime_sport": "21h30",
         "activities": [{"wd": 2, "start": "19h30", "end": "20h30", "label": "Judo", "sport": True},
                        {"wd": 3, "start": "17h00", "end": "18h00", "label": "Cours de piano"},
                        {"wd": 6, "start": "10h00", "end": "12h00", "label": "Football", "sport": True, "vacances": True}],
         "recurring": [{"due_wd": 6, "kind": "dev", "subject": "Piano", "text": "Piano : travailler le morceau (20 min)", "min": 20}]},
        {"id": "ines", "name": "Inès", "meta": "13 ans · 4e", "color": "#cc3f55", "level": "college", "sibling": "leo",
         "ed_same_as": "leo", "commute_min": 30, "bedtime": "21h15", "bedtime_sport": "21h30",
         "activities": [{"wd": 2, "start": "18h30", "end": "20h00", "label": "Basket", "sport": True},
                        {"wd": 4, "start": "19h00", "end": "20h30", "label": "Basket", "sport": True}]},
        {"id": "sarah", "name": "Sarah", "meta": "15 ans · 2nde", "color": "#6b4ca0", "level": "lycee",
         "commute_min": 30, "bedtime": "21h30", "bedtime_sport": "22h00",
         "activities": [{"wd": 3, "start": "18h00", "end": "19h00", "label": "Théâtre"}],
         "recurring": [{"on_wd": [1, 2, 3, 4], "kind": "lec", "text": "Lecture personnelle : 20 pages", "min": 30}]},
    ],
}

COLLEGE = {1: [("8h00", "8h55", "TECHNOLOGIE"), ("8h55", "9h50", "HISTOIRE-GEOGRAPHIE"), ("10h05", "11h00", "FRANCAIS"), ("13h25", "14h20", "ESPAGNOL LV2"), ("15h30", "16h25", "ANGLAIS LV1")],
           2: [("8h00", "8h55", "EDUCATION MUSICALE"), ("10h05", "11h00", "MATHEMATIQUES"), ("15h30", "17h00", "EPS")],
           4: [("8h00", "8h55", "ARTS PLASTIQUES"), ("10h05", "11h00", "FRANCAIS"), ("14h20", "15h15", "SVT"), ("15h30", "16h25", "ANGLAIS LV1")],
           5: [("8h00", "8h55", "PHYSIQUE-CHIMIE"), ("8h55", "9h50", "HISTOIRE-GEOGRAPHIE"), ("11h00", "11h55", "MATHEMATIQUES"), ("15h30", "16h25", "ANGLAIS LV1")]}
LYCEE = {1: [("8h00", "8h55", "FRANCAIS"), ("13h25", "14h20", "MATHEMATIQUES"), ("16h25", "17h00", "EPS")],
         2: [("8h00", "9h20", "SVT"), ("9h20", "10h55", "PHYSIQUE-CHIMIE"), ("14h20", "15h15", "MATHEMATIQUES")],
         3: [("8h00", "9h50", "ANGLAIS LV1"), ("10h05", "11h00", "MATHEMATIQUES")],
         4: [("10h05", "11h00", "FRANCAIS"), ("14h20", "15h15", "HISTOIRE-GEOGRAPHIE"), ("16h25", "17h00", "FRANCAIS")],
         5: [("8h00", "9h50", "ALLEMAND LV2"), ("13h25", "14h20", "SES"), ("15h30", "17h00", "SNT")]}


def schedule(tpl, monday):
    raw = []
    for i in range(14):
        d = monday + timedelta(days=i)
        for s, e, subj in tpl.get(d.weekday() + 1, []):
            raw.append({"start_date": f"{d.isoformat()} {s.replace('h', ':')}", "end_date": f"{d.isoformat()} {e.replace('h', ':')}", "matiere": subj, "isAnnule": False})
    return ed_fetch.normalize_schedule(raw)


def homework(monday):
    D = lambda n: (monday + timedelta(days=n)).isoformat()  # noqa: E731
    college_raw = {
        D(1): [{"matiere": "MATHEMATIQUES", "aFaire": {"contenu": "Exercices n° 12, 14 et 17 page 62"}, "interrogation": False},
               {"matiere": "EDUCATION MUSICALE", "aFaire": {"contenu": "QCM sur le rythme : apporter la tablette"}, "interrogation": True}],
        D(3): [{"matiere": "FRANCAIS", "aFaire": {"contenu": "Apprendre par cœur la leçon sur les propositions subordonnées"}, "interrogation": False},
               {"matiere": "FRANCAIS", "aFaire": {"contenu": "Lire le chapitre 3 du roman et faire un résumé de 5 lignes"}, "interrogation": False}],
        D(4): [{"matiere": "PHYSIQUE-CHIMIE", "aFaire": {"contenu": "Évaluation sur les atomes et les molécules"}, "interrogation": True},
               {"matiere": "HISTOIRE-GEOGRAPHIE", "aFaire": {"contenu": "Apprendre le vocabulaire du chapitre 4"}, "interrogation": False}],
        D(7): [{"matiere": "ANGLAIS LV1", "aFaire": {"contenu": "Rédiger 10 lignes sur votre dernier voyage"}, "interrogation": False}],
    }
    lycee_raw = [
        {"date": D(0), "matiere": "MATHEMATIQUES", "contenu": "Exercices 7 et 11 du polycopié", "interrogation": False},
        {"date": D(3), "matiere": "MATHEMATIQUES", "contenu": "Évaluation d'automatismes sur les fiches 1 à 4", "interrogation": True},
        {"date": D(3), "matiere": "SES", "contenu": "DS de 2h sur les chapitres 1 et 3", "interrogation": True},
        {"date": D(4), "matiere": "SNT", "contenu": "Préparer le passage oral sur Internet", "interrogation": False},
        {"date": D(7), "matiere": "FRANCAIS", "contenu": "Fiche d'analyse du texte : analyser les quatre mouvements", "interrogation": False},
    ]
    return ed_fetch.normalize_homework(college_raw), ed_fetch.normalize_homework(lycee_raw)


# profil de primaire, montré seulement avec « ?demo&primaire » (0.36.0) : la famille de la démo reste la même pour la recette
MALO = {"id": "malo", "name": "Malo", "meta": "8 ans · CE2", "level": "primaire", "source": "aucun", "max_min": 20, "coche": "seul", "paper": "Soleil",
        "school_fallback": {j: ["8h30", "16h30"] for j in "1245"}, "commute_min": 15, "bedtime": "20h30", "bedtime_sport": "20h45",
        "activities": [{"wd": 3, "start": "14h00", "end": "15h30", "label": "Dessin"}]}


def primaire(monday, off):
    """Trois semaines de missions pour Malo : une ou deux par jour d'école, une dictée le vendredi."""
    J = [("Français", "Lire la page 12", "lec"), ("Maths", "Réciter la table de 6 (5 min)", "app"), (None, "Apprendre la poésie", "app"), ("Maths", "Exercice 3 page 40", "dev"),
         (None, "Lire mon livre", "lec"), ("Histoire", "Relire la leçon", "app"), (None, "Écrire 3 phrases sur mon week-end", "dev")]
    ex, n = [], 0
    for w in (0, 1):
        for i, nb in ((0, 2), (1, 2), (2, 1), (3, 2), (4, 1), (6, 1)):
            for _ in range(nb):
                m, t, k = J[n % len(J)]
                n += 1
                ex.append({"id": f"p{n}", "child": "malo", "due": (monday + timedelta(days=7 * w + i + 1)).isoformat(), "subject": m, "text": t, "kind": k})
        ex.append({"id": f"pd{w}", "child": "malo", "due": (monday + timedelta(days=7 * w + 4)).isoformat(), "subject": "Dictée", "text": "Les mots de la liste 4", "kind": "rev"})
    cfg, wk = dict(CFG, children=[MALO]), {}
    for w in (-1, 0, 1):
        lun = monday + timedelta(days=7 * w)
        wk[lun.isoformat()] = planner.build_week(cfg, lun, {}, ex, today=lun, off=off)["children"]["malo"]
    return {"child": MALO, "weeks": wk, "extras": ex, "won": [(monday - timedelta(days=x)).isoformat() for x in (6, 5, 4)],
            "stamps": [{"id": "sp", "child": "malo", "title": "Ta poésie, dite sans regarder", "message": "Bravo Malo !", "date": (monday - timedelta(days=4)).isoformat(), "created_at": (monday - timedelta(days=4)).isoformat() + "T18:00:00"}]}


def demo(today: date) -> dict:
    """Toute la famille fictive, datée par rapport à « today »."""
    monday = today - timedelta(days=today.weekday())
    hw_c, hw_l = homework(monday)
    hw_l = hw_l + [{"due": (monday + timedelta(days=1)).isoformat(), "subject": "SVT", "text": "Pas cours : la professeure est en formation."}]
    data = {"leo": {"homework": hw_c, "schedule": schedule(COLLEGE, monday)},
            "ines": {"homework": hw_c, "schedule": schedule(COLLEGE, monday)},
            "sarah": {"homework": hw_l, "schedule": schedule(LYCEE, monday)}}
    # missions ajoutées datées par rapport au jour de génération (des dates fixes passeraient vite) :
    # x1 demain, x2 et son doublon x3 après-demain (la recette des parcours utilise les mêmes écarts)
    extras = [{"id": "x1", "child": "sarah", "due": (today + timedelta(days=1)).isoformat(), "subject": "Anglais", "text": "Apprendre le vocabulaire de la leçon 5", "kind": "app"},
              {"id": "x2", "child": "leo", "due": (today + timedelta(days=2)).isoformat(), "subject": "Maths", "text": "Exercices 4 à 7 page 52", "kind": "dev"},
              {"id": "x3", "child": "leo", "due": (today + timedelta(days=2)).isoformat(), "subject": "Maths", "text": "Exercices 4 à 7 page 52", "kind": "dev"}]
    # trois semaines : la précédente (pour les semaines tenues), celle en cours, la suivante
    prev_monday = monday - timedelta(days=7)
    # semaine précédente : des vacances d'exemple (0.25), sans cours ni devoirs ; rentrée le lundi de la semaine en cours
    periods = [{"l": "Vacances (exemple)", "start": (prev_monday - timedelta(days=2)).isoformat(), "end": monday.isoformat()}]
    off = calendrier.off_days(prev_monday - timedelta(days=7), monday + timedelta(days=13), periods)
    cal = {"zone": "C", "etat": "api", "next": None}
    data_prev = {"leo": {"homework": [], "schedule": []}, "ines": {"homework": [], "schedule": []}, "sarah": {"homework": [], "schedule": []}}
    # la veille de la rentrée connaît l'emploi du temps du lundi
    for k in ("leo", "ines", "sarah"):
        data_prev[k]["schedule"] = [c for c in data[k]["schedule"] if c["date"] == monday.isoformat()]
    w0 = planner.build_week(CFG, prev_monday, data_prev, [], today=prev_monday, off=off)
    w1 = planner.build_week(CFG, monday, data, extras, prev_week=w0, today=monday, off=off)
    w2 = planner.build_week(CFG, monday + timedelta(days=7), data, extras, today=monday, off=off)
    for w in (w0, w1, w2):
        w["calendrier"] = cal
    out = {"settings": {"famille": CFG}, "plans": [{"week_start": w["week_start"], "data": w, "source": "auto"} for w in (w0, w1, w2)],
           "checks": {}, "extras": extras, "sync": {"status": "ok", "ran_at": today.isoformat() + "T17:05:00", "message": "Démo : données fictives."},
           "ideas": [{"id": "d1", "child": "tous", "kind": "sortie", "title": "Cinéma entre amis", "detail": "Séance de l’après-midi", "date": (monday + timedelta(days=5)).isoformat(), "time": "15h00"},
                     {"id": "d2", "child": "leo", "kind": "echecs", "title": "Partie d’échecs avec papa", "detail": "Ouverture italienne"},
                     {"id": "d3", "child": "sarah", "kind": "lecture", "title": "Lire « Le Petit Prince »", "detail": "Lecture plaisir, sans résumé"},
                     {"id": "d4", "child": "ines", "proposed_by": "ines", "status": "proposee", "kind": "sortie", "title": "Patinoire avec mes amies", "detail": "Samedi après le match", "date": (monday + timedelta(days=5)).isoformat()},
                     {"id": "d5", "child": "leo", "proposed_by": "leo", "status": "ok", "kind": "sport", "title": "Vélo au parc dimanche matin", "detail": "Avec le casque, retour pour midi", "date": (monday + timedelta(days=6)).isoformat(),
                      "original": {"title": "Vélo au parc samedi", "detail": "Toute la journée", "date": (monday + timedelta(days=5)).isoformat()}, "mentor_note": "Samedi, il y a le match : on garde dimanche matin."}],
           "stamps": [{"id": "s1", "child": "leo", "title": "SVT : la digestion", "note": "17/20", "message": "Tes révisions ont payé !", "date": (monday - timedelta(days=3)).isoformat(), "created_at": (monday - timedelta(days=3)).isoformat() + "T19:00:00"}],
           "reading": [{"id": "r1", "child": "ines", "title": "Le Comte de Monte-Cristo (version abrégée)", "author": "Alexandre Dumas", "pages": 250,
                        "started": (monday - timedelta(days=6)).isoformat(), "status": "en_cours", "book_id": None, "sheet": {},
                        "notes": {"epoque": "1815, sous la Restauration", "narrateur": "il",
                                  "persos": [{"c": "Edmond Dantès", "t": "jeune marin de 19 ans, héros de l'histoire"}, {"c": "Mercédès", "t": "sa fiancée"}, {"c": "Fernand", "t": "cousin de Mercédès, jaloux d'Edmond"}],
                                  "lieux": [{"c": "Marseille", "t": "là où tout commence"}, {"c": "Château d'If", "t": "la prison sur une île"}],
                                  "chapitres": [{"c": "1", "t": "Edmond rentre au port et doit devenir capitaine."}, {"c": "2", "t": "Il retrouve son père et prépare son mariage."}, {"c": "4", "t": "Fernand et Danglars écrivent une lettre pour le dénoncer."}, {"c": "3", "t": "Fernand, jaloux, rôde autour de Mercédès."}],
                                  "passages": [{"c": "31", "t": "L'arrestation pendant le repas de fiançailles : tout bascule."}, {"c": "12", "t": "Edmond promet à son père qu'il ne manquera plus de rien."}]}}],
           "tips": [{"id": "t1", "title": "Lire le sujet deux fois", "body": "Avant de commencer un exercice, lire l'énoncé deux fois et souligner ce qui est demandé. Beaucoup d'erreurs viennent d'une consigne mal lue.", "source_type": "prof", "source": "M. R.", "subject": "Maths", "moments": "dev,rev", "child": "tous", "active": True},
                    {"id": "t2", "title": "Trois passages pour un livre", "body": "Un premier survol pour voir la structure, une lecture attentive, puis un retour sur les passages clés : c'est ainsi qu'on retient l'essentiel d'un livre.", "source_type": "livre", "source": "Un livre sur l'art de lire", "subject": "", "moments": "lec", "child": "tous", "active": True}],
           "teacher_notes": [{"id": "n1", "child": "leo", "date": (monday - timedelta(days=4)).isoformat(), "source": "mail", "subject": "Mathématiques", "teacher": "Mme M.", "tone": "mixte",
                              "original": "Léo comprend vite mais bavarde beaucoup et oublie souvent son matériel.", "kid_strengths": "Ta professeure trouve que tu comprends vite.",
                              "kid_expect": "Elle attend que tu écoutes jusqu'au bout et que tu aies ton matériel à chaque cours.", "kid_next": "Ton appréciation du trimestre peut être excellente si tu t'y tiens.",
                              "goal": "Vérifier mon sac le soir avec la liste du lendemain", "goal_active": True, "shared": True},
                             {"id": "n2", "child": "sarah", "date": (monday - timedelta(days=8)).isoformat(), "source": "reunion", "subject": "Français", "teacher": "M. B.", "tone": "positif",
                              "original": "Excellente lectrice, analyses fines.", "kid_strengths": "Ton professeur est impressionné : tu lis vite et tes analyses des personnages sont fines.",
                              "kid_expect": "Il t'encourage à continuer à lire beaucoup.", "kid_next": None, "goal": None, "goal_active": True, "shared": True}],
           "books": [{"id": "b1", "child": "leo", "title": "Le Petit Prince", "author": "Antoine de Saint-Exupéry", "pages": 96, "finished": (monday - timedelta(days=9)).isoformat()},
                     {"id": "b2", "child": "leo", "title": "L'Île au trésor", "author": "Robert Louis Stevenson", "pages": 320, "finished": (monday - timedelta(days=2)).isoformat()},
                     {"id": "b3", "child": "sarah", "title": "Antigone", "author": "Jean Anouilh", "pages": 122, "finished": (monday - timedelta(days=5)).isoformat()}],
           "challenges": [{"id": "c1", "title": "La maison rangée, tous ensemble", "detail": "Chacun range sa chambre et une pièce commune avant dimanche soir.", "due": (monday + timedelta(days=6)).isoformat(), "reward": "Une sortie au cinéma en famille", "status": "en_cours", "created_at": monday.isoformat() + "T08:00:00"}],
           "sensei": [{"id": "m1", "child": "tous", "text": "Belle semaine à tous ! Les évaluations se préparent sur 3 jours : on commence ce soir.", "created_at": monday.isoformat() + "T07:30:00"}]}
    out["primaire"] = primaire(monday, off)
    return out


# ---------------------------------------------------------------- famille 0 : la même famille, dans la base (0.37.0)
FAMILLE_0 = dict(CFG, children=CFG["children"] + [MALO])
TABLES_0 = {"extras": "extras", "ideas": "ideas", "stamps": "stamps", "reading": "reading", "tips": "tips", "teacher_notes": "teacher_notes",
            "books": "books", "challenges": "challenges", "sensei_messages": "sensei"}


def devoirs_0(weeks: list[date]) -> dict:
    """Ce que l'ENT rendrait pour Léo, Inès et Sarah sur ces semaines."""
    col, lyc, sc, sl = [], [], [], []
    for lun in weeks:
        c, l = homework(lun)
        col, lyc = col + c, lyc + l
        fin = (lun + timedelta(days=7)).isoformat()
        sc += [x for x in schedule(COLLEGE, lun) if x["date"] < fin]
        sl += [x for x in schedule(LYCEE, lun) if x["date"] < fin]
    return {"leo": {"homework": col, "schedule": sc}, "ines": {"homework": col, "schedule": sc}, "sarah": {"homework": lyc, "schedule": sl}}


def remplir_0(db, today: date):
    """Première synchro de la famille 0 : ses réglages et ses exemples. Ensuite : seulement de nouvelles missions pour Malo quand il n'en a plus."""
    monday, neuf = today - timedelta(days=today.weekday()), not db.get("settings", "select=key&key=eq.famille")
    if neuf:
        d = demo(today)
        for table, cle in TABLES_0.items():
            if db.get(table, "select=family_id&limit=1"):
                continue   # déjà écrit par un premier essai interrompu : ne pas répéter
            for r in d[cle] + (d["primaire"]["stamps"] if cle == "stamps" else []):
                db.insert(table, {k: v for k, v in r.items() if k != "id"})   # la base donne ses propres identifiants
    # les réglages en dernier : si un envoi échoue avant, tout sera refait à la synchro suivante
    malo = db.get("extras", "select=due&child=eq.malo&order=due.desc&limit=1")
    fin = malo[0]["due"] if malo else today.isoformat()
    if fin < (today + timedelta(days=3)).isoformat():
        for r in primaire(monday, {})["extras"]:
            if r["due"] > fin:
                db.insert("extras", {k: v for k, v in r.items() if k != "id"})
    if neuf:
        db.upsert("settings", [{"key": "famille", "value": FAMILLE_0}])


def main():
    out = demo(date.today())
    target = os.path.join(os.path.dirname(__file__), "..", "site", "demo.json")
    with open(target, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    return out


if __name__ == "__main__":
    o = main()
    for p in o["plans"][:1]:
        for cid, ch in p["data"]["children"].items():
            print("=====", cid)
            for day, bl in ch["blocks"].items():
                print("--", day, ch["school"][day])
                for b in bl:
                    print("   ", b["t"].rjust(5), b["k"].ljust(5), b["l"][:80])
