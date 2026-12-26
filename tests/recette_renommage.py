"""Renommage KIZUNA → KOTSU (0.39) : rien de ce que l'appareil gardait n'est perdu, et l'ancienne adresse renvoie à la nouvelle.
Se suffit à lui-même (sert lui-même site/, sans réseau) : python3 tests/recette_renommage.py"""
import asyncio, functools, http.server, json, pathlib, shutil, tempfile, threading
from playwright.async_api import async_playwright
from navigateur import CHROME

SITE = pathlib.Path(__file__).resolve().parent.parent / "site"
R = []
def ok(n, c, d=""): R.append(bool(c)); print(("OK   " if c else "ECHEC") + " " + n + (f" [{d}]" if d and not c else ""))

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self): self.send_header("Cache-Control", "no-store"); super().end_headers()   # sinon le navigateur garde l'ancienne page un moment
def sert(racine):
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(racine)))
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s, s.server_address[1]

AVANT = {"kizuna-snap": '{"x":1}', "kizuna-chez": "fam-1", "kizuna-view": "leo", "kizuna-tour-accueil": "1", "kizuna-unlock": "h",
         "kizuna-lecture-r1": '{"t":"brouillon"}', "kizuna-brouillons": '{"a":1}', "@fam-2|kizuna-snap": '{"x":2}',
         "kizuna-queue": '[{"id":"a","v":1},{"id":"b","v":0}]', "@fam-2|kizuna-queue": '[{"id":"z","v":1}]', "sb-autre": "session"}

async def main():
    with tempfile.TemporaryDirectory() as d:
        d = pathlib.Path(d); ancien = d / "Academie-KIZUNA"; nouveau = d / "Academie-KOTSU"; shutil.copytree(SITE, ancien)
        if not (ancien / "preview" / "app.js").exists():   # une préversion minimale : même code, dans /preview/
            for n in ("app.js", "origami.js"): shutil.copy(SITE / n, ancien / "preview" / n)
            h = (SITE / "index.html").read_text(encoding="utf-8").replace('src="config.js', 'src="../config.js'); (ancien / "preview" / "index.html").write_text(h, encoding="utf-8")
            shutil.copy(SITE / "demo.json", ancien / "preview" / "demo.json")
        s, port = sert(d); U = f"http://127.0.0.1:{port}/Academie-KIZUNA/"
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=CHROME)
            async def appareil(donnees):
                c = await b.new_context(viewport={"width": 390, "height": 844}, locale="fr-FR"); pg = await c.new_page()
                await pg.goto(U + "manifest.webmanifest")   # même adresse de base, sans lancer l'appli
                await pg.evaluate("d=>{for(const k in d)localStorage.setItem(k,d[k]);sessionStorage.setItem('kizuna-unlock','h');}", donnees); return c, pg
            lire = "()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))"

            c, pg = await appareil(AVANT); await pg.goto(U + "?demo"); await pg.wait_for_selector(".home"); L = await pg.evaluate(lire)
            ok("Plus aucune ancienne clé", not [k for k in L if "kizuna-" in k], str(list(L)))
            manque = [k for k in AVANT if k.replace("kizuna-", "kotsu-") not in L or L[k.replace("kizuna-", "kotsu-")] != (AVANT[k] if "queue" not in k else json.dumps(json.loads(AVANT[k]), separators=(",", ":")))]
            ok("Tout est repris à l'identique (copie, coches en attente, brouillons, autre famille, session)", not manque, str(manque))
            ok("Espace Parents resté ouvert (sessionStorage)", await pg.evaluate("sessionStorage.getItem('kotsu-unlock')") == "h" and await pg.evaluate("sessionStorage.getItem('kizuna-unlock')") is None)
            await c.close()

            c, pg = await appareil({**AVANT, "kotsu-queue": '[{"id":"a","v":0},{"id":"c","v":1}]', "kotsu-view": "ines"}); await pg.goto(U + "?demo"); await pg.wait_for_selector(".home"); L = await pg.evaluate(lire)
            ok("Coches en attente : les deux listes réunies, la plus récente l'emporte", sorted((x["id"], x["v"]) for x in json.loads(L["kotsu-queue"])) == [("a", 1), ("b", 0), ("c", 1)], L["kotsu-queue"])
            await c.close()

            c, pg = await appareil(AVANT); await pg.goto(U + "preview/?demo"); await pg.wait_for_selector(".home"); L = await pg.evaluate(lire)
            ok("Préversion : l'appli de la famille garde tout", all(L.get(k) == v for k, v in AVANT.items()))
            ok("Préversion : coches en attente pas reprises", "kotsu-queue" not in L and L.get("kotsu-chez") == "fam-1")
            await c.close()

            c, pg = await appareil({"kizuna-snap": "s" * 3_000_000}); await pg.goto(U + "?demo"); await pg.wait_for_selector(".home"); L = await pg.evaluate("()=>[(localStorage.getItem('kotsu-snap')||'').length,localStorage.getItem('kizuna-snap')]")
            ok("Appareil presque plein : la copie hors ligne est quand même reprise", L == [3_000_000, None], str(L)); await c.close()

            # le dépôt change de nom pendant que l'appli est installée à l'ancienne adresse
            c = await b.new_context(locale="fr-FR"); pg = await c.new_page(); await pg.goto(U + "?demo&sw=1"); await pg.evaluate("navigator.serviceWorker.ready.then(()=>1)"); await pg.reload(); await pg.wait_for_selector(".home")
            ok("Mode hors ligne installé", await pg.evaluate("!!navigator.serviceWorker.controller"))
            ancien.rename(nouveau); await pg.close(); pg = await c.new_page(); await pg.goto(U + "?demo&sw=1#leo"); await pg.wait_for_selector(".topbar")
            ok("Ancienne adresse → nouvelle adresse, même page", "/Academie-KOTSU/?demo&sw=1#leo" in pg.url, pg.url)
            await pg.evaluate("navigator.serviceWorker.ready.then(()=>1)"); await pg.reload(); await pg.wait_for_selector(".topbar"); s.shutdown(); s.server_close(); await pg.reload(); await pg.wait_for_selector("#root *")
            ok("Nouvelle adresse : s'ouvre encore sans réseau", await pg.title() == "Académie KOTSU" and "Chargement" not in await pg.inner_text("#root"), await pg.inner_text("#root"))
            await c.close(); await b.close()
    print(f"{sum(R)}/{len(R)}"); raise SystemExit(0 if all(R) else 1)
asyncio.run(main())
