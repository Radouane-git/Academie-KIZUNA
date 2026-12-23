# 0.33.0 : ne rien perdre, ne rien effacer par erreur. 1) en mode démo ; 2) avec une fausse base (aucune vraie donnée).
# Site servi sur le port 8765 depuis site/. Préversion : python3 tests/recette_saisie.py "http://localhost:8765/preview/?demo"
import sys, asyncio, json, pathlib
from playwright.async_api import async_playwright
from navigateur import CHROME
U = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/?demo"
RACINE = U.split("?")[0]
SITE = pathlib.Path(__file__).resolve().parent.parent / "site" / ("preview" if "/preview/" in U else "")
KEYS = ["accueil","jour","semaine","edt","livres","parcours","equipe","parents","parents-enfants","parents-retours","parents-actions","bilan","conseils","parametres","enfants"]
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))

# Fausse base : lignes en mémoire, eq cumulables, update/select, réseau coupable à volonté.
FAKE = """
(()=>{const j=x=>JSON.parse(JSON.stringify(x));
const DB=window.__db={reading:[{id:'r1',child:'ines',title:'Livre test',author:'A. B.',pages:100,started:'2026-12-01',status:'en_cours',book_id:null,sheet:{},created_at:'2026-12-01',updated_at:'v0',
 notes:{persos:[{c:'Edmond',t:'marin'},{c:'Fernand',t:'rival'}],lieux:[],chapitres:[],passages:[]}}],books:[],
 settings:[{key:'famille',value:{children:[{id:'leo',name:'Léo'},{id:'ines',name:'Inès'},{id:'sarah',name:'Sarah'}]}}],plans:[]};
window.__net=true;window.__writes=0;window.__before=null;let v=0;
function q(t){let op='sel',arg=null,eqs=[],after=null,lim=1000;const b={select(){return b},order(){return b},gte(){return b},limit(n){lim=n;return b},gt(c,x){after=[c,x];return b},eq(c,x){eqs.push([c,x]);return b},
 insert(r){op='ins';arg=[].concat(r);return b},upsert(r){op='ins';arg=[].concat(r);return b},update(r){op='upd';arg=r;return b},delete(){op='del';return b},
 then(ok,ko){return new Promise(res=>setTimeout(()=>{if(!window.__net)return res({data:null,error:{message:'Failed to fetch'}});
  DB[t]=DB[t]||[];const m=x=>eqs.every(e=>x[e[0]]===e[1]);let out;
  if(op==='upd'&&window.__before){const f=window.__before;window.__before=null;f();}
  if(op==='ins'){out=arg.map(r=>{const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)});}
  else if(op==='upd'){window.__writes++;out=DB[t].filter(m).map(x=>{Object.assign(x,j(arg));return j(x)});}
  else if(op==='del'){out=[];DB[t]=DB[t].filter(x=>!m(x));}
  else{out=DB[t].filter(m).map(j);if(after)out=out.filter(x=>x[after[0]]>after[1]);out=out.slice(0,lim);}
  res({data:out,error:null})},30)).then(ok,ko)}};return b}
window.supabase={createClient:()=>({from:q,channel:()=>({on(){return this},subscribe(){return this}}),auth:{getSession:()=>Promise.resolve({data:{session:{user:{}}}}),onAuthStateChange(){},mfa:{}}})};})();
"""
INIT = "for (const k of %s) localStorage.setItem('kizuna-tour-'+k,'1');" % json.dumps(KEYS)

