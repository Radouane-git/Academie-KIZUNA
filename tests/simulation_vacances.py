"""Simulation du planificateur avec vacances scolaires et jours fériés (0.25.0).

Famille fictive de scripts/demo_data.py, calendrier scolaire fictif au format de l'API officielle.
Usage : python3 tests/simulation_vacances.py   (aucun accès réseau ; sort en erreur si une règle est violée)
"""
from __future__ import annotations

import copy
import os
import sys
from datetime import date, timedelta

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
import calendrier  # noqa: E402
import demo_data  # noqa: E402
import ed_fetch  # noqa: E402
import planner  # noqa: E402

# format de l'API data.education.gouv.fr : minuit heure de Paris écrit en temps universel ;
# doublons d'académies et lignes « Enseignants » à ignorer
API_RECORDS = [
    {"description": "Vacances de la Toussaint", "population": "-", "start_date": "2026-10-16T22:00:00+00:00", "end_date": "2026-11-01T23:00:00+00:00", "location": "Versailles", "zones": "Zone C"},
    {"description": "Vacances de Noël", "population": "-", "start_date": "2026-12-18T23:00:00+00:00", "end_date": "2027-01-03T23:00:00+00:00", "location": "Versailles", "zones": "Zone C"},
    {"description": "Vacances de Noël", "population": "-", "start_date": "2026-12-18T23:00:00+00:00", "end_date": "2027-01-03T23:00:00+00:00", "location": "Paris", "zones": "Zone C"},
    {"description": "Pont de l'Ascension", "population": "-", "start_date": "2027-05-05T22:00:00+00:00", "end_date": "2027-05-09T22:00:00+00:00", "location": "Versailles", "zones": "Zone C"},
    {"description": "Vacances d'Été", "population": "Élèves", "start_date": "2027-07-02T22:00:00+00:00", "end_date": "2027-08-31T22:00:00+00:00", "location": "Versailles", "zones": "Zone C"},
    {"description": "Vacances d'Été", "population": "Enseignants", "start_date": "2027-07-03T22:00:00+00:00", "end_date": "2027-08-30T22:00:00+00:00", "location": "Versailles", "zones": "Zone C"},
]

ERRORS: list[str] = []


def check(cond, msg):
    if not cond:
        ERRORS.append(msg)


def school_data(monday, off):
    """Emploi du temps et devoirs de la démo, sans cours les jours sans cours (comme EcoleDirecte)."""
    keep = lambda rows: list(rows)  # noqa: E731  (l'ENT peut afficher des cours un jour férié : ils doivent être ignorés)
    col_hw, lyc_hw = demo_data.homework(monday)
    col_hw = [h for h in col_hw if h["due"] not in off]
    lyc_hw = [h for h in lyc_hw if h["due"] not in off]
    return {"leo": {"homework": col_hw, "schedule": keep(demo_data.schedule(demo_data.COLLEGE, monday))},
            "sarah": {"homework": lyc_hw, "schedule": keep(demo_data.schedule(demo_data.LYCEE, monday))},
            "ines": None}


def run(monday: date, cfg: dict, periods: list[dict], today: date | None = None):
    off = calendrier.off_days(monday - timedelta(days=7), monday + timedelta(days=20), periods)
    data = school_data(monday, off)
    data["ines"] = data["leo"]
    return planner.build_week(cfg, monday, data, [], today=today or monday - timedelta(days=1), off=off), off


def blocks_after_screens_off(week):
    bad = []
    for cid, ch in week["children"].items():
        for dk, bl in ch["blocks"].items():
            calm = [planner.m(b["t"]) for b in bl if b["k"] == "dodo" and b["l"].startswith("Écrans")]
            if not calm:
                continue
            for b in bl:
                if b.get("id") and planner.m(b["t"]) > calm[0] and not b.get("over"):
                    bad.append(f"{cid} {dk} {b['t']} {b['l']}")
    return bad


