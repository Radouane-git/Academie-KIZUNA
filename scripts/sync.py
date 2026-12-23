"""Synchronisation : EcoleDirecte -> planificateur -> Supabase.

Variables d'environnement (secrets GitHub) :
  ED_USERNAME, ED_PASSWORD        identifiants EcoleDirecte du compte parent
  SUPABASE_URL                    https://xxxx.supabase.co
  SUPABASE_SERVICE_KEY            clé service_role (secrète, jamais dans le site)
Optionnel :
  ED_MFA_ANSWERS                  JSON {"question": "réponse"} (sinon : saisie dans la page)
  PLAN_TODAY                      date forcée (tests), format AAAA-MM-JJ

Le dépôt et les journaux GitHub Actions sont publics : ce script n'affiche
que des messages génériques et des compteurs, jamais de données personnelles.
"""
from __future__ import annotations

import asyncio
import json
import os
import re
import sys
import traceback
import unicodedata
from datetime import date, timedelta

import requests

sys.path.insert(0, os.path.dirname(__file__))
import calendrier  # noqa: E402
import ed_fetch  # noqa: E402
import planner  # noqa: E402


class Supa:
    """Accès à la base avec la clé secrète. Cette clé passe outre les règles d'accès : c'est donc ici que la famille est imposée.
    « famille » : chaque lecture est limitée à elle, chaque écriture lui est rattachée. None : base d'avant la 0.37 (une seule famille)."""

    def __init__(self, url: str, key: str, famille: str | None = None):
        self.url, self.key, self.famille = url, key, famille
        self.base = url.rstrip("/") + "/rest/v1"
        self.h = {"apikey": key, "Content-Type": "application/json"}
        if key.startswith("eyJ"):  # ancienne clé service_role (JWT) ; une clé sb_secret_ passe seulement par « apikey »
            self.h["Authorization"] = f"Bearer {key}"

    def pour(self, famille: str | None) -> "Supa":
        return Supa(self.url, self.key, famille)

    def _a_elle(self, row: dict) -> dict:
        return dict(row, family_id=self.famille) if self.famille else row

    def get(self, table: str, query: str = "select=*"):
        if self.famille:
            query += f"&family_id=eq.{self.famille}"
        r = requests.get(f"{self.base}/{table}?{query}", headers=self.h, timeout=30)
        r.raise_for_status()
        return r.json()

    def upsert(self, table: str, rows):
        h = dict(self.h, Prefer="resolution=merge-duplicates,return=minimal")
        r = requests.post(f"{self.base}/{table}", headers=h, data=json.dumps([self._a_elle(x) for x in rows], ensure_ascii=False).encode(), timeout=30)
        r.raise_for_status()

    def insert(self, table: str, row):
        h = dict(self.h, Prefer="return=minimal")
        r = requests.post(f"{self.base}/{table}", headers=h, data=json.dumps(self._a_elle(row), ensure_ascii=False).encode(), timeout=30)
        r.raise_for_status()

    def kv(self, key: str):
        rows = self.get("private_kv", f"select=value&key=eq.{key}")
        return rows[0]["value"] if rows else None

    def set_kv(self, key: str, value):
        if value is not None:
            self.upsert("private_kv", [{"key": key, "value": value}])


def log(db: Supa, status: str, message: str, details: dict | None = None):
    print(f"[{status}] {message}")
    try:
        db.insert("sync_log", {"status": status, "message": message, "details": details or {}})
    except Exception:
        print("Impossible d’écrire dans sync_log")


# ---------------------------------------------------------------- mode interactif (PC)

def _console_visible() -> bool:
    """Vrai si la synchro est lancée à la main (fenêtre visible), faux pour la tâche planifiée cachée."""
    if os.environ.get("ED_INTERACTIVE") == "1":
        return True
    if os.name != "nt":
        return False
    try:
        import ctypes
        h = ctypes.windll.kernel32.GetConsoleWindow()
        return bool(h) and bool(ctypes.windll.user32.IsWindowVisible(h))
    except Exception:
        return False


