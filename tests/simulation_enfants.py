"""Simulation de la synchro avec des enfants ajoutés, archivés ou sans EcoleDirecte (0.35.0).

Famille fictive, aucun accès réseau : faux Supabase en mémoire, EcoleDirecte simulé (voir simulation_ent_ferme.py).
Usage : python3 tests/simulation_enfants.py
"""
from __future__ import annotations

import copy
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
sys.path.insert(0, os.path.join(ROOT, "tests"))
import calendrier  # noqa: E402
import demo_data  # noqa: E402
import ed_fetch  # noqa: E402
import simulation_ent_ferme as sf  # noqa: E402
import simulation_vacances as sv  # noqa: E402
import sync  # noqa: E402

ERRORS, N = [], [0]
FETCH = ed_fetch.fetch
S1, S2 = "2026-11-30", "2026-12-07"
HEURES = {"1": ["8h30", "16h30"], "2": ["8h30", "16h30"], "3": ["8h30", "12h30"], "4": ["8h30", "16h30"], "5": ["8h30", "16h30"]}


def check(cond, msg):
    N[0] += 1
    if not cond:
        ERRORS.append(msg)


def mn(t):
    h, m = t.split("h")
    return int(h) * 60 + int(m or 0)


def famille(**chg):
    cfg = copy.deepcopy(demo_data.CFG)
    for c in cfg["children"]:
        c.update(chg.get(c["id"], {}))
    return cfg


def zoe(**k):
    return dict({"id": "zoe", "name": "Zoé", "meta": "Élève · 5e", "level": "college", "bedtime": "21h15", "bedtime_sport": "21h30",
                 "commute_min": 30, "activities": [], "added": "2026-12-01T10:00:00Z"}, **k)


def kids(db, w=S1):
    return db.plan(w)["data"]["children"]


