# 0.35.0 : Paramètres → Enfants (ajouter, modifier, archiver, remettre). 1) en mode démo ; 2) avec une fausse base (aucune vraie donnée).
# Site servi sur le port 8765 depuis site/. Préversion : python3 tests/recette_enfants.py "http://localhost:8765/preview/?demo"
import asyncio, datetime
from playwright.async_api import async_playwright
from navigateur import CHROME
from recette_saisie import FAKE, INIT, RACINE, U
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))

async def page(b, j, w=390, extra=()):
    ctx = await b.new_context(viewport={"width": w, "height": 844}, service_workers="block"); await ctx.add_init_script(INIT)
    for x in extra: await ctx.add_init_script(x)
    await ctx.clock.set_fixed_time(datetime.datetime.fromisoformat(j + "T17:00:00")); pg = await ctx.new_page(); pg.set_default_timeout(6000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    async def go(h): await pg.evaluate("h=>{location.hash=h}", "#" + h); await pg.wait_for_timeout(300)
    return ctx, pg, go, errs

MESURE = """()=>{const W=document.documentElement;const r=[...document.querySelectorAll('#root .wrap>.narrow button,#root .narrow select,#root .narrow input:not([type=radio]),#root .srcopt,#root .narrow summary')].filter(e=>e.offsetParent);
 return {debord:W.scrollWidth-W.clientWidth,petits:r.filter(e=>e.getBoundingClientRect().height<43.5).map(e=>e.textContent.slice(0,20)||e.id),coupes:r.filter(e=>e.tagName==='BUTTON'&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,20))}}"""

async def demo(b, w):
    ctx, pg, go, errs = await page(b, "2026-12-15", w); T = lambda s: pg.inner_text(s); W = lambda n: f"{n} ({w} px)"
    kid = lambda i: pg.evaluate("i=>KZT.S.fam.children.find(c=>c.id===i)||null", i)
    async def mes(n):
        m = await pg.evaluate(MESURE); ok(W("Mise en page : " + n), m["debord"] <= 0 and not m["petits"] and not m["coupes"], m)
    await pg.goto(U + "#parametres"); await pg.wait_for_timeout(1200)
    ok(W("Paramètres : « Enfants » avec les prénoms"), "Enfants\nLéo, Inès, Sarah" in await T(".settings"))
    await pg.click("[data-rgo$='/enfants']"); await pg.wait_for_timeout(250); await mes("liste"); t = await T(".settings")
    ok(W("Liste : classe, source et couleur de chacun"), all(x in t for x in ["4e · EcoleDirecte · Lagon", "4e · même classe que Léo · Sakura", "2nde · EcoleDirecte · Améthyste", "Enfants archivés : aucun"]), t)
    # ---- ajout, EcoleDirecte
    await pg.click(".kadd"); await pg.wait_for_timeout(250); await mes("étape 1")
    ok(W("Étape 1 : « Suivant » attend le prénom et la classe"), await pg.is_disabled("#next1"))
    ok(W("Étape 1 : douze classes, du CP à la terminale"), await pg.locator(".kl-row .btn:enabled").count() == 12 and "bientôt" not in await T(".kl-g >> nth=0"))
    await pg.fill("#kd-name", " léo "); await pg.click("[data-kd='k|2nde']"); await pg.click("#next1"); await pg.wait_for_timeout(200)
    ok(W("Étape 1 : prénom déjà pris refusé"), "s’appelle déjà Léo" in await T("#kd-err") and (await pg.evaluate("location.hash")).endswith("/ajout"))
    await pg.fill("#kd-name", "Zoé"); await pg.press("#kd-name", "Enter"); await pg.wait_for_timeout(500); await mes("étape 2, EcoleDirecte"); t = await T(".settings")
    ok(W("Étape 2 : Pronote bientôt, aucun mot de passe"), await pg.is_disabled("[data-kdf=src][value=pronote]") and "Aucun mot de passe ici" in t and await pg.locator("input[type=password]").count() == 0)
    ok(W("Étape 2 : même classe, seulement les 2nde"), await pg.evaluate("[...document.querySelectorAll('#kd-same option')].map(o=>o.textContent).join()") == "Non,Oui, que Sarah")
    await pg.reload(); await pg.wait_for_timeout(1000); ok(W("Brouillon gardé après fermeture"), "Ajouter Zoé" in await T(".set-hero"))
    # ---- sans EcoleDirecte : heures d'école
    await pg.click("[data-kdf=src][value=aucun]"); await pg.wait_for_timeout(200); await mes("étape 2, heures d'école")
    ok(W("Sans ENT : six jours, samedi sans école"), await pg.locator(".kh").count() == 6 and await pg.input_value("#hs-6") == "" and await pg.input_value("#hs-1") == "8h00")
    ok(W("Sans ENT : le doigt garde sa place"), await pg.evaluate("document.activeElement.value") == "aucun")
    await pg.select_option("#hs-1", "14h00"); await pg.select_option("#he-1", "17h00"); await pg.select_option("#hs-3", ""); await pg.select_option("#hs-6", "9h00"); await pg.select_option("#hs-2", "13h30")
    await pg.dblclick("#next2"); await pg.wait_for_timeout(500); await mes("étape 3"); t = await T(".kok")
    ok(W("Étape 3 : coucher du lycée, couleur libre, résumé"), "Zoé, 2nde" in t and "22 h 00" in t and "ajoutés à la main" in t and await pg.locator(".sw[aria-pressed=true]").inner_text() not in ("Lagon", "Sakura", "Améthyste"), t)
    await pg.go_back(); await pg.wait_for_timeout(300); ok(W("« Retour » du téléphone : un cran en arrière"), "Étape 2" in await T(".kst")); await pg.go_forward(); await pg.wait_for_timeout(300)
    await pg.click("[data-kd='th|Jade']"); await pg.select_option("#kb", "21h30"); await pg.dblclick("#add"); await pg.wait_for_timeout(600); await mes("c'est prêt")
    z = await kid("zoe"); n = await pg.evaluate("KZT.S.fam.children.length")
    ok(W("Ajout : une seule fois, même en touchant deux fois"), n == 4, n)
    f = z.get("school_fallback") or {}
    ok(W("Ajout : réglages exacts"), z["level"] == "lycee" and z["source"] == "aucun" and z["bedtime"] == "21h30" and z["bedtime_sport"] == "21h45" and z["theme"] == "Jade" and f == {"1": ["14h00", "17h00"], "2": ["13h30", "17h30"], "4": ["8h00", "17h30"], "5": ["8h00", "17h30"], "6": ["9h00", "16h30"]}, z)
    ok(W("Ajout : fin d'école toujours après le début"), all(int(a.split("h")[0]) < int(e.split("h")[0]) for a, e in f.values()), f)
    ok(W("Prêt : dit d'ajouter les missions, et le prochain défi"), "Parents → Actions → Mission" in await T(".settings") and "prochain défi" in await T(".settings"))
    # ---- son espace
    await pg.click(".kadd[data-view=zoe]"); await pg.wait_for_timeout(300)
    ok(W("Espace de Zoé : planning annoncé, pas d'erreur"), "Ton planning arrive bientôt" in await T("#root") and "Zoé" in await T(".kid-hero") and not errs, errs)
    for s in ("semaine", "equipe", "livres", "parcours"):
        await go("zoe/" + s); ok(W(f"Espace de Zoé : section {s}"), len(await T("#root")) > 80 and not errs, errs)
    # ---- défis d'équipe
    await go("zoe/equipe"); t = await T(".team-now"); ok(W("Défi en cours : Zoé attend le prochain, 0 sur 3"), "au prochain" in t and "sur 3" in t, t)
    await go("leo/equipe"); ok(W("Défi en cours : l'équipe des autres ne change pas"), "Zoé" not in await T(".team-list"))
    r = await pg.evaluate("""()=>{const S=KZT.S,o={};S.challenges=[{id:'v',title:'Ancien',due:'2026-12-01',created_at:'2026-11-20T08:00:00'},{id:'e',title:'En cours',due:'2026-12-20',created_at:'2026-12-14T08:00:00'},{id:'n',title:'Nouveau',due:'2026-12-30',created_at:'2026-12-16T08:00:00'},{id:'p',title:'Perdu',due:'2026-12-02',created_at:'2026-11-25T08:00:00'}];
     ['leo','ines','sarah'].forEach(c=>S.done['chal|v|'+c]=1);['leo','ines'].forEach(c=>{S.done['chal|p|'+c]=1;S.done['chal|e|'+c]=1});const w=()=>KZT.teamWon().map(x=>x.id).sort().join('');const eq=x=>S.fam.children.filter(c=>KZT.inTeam(c,S.challenges.find(y=>y.id===x))).map(c=>c.id).join();
     o.gagnes=w();o.nouveau=eq('n');const s=S.fam.children.find(c=>c.id==='sarah');s.archived='2026-12-15T18:00:00Z';o.arch=w();o.archEq=[eq('e'),eq('p'),eq('n')];
     delete s.archived;s.away=[['2026-12-15T18:00:00Z','2027-01-10T18:00:00Z']];o.remise=w();delete s.away;return o}""")
    ok(W("Défis : un défi réussi reste acquis après un ajout"), r["gagnes"] == "v" and r["nouveau"] == "leo,ines,sarah,zoe", r)
    ok(W("Défis : archiver ne transforme pas un défi perdu en réussite, et n'attend plus l'absent"), r["arch"] == "ev" and r["archEq"] == ["leo,ines", "leo,ines,sarah", "leo,ines,zoe"], r)
    ok(W("Défis : remettre un enfant ne fait rien perdre"), r["remise"] == "ev", r)
    # ---- modifier
    await go("parametres/enfants"); await pg.click("[data-rgo$='/k/leo']"); await pg.wait_for_timeout(250); await mes("fiche d'un enfant")
    await pg.click("[data-rgo$='/classe']"); await pg.wait_for_timeout(250); await pg.click("[data-kd='k|2nde']"); await pg.wait_for_timeout(200); l = await kid("leo")
    ok(W("Classe : gardée tout de suite, âge conservé, niveau lycée"), l["meta"] == "13 ans · 2nde" and l["level"] == "lycee" and "C’est gardé. Pris en compte à la prochaine synchro." in await T("#sst"), l["meta"])
    await pg.click("[data-sundo]"); await pg.wait_for_timeout(200); l = await kid("leo"); ok(W("Classe : « Annuler »"), l["meta"] == "13 ans · 4e" and l["level"] == "college", l["meta"])
    avant = await kid("ines"); await go("parametres/enfants/k/ines/devoirs"); await pg.click("[data-kdf=src][value=aucun]"); await pg.wait_for_timeout(200); i = await kid("ines")
    ok(W("Devoirs : passer à la main demande les heures d'école"), i["source"] == "aucun" and "ed_same_as" not in i and i["school_fallback"]["1"] == ["8h30", "16h30"] and await pg.locator(".kh").count() == 6)
    await pg.click("[data-sundo]"); await pg.wait_for_timeout(200); ok(W("Devoirs : « Annuler » remet tout exactement"), await kid("ines") == avant, await kid("ines"))
    await go("parametres/enfants/k/ines/coucher"); await pg.select_option("#kb", "21h45"); await pg.wait_for_timeout(200); i = await kid("ines"); await mes("coucher")
    ok(W("Coucher : les soirs de sport jamais plus tôt, 22 h au plus tard"), i["bedtime"] == "21h45" and i["bedtime_sport"] == "21h45" and (await pg.evaluate("[...document.querySelectorAll('#kb option')].pop().value")) == "22h00", i)
    await go("parametres/enfants/k/ines/couleur"); await pg.click("[data-th='ines|Ombre']"); await pg.wait_for_timeout(200); ok(W("Couleur : gardée"), (await kid("ines"))["theme"] == "Ombre" and "C’est gardé" in await T("#sst"))
    await go("parametres/enfants/k/ines"); await pg.click("[data-rgo$='/prenom']"); await pg.wait_for_timeout(200); await pg.fill("#kn", "Zoé"); await pg.click("#knamef .btn"); await pg.wait_for_timeout(200)
    ok(W("Prénom : doublon refusé"), "déjà Zoé" in await T("#knamef")); await pg.fill("#kn", "Inès B."); await pg.click("#knamef .btn"); await pg.wait_for_timeout(300); ok(W("Prénom : changé, retour à la fiche"), "Inès B." in await T(".set-hero"))
    # ---- archiver, remettre
    await go("parametres/enfants"); await pg.click("[data-rgo$='/k/sarah']"); await pg.wait_for_timeout(250); await pg.dblclick(".karchb"); await pg.wait_for_timeout(700)
    ok(W("Archiver : un double toucher ne fait rien"), "archived" not in await kid("sarah"))
    if not await pg.locator("#conf").count(): await pg.click(".karchb"); await pg.wait_for_timeout(700)
    await pg.click("[data-conf=yes]"); await pg.wait_for_timeout(400); s = await kid("sarah")
    ok(W("Archiver : retour à la liste, hors du menu, tout est gardé"), s["archived"] and s["name"] == "Sarah" and await pg.locator(".kidrow").count() == 3 and await pg.locator("[data-view=sarah]").count() == 0 and "archivés : 1" in await T(".settings"))
    ok(W("Archiver : les couleurs des autres ne bougent pas"), "Lagon" in await T(".kidrow >> nth=0"))
    await go("sarah"); ok(W("Archivée : son adresse ramène à l'accueil"), await pg.locator(".home-card").count() == 3)
    for v in ("parents", "parents/enfants", "parents/retours", "parents/actions", "parents/bilan", "parametres/vacances", "parametres/couleurs"):
        await go(v); ok(W(f"Archivée : absente de {v}"), "Sarah" not in await T("#root") and not errs, errs)
    await go("parametres/enfants"); await pg.click("[data-more=k-arch]>summary"); await mes("archives"); await pg.click("[data-kd='back|sarah']"); await pg.wait_for_timeout(300)
    ok(W("Remettre : le même jour, comme si rien n'avait changé"), "archived" not in await kid("sarah") and "away" not in await kid("sarah") and await pg.locator(".kidrow").count() == 4)
    for k in ("zoe", "ines", "sarah"): await pg.evaluate("k=>{KZT.S.fam.children.find(c=>c.id===k).archived='2026-12-01T10:00:00Z';KZT.render()}", k)
    await go("parametres/enfants/k/leo"); ok(W("Dernier enfant : pas d'archivage"), await pg.locator(".karchb").count() == 0 and "au moins un enfant" in await T(".settings"))
    ok(W("Aucune erreur JavaScript"), not errs, errs); await ctx.close()

async def vacances(b):
    ctx, pg, go, errs = await page(b, "2026-12-15"); await pg.goto(U + "#parametres/enfants/ajout"); await pg.wait_for_timeout(1000)
    await pg.evaluate("()=>{const p=KZT.S.plans.find(p=>p.data.days.some(d=>d.date==='2026-12-15'));p.data.off={'2026-12-15':{k:'vac',l:'Vacances'}}}")
    await pg.fill("#kd-name", "Parents"); await pg.click("[data-kd='k|4e']"); await pg.click("#next1"); await pg.wait_for_timeout(500); await pg.select_option("#kd-same", "leo"); await pg.click("#next2"); await pg.wait_for_timeout(500)
    ok("Même classe que Léo : écrit dans le résumé", "même classe que Léo" in await pg.inner_text(".kok")); await pg.click("#add"); await pg.wait_for_timeout(500)
    k = await pg.evaluate("KZT.S.fam.children[3]"); ok("Un prénom réservé (« Parents ») ne casse pas les adresses", k["id"] == "parents2" and k["ed_same_as"] == "leo", k)
    ok("En vacances : devoirs annoncés dès qu’EcoleDirecte est ouvert", "dès qu’il est ouvert" in await pg.inner_text(".settings"))
    # visite guidée
    await pg.evaluate("localStorage.removeItem('kizuna-tour-enfants')"); await go("parametres/enfants"); await pg.wait_for_timeout(900); ok("Visite guidée : s'ouvre une fois sur la liste", "Vos enfants" in await pg.inner_text("#tour")); await ctx.close()

async def base(b):
    faux = FAKE.replace("const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)", "const o=r.key&&DB[t].find(x=>x.key===r.key);if(o){Object.assign(o,j(r));return j(o)}const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)")
    assert faux != FAKE
    ctx, pg, go, errs = await page(b, "2026-12-15", extra=[faux])
    await pg.route("**/config.js*", lambda r: r.fulfill(body="window.PLANNING_CONFIG={SUPABASE_URL:'https://x',SUPABASE_ANON_KEY:'x'};", content_type="application/javascript"))
    await pg.route("**/cdn.jsdelivr.net/**", lambda r: r.abort()); await pg.route("**/fonts.g*", lambda r: r.abort())
    await pg.goto(RACINE + "#parametres/enfants/ajout"); await pg.wait_for_timeout(1500)
    fam = lambda: pg.evaluate("__db.settings.find(x=>x.key==='famille').value")
    async def remplir(n):
        await pg.fill("#kd-name", n); await pg.click("[data-kd='k|3e']"); await pg.click("#next1"); await pg.wait_for_timeout(500); await pg.click("#next2"); await pg.wait_for_timeout(500)
    await remplir("Zoé"); await pg.evaluate("__net=false"); await pg.click("#add"); await pg.wait_for_timeout(500)
    ok("Base, réseau coupé : pas ajoutée, c'est dit, réponses gardées", "pas pu être enregistré" in await pg.inner_text(".settings") and len((await fam())["children"]) == 3, await pg.inner_text(".settings"))
    await pg.evaluate("__net=true"); await pg.click("text=Réessayer"); await pg.wait_for_timeout(300)
    # un autre appareil change un réglage au même moment
    await pg.evaluate("__db.settings.find(x=>x.key==='famille').value.children[0].theme='Ombre'"); await pg.click("#add"); await pg.wait_for_timeout(500); f = await fam()
    ok("Base : ajoutée une fois, le réglage de l'autre appareil est gardé", [c["name"] for c in f["children"]] == ["Léo", "Inès", "Sarah", "Zoé"] and f["children"][0].get("theme") == "Ombre", f)
    await go("parametres/enfants/ajout"); ok("Base : le brouillon est vidé après l'ajout", await pg.input_value("#kd-name") == "")
    await go("parametres/enfants/k/zoe"); await pg.click(".karchb"); await pg.wait_for_timeout(700); await pg.click("[data-conf=yes]"); await pg.wait_for_timeout(500); f = await fam()
    ok("Base : archivée, jamais effacée", len(f["children"]) == 4 and f["children"][3]["archived"], f)
    await pg.click("#sst [data-sundo]"); await pg.wait_for_timeout(500); f = await fam(); ok("Base : « Annuler » après l'archivage", "archived" not in f["children"][3], f["children"][3])
    ok("Base : aucune erreur JavaScript", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME)
        for w in (390, 360, 1366): await demo(b, w)
        await vacances(b); await base(b); await b.close()
    print("\n".join(x for x in R if not x.startswith("OK ")) or "Aucun échec."); print(sum(x.startswith("OK ") for x in R), "OK sur", len(R))
if __name__ == "__main__": asyncio.run(main())
