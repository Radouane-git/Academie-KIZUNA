"""Planning d'un enfant de primaire (0.36.0), sur 6 semaines, deux synchros par jour. Famille fictive, sans réseau.

Vérifie : durée au plus par soir, rien pendant l'école ni après le dîner, coucher jamais décalé, vacances, identifiants stables,
et surtout : ajouter un enfant de primaire ne change rien au planning des autres.
Usage : python3 tests/simulation_primaire.py [ancien_planner.py]   (avec un ancien planificateur : comparaison pour les grands)
"""
from __future__ import annotations

import copy
import importlib.util
import os
import random
import sys
from datetime import date, timedelta

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import calendrier  # noqa: E402
import demo_data as dd  # noqa: E402
import planner as P  # noqa: E402

E, N = [], [0]
MATS = [("Français", "Lire la page 12", "lec"), ("Maths", "Table de 6 à réciter", "app"), ("", "Apprendre la poésie (5 min)", "app"),
        ("Maths", "Exercice 3 page 40", "dev"), ("", "Écrire 5 phrases (20 min)", "dev"), ("Dictée", "Mots de la liste 4", "rev"), ("Histoire", "Relire la leçon", "app")]


def ok(c, msg):
    N[0] += 1
    if not c:
        E.append(msg)


def kid(k="CE2", **x):
    fin = x.pop("fin", "16h30")
    f = {str(j): ["8h30", fin] for j in (1, 2, 4, 5)}
    if x.pop("mer", False):
        f["3"] = ["8h30", "11h30"]
    return dict({"id": "malo", "name": "Malo", "meta": "Élève · " + k, "level": "primaire", "source": "aucun", "school_fallback": f,
                 "bedtime": "20h30", "bedtime_sport": "20h45", "commute_min": 15, "activities": []}, **x)


def semaine(cfg, lun, data, ex, **k):
    return P.build_week(cfg, lun, data, ex, **k)