async def demo(b):
    ctx = await b.new_context(viewport={"width": 390, "height": 844}); await ctx.add_init_script(INIT)
    pg = await ctx.new_page(); pg.set_default_timeout(6000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    async def go(h):
        await pg.evaluate("h=>{location.hash=h}", "#" + h); await pg.wait_for_timeout(350)
    async def redraw(): await pg.evaluate("document.activeElement&&document.activeElement.blur();KZT.render()"); await pg.wait_for_timeout(150)
    await pg.goto(U + "#ines/livres"); await pg.wait_for_timeout(1300)
    ep = "[data-rk='note|epoque']"
    await pg.locator("[data-rgo$='/carnet']").first.click(); await pg.wait_for_timeout(300)
    ok("Carnet : s'ouvre en lecture, sans champ", await pg.locator("#root input, #root textarea").count() == 0)
    await pg.locator("[data-cpart$='|chapitres']").click(); await pg.wait_for_timeout(200)
    ok("Carnet : « Chapitres » montre les chapitres seulement", await pg.locator(".cv-part:visible dt:has-text('Chapitre')").count() == 4 and await pg.locator(".cv-part:visible dt:has-text('Fernand')").count() == 0)
    await pg.locator("[data-rgo$='/carnet-ecrire']").click(); await pg.wait_for_timeout(300)
    ok("Carnet : aucun bouton « Enregistrer »", await pg.locator(".book-page button:has-text('Enregistrer')").count() == 0)
    await pg.fill(ep, "Printemps 1815"); await pg.locator("[data-rl$='persos']>summary").click()
    await pg.locator("[data-radd$='|persos']").click(); await pg.wait_for_timeout(200)
    await pg.keyboard.type("Haydée"); ok("Carnet : « Ajouter » place le curseur dans le nom", await pg.evaluate("document.activeElement.value") == "Haydée")
    await redraw()
    ok("Carnet : un écran redessiné garde la saisie", await pg.input_value(ep) == "Printemps 1815" and "Haydée" in await pg.evaluate("[...document.querySelectorAll('.rl-ed input')].map(x=>x.value).join()"))
    await pg.wait_for_timeout(1300); ok("Carnet : « Tout est gardé »", "Tout est gardé" in await pg.inner_text("#rsave"))
    await pg.go_back(); await pg.wait_for_timeout(300)
    ok("Retour du téléphone : de l'écriture au carnet", (await pg.evaluate("location.hash")).endswith("/r1/carnet"))
    await pg.locator("[data-cpart$='|persos']").click(); ok("Carnet : la note écrite se relit", await pg.locator(".cv-part:visible dt:has-text('Haydée')").count() == 1)
    await pg.reload(); await pg.wait_for_timeout(1200); await pg.locator("[data-cpart$='|persos']").click()
    ok("Carnet : saisie retrouvée après avoir fermé l'appli", await pg.locator(".cv-part:visible dt:has-text('Haydée')").count() == 1)
    # retirer une note, puis annuler
    await go("ines/livres"); await pg.locator("[data-rgo$='/carnet']").first.click(); await pg.locator("[data-rgo$='/carnet-ecrire']").click(); await pg.wait_for_timeout(300)
    if not await pg.evaluate("document.querySelector('[data-rl$=persos]').open"): await pg.locator("[data-rl$='persos']>summary").click()
    noms = "[...document.querySelectorAll('[data-rk^=\"persos|c|\"]')].map(x=>x.value).join()"
    av = await pg.evaluate(noms); await pg.locator("[data-rdel*='|persos|']").nth(1).click(); await pg.wait_for_timeout(200)
    ap = await pg.evaluate(noms); await pg.locator("[data-undo]").click(); await pg.wait_for_timeout(200)
    ok("Carnet : « Retirer » puis « Annuler » remet la note à sa place", ap != av and await pg.evaluate(noms) == av, [av, ap])
    # fiche
    await pg.go_back(); await pg.wait_for_timeout(300); await pg.locator(".bk-tabs [data-rgo$='/fiche']").click(); await pg.wait_for_timeout(300)
    ok("Fiche : consultable pendant la lecture, 5 parties", await pg.locator(".sheet-view h3").count() == 5 and await pg.locator("#root textarea").count() == 0)
    await pg.locator("[aria-label='Compléter : Mon avis']").click(); await pg.wait_for_timeout(300)
    ok("Fiche : une partie à la fois", "5 / 5" in await pg.inner_text(".sheetf h2") and await pg.locator(".sheetf [data-rk]").count() == 6)
    await pg.fill("#sh-a_r1", "Le suspense"); await pg.locator("[data-rgo$='/fiche-4']").first.click(); await pg.wait_for_timeout(300)
    await pg.locator("[data-rgo$='/fiche-5']").first.click(); await pg.wait_for_timeout(300)
    ok("Fiche : changer de partie ne perd rien", await pg.input_value("#sh-a_r1") == "Le suspense")
    await pg.go_back(); await pg.wait_for_timeout(300); ok("Retour du téléphone : de l'écriture à la fiche", (await pg.evaluate("location.hash")).endswith("/fiche") and "Le suspense" in await pg.inner_text(".sheet-view"))
    await pg.go_back(); await pg.wait_for_timeout(300); ok("Retour du téléphone : du livre à la bibliothèque", await pg.evaluate("location.hash") == "#ines/livres")
    # finir, annuler, finir
    await pg.locator("[data-rfinish]").dblclick(); await pg.wait_for_timeout(500)
    ok("Livre fini : la fiche s'ouvre, un seul livre ajouté", (await pg.evaluate("location.hash")).endswith("/fiche") and await pg.evaluate("KZT.S.books.filter(b=>b.child==='ines').length") == 1)
    await pg.locator("[data-undo]").click(); await pg.wait_for_timeout(300); await go("ines/livres")
    ok("Livre fini puis « Annuler » : de nouveau en cours", await pg.locator(".read-card").count() == 1 and await pg.locator(".lus .lo").count() == 0)
    await pg.locator("[data-rfinish]").click(); await pg.wait_for_timeout(500); await go("ines/livres")
    await pg.locator(".lus .lo summary").first.click(); await pg.locator(".lus [data-rgo$='/fiche']").click(); await pg.wait_for_timeout(300)
    ok("Livre lu : sa fiche se retrouve et se relit", "Le suspense" in await pg.inner_text(".sheet-view"))
    # double toucher : rien ne s'efface, partout
    for page, sel, cle in [("parents/enfants","[data-delx]","extras"),("parents/enfants","[data-delstamp]","stamps"),("parents/enfants","[data-delmsg]","sensei"),("parents/enfants","[data-delidea]","ideas"),("parents/enfants","[data-delteam]","challenges"),("parents/retours","[data-delnote]","notes"),("parents/retours","[data-deltip]","tips"),("ines/livres","[data-delbook]","books")]:
        await go(page); await pg.evaluate("document.querySelectorAll('.lo[open]').forEach(d=>d.open=false)"); n0 = await pg.evaluate("k=>KZT.S[k].length", cle)
        vis = await pg.locator(sel + ":visible").count()
        await pg.evaluate("s=>{let e=document.querySelector(s);while(e=e.parentElement)if(e.tagName==='DETAILS')e.open=true}", sel); await pg.wait_for_timeout(100)
        l = pg.locator(sel).first; await l.scroll_into_view_if_needed(); bx = await l.bounding_box(); x, y = bx["x"] + min(bx["width"]/2, 60), bx["y"] + bx["height"]/2
        await pg.mouse.dblclick(x, y); await pg.wait_for_timeout(700)
        sous = await pg.evaluate("([x,y])=>{const b=document.elementFromPoint(x,y);return b?b.textContent:''}", [x, y])
        n1 = await pg.evaluate("k=>KZT.S[k].length", cle)
        ok(f"{cle} : ligne fermée sans bouton, double toucher sans effet, « Garder » sous le doigt", vis == 0 and n1 == n0 and sous == "Garder", [vis, n0, n1, sous])
        await pg.locator("[data-conf=no]").click(); await pg.wait_for_timeout(100)
        await l.click(); await pg.wait_for_timeout(650); await pg.locator("[data-conf=yes]").click(); await pg.wait_for_timeout(300)
        ok(f"{cle} : « Oui » supprime", await pg.evaluate("k=>KZT.S[k].length", cle) == n0 - 1)
    # une ligne ouverte juste avant que l'écran se redessine reste ouverte
    await go("parents/enfants")
    r = await pg.evaluate("()=>{const q=()=>document.querySelector('.seals-card .lo, .xcard .lo, .team-parents .lo, details.lo');const k=q().dataset.more;q().open=true;KZT.render();return document.querySelector('[data-more=\"'+k+'\"]').open}")
    ok("Ligne ouverte au moment où l'écran se redessine : elle reste ouverte", r)
    # brouillons
    await go("parents/actions"); await pg.locator("[data-fold=missionf]>summary").click()
    await pg.fill("#x-text", "Lire le chapitre 3"); await pg.locator("[data-mtab=list]").click(); await pg.fill("#bulk-text", "Léo"); await pg.locator("[data-mtab=one]").click(); await pg.wait_for_timeout(200)
    ok("Mission : changer d'onglet garde la consigne", await pg.input_value("#x-text") == "Lire le chapitre 3")
    await pg.reload(); await pg.wait_for_timeout(1200)
    ok("Mission : brouillon retrouvé après avoir fermé l'appli", await pg.input_value("#x-text") == "Lire le chapitre 3" and await pg.input_value("#bulk-text") == "Léo")
    if not await pg.locator("#x-text").is_visible():
        await pg.locator("[data-fold=missionf]>summary").click()
    if not await pg.locator("#x-text").is_visible(): await pg.locator("[data-mtab=one]").click()
    await pg.locator("#addhw button[type=submit]").click(); await pg.wait_for_timeout(400)
    ok("Mission envoyée : brouillon effacé", await pg.input_value("#x-text") == "" and "addhw" not in (await pg.evaluate("localStorage.getItem('kizuna-brouillons')||''")))
    await pg.evaluate("document.querySelectorAll('.fold[open]').forEach(d=>d.open=false)"); await pg.locator("[data-fold=notef]>summary").click()
    await pg.fill("#n-orig", "Message en cours"); await redraw()
    ok("Retour de professeur : un écran redessiné garde la saisie", await pg.input_value("#n-orig") == "Message en cours")
    await pg.locator("#notef [data-brdel]").click(); await pg.wait_for_timeout(200); ok("« Effacer le brouillon » vide le formulaire", await pg.input_value("#n-orig") == "")
    ok("Démo : zéro erreur JavaScript", not errs, errs); await ctx.close()

async def base(b):
    ctx = await b.new_context(viewport={"width": 390, "height": 844}, service_workers="block"); await ctx.add_init_script(INIT); await ctx.add_init_script(FAKE)
    pg = await ctx.new_page(); pg.set_default_timeout(6000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.route("**/config.js*", lambda r: r.fulfill(body="window.PLANNING_CONFIG={SUPABASE_URL:'https://x',SUPABASE_ANON_KEY:'x'};", content_type="application/javascript"))
    await pg.route("**/cdn.jsdelivr.net/**", lambda r: r.abort()); await pg.route("**/fonts.g*", lambda r: r.abort())
    async def app(r):
        s = (SITE / "app.js").read_text(encoding="utf-8"); i = s.rfind("})();")
        await r.fulfill(body=s[:i] + "Object.assign(window,{S,rRetry,render});" + s[i:], content_type="application/javascript")
    await pg.route("**/app.js*", app)
    await pg.goto(RACINE + "index.html#ines/livres/r1/carnet-ecrire"); await pg.wait_for_timeout(900)
    ep = "[data-rk='note|epoque']"; row = "__db.reading[0]"
    await pg.fill(ep, "1815"); await pg.wait_for_timeout(1500)
    ok("Base : la saisie part toute seule", await pg.evaluate(row + ".notes.epoque") == "1815" and "Tout est gardé" in await pg.inner_text("#rsave"))
    ok("Base : une fois parti, rien ne reste en attente sur l'appareil", await pg.evaluate("localStorage.getItem('kizuna-lecture-r1')") is None)
    # un autre appareil écrit en même temps
    await pg.evaluate("()=>{const r=__db.reading[0];r.updated_at='autre';r.notes.lieux.push({c:'Marseille',t:'port',k:'z1'});r.notes.persos=r.notes.persos.filter(x=>x.c!=='Fernand');r.sheet.a_r1='écrit ailleurs';}")
    await pg.locator("[data-rl$='persos']>summary").click(); await pg.locator("[data-rk^='persos|t|']").first.fill("capitaine"); await pg.wait_for_timeout(1600)
    d = await pg.evaluate(row)
    ok("Deux appareils : chacun garde ce qu'il a écrit", d["notes"]["epoque"] == "1815" and [x["c"] for x in d["notes"]["lieux"]] == ["Marseille"] and [(x["c"], x["t"]) for x in d["notes"]["persos"]] == [("Edmond", "capitaine")] and d["sheet"].get("a_r1") == "écrit ailleurs", d)
    # l'autre appareil écrit entre la relecture et l'envoi
    await pg.evaluate("()=>{window.__before=()=>{const r=__db.reading[0];r.updated_at='juste-avant';r.sheet.a_r2='au dernier moment';}}")
    await pg.fill(ep, "Hiver 1815"); await pg.wait_for_timeout(1800); d = await pg.evaluate(row)
    ok("Deux appareils au même instant : rien d'écrasé", d["notes"]["epoque"] == "Hiver 1815" and d["sheet"].get("a_r2") == "au dernier moment", d)
    # réseau coupé
    await pg.evaluate("__net=false"); await pg.fill(ep, "Sans réseau"); await pg.wait_for_timeout(1500)
    ok("Réseau coupé : gardé sur l'appareil, et c'est dit", "Gardé sur cet appareil" in await pg.inner_text("#rsave") and "Sans réseau" in (await pg.evaluate("localStorage.getItem('kizuna-lecture-r1')||''")))
    await pg.evaluate("__net=true;rRetry()"); await pg.wait_for_timeout(500)
    ok("Réseau revenu : envoyé", await pg.evaluate(row + ".notes.epoque") == "Sans réseau" and "Tout est gardé" in await pg.inner_text("#rsave"))
    # appli fermée avant l'envoi
    await pg.evaluate("__net=false"); await pg.fill(ep, "Fermée trop tôt"); await pg.wait_for_timeout(100); await pg.reload(); await pg.wait_for_timeout(1700)
    ok("Appli fermée avant l'envoi : la saisie revient et part", await pg.input_value(ep) == "Fermée trop tôt" and await pg.evaluate(row + ".notes.epoque") == "Fermée trop tôt")
    w = await pg.evaluate("__writes"); await pg.evaluate("render()"); await pg.wait_for_timeout(1500)
    ok("Rien de changé : aucun envoi inutile", await pg.evaluate("__writes") == w)
    ok("Base : zéro erreur JavaScript", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for f in (demo, base):
            try: await f(b)
            except Exception as e: R.append("ÉCHEC " + f.__name__ + " interrompu : " + str(e)[:400])
        await b.close()
    print("\n".join(R)); print(sum(x.startswith("OK") for x in R), "OK,", sum(x.startswith("ÉCHEC") for x in R), "échec(s)")
if __name__ == "__main__": asyncio.run(main())