def main():
    periods = calendrier.parse_records(API_RECORDS)
    check(len(periods) == 4, f"4 périodes attendues (doublons et enseignants retirés), {len(periods)} trouvées")
    noel = [p for p in periods if p["l"] == "Vacances de Noël"][0]
    check(noel["start"] == "2026-12-19" and noel["end"] == "2027-01-04", f"dates de Noël mal lues : {noel}")
    ete = [p for p in periods if "Été" in p["l"]][0]
    check(ete["start"] == "2027-07-03" and ete["end"] == "2027-09-01", f"dates d'été mal lues : {ete}")
    check(calendrier.paques(2027) == date(2027, 3, 28), "Pâques 2027")
    f27 = calendrier.feries(2027)
    check(f27.get(date(2027, 5, 6)) == "Ascension" and f27.get(date(2027, 5, 17)) == "Lundi de Pentecôte", "Ascension / Pentecôte 2027")

    cfg = copy.deepcopy(demo_data.CFG)
    # le football du samedi continue pendant les vacances ; le reste s'arrête
    for a in cfg["children"][0]["activities"]:
        if a["label"] == "Football":
            a["vacances"] = True

    summary = []
    for monday in [date(2026, 11, 9), date(2026, 12, 14), date(2026, 12, 21), date(2026, 12, 28), date(2027, 1, 4),
                   date(2027, 5, 3), date(2027, 8, 9), date(2027, 8, 23), date(2027, 8, 30)]:
        week, off = run(monday, cfg, periods)
        bad = blocks_after_screens_off(week)
        check(not bad, f"semaine du {monday} : missions après « écrans coupés » : {bad[:3]}")
        leo = week["children"]["leo"]
        for i in range(7):
            d = monday + timedelta(days=i)
            k = d.isoformat()
            bl = leo["blocks"][k]
            labels = [b["l"] for b in bl]
            o = off.get(k)
            rythme = [b for b in bl if b["l"].startswith("Garder le rythme")]
            if o:
                check(not any(lbl.startswith(("Collège", "Goûter + pause")) for lbl in labels), f"{k} : journée d'école un jour sans cours")
                check(leo["school"][k] == planner.off_label(o), f"{k} : libellé {leo['school'][k]!r}")
                acts = [lbl for lbl in labels if lbl.startswith(("Judo", "Cours de piano", "Football", "Basket", "Théâtre"))]
                for a in acts:
                    check(a.startswith("Football"), f"{k} : activité gardée pendant les vacances : {a}")
                if d.weekday() == 5 and o["k"] == "vac":
                    check(any(a.startswith("Football") for a in acts), f"{k} : le football (marqué vacances) a disparu")
                summer = "ete" in planner.norm_label(o["l"]).split()
                want = o["k"] == "vac" and not o.get("ferie") and d.weekday() < 5 and not (summer and (date.fromisoformat(o["rentree"]) - d).days > 14)
                check(bool(rythme) == want, f"{k} : rappel de rythme {'absent' if want else 'en trop'}")
                if o.get("rentree") == (d + timedelta(days=1)).isoformat():
                    check(any("rentrée" in lbl for lbl in labels), f"{k} : veille de rentrée sans sac de la rentrée")
                    check(not any(lbl.startswith("Préparer la semaine") for lbl in labels), f"{k} : « Préparer la semaine » en double la veille de la rentrée")
            else:
                check(not rythme, f"{k} : rappel de rythme un jour d'école")
            # horaires des vacances (0.26.1) : lever 9h30 au plus tôt, coucher 23h30 les soirs de vacances,
            # coucher habituel (22h00 au plus tard) la veille de la rentrée et hors vacances
            bed = planner.m(bl[-1]["t"])
            vac_night = bool(o) and o["k"] == "vac" and o.get("rentree") != (d + timedelta(days=1)).isoformat()
            if vac_night:
                check(bed == planner.m("23h30"), f"{k} : coucher de vacances à {bl[-1]['t']} au lieu de 23h30")
                check(bl[-1]["l"] == "Coucher", f"{k} : libellé du coucher {bl[-1]['l']!r}")
            elif bed > planner.m("22h00"):
                ERRORS.append(f"{k} : coucher après 22h00")
            if o and o["k"] == "vac":
                lever = [b for b in bl if b["l"] == "Lever + petit-déjeuner"]
                check(lever and planner.m(lever[0]["t"]) <= planner.m("9h30"), f"{k} : lever de vacances absent ou après 9h30")
                first = min((planner.m(b["t"]) for b in bl if b.get("id")), default=None)
                check(first is None or first >= planner.m(lever[0]["t"]) + 30, f"{k} : mission avant le lever")
                check(not any(b.get("id") and planner.m(b["t"]) >= bed - 45 for b in bl if b["k"] != "lec"),
                      f"{k} : mission après « Écrans coupés »")
        n_off5 = sum(1 for i in range(5) if (monday + timedelta(days=i)).isoformat() in off)
        check(bool(week.get("neutral")) == (n_off5 >= 3), f"semaine du {monday} : neutre={week.get('neutral')} avec {n_off5} jours sans cours")
        summary.append(f"{monday} : {n_off5} j. sans cours en semaine · neutre={bool(week.get('neutral'))} · {week.get('vac', '')}")

    # rentrée dans la semaine suivante : la veille (dimanche) relit et prépare le sac
    week, _ = run(date(2026, 12, 28), cfg, periods)
    sun = week["children"]["sarah"]["blocks"]["2027-01-03"]
    print("\nDimanche 3 janvier (veille de la rentrée, Sarah) :")
    for b in sun:
        print(f"  {b['t']:>6}  {b['l']}")
    week, _ = run(date(2026, 12, 21), cfg, periods)
    print("\nMardi 22 décembre (vacances, Léo) :")
    for b in week["children"]["leo"]["blocks"]["2026-12-22"]:
        print(f"  {b['t']:>6}  {b['l']}")

    # panne de l'API sans copie : seulement les fériés ; avec copie : la copie
    orig = calendrier.fetch_vacances
    calendrier.fetch_vacances = lambda *a, **k: (_ for _ in ()).throw(OSError("hors ligne"))
    try:
        p, nc, etat = calendrier.vacances_avec_cache("C", date(2026, 12, 1), {"zone": "C", "periods": periods})
        check(etat == "cache" and p == periods and nc is None, "copie de secours non utilisée")
        p, nc, etat = calendrier.vacances_avec_cache("C", date(2026, 12, 1), None)
        check(etat == "absent" and p == [], "panne sans copie mal gérée")
    finally:
        calendrier.fetch_vacances = orig

    print("\n" + "\n".join(summary))
    if ERRORS:
        print(f"\n{len(ERRORS)} ERREUR(S) :")
        print("\n".join(" - " + e for e in ERRORS[:40]))
        return 1
    print("\nSimulation OK : aucune règle violée.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