def main():
    rnd = random.Random(36)
    lundi = date(2026, 11, 30)
    per = [{"l": "Vacances de Noël", "start": "2026-12-19", "end": "2027-01-04"}]
    off = calendrier.off_days(lundi - timedelta(days=7), lundi + timedelta(days=60), per)
    variantes = [kid("CP"), kid("CE1", max_min=30, mer=True), kid("CE2"), kid("CM1", bedtime="20h00", activities=[{"wd": 2, "start": "17h30", "end": "18h30", "label": "Judo", "sport": True}, {"wd": 3, "start": "14h00", "end": "15h30", "label": "Dessin"}]),
                 kid("CM2", max_min=60, fin="18h00"), kid("CM2", activities=[{"wd": 4, "start": "18h30", "end": "19h45", "label": "Natation", "sport": True}])]
    for v in variantes:
        cfg = copy.deepcopy(dd.CFG)
        cfg["children"].append(v)
        sans = copy.deepcopy(dd.CFG)
        nom, mx = v["meta"] + f" ({P.max_min(v)} min)", P.max_min(v)
        plans, plans0 = {}, {}
        for w in range(6):
            lun = lundi + timedelta(days=7 * w)
            hc, hl = dd.homework(lun)
            data = {"leo": {"homework": hc, "schedule": dd.schedule(dd.COLLEGE, lun)}, "ines": {"homework": hc, "schedule": dd.schedule(dd.COLLEGE, lun)}, "sarah": {"homework": hl, "schedule": dd.schedule(dd.LYCEE, lun)}}
            ex = []
            for i in range(7):
                for q in range(rnd.randint(0, 2)):
                    s, t, k = rnd.choice(MATS)
                    ex.append({"id": f"{w}{i}{q}", "child": "malo", "due": (lun + timedelta(days=i + 1)).isoformat(), "subject": s or None, "text": t, "kind": k})
            for i in range(7):
                jour = lun + timedelta(days=i)
                for _ in range(2):
                    k = dict(today=jour, off=off)
                    a = semaine(cfg, lun, data, ex, prev_week=plans.get(w - 1), frozen=plans.get(w), **k)
                    b = semaine(sans, lun, data, ex, prev_week=plans0.get(w - 1), frozen=plans0.get(w), **k)
                    ok(all(a["children"][c] == b["children"][c] for c in ("leo", "ines", "sarah")), f"{nom} : le planning des grands change ({jour})")
                    if w in plans and i:
                        for dk, bl in plans[w]["children"]["malo"]["blocks"].items():
                            ok(dk >= jour.isoformat() or a["children"]["malo"]["blocks"][dk] == bl, f"{nom} : jour passé modifié {dk}")
                            if dk >= jour.isoformat():
                                old = {x["id"] for x in bl if x.get("x") and x["k"] != "rev"}
                                ok(old <= {x.get("id") for x in a["children"]["malo"]["blocks"][dk]}, f"{nom} : identifiant perdu {dk}")
                    plans[w], plans0[w] = a, b
            ch = plans[w]["children"]["malo"]
            vus = [x.get("xid") for bl in ch["blocks"].values() for x in bl if x.get("x")]
            for e in ex:
                jf = date.fromisoformat(e["due"]) - timedelta(days=1)
                if e["kind"] != "rev" :
                    ok(any(x.get("id") == f"malo|{jf}|x|{e['id']}" for x in ch["blocks"][jf.isoformat()]), f"{nom} : mission perdue {e} ")
                    ok(vus.count(e["id"]) == 1, f"{nom} : mission en double {e}")
            for dk, bl in ch["blocks"].items():
                d, dq = date.fromisoformat(dk), dk in off
                taches = [x for x in bl if x.get("id")]
                ok(len({x["id"] for x in taches}) == len(taches), f"{nom} : identifiants en double {dk}")
                ok(1 <= len(taches) <= 9, f"{nom} : {len(taches)} missions le {dk}")
                ec = None if dq else v["school_fallback"].get(str(P.jsw(d)))
                for x in bl:
                    t = P.m(x["t"])
                    if x.get("id"):
                        ok(not ec or not (P.m(ec[0]) <= t < P.m(ec[1])), f"{nom} : mission pendant l'école {dk} {x}")
                        ok(x.get("over") or t < P.m("19h30"), f"{nom} : mission après le dîner {dk} {x}")
                    for w_ in ("EcoleDirecte", "Collège", "lave-vaisselle"):
                        ok(w_ not in x["l"] + x.get("d", ""), f"{nom} : mot de grand {dk} {x}")
                bed = P.m([x for x in bl if x["k"] == "dodo"][-1]["t"])
                hab = P.m(v["bedtime"])
                ok(bed <= hab + 60 and (dq or bed in (hab, P.m(v["bedtime_sport"]))), f"{nom} : coucher {bed} le {dk}")
                sac = any(x["l"] == "Préparer mon sac" for x in bl)
                dem = d + timedelta(days=1)
                ok(sac == (dem.isoformat() not in off and str(P.jsw(dem)) in v["school_fallback"]), f"{nom} : sac le {dk}")
                tot = sum(x.get("min", 0) for x in bl if x["k"] in ("dev", "app", "rev", "lec"))
                if tot > mx and dk == (lun + timedelta(days=6)).isoformat():
                    ok(any("trop de devoirs" in n[0] for n in plans[w]["notes"]), f"{nom} : dépassement non signalé {dk}")
                sport = [x for x in bl if x["k"] == "act" and ("Judo" in x["l"] or "Natation" in x["l"])]
                for x in taches:
                    if sport and x["k"] in ("dev", "app", "rev") and not x.get("over"):
                        ok(P.m(x["t"]) < P.m(sport[0]["t"]), f"{nom} : devoir après le sport {dk} {x}")
            ok(ch["school"][lun.isoformat()].startswith("École") or lun.isoformat() in off, f"{nom} : libellé {ch['school']}")
    if len(sys.argv) > 1:     # ancien planificateur : rien ne doit changer pour les collégiens et la lycéenne
        spec = importlib.util.spec_from_file_location("ancien", sys.argv[1]); A = importlib.util.module_from_spec(spec); spec.loader.exec_module(A)
        for w in range(14):
            lun = date(2026, 11, 2) + timedelta(days=7 * w)
            hc, hl = dd.homework(lun)
            data = {"leo": {"homework": hc, "schedule": dd.schedule(dd.COLLEGE, lun)}, "ines": {"homework": hc, "schedule": dd.schedule(dd.COLLEGE, lun)}, "sarah": {"homework": hl, "schedule": dd.schedule(dd.LYCEE, lun)}}
            ex = [{"id": 1, "child": "leo", "due": (lun + timedelta(days=3)).isoformat(), "subject": "Maths", "text": "Ex 4 page 5", "kind": "dev"}]
            for i in range(7):
                k = dict(today=lun + timedelta(days=i), off=off)
                ok(A.build_week(copy.deepcopy(dd.CFG), lun, data, ex, **k) == P.build_week(copy.deepcopy(dd.CFG), lun, data, ex, **k), f"ancien ≠ nouveau, semaine du {lun}")
    print("\n".join(sorted(set(E))[:30]))
    print(f"{N[0]} vérifications, {len(E)} erreur(s)")
    return 1 if E else 0


if __name__ == "__main__":
    sys.exit(main())
