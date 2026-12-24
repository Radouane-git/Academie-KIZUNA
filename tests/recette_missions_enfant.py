# 0.38.0 : un enfant propose une mission ou une liste, un parent valide. 1) démo ; 2) fausse base (aucune vraie donnée) ; 3) synchro (sans réseau).
# Site servi sur le port 8765 depuis site/. Préversion : python3 tests/recette_missions_enfant.py "http://localhost:8765/preview/?demo"
import sys, asyncio, copy, json, os, pathlib
from datetime import date, timedelta
from playwright.async_api import async_playwright
from navigateur import CHROME, DOSSIER
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
import demo_data, planner
U = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/?demo"
RACINE = U.split("?")[0]
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))
KEYS = ["accueil","jour","semaine","edt","livres","parcours","equipe","parents","parents-enfants","parents-retours","parents-actions","bilan","conseils","parametres","enfants"]
INIT = "for (const k of %s) localStorage.setItem('kizuna-tour-'+k,'1');" % json.dumps(KEYS)
J = lambda n: date.today() + timedelta(days=n)
LISTE = f"{J(2):%d/%m/%Y} ; Droit : Fiche du chapitre 1 (90 min)\n{J(3):%d/%m/%Y} ; Maths : Exercices 1 et 2\n{J(-5):%d/%m/%Y} ; Maths : Jour passé\nligne sans date"

FAKE = """(()=>{const j=x=>JSON.parse(JSON.stringify(x));const DB=window.__db={ideas:[],extras:[],plans:[%s],settings:[{key:'famille',value:{children:[{id:'leo',name:'Léo',level:'lycee',meta:'Tle'},{id:'sarah',name:'Sarah',level:'college',meta:'4e'}]}}]};
window.__ko=null;let v=0;function q(t){let op='sel',arg=null,fs=[];const b={select(){return b},order(){return b},gte(){return b},gt(){return b},limit(){return b},eq(c,x){fs.push(r=>r[c]===x);return b},in(c,l){fs.push(r=>l.includes(r[c]));return b},
insert(r){op='ins';arg=[].concat(r);return b},upsert(r){op='ins';arg=[].concat(r);return b},update(r){op='upd';arg=r;return b},delete(){op='del';return b},
then(a,z){return new Promise(res=>setTimeout(()=>{DB[t]=DB[t]||[];if(window.__ko===t+op)return res({data:null,error:{message:'refus'}});const m=r=>fs.every(f=>f(r));let o;
if(op==='ins')o=arg.map(r=>{const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)});else if(op==='upd')o=DB[t].filter(m).map(r=>{Object.assign(r,j(arg));return j(r)});else if(op==='del'){o=[];DB[t]=DB[t].filter(r=>!m(r));}else o=DB[t].filter(m).map(j);res({data:o,error:null})},40)).then(a,z)}};return b}
window.supabase={createClient:()=>({from:q,rpc:()=>Promise.resolve({data:null,error:null}),channel:()=>({on(){return this},subscribe(){return this}}),auth:{getSession:()=>Promise.resolve({data:{session:{user:{}}}}),onAuthStateChange(){},mfa:{}}})};})();"""

async def page(b, w, h, fake=None):
    ctx = await b.new_context(viewport={"width": w, "height": h}); await ctx.add_init_script(INIT)
    if fake:
        await ctx.add_init_script(fake)
        await ctx.route("**/supabase*", lambda r: r.abort())
    pg = await ctx.new_page(); pg.set_default_timeout(6000); pg.errs = []; pg.on("pageerror", lambda e: pg.errs.append(str(e)))
    return pg
async def go(pg, h):
    await pg.evaluate("h=>{location.hash=h}", h); await pg.wait_for_timeout(350)
async def une(pg, sujet, texte, jour, kind="dev"):
    await pg.click("[data-act='mis-open']"); await pg.select_option("#mi-kind", kind); await pg.fill("#mi-date", jour.isoformat())
    await pg.fill("#mi-subj", sujet); await pg.fill("#mi-text", texte); await pg.click("#misf button[type=submit]"); await pg.wait_for_timeout(250)