def main():
    periods = calendrier.parse_records(sv.API_RECORDS)
    calendrier.vacances_avec_cache = lambda zone, since, cache, acad=None: (periods, None, "ok")
    ed_fetch.fetch = sf.fake_fetch
    os.environ.update({"SUPABASE_URL": "http://x", "SUPABASE_SERVICE_KEY": "x", "ED_USERNAME": "u", "ED_PASSWORD": "p"})
    holder = {}
    sync.Supa = lambda url, key: holder["db"]
    sync._console_visible = lambda: False
    jours = ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-17", "2026-12-21", "2027-01-04"]

    def run(cfg, days=("2026-12-01",), db=None, err=False):
        db = holder["db"] = db or sf.FakeDB(cfg)
        db.t["settings"] = [{"key": "famille", "value": cfg}]
        for d in days:
            check(sf.sync_on(db, d, ed_error=err) == 0, f"synchro du {d} en échec : {db.last()['message'][:120]}")
        return db

    ref = run(famille(), jours)
    # 1) ajouter un enfant (3 sources possibles) ne change rien aux autres, jour après jour, vacances comprises
    for nom, z in {"sans ENT": zoe(source="aucun", school_fallback=HEURES), "même classe que Léo": zoe(ed_same_as="leo"), "absente d'EcoleDirecte": zoe()}.items():
        cfg = famille()
        cfg["children"].append(z)
        db = run(cfg, jours)
        for row in ref.t["plans"]:
            for cid, ch in row["data"]["children"].items():
                check(db.plan(row["week_start"])["data"]["children"][cid] == ch, f"ajout {nom} : planning de {cid} changé, semaine du {row['week_start']}")
        notes = " ".join(n[0] for n in db.plan("2027-01-04")["data"]["notes"])
        check(("introuvable" in notes) == (nom.startswith("absente")), f"ajout {nom} : alerte « introuvable » inattendue ou manquante ({notes})")

    # 2) enfant sans ENT : mission placée le bon jour, jamais pendant l'école, aucun devoir d'un autre
    cfg = famille()
    cfg["children"].append(zoe(source="aucun", school_fallback=HEURES))
    db = holder["db"] = sf.FakeDB(cfg)
    db.t["extras"] += [{"id": f"m{i}", "child": "zoe", "due": f"2026-12-0{i + 1}", "subject": "Maths", "text": f"Exercice {i} page 12", "kind": "dev"} for i in (1, 2, 3, 4)]
    run(cfg, db=db)
    z = kids(db)["zoe"]
    check(not z["due"] or all("Exercice" in x for v in z["due"].values() for x in v), "sans ENT : devoirs d'un autre enfant")
    for i in (1, 2, 3, 4):
        day = z["blocks"][f"2026-12-0{i}"]
        hit = [b for b in day if f"Exercice {i} " in b["l"]]
        check(len(hit) == 1, f"mission {i} absente ou en double le 0{i}/12")
        deb, fin = map(mn, HEURES[str(i + 1)] if str(i + 1) in HEURES else ("0h00", "0h00"))
        for b in hit:
            check(not deb <= mn(b["t"]) < fin, f"mission {i} placée pendant l'école ({b['t']})")
    check(z["school"]["2026-12-01"] == "Collège 8h30 – 16h30", f"heures d'école : {z['school']}")

    # 3) archiver : les autres ne bougent pas, rien n'est effacé, son compte n'est pas une anomalie
    for qui in ("sarah", "ines", "leo"):
        db = run(famille(), jours[:1])
        garde = copy.deepcopy(kids(db)[qui])
        db = run(famille(**{qui: {"archived": "2026-12-01T20:00:00Z"}}), jours[1:3], db)
        temoin = run(famille(), jours[:3])
        holder["db"] = db
        for w in (S1, S2):
            for cid, ch in kids(temoin, w).items():
                if cid == qui:
                    continue
                a = copy.deepcopy(kids(db, w)[cid])
                txt = lambda c: str(c).replace("Avec Léo ou un parent : 10 questions sur la fiche.", "§").replace("Avec Inès ou un parent : 10 questions sur la fiche.", "§").replace("Un parent pose 10 questions à partir de la fiche.", "§").replace("Réciter à Léo", "Réciter").replace("Réciter à Inès", "Réciter")
                check(txt(a) == txt(ch), f"{qui} en archive : planning de {cid} changé (semaine du {w})")
        check(kids(db)[qui] == garde, f"{qui} en archive : sa semaine enregistrée a changé")
        check(db.last()["details"]["unmatched"] == 0, f"{qui} en archive : compté comme élève inconnu")
        check(not any("introuvable" in n[0] for n in db.plan(S1)["data"]["notes"]), f"{qui} en archive : alerte à tort")
        # 4) le remettre : il retrouve ses devoirs, les jours passés restent
        run(famille(), ["2026-12-04"], db)
        check(kids(db)[qui]["due"] == kids(run(famille(), jours[:3] + ["2026-12-04"]))[qui]["due"], f"{qui} remis : devoirs manquants")
        check(kids(db)[qui]["blocks"]["2026-12-01"] == garde["blocks"]["2026-12-01"], f"{qui} remis : jour passé perdu")

    # 5) jumeau archivé dont le compte sert à l'autre, puis vacances (copie des devoirs)
    db = run(famille(leo={"archived": "2026-12-16T20:00:00Z"}), ["2026-12-17", "2026-12-21"])
    check(kids(db, "2026-12-21")["ines"]["due"] == kids(run(famille(), ["2026-12-17", "2026-12-21"]), "2026-12-21")["ines"]["due"], "Inès perd ses devoirs quand Léo est archivé")
    check("leo" not in kids(db, "2026-12-21"), "Léo archivé a encore un planning nouveau")

    # 6) ajouté pendant les vacances, même classe : il reçoit la copie des devoirs
    db = run(famille(), ["2026-12-17"])
    cfg = famille()
    cfg["children"].append(zoe(ed_same_as="leo"))
    run(cfg, ["2026-12-21"], db)
    sans = lambda c: {d: [x for x in v if "Piano" not in x] for d, v in c["due"].items() if any("Piano" not in x for x in v)}   # la tâche récurrente de Léo reste à lui
    check(sans(kids(db, "2026-12-21")["zoe"]) == sans(kids(db, "2026-12-21")["leo"]) and kids(db, "2026-12-21")["zoe"]["due"], "ajout en vacances, même classe : devoirs absents")

    # 7) personne sur EcoleDirecte : pas de connexion, pas d'erreur, un jour d'école comme en vacances
    cfg = famille()
    cfg["children"] = [zoe(source="aucun", school_fallback=HEURES), dict(cfg["children"][0], archived="2026-11-01T10:00:00Z")]
    db = run(cfg, ["2026-12-01", "2026-12-21"], err=True)
    check(sf.CALLS["ed"] == 0 and db.last()["status"] == "ok" and list(kids(db)) == ["zoe"], "famille sans EcoleDirecte")

    # 7 bis) le compte d'un enfant archivé est en erreur : il n'est même pas ouvert, les autres sont lus
    vu = []

    class Cli:
        def login(self, *a, **k): return {}
        def homework(self, i):
            vu.append(i)
            if i == 2:
                raise ed_fetch.EDError("compte fermé")
            return []
        def schedule(self, *a): return []
    vrai = (ed_fetch.EDClient, ed_fetch.students_of, ed_fetch.fetch)
    ed_fetch.EDClient, ed_fetch.students_of, ed_fetch.fetch = Cli, lambda d: [{"name": "Léo X.", "id": 1}, {"name": "Sarah X.", "id": 2}], FETCH
    db = run(famille(sarah={"archived": "2026-11-20T10:00:00Z"}))
    check(vu == [1] and db.last()["status"] == "ok", f"compte archivé en erreur : comptes ouverts {vu}")
    ed_fetch.EDClient, ed_fetch.students_of, ed_fetch.fetch = vrai

    # 8) prénoms proches : chacun son compte
    f = [{"id": "ana", "name": "Ana"}, {"id": "anais", "name": "Anaïs"}, {"id": "zoe", "name": "Zoé"}, {"id": "j", "name": "Jean-Lou"}]
    for ed, att in (("Anaïs X.", "anais"), ("ANAIS X.", "anais"), ("Ana X.", "ana"), ("ZOE X.", "zoe"), ("Jean Lou X.", "j"), ("Paul X.", None)):
        check(sync.match_child(f, ed) == att, f"prénom « {ed} » : {sync.match_child(f, ed)}")

    if ERRORS:
        print(f"{len(ERRORS)} ERREUR(S) sur {N[0]} vérifications :")
        print("\n".join(" - " + e for e in ERRORS[:30]))
        return 1
    print(f"Simulation OK : {N[0]} vérifications (ajout, sans ENT, archive, remise, même classe, vacances, prénoms proches).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
