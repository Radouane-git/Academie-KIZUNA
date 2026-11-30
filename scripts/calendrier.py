"""Calendrier de l'année : jours fériés (calculés, sans internet) et vacances scolaires
(API officielle du calendrier scolaire de l'Éducation nationale, avec copie de secours).

Utilisé par sync.py ; le planificateur reçoit un simple dictionnaire
{ "AAAA-MM-JJ": {"k": "vac" | "ferie", "l": "Vacances de Noël"} } (fonction off_days).
"""
from __future__ import annotations

from datetime import date, datetime, timedelta

API = "https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-en-calendrier-scolaire/records"


# ---------------------------------------------------------------- jours fériés

def paques(y: int) -> date:
    """Dimanche de Pâques (calendrier grégorien, méthode de Meeus)."""
    a, b, c = y % 19, y // 100, y % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l_ = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l_) // 451
    mois = (h + l_ - 7 * m + 114) // 31
    jour = (h + l_ - 7 * m + 114) % 31 + 1
    return date(y, mois, jour)


def feries(y: int) -> dict[date, str]:
    p = paques(y)
    return {
        date(y, 1, 1): "Jour de l’an",
        p + timedelta(days=1): "Lundi de Pâques",
        date(y, 5, 1): "Fête du Travail",
        date(y, 5, 8): "Victoire de 1945",
        p + timedelta(days=39): "Ascension",
        p + timedelta(days=50): "Lundi de Pentecôte",
        date(y, 7, 14): "Fête nationale",
        date(y, 8, 15): "Assomption",
        date(y, 11, 1): "Toussaint",
        date(y, 11, 11): "Armistice",
        date(y, 12, 25): "Noël",
    }


# ---------------------------------------------------------------- vacances scolaires

def _jour_local(s: str) -> date:
    """Les dates de l'API sont à minuit heure de Paris, écrites en temps universel
    (ex. « 2026-12-18T23:00:00+00:00 » = samedi 19 décembre). On revient au jour de Paris
    sans dépendre d'une base de fuseaux horaires (absente sous Windows sans module tzdata)."""
    s = (s or "").strip()
    if len(s) <= 10:
        return date.fromisoformat(s)
    dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
    if dt.tzinfo is not None:
        dt = dt.replace(tzinfo=None) - (dt.utcoffset() or timedelta(0))  # temps universel
        dt += timedelta(hours=3)   # Paris = UTC+1 ou +2 ; +3 h fait tomber 22h/23h UTC sur le bon jour
    return dt.date()


def parse_records(records: list[dict], academie: str | None = None) -> list[dict]:
    """Garde les périodes des élèves (pas « Enseignants »), sans doublons d'académies.
    Renvoie [{"l": "Vacances de Noël", "start": "AAAA-MM-JJ", "end": "AAAA-MM-JJ"}],
    « end » étant le jour de la reprise des cours (exclu)."""
    out, seen = [], set()
    for r in records:
        if "nseignant" in (r.get("population") or ""):
            continue
        if academie and r.get("location") and academie.lower() not in r["location"].lower():
            continue
        try:
            s, e = _jour_local(r["start_date"]), _jour_local(r["end_date"])
        except (KeyError, ValueError, TypeError):
            continue
        if e <= s:
            continue
        lbl = " ".join((r.get("description") or "Vacances").split())
        key = (lbl, s, e)
        if key in seen:
            continue
        seen.add(key)
        out.append({"l": lbl, "start": s.isoformat(), "end": e.isoformat()})
    out.sort(key=lambda p: p["start"])
    return out


def fetch_vacances(zone: str, since: date, academie: str | None = None, timeout: int = 15) -> list[dict]:
    """Interroge l'API officielle (lève une exception en cas de panne)."""
    import requests
    z = zone.strip()
    if not z.lower().startswith("zone"):
        z = f"Zone {z.upper()}"
    params = {"where": f'zones="{z}" and end_date>="{since.isoformat()}"',
              "order_by": "start_date", "limit": 100}
    r = requests.get(API, params=params, timeout=timeout)
    r.raise_for_status()
    rec = r.json().get("results") or []
    periods = parse_records(rec, academie)
    if not periods:
        raise ValueError("calendrier scolaire vide")
    return periods


def vacances_avec_cache(zone: str, since: date, cache: dict | None, academie: str | None = None):
    """Renvoie (périodes, nouveau_cache, état). état : « api », « cache » ou « absent »."""
    try:
        periods = fetch_vacances(zone, since, academie)
        return periods, {"zone": zone, "fetched": date.today().isoformat(), "periods": periods}, "api"
    except Exception:  # noqa: BLE001 : panne réseau ou API : on garde la dernière copie
        if cache and cache.get("periods") and (cache.get("zone") or zone) == zone:
            return cache["periods"], None, "cache"
        return [], None, "absent"


# ---------------------------------------------------------------- jours sans cours

def off_days(start: date, end: date, periods: list[dict]) -> dict[str, dict]:
    """Jours sans cours entre start et end (inclus) : vacances nommées et jours fériés.
    Un jour férié pendant les vacances garde le nom du férié (« Noël »), avec « vac » pour les vacances."""
    out: dict[str, dict] = {}
    for p in periods:
        s, e = date.fromisoformat(p["start"]), date.fromisoformat(p["end"])
        d = max(s, start)
        while d < e and d <= end:
            out[d.isoformat()] = {"k": "vac", "l": p["l"], "rentree": e.isoformat()}
            d += timedelta(days=1)
    for y in range(start.year, end.year + 1):
        for d, name in feries(y).items():
            if start <= d <= end:
                k = d.isoformat()
                if k in out:
                    out[k] = dict(out[k], ferie=name)
                else:
                    out[k] = {"k": "ferie", "l": name}
    return out