async def demo(b, w, h):
    n = f"[{w}] "; pg = await page(b, w, h)
    await pg.goto(U + "#leo/semaine"); await pg.wait_for_timeout(1200)
    X = "KZT.S.extras.length"; x0 = await pg.evaluate(X)
    larg = lambda: pg.evaluate("document.documentElement.scrollWidth<=innerWidth")
    await une(pg, "Droit", "Rédiger une introduction (60 min)", J(1))
    ok(n + "une mission : envoyée, en attente, pas dans le planning", await pg.evaluate(X) == x0 and "En attente (1)" in await pg.inner_text("#mis"), await pg.inner_text("#mis"))
    await pg.click("[data-act='mis-open']"); await pg.click("[data-mistab='list']"); await pg.fill("#ml-text", LISTE); await pg.click("#misl button[type=submit]"); await pg.wait_for_timeout(250)
    ok(n + "liste : 2 reconnues, 2 écartées avec la raison", await pg.locator(".mis-prev li").count() == 2 and await pg.locator("#mis .bulk-bad li").count() == 2)
    ok(n + "enfant : pas de débordement", await larg()); await pg.locator("#mis").screenshot(path=f"{DOSSIER}/mis_enfant_{w}.png")
    await pg.click("[data-act='mis-send']"); await pg.wait_for_timeout(250)
    ok(n + "liste envoyée : 3 en attente", "En attente (3)" in await pg.inner_text("#mis"))
    ok(n + "pas mélangée aux idées de loisir", "Droit" not in await pg.inner_text(".ideas-card"))
    await go(pg, "parents"); ok(n + "Parents : proposition signalée", "proposition" in await pg.inner_text(".palert"))
    await go(pg, "parents/enfants"); ok(n + "Parents : 3 à valider", await pg.locator(".mis-par .pi-row").count() == 3); ok(n + "parents : pas de débordement", await larg())
    await pg.locator(".mis-par").screenshot(path=f"{DOSSIER}/mis_parents_{w}.png")
    pet = await pg.evaluate("[...document.querySelectorAll('.mis-par button')].filter(e=>e.getBoundingClientRect().height<44).length"); ok(n + "zones tactiles ≥ 44 px", pet == 0, pet)
    await pg.locator(".mis-par [data-misedit]").first.click(); await pg.fill("[data-misform] [name=title]", "Version du parent"); await pg.fill("[data-misform] [name=note]", "Bonne idée"); await pg.click("[data-misform] [type=submit]"); await pg.wait_for_timeout(250)
    e = await pg.evaluate("KZT.S.extras.slice(-1)[0]"); ok(n + "Modifier : la version du parent entre dans le planning, au bon jour", e["text"] == "Version du parent" and e["due"] == J(2).isoformat(), e)
    await pg.locator(".mis-par [data-misno]").first.click(); await pg.wait_for_timeout(250); ok(n + "Refuser : rien n'entre", await pg.evaluate(X) == x0 + 1)
    await go(pg, "leo/semaine"); await pg.locator("[data-more^='mis-r-'] summary").click(); t = await pg.inner_text("#mis")
    ok(n + "l'enfant voit la réponse et le mot", "Acceptée, modifiée" in t and "Bonne idée" in t and "Pas cette fois" in t, t)
    await pg.locator("[data-more^='mis-w-'] summary").click(); await pg.locator("[data-misdel]").first.click(); await pg.wait_for_timeout(650); await pg.click("#conf [data-conf=yes]"); await pg.wait_for_timeout(250)
    ok(n + "l'enfant retire sa proposition", "En attente" not in await pg.inner_text("#mis"))
    await une(pg, "Droit", "Partiel", J(6), "rev"); await une(pg, "Droit", "Fiche", J(3)); await go(pg, "parents/enfants"); await pg.click("[data-misall]"); await pg.wait_for_timeout(250)
    e = await pg.evaluate("KZT.S.extras.slice(-2)"); ok(n + "Tout accepter : épreuve à sa date, devoir placé son jour", sorted(x["due"] for x in e) == [J(4).isoformat(), J(6).isoformat()], e)
    ok(n + "aucune erreur JavaScript", not pg.errs, pg.errs)

async def base(b):
    p = json.loads((pathlib.Path(__file__).resolve().parent.parent / "site" / "demo.json").read_text(encoding="utf8"))["plans"]
    pg = await page(b, 390, 844, FAKE % ",".join(json.dumps(x) for x in p))
    await pg.goto(RACINE + "#leo/semaine"); await pg.wait_for_timeout(1500); D = "window.__db."
    await une(pg, "Droit", "Fiche 1", J(1)); await une(pg, "Droit", "Fiche 2", J(2))
    ok("base : 2 propositions, 0 mission", await pg.evaluate(D + "ideas.length") == 2 and await pg.evaluate(D + "extras.length") == 0)
    await go(pg, "parents/enfants"); await pg.evaluate("window.__ko='extrasins'"); await pg.locator("[data-misok]").first.click(); await pg.wait_for_timeout(400)
    ok("base : enregistrement refusé, la proposition revient", await pg.evaluate(D + "ideas.filter(x=>x.status==='proposee').length") == 2 and "non ajoutée" in await pg.inner_text(".mis-par"))
    await pg.evaluate("window.__ko=null;(b=>{b.click();b.click()})(document.querySelector('[data-misok]'))"); await pg.wait_for_timeout(400)
    ok("base : double toucher = une seule mission", await pg.evaluate(D + "extras.length") == 1)
    await pg.evaluate(D + "ideas.forEach(x=>x.status='ok')"); await pg.locator("[data-misok]").first.click(); await pg.wait_for_timeout(500)
    ok("base : déjà acceptée sur un autre appareil, pas de doublon", await pg.evaluate(D + "extras.length") == 1)
    ok("base : aucune erreur JavaScript", not pg.errs, pg.errs)

def synchro():
    cfg = copy.deepcopy(demo_data.CFG); lun = date(2026, 11, 30); vus = {}
    ex = [dict(id=f"m{i}", child="sarah", subject="Droit", text=f"Mission {i} (30 min)", kind="dev", due=(lun + timedelta(days=i + 1)).isoformat()) for i in range(14)]
    for w in range(2):
        s = planner.build_week(cfg, lun + timedelta(days=7 * w), {}, ex, today=lun)
        for k, bl in s["children"]["sarah"]["blocks"].items():
            for x in bl:
                if "Mission" in x["l"]: vus.setdefault(x["l"], []).append(k)
        ok(f"synchro, semaine {w + 1} : pas de fausse alerte « trop tard »", not [n for n in s["notes"] if "trop tard" in n[0]])
    ok("synchro : chaque mission une seule fois, exactement son jour", all(vus.get(f"Droit : Mission {i} (30 min)") == [(lun + timedelta(days=i)).isoformat()] for i in range(14)), vus)

async def main():
    synchro()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for w, h in ((360, 740), (390, 844), (1366, 900)): await demo(b, w, h)
        await base(b); await b.close()
    print("\n".join(R)); k = sum(r.startswith("ÉCHEC") for r in R); print(f"{len(R)} vérifications, {k} échec(s)"); sys.exit(1 if k else 0)
asyncio.run(main())
