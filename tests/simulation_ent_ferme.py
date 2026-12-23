"""Simulation de la synchro quand EcoleDirecte est fermé pendant les vacances (0.30.1).

Famille et calendrier fictifs. Aucun accès réseau : faux Supabase en mémoire, EcoleDirecte simulé.
Vérifie : en vacances, un essai par synchro ; fermé = journal « ok » ; ouvert = nouveaux devoirs lus (0.35.1), devoirs déjà récupérés gardés,
missions ajoutées à la main planifiées, et erreur toujours signalée un jour d'école.
Usage : python3 tests/simulation_ent_ferme.py
"""
from __future__ import annotations

import copy
import os
import sys
from datetime import date, timedelta

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
sys.path.insert(0, os.path.join(ROOT, "tests"))
import calendrier  # noqa: E402
import demo_data  # noqa: E402
import ed_fetch  # noqa: E402
import simulation_vacances as sv  # noqa: E402
import sync  # noqa: E402

ERRORS: list[str] = []
CALLS = {"ed": 0}


def check(cond, msg):
    if not cond:
        ERRORS.append(msg)


class FakeDB:
    def __init__(self, cfg):
        self.t = {"settings": [{"key": "famille", "value": cfg}], "mfa_answers": [], "extras": [], "cancellations": [],
                  "plans": [], "sync_log": [], "private_kv": [], "families": [{"id": "f1", "demo": False}]}

    def pour(self, famille):
        return self   # une seule famille dans ces simulations (plusieurs : recette_familles.py)

    def get(self, table, query="select=*"):
        return copy.deepcopy(self.t[table])

    def upsert(self, table, rows):
        key = {"plans": "week_start", "private_kv": "key", "mfa_answers": "question"}[table]
        for r in copy.deepcopy(rows):
            self.t[table] = [x for x in self.t[table] if x[key] != r[key]] + [r]

    def insert(self, table, row):
        self.t[table].append(copy.deepcopy(row))

    def kv(self, key):
        for r in self.t["private_kv"]:
            if r["key"] == key:
                return copy.deepcopy(r["value"])
        return None

    def set_kv(self, key, value):
        if value is not None:
            self.upsert("private_kv", [{"key": key, "value": value}])

    def del_kv(self, key):
        self.t["private_kv"] = [r for r in self.t["private_kv"] if r["key"] != key]

    def last(self):
        return self.t["sync_log"][-1]

    def plan(self, monday):
        return next(r for r in self.t["plans"] if r["week_start"] == monday)


def ed_data():
    """Ce que EcoleDirecte renvoie avant les vacances : devoirs des semaines du 14 et du 21 décembre."""
    col, lyc = [], []
    for mon in (date(2026, 12, 14), date(2026, 12, 21)):
        c, l = demo_data.homework(mon)
        col += c
        lyc += l
    sched_c = demo_data.schedule(demo_data.COLLEGE, date(2026, 12, 14))
    sched_l = demo_data.schedule(demo_data.LYCEE, date(2026, 12, 14))
    # des devoirs pour la rentrée, qui doivent survivre
    col.append({"due": "2027-01-05", "subject": "FRANCAIS", "text": "Rédiger la suite du récit (une page)", "eval": False})
    col.append({"due": "2027-01-06", "subject": "MATHEMATIQUES", "text": "Évaluation sur les fractions", "eval": True})
    return [{"name": "Léo", "id": 1, "homework": col, "schedule": sched_c},
            {"name": "Sarah", "id": 2, "homework": lyc, "schedule": sched_l}]


async def fake_fetch(*a, **k):
    CALLS["ed"] += 1
    if os.environ.get("SIM_ED_ERROR"):
        raise ed_fetch.EDError("70018 La source de données <resCountNotes> n'est pas initialisée.")
    return {"students": copy.deepcopy(ed_data()), "device_state": {}, "qcm_state": {}, "shapes": {}, "answered": None}


def sync_on(db, today: str, ed_error: bool = False):
    os.environ["PLAN_TODAY"] = today
    if ed_error:
        os.environ["SIM_ED_ERROR"] = "1"
    else:
        os.environ.pop("SIM_ED_ERROR", None)
    CALLS["ed"] = 0
    return sync.main()


def items(db, monday, cid):
    ch = db.plan(monday)["data"]["children"][cid]
    due = ch.get("due_ed") or ch.get("due") or {}
    return {(d, x) for d, v in due.items() for x in v}, ch