def _console():
    """Écrit et lit directement dans la fenêtre (contourne la redirection du journal)."""
    if os.name == "nt":
        import ctypes
        enc = f"cp{ctypes.windll.kernel32.GetConsoleOutputCP()}"
        return (open("CONOUT$", "w", encoding=enc, errors="replace"),
                open("CONIN$", "r", encoding=f"cp{ctypes.windll.kernel32.GetConsoleCP()}", errors="replace"))
    return sys.stdout, sys.stdin


def ask_console(question: str, choices: list[str]) -> str | None:
    out, inp = _console()
    out.write("\n=== Question de sécurité EcoleDirecte ===\n" + question + "\n")
    for i, c in enumerate(choices, 1):
        out.write(f"   {i}. {c}\n")
    for _ in range(3):
        out.write("Tapez le numéro de la bonne réponse puis Entrée : ")
        out.flush()
        r = inp.readline().strip()
        if r.isdigit() and 1 <= int(r) <= len(choices):
            return choices[int(r) - 1]
        out.write("Numéro invalide.\n")
    return None


def pause_console(text: str):
    try:
        out, inp = _console()
        out.write("\n" + text + "\nAppuyez sur Entrée pour fermer cette fenêtre.")
        out.flush()
        inp.readline()
    except Exception:
        pass


def _mots(t: str) -> str:
    """« Zoé-Lou MARTIN » -> « zoe lou martin » (sans accents, en minuscules, un espace entre les mots)."""
    t = "".join(c for c in unicodedata.normalize("NFD", t or "") if not unicodedata.combining(c)).lower()
    return " ".join(re.findall(r"[a-z0-9]+", t))


def utilise_ent(child: dict) -> bool:
    """L'enfant a-t-il ses devoirs dans EcoleDirecte ? (source absente = EcoleDirecte, comme avant la 0.35)"""
    return not child.get("archived") and child.get("source") != "aucun"


def enfants_lus(children: list[dict]) -> list[dict]:
    """Comptes à lire : les enfants affichés qui ont EcoleDirecte, et ceux dont le compte sert à un frère ou une sœur
    (« ed_same_as »), même archivés."""
    besoin = {c.get("ed_same_as") for c in children if utilise_ent(c)}
    return [c for c in children if utilise_ent(c) or c["id"] in besoin]


def donnees_par_enfant(children: list[dict], lus: dict) -> dict:
    """Devoirs et cours de chaque enfant affiché : les siens, sinon ceux du frère ou de la sœur de la même classe.
    Archivé ou sans EcoleDirecte : rien."""
    out = {}
    for c in children:
        if utilise_ent(c):
            d = lus.get(c["id"]) or lus.get(c.get("ed_same_as"))
            if d:
                out[c["id"]] = d
    return out


def garder_connus(lus: dict, copie: dict, ids: list[str]) -> None:
    """Un jour de vacances, EcoleDirecte peut répondre à moitié (élève absent, liste vide). Un enfant dont les devoirs
    ou les cours reviennent vides garde ceux de la copie."""
    for cid in ids:
        old = copie.get(cid)
        if old:
            d = lus.get(cid) or {}
            lus[cid] = {k: d.get(k) or old.get(k) or [] for k in ("homework", "schedule")}


def _sans_secret(e: Exception) -> str:
    return str(e).replace(os.environ.get("ED_USERNAME") or "\0", "***").replace(os.environ.get("ED_PASSWORD") or "\0", "***")[:300]


def match_child(children: list[dict], ed_name: str) -> str | None:
    # d'abord le prénom entier (« Ana » ne doit pas prendre le compte d'« Anaïs »), puis la recherche d'origine
    mots = f" {_mots(ed_name)} "
    exact = [c["id"] for c in children if _mots(c.get("ed_name") or c["name"]) and f" {_mots(c.get('ed_name') or c['name'])} " in mots]
    if len(exact) == 1:
        return exact[0]
    n = (ed_name or "").lower()
    for c in children:
        key = (c.get("ed_name") or c["name"]).lower()
        if key and key in n:
            return c["id"]
    return None


