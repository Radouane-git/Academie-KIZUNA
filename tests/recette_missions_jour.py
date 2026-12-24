# A13 : une mission saisie à la main n'apparaît que le jour choisi, une seule fois. Fausse base, planning calculé par la vraie synchro.
import sys, asyncio, copy, json, os
from datetime import date, timedelta
from playwright.async_api import async_playwright
from navigateur import CHROME, DOSSIER
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
import demo_data, planner
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))
T = date.today(); L = T - timedelta(days=T.weekday()); J = lambda n: (T + timedelta(days=n)).isoformat()
cfg = copy.deepcopy(demo_data.CFG); cid = "leo"
def x(i, n, s, t, k="dev"): return {"id": i, "child": cid, "subject": s, "text": t, "kind": k, "due": J(n if k == "rev" else n + 1)}
EX = [x("a", 1, "Droit", "Fiche alpha (60 min). Détail de alpha."), x("b", 2, "Histoire", "Fiche beta (60 min). Détail de beta."), x("e", 2, "Maths", "Partiel gamma", "rev")]
ENT = {cid: {"homework": [{"due": J(2), "subject": "Anglais", "text": "Exercice delta", "eval": False}], "schedule": []}}
PL = []
for w in range(2):
    m = L + timedelta(days=7 * w); PL.append({"week_start": m.isoformat(), "source": "auto", "data": planner.build_week(cfg, m, ENT, EX, today=T)})
NEW = x("n", 1, "Sport", "Mission toute neuve")
FAKE = """(()=>{const DB=%s;function q(t){const b={};for(const k of ['select','order','gte','gt','limit','eq','in','upsert','insert','update','delete'])b[k]=(...a)=>{if(k==='gt')b.g=1;return b};b.then=(a,z)=>Promise.resolve({data:b.g?[]:(DB[t]||[]),error:null}).then(a,z);return b}
window.supabase={createClient:()=>({from:q,rpc:()=>Promise.resolve({data:null,error:null}),channel:()=>({on(){return this},subscribe(){return this}}),auth:{getSession:()=>Promise.resolve({data:{session:{user:{}}}}),onAuthStateChange(){},mfa:{}}})};})();""" % json.dumps({"plans": PL, "extras": EX + [NEW], "settings": [{"key": "famille", "value": cfg}]})
KEYS = ["accueil", "jour", "semaine"]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for w, h in ((390, 844), (1366, 900)):
            c = await b.new_context(viewport={"width": w, "height": h}); n = f"[{w}] "
            await c.add_init_script("for(const k of %s)localStorage.setItem('kizuna-tour-'+k,'1');" % json.dumps(KEYS)); await c.add_init_script(FAKE)
            await c.route("**/supabase*", lambda r: r.abort())
            pg = await c.new_page(); er = []; pg.on("pageerror", lambda e: er.append(str(e)))
            for d, dans, hors in ((1, ["alpha", "delta", "gamma", "toute neuve"], ["beta"]), (2, ["beta"], ["alpha", "toute neuve"])):
                await pg.goto((sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/") + "#leo/jour"); await pg.wait_for_timeout(900)
                await pg.evaluate("d=>sessionStorage.setItem('planning-day',d)", J(d)); await pg.evaluate("t=>sessionStorage.setItem('planning-day-on',t)", J(0)); await pg.reload(); await pg.wait_for_timeout(1100)
                await pg.evaluate("document.querySelectorAll('details:not(.pmenu)').forEach(e=>e.open=true)"); t = await pg.evaluate("document.querySelector('main,#app,body').innerText")
                await pg.screenshot(path=f"{DOSSIER}/jour_{w}_{d}.png", full_page=True)
                for m in dans: ok(n + f"J+{d} : {m} présent", m in t)
                for m in hors: ok(n + f"J+{d} : {m} absent", m not in t)
                if d == 1:
                    o = await pg.evaluate("(()=>{const a=document.querySelector('.pending'),b=document.querySelector('.pathcard');return !!a&&a.getBoundingClientRect().bottom<=b.getBoundingClientRect().top&&document.querySelectorAll('.pending').length===1&&document.documentElement.scrollWidth<=innerWidth})()")
                    ok(n + "carte « Nouvelle mission » au-dessus du chemin, sans débordement", o)
                r = await pg.evaluate("[...document.querySelectorAll('.m-due,.side-card')].filter(e=>/rendre demain/i.test(e.innerText)).map(e=>e.innerText)")
                ok(n + f"J+{d} : « À rendre demain » sans mission du jour, sans doublon", all(not any(m in y for m in ("alpha", "beta", "neuve")) and y.count("gamma") <= 1 for y in r), r)
            ok(n + "aucune erreur JavaScript", not er, er)
        await b.close()
    print("\n".join(R)); k = sum(r.startswith("ÉCHEC") for r in R); print(f"{len(R)} vérifications, {k} échec(s)"); sys.exit(1 if k else 0)
asyncio.run(main())