def main():
    cfg = copy.deepcopy(demo_data.CFG)
    periods = calendrier.parse_records(sv.API_RECORDS)
    calendrier.vacances_avec_cache = lambda zone, since, cache, acad=None: (periods, None, "ok")
    ed_fetch.fetch = fake_fetch
    os.environ.update({"SUPABASE_URL": "http://x", "SUPABASE_SERVICE_KEY": "x", "ED_USERNAME": "u", "ED_PASSWORD": "p"})
    holder = {}
    sync.Supa = lambda url, key: holder["db"]
    sync._console_visible = lambda: False

    # 1) jeudi 17/12, jour d'école : synchro normale, la copie des devoirs est enregistrée
    db = holder["db"] = FakeDB(cfg)
    rc = sync_on(db, "2026-12-17")
    check(rc == 0 and db.last()["status"] == "ok" and CALLS["ed"] == 1, "synchro normale du 17/12 en échec")
    check(bool(db.kv("ed_cache")) and "leo" in db.kv("ed_cache")["children"], "copie ed_cache non enregistrée")
    before = {c: items(db, "2026-12-21", c)[0] for c in ("leo", "sarah")}
    lessons_before = items(db, "2026-12-14", "leo")[1].get("lessons")
    check(len(before["leo"]) > 0, "aucun devoir à rendre dans le planning de départ")

    # 2) un jour d'école, EcoleDirecte en erreur : c'est bien une erreur (pas de changement de comportement)
    rc = sync_on(db, "2026-12-17", ed_error=True)
    check(rc == 1 and db.last()["status"] == "error", "un jour d'école, l'erreur EcoleDirecte doit rester une erreur")

    # 3) lundi 21/12 (vacances), SANS copie : on relit les plannings enregistrés ; mission ajoutée à la main
    db.del_kv("ed_cache")
    db.t["extras"].append({"id": "x1", "child": "leo", "due": "2026-12-23", "subject": "", "text": "Ranger la bibliothèque de chambre",
                           "kind": "dev"})
    db.t["extras"].append({"id": "x2", "child": "sarah", "due": "2026-12-29", "subject": "ANGLAIS", "text": "Lire la nouvelle choisie pour les vacances", "kind": "lec"})
    rc = sync_on(db, "2026-12-21", ed_error=True)
    check(CALLS["ed"] == 1, "EcoleDirecte : un essai et un seul attendu un jour de vacances")
    check(rc == 0 and db.last()["status"] == "ok", f"journal pas « ok » : {db.last()}")
    check("Vacances scolaires" in db.last()["message"], "message de vacances absent")
    check(db.kv("ed_cache", ) is not None and db.kv("ed_cache").get("reconstruit"), "copie reconstruite non enregistrée")
    for cid in ("leo", "sarah"):
        after, ch = items(db, "2026-12-21", cid)
        lost = {x for x in before[cid] if x not in after}
        check(not lost, f"{cid} : devoirs ED perdus après la synchro de vacances : {sorted(lost)[:3]}")
    leo_labels = [b["l"] for blocks in items(db, "2026-12-21", "leo")[1]["blocks"].values() for b in blocks]
    check(any("Ranger la bibliothèque" in l for l in leo_labels), "mission manuelle de Léo absente du planning")
    sar_labels = [b["l"] for blocks in items(db, "2026-12-28", "sarah")[1]["blocks"].values() for b in blocks] + \
                 [b["l"] for blocks in items(db, "2026-12-21", "sarah")[1]["blocks"].values() for b in blocks]
    check(any("nouvelle choisie" in l for l in sar_labels), "mission manuelle de Sarah absente du planning")
    check(items(db, "2026-12-14", "leo")[1].get("lessons") == lessons_before, "emploi du temps de la semaine passée modifié")
    # la mission manuelle ne doit pas être recopiée comme devoir de l'ENT dans la copie
    cache_hw = [h["text"] for c in db.kv("ed_cache")["children"].values() for h in c["homework"]]
    check(not any("Ranger la bibliothèque" in t or "nouvelle choisie" in t for t in cache_hw), "mission manuelle recopiée dans la copie ED")

    # 4) mardi 22/12 (vacances), AVEC la copie : même résultat, devoirs gardés, extras toujours là
    rc = sync_on(db, "2026-12-22", ed_error=True)
    check(CALLS["ed"] == 1 and rc == 0 and db.last()["status"] == "ok", "synchro du 22/12 en échec")
    check("70018" in db.last()["details"]["ed_erreur"] and "n'a pas répondu" in db.last()["message"], "l'échec de connexion n'est pas dit")
    check(db.last()["details"]["devoirs_lus_le"] is None, "copie reconstruite : aucune date de lecture ne doit être annoncée")
    for cid in ("leo", "sarah"):
        after, _ = items(db, "2026-12-21", cid)
        check(not {x for x in before[cid] if x not in after}, f"{cid} : devoirs perdus au 2e passage")
    leo_labels = [b["l"] for blocks in items(db, "2026-12-21", "leo")[1]["blocks"].values() for b in blocks]
    check(leo_labels.count([l for l in leo_labels if "Ranger la bibliothèque" in l][0]) == 1, "mission manuelle en double")

    # 5) semaine verrouillée pendant les vacances : « à rendre » ED conservé
    row = db.plan("2026-12-21")
    row["source"] = "manuel"
    row["data"]["children"]["leo"]["due_ed"] = row["data"]["children"]["leo"].pop("due")
    row["data"]["children"]["leo"]["evals_ed"] = row["data"]["children"]["leo"].pop("evals")
    ref = copy.deepcopy(row["data"]["children"]["leo"]["due_ed"])
    rc = sync_on(db, "2026-12-23", ed_error=True)
    check(rc == 0 and db.plan("2026-12-21")["data"]["children"]["leo"].get("due_ed") == ref, "semaine verrouillée : « à rendre » modifié")

    # 5 bis) EcoleDirecte rouvre pendant les vacances : les nouveaux devoirs arrivent, les anciens restent
    db.t["plans"] = [p for p in db.t["plans"] if p["week_start"] < "2026-12-21"]
    vrai = globals()["ed_data"]
    neuf = {"due": "2027-01-05", "subject": "SVT", "text": "Schéma du volcan à légender", "eval": False}

    def ouvert():
        d = vrai()
        d[0]["homework"].append(dict(neuf))
        return d
    globals()["ed_data"] = ouvert
    rc = sync_on(db, "2026-12-30")
    toutes = {x for p in db.t["plans"] for v in (p["data"]["children"]["leo"].get("due") or {}).values() for x in v}
    check(CALLS["ed"] == 1 and rc == 0 and "réussie" in db.last()["message"], f"vacances, ouvert : {db.last()['message']}")
    check(any("volcan" in h["text"] for h in db.kv("ed_cache")["children"]["leo"]["homework"]), "vacances, ouvert : nouveau devoir absent de la copie")
    rc = sync_on(db, "2027-01-02")   # samedi : la semaine de la rentrée est calculée
    toutes = {x for p in db.t["plans"] for v in (p["data"]["children"]["leo"].get("due") or {}).values() for x in v}
    check(any("volcan" in x for x in toutes) and any("fractions" in x for x in toutes), "vacances, ouvert : devoirs de la rentrée absents du planning")
    # puis il se referme, ou répond à moitié : rien n'est perdu
    ref = copy.deepcopy(db.kv("ed_cache")["children"])
    rc = sync_on(db, "2027-01-02", ed_error=True)
    check(rc == 0 and db.kv("ed_cache")["children"] == ref, "vacances, refermé : copie changée")
    check(db.last()["details"]["devoirs_lus_le"] == "2027-01-02", "date de la dernière lecture absente")
    for reponse in (lambda: [], lambda: [dict(x, homework=[], schedule=[]) for x in vrai()]):
        globals()["ed_data"] = reponse
        rc = sync_on(db, "2027-01-02")
        check(rc == 0 and all(db.kv("ed_cache")["children"][c]["homework"] == ref[c]["homework"] for c in ("leo", "sarah")), "vacances, réponse vide : devoirs perdus")
        check(not any("introuvable" in n[0] for n in db.plan("2027-01-04")["data"]["notes"]), "vacances, réponse vide : fausse alerte")
    globals()["ed_data"] = vrai

    # 6) retour à l'école le 04/01 : on se reconnecte, et l'erreur redevient une erreur
    rc = sync_on(db, "2027-01-04")
    check(CALLS["ed"] == 1 and rc == 0, "reconnexion à la rentrée impossible")
    check("reconstruit" not in db.kv("ed_cache"), "la copie reconstruite aurait dû être remplacée à la rentrée")

    if ERRORS:
        print(f"{len(ERRORS)} ERREUR(S) :")
        print("\n".join(" - " + e for e in ERRORS))
        return 1
    print("Simulation OK : en vacances, essai à chaque synchro, devoirs gardés si c'est fermé, nouveaux devoirs lus si c'est ouvert, missions manuelles planifiées, erreur gardée un jour d'école.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