def _update_windows_runner():
    """Sur le PC, remplace le lanceur local par la dernière version du dépôt."""
    if os.name != "nt":
        return
    try:
        import shutil
        src = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "windows", "sync-windows.ps1")
        dst = os.path.join(os.environ.get("LOCALAPPDATA", ""), "KidzHomeworks", "sync-windows.ps1")
        if os.path.exists(src) and os.path.isdir(os.path.dirname(dst)):
            shutil.copyfile(src, dst)
    except Exception:
        pass


def _libelle(h: dict) -> str:
    """Libellé « à rendre » d'un devoir : le même calcul que planner.build_week (pour reconnaître les lignes du planning)."""
    kind = planner.classify(h)
    subj = h.get("subject") or ""
    core = h["text"] if h["text"].lower().startswith(subj.lower()) else f"{subj} : {h['text']}"
    return planner.short_text(("Évaluation – " if kind == "eval" else "") + core, 140)


def devoirs_depuis_planning(cfg: dict, existing: dict, extras: list[dict]) -> dict:
    """Relit les devoirs EcoleDirecte déjà inscrits dans les plannings enregistrés (« à rendre », évaluations, cours).
    Sert une seule fois, la première vacance qui suit la mise en place de la copie « ed_cache ».
    On retire ce qui vient d'ailleurs : missions ajoutées à la main et tâches récurrentes."""
    out = {}
    for child in cfg["children"]:
        cid = child["id"]
        mine = [{"due": e["due"], "subject": e.get("subject") or "", "text": e["text"], "eval": e.get("kind") == "rev", "kind": e.get("kind")}
                for e in extras if e["child"] in (cid, "tous")]
        skip = {(h["due"], _libelle(h)) for h in mine}
        skip_ev = {(h["due"], f"{h['subject']} : {planner.short_text(h['text'], 60)}") for h in mine if planner.classify(h) == "eval"}
        for ws, row in existing.items():
            monday = date.fromisoformat(ws)
            _, virtual = planner.recurring_tasks(child, [monday + timedelta(days=i) for i in range(7)])
            skip |= {(h["due"], _libelle(h)) for h in virtual}
        homework, schedule, seen_h, seen_s = [], [], set(), set()
        for ws, row in sorted(existing.items()):
            ch = (row["data"].get("children") or {}).get(cid) or {}
            locked = row["source"] != "auto"
            due = (ch.get("due_ed") if locked else None) or ch.get("due") or {}
            evals = (ch.get("evals_ed") if locked else None) or ch.get("evals") or []
            for d, labels in due.items():
                for lbl in labels:
                    if lbl.startswith("Évaluation – ") or "pas cours (" in lbl or (d, lbl) in skip or (d, lbl) in seen_h:
                        continue
                    seen_h.add((d, lbl))
                    homework.append({"due": d, "subject": "", "text": lbl, "eval": False})
            for d, txt in evals:
                if (d, txt) in skip_ev or ("ev", d, txt) in seen_h:
                    continue
                seen_h.add(("ev", d, txt))
                subj, _, text = txt.partition(" : ")
                homework.append({"due": d, "subject": subj if text else "", "text": text or txt, "eval": True})
            for d, rows in (ch.get("lessons") or {}).items():
                for r in rows:
                    key = (d, r.get("s"), r.get("m"))
                    if key in seen_s:
                        continue
                    seen_s.add(key)
                    item = {"date": d, "start": r.get("s"), "end": r.get("e") or None, "subject": r.get("m") or ""}
                    if r.get("r"):
                        item["room"] = r["r"]
                    if r.get("x"):
                        item["cancelled"] = r["x"]
                    schedule.append(item)
        out[cid] = {"homework": homework, "schedule": schedule}
    return out


def familles(db: Supa) -> list[tuple[str | None, bool]]:
    """Les familles de la base (identifiant, famille de démo ?), de la plus ancienne à la plus récente ;
    [(None, False)] tant que le bloc SQL v0.37.0 n'est pas lancé."""
    try:
        rows = db.get("families", "select=id,demo&order=created_at,id")
    except requests.HTTPError as e:
        if e.response is not None and e.response.status_code == 404:   # table absente ; toute autre erreur arrête la synchro
            return [(None, False)]
        raise
    return [(r["id"], bool(r["demo"])) for r in rows]


def main() -> int:
    """Une famille après l'autre : un échec chez l'une n'arrête pas les autres.
    Les identifiants EcoleDirecte de ce PC servent à une seule famille : ED_FAMILY, sinon la plus ancienne (jamais la famille de démo).
    Elle passe en dernier, car sa synchro peut attendre une réponse dans la fenêtre."""
    db = Supa(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_KEY"])
    toutes = familles(db)
    vraies = [f for f, demo in toutes if not demo]
    if not vraies:
        print("Aucune famille dans la base.")
        return 1
    a_acces = os.environ.get("ED_FAMILY") or vraies[0]
    if a_acces not in vraies:
        print("ED_FAMILY ne correspond à aucune famille de la base.")
        return 1
    codes = []
    for i, (f, demo) in enumerate(sorted(toutes, key=lambda x: x[0] == a_acces), 1):
        if len(toutes) > 1:
            print(f"--- Synchro {i} sur {len(toutes)}" + (" (démo)" if demo else ""))
        fdb = db.pour(f)
        if f == a_acces:
            if any(codes) and _console_visible():
                out, _ = _console()
                out.write("\nAttention : le planning d'une autre famille n'a pas pu être recalculé (raison : table sync_log dans Supabase).\n")
                out.flush()
            codes.append(synchro_famille(fdb))
            continue
        try:
            codes.append(synchro_famille(fdb, acces_ent=False, demo=demo))
        except Exception as e:  # noqa: BLE001 : la famille suivante doit passer quand même
            log(fdb, "error", f"Planning non recalculé ({type(e).__name__}).", {"trace": traceback.format_exc()[-1500:]})
            codes.append(1)
    return max(codes)


def synchro_famille(db: Supa, acces_ent: bool = True, demo: bool = False) -> int:
    """Synchro d'une famille. acces_ent=False : ce PC n'a pas ses identifiants, seules ses missions ajoutées sont planifiées.
    demo=True : famille fictive, devoirs inventés par demo_data.py, aucune connexion."""
    today = date.fromisoformat(os.environ["PLAN_TODAY"]) if os.environ.get("PLAN_TODAY") else date.today()
    if demo:
        import demo_data
        demo_data.remplir_0(db, today)
    settings = {r["key"]: r["value"] for r in db.get("settings")}
    cfg = settings.get("famille")
    if not acces_ent and not (cfg and any(not c.get("archived") for c in cfg.get("children") or [])):
        print("Pas encore d'enfant : rien à planifier.")   # famille qui vient d'arriver, ce n'est pas une erreur
        return 0
    if not cfg:
        log(db, "error", "Réglages « famille » absents : importez l’historique ou les réglages depuis la page.")
        return 1

    # 0.35 : enfants archivés (rien n'est effacé, la synchro les ignore) et enfants sans EcoleDirecte (missions à la main)
    famille = [dict(c, _rang=i) for i, c in enumerate(cfg["children"])]
    actifs = [c for c in famille if not c.get("archived")]
    a_lire = enfants_lus(famille) if acces_ent else []
    sans_acces = [] if acces_ent or demo else [c["name"] for c in enfants_lus(famille)]
    cfg = dict(cfg, children=actifs)

    monday = today - timedelta(days=today.weekday())
    # semaine en cours + suivante ; le week-end, une semaine de plus (la « prochaine » vue depuis lundi)
    weeks = [monday + timedelta(days=7 * k) for k in range(3 if today.weekday() >= 5 else 2)]
    start, end = weeks[0], weeks[-1] + timedelta(days=9)

    answers = {r["question"]: r["answer"] for r in db.get("mfa_answers", "select=question,answer")}
    if os.environ.get("ED_MFA_ANSWERS"):
        try:
            answers.update(json.loads(os.environ["ED_MFA_ANSWERS"]))
        except ValueError:
            pass

    # vacances scolaires (API officielle, copie de secours dans private_kv) et jours fériés (calculés)
    cal_state, next_vac = "absent", None
    try:
        zone = str(cfg.get("zone_vacances") or "C")
        periods, new_cache, cal_state = calendrier.vacances_avec_cache(
            zone, weeks[0] - timedelta(days=7), db.kv("calendrier_scolaire"), cfg.get("academie_vacances"))
        if new_cache:
            db.set_kv("calendrier_scolaire", new_cache)
    except Exception:  # noqa: BLE001 : le calendrier ne doit jamais bloquer la synchro
        periods = []
    off = calendrier.off_days(weeks[0], weeks[-1] + timedelta(days=6), periods)
    next_vac = next((p for p in periods if p["end"] > today.isoformat()), None)
    cal_info = {"zone": str(cfg.get("zone_vacances") or "C"), "etat": cal_state, "next": next_vac}

    existing = {r["week_start"]: r for r in db.get("plans", "select=week_start,source,data")}

    # Pendant les vacances scolaires, EcoleDirecte est parfois fermé (erreur 70018 à la connexion), parfois ouvert :
    # on essaie à chaque synchro (0.35.1). Fermé, ce n'est pas une panne : on garde les devoirs déjà récupérés
    # et on planifie les missions ajoutées à la main.
    vacances, ed_ferme = off.get(today.isoformat(), {}).get("k") == "vac", False
    res, ed_source, ed_question, ed_erreur, ed_lu_le = None, "", None, "", None
    extras = db.get("extras", f"select=*&due=gte.{start.isoformat()}")
    annul_ko = False
    try:
        cancellations = db.get("cancellations", f"select=*&date=gte.{start.isoformat()}")
    except Exception as e:  # noqa: BLE001 : le planning se fait quand même, mais on le dit (0.37.1)
        cancellations, annul_ko = [], True
        print(f"Cours annulés non lus ({type(e).__name__}) : bloc SQL v0.37.1 à lancer ?")

    interactive = acces_ent and _console_visible()   # une seule famille pose des questions dans la fenêtre
    data_by_child, unmatched, introuvables = {}, 0, []
    if demo:
        data_by_child = demo_data.devoirs_0(weeks)
    elif not a_lire:
        _update_windows_runner()
        print("Aucun enfant n'utilise EcoleDirecte : pas de connexion, seules les missions ajoutées sont planifiées.")
    else:
        autres = [c for c in famille if c not in a_lire]   # archivés, ou sans EcoleDirecte : leur compte n'est pas ouvert

        def ignorer(nom: str) -> bool:
            return not match_child(a_lire, nom) and bool(match_child(autres, nom))
        try:
            try:
                res = asyncio.run(ed_fetch.fetch(
                    os.environ["ED_USERNAME"].strip(), os.environ["ED_PASSWORD"].strip("\r\n"), start.isoformat(), end.isoformat(),
                    answers, db.kv("ed_device"), db.kv("ed_qcm"), ask=ask_console if interactive else None, ignorer=ignorer))
            except Exception as e:  # noqa: BLE001
                if not vacances:
                    raise
                ed_ferme = True   # fermé pendant les vacances : ce n'est pas une panne, on garde la copie
                ed_question = e if isinstance(e, ed_fetch.NeedMFA) else None
                ed_erreur = f"{type(e).__name__} : {_sans_secret(e)}"
                print(f"Vacances scolaires : EcoleDirecte ne répond pas ({type(e).__name__}).")
        except ed_fetch.NeedMFA as e:
            log(db, "mfa", "EcoleDirecte pose une question de sécurité : sur le PC, double-cliquez sur « Synchro planning » et répondez dans la fenêtre.",
                {"question": e.question, "choices": e.choices})
            if interactive:
                pause_console("La question n'a pas pu être validée. Relancez « Synchro planning ».")
            return 2
        except Exception as e:  # noqa: BLE001
            msg = _sans_secret(e)
            log(db, "error", f"Connexion ou lecture EcoleDirecte impossible ({type(e).__name__} : {msg}).",
                {"trace": traceback.format_exc()[-1500:]})
            # Pile d'appels sans valeurs : seulement fichiers / lignes / types d'erreur
            for fr in traceback.extract_tb(e.__traceback__)[-6:]:
                print(f"  à {os.path.basename(fr.filename)}:{fr.lineno} dans {fr.name}")
            if interactive:
                pause_console(f"La connexion à EcoleDirecte n'a pas fonctionné : {msg}\nVérifiez les devoirs directement dans l'appli EcoleDirecte, puis relancez « Synchro planning ».")
            return 1

    if ed_ferme:
        # copie des devoirs de la dernière synchro réussie ; à défaut (première fois), relecture des plannings déjà enregistrés
        cache = db.kv("ed_cache")
        if cache and cache.get("children"):
            data_by_child = cache["children"]
            ed_source = "copie du " + str(cache.get("saved", "?"))
            ed_lu_le = None if cache.get("reconstruit") else cache.get("saved")   # date de la dernière vraie lecture
        else:
            data_by_child = devoirs_depuis_planning(dict(cfg, children=a_lire), existing, extras)
            db.set_kv("ed_cache", {"saved": today.isoformat(), "reconstruit": True, "children": data_by_child})
            ed_source = "planning enregistré"
        print(f"Vacances scolaires : devoirs déjà connus gardés ({ed_source}).")
    elif res:
        db.set_kv("ed_device", res.get("device_state"))
        if res.get("answered"):
            q, a = res["answered"]
            db.upsert("mfa_answers", [{"question": q, "answer": a}])
        _update_windows_runner()
        db.set_kv("ed_qcm", res.get("qcm_state"))

        for st in res["students"]:
            cid = match_child(a_lire, st["name"])
            if ignorer(st["name"]):
                continue   # pas une anomalie
            if not cid and len(res["students"]) == 1 and len(famille) == 1:
                cid = a_lire[0]["id"]
            if not cid:
                unmatched += 1
                continue
            data_by_child[cid] = {"homework": st["homework"], "schedule": st["schedule"]}
        # enfants sans compte EcoleDirecte distinct (ex. jumeaux) : « ed_same_as »
        for c in a_lire:
            if c["id"] not in data_by_child and c.get("ed_same_as") in data_by_child:
                data_by_child[c["id"]] = data_by_child[c["ed_same_as"]]
        if vacances:
            garder_connus(data_by_child, (db.kv("ed_cache") or {}).get("children") or {}, [c["id"] for c in a_lire])
        introuvables = [c["name"] for c in actifs if utilise_ent(c) and c["id"] not in data_by_child]
        # copie pour les prochaines vacances (privée : table sans accès depuis le site)
        db.set_kv("ed_cache", {"saved": today.isoformat(), "children": data_by_child})

    data_by_child = donnees_par_enfant(famille, data_by_child)

    written = []
    for wk in weeks:
        cur = existing.get(wk.isoformat())
        prev = existing.get((wk - timedelta(days=7)).isoformat())
        week = planner.build_week(cfg, wk, data_by_child, extras,
                                  prev_week=prev and prev["data"], today=today,
                                  frozen=cur and cur["data"], cancellations=cancellations, off=off)
        week["calendrier"] = cal_info
        for nom in introuvables:
            week["notes"].append([f"{nom} : introuvable dans EcoleDirecte",
                                  "Aucun élève de votre compte EcoleDirecte ne porte ce prénom : ses devoirs ne sont pas lus. "
                                  "Vérifiez le prénom dans Paramètres → Enfants."])
        if annul_ko:
            week["notes"].append(["Cours annulés sur le site : non pris en compte",
                                  "La synchro n'a pas pu les lire. La personne qui gère l'Académie doit lancer le dernier bloc SQL dans Supabase."])
        for nom in sans_acces:
            week["notes"].append([f"{nom} : EcoleDirecte pas encore relié",
                                  "Ses devoirs ne sont pas lus : le PC de la synchro n'a pas vos identifiants EcoleDirecte. "
                                  "En attendant, ajoutez ses missions à la main."])
        if cal_state == "absent":
            week["notes"].append(["Calendrier des vacances indisponible",
                                  "Le site officiel du calendrier scolaire n’a pas répondu et aucune copie n’est encore enregistrée : "
                                  "les jours fériés sont pris en compte, pas les vacances. Relancez « Synchro planning » plus tard."])
        if cur and cur["source"] != "auto":
            # semaine verrouillée (faite à la main) : seuls « à rendre » et évaluations sont mis à jour
            # + les jours à venir sont recalculés (les jours passés et leurs coches restent tels quels)
            data = cur["data"]
            data["notes"] = week["notes"]
            for k in ("off", "neutral", "vac", "calendrier"):   # calendrier de la semaine (0.25)
                if k in week:
                    data[k] = week[k]
                else:
                    data.pop(k, None)
            for cid, ch in week["children"].items():
                tgt = data.setdefault("children", {}).setdefault(cid, {})
                tgt["due_ed"] = ch["due"]
                tgt["evals_ed"] = ch["evals"]
                tgt["lessons"] = ch.get("lessons", {})
                blocks = tgt.setdefault("blocks", {})
                for day_key, fresh_blocks in ch["blocks"].items():
                    if day_key < today.isoformat():
                        continue
                    # à partir d'aujourd'hui, la journée est recalculée en entier : les devoirs ajoutés
                    # trouvent une vraie place avant le coucher (au lieu d'être collés à la fin)
                    blocks[day_key] = fresh_blocks
                    tgt.setdefault("school", {})[day_key] = ch.get("school", {}).get(day_key, "")
            db.upsert("plans", [{"week_start": wk.isoformat(), "data": data, "source": cur["source"]}])
            written.append(f"{wk.isoformat()} (verrouillée)")
            continue
        # enfant archivé : ce qui était déjà enregistré pour lui reste tel quel
        for c in famille:
            old = cur and (cur["data"].get("children") or {}).get(c["id"])
            if c.get("archived") and old:
                week["children"].setdefault(c["id"], old)
        week["generated_at"] = today.isoformat()
        db.upsert("plans", [{"week_start": wk.isoformat(), "data": week, "source": "auto"}])
        written.append(wk.isoformat())

    n_hw = sum(len(v["homework"]) for v in data_by_child.values())
    n_x = sum(1 for e in extras if e["due"] >= today.isoformat())
    if not a_lire:
        log(db, "ok", ("Démo : données fictives" if demo else "Planning recalculé avec vos missions ajoutées (EcoleDirecte non utilisé)") + f", semaines {', '.join(written)}.",
            {"ed": "aucun", "demo": demo, "missions_manuelles": n_x, "calendrier": cal_state, "jours_sans_cours": len(off)})
        if interactive:
            pause_console("Le planning est à jour avec vos missions ajoutées. Aucun enfant n'utilise EcoleDirecte.")
        return 0
    if ed_question:   # EcoleDirecte est ouvert mais attend une réponse : le planning est à jour, la question reste signalée
        log(db, "mfa", "EcoleDirecte pose une question de sécurité : sur le PC, double-cliquez sur « Synchro planning » et répondez dans la fenêtre.",
            {"question": ed_question.question, "choices": ed_question.choices})
        if interactive:
            pause_console("La question n'a pas pu être validée. Relancez « Synchro planning ».")
        return 2
    if ed_ferme:
        log(db, "ok", f"Vacances scolaires : EcoleDirecte n'a pas répondu (un essai). Planning recalculé avec {n_hw} devoirs gardés et vos missions ajoutées, semaines {', '.join(written)}.",
            {"ed": "ferme_vacances", "ed_erreur": ed_erreur, "devoirs_lus_le": ed_lu_le, "devoirs_depuis": ed_source, "missions_manuelles": n_x, "calendrier": cal_state, "jours_sans_cours": len(off)})
        if interactive:
            pause_console("La connexion à EcoleDirecte n'a pas fonctionné (il est souvent fermé pendant les vacances).\nVérifiez directement dans l'appli EcoleDirecte s'il y a de nouveaux devoirs.\nDans l'Académie, les devoirs déjà connus sont gardés et vos missions ajoutées sont planifiées.")
        return 0
    log(db, "ok", f"Synchronisation réussie : {n_hw} devoirs lus, semaines {', '.join(written)}.",
        {"students": len(res["students"]), "unmatched": unmatched, "shapes": res.get("shapes"),
         "calendrier": cal_state, "jours_sans_cours": len(off)})
    if interactive:
        pause_console(f"Synchronisation réussie : {n_hw} devoirs lus. Le planning est à jour.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
