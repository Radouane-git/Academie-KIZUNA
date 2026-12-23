# 0.34.0 : écrans secondaires (Mon parcours, Conseils, Paramètres). 1) en mode démo ; 2) avec une fausse base (aucune vraie donnée).
# Site servi sur le port 8765 depuis site/. Préversion : python3 tests/recette_secondaires.py "http://localhost:8765/preview/?demo"
import sys, asyncio, json, datetime, pathlib, tempfile
from playwright.async_api import async_playwright
from navigateur import CHROME
from recette_saisie import FAKE, INIT, SITE, RACINE, U
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))
def jour(s): return datetime.datetime.fromisoformat(s + "T17:00:00")
HAUT = "document.querySelector('.foot').getBoundingClientRect().top+scrollY"

async def page(b, j, extra=()):
    ctx = await b.new_context(viewport={"width": 390, "height": 844}, service_workers="block"); await ctx.add_init_script(INIT)
    for x in extra: await ctx.add_init_script(x)
    await ctx.clock.set_fixed_time(jour(j)); pg = await ctx.new_page(); pg.set_default_timeout(6000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    async def go(h): await pg.evaluate("h=>{location.hash=h}", "#" + h); await pg.wait_for_timeout(300)
    return ctx, pg, go, errs

async def demo(b):
    ctx, pg, go, errs = await page(b, "2026-12-15"); T = lambda s: pg.inner_text(s)
    await pg.goto(U + "#leo/parcours"); await pg.wait_for_timeout(1200)
    # ---- Mon parcours
    ok("Parcours : un écran et demi au plus", await pg.evaluate(HAUT) <= 844 * 1.5, await pg.evaluate(HAUT))
    bas = await pg.evaluate("document.querySelector('.goals').getBoundingClientRect().bottom")
    ok("Parcours : carte, semaine, grades et objectif sans défiler", bas <= 772, bas)
    # le nombre affiché = le calcul de la semaine tenue, coche après coche, jusqu'au bout
    r = await pg.evaluate("""()=>{const S=KZT.S,ids=[];const lire=()=>{const m=/(\\d+) \\/ (\\d+) missions? = (\\d+)\\s%/.exec(document.querySelector('.wkcard').innerText);return m.slice(1).map(Number)};
     const p=S.plans.find(p=>p.data.days.some(d=>d.date==='2026-12-15')),sub=a=>(a||[]).filter(x=>x&&String(x).trim());
     S.done={};KZT.render();const T=lire()[1];
     p.data.days.forEach(d=>(p.data.children.leo.blocks[d.date]||[]).forEach(b=>{if(b.k==='rel'&&b.rel){sub(b.rel.today).forEach(s=>ids.push(b.rel.idp+'|t|'+s));sub(b.rel.tomorrow).forEach(s=>ids.push(b.rel.idp+'|d|'+s));}else if(b.id)ids.push(b.id);}));
     S.ideas.forEach(x=>{if((x.child==='leo'||x.child==='tous')&&(!x.status||x.status==='ok')&&p.data.days.some(d=>d.date===x.date))ids.push('idea|'+x.id)});
     const bad=[];let need=0,seen=0,last=0;ids.forEach(i=>{S.done[i]=1;KZT.render();const e=document.querySelector('.wkcard'),[n,t,pc]=lire();if(n===last)return;last=n;seen++;const tenue=Math.round(100*n/t)>=80;
      if(pc!==Math.round(100*n/t)||e.classList.contains('ok')!==tenue||t!==T)bad.push([n,t,pc]);const m=/il en faut (\\d+)/.exec(e.innerText);if(m)need=+m[1];if(tenue&&!S._f)S._f=n;});
     const f=S._f;delete S._f;S.done={};KZT.render();return {bad,need,f,T,seen};}""")
    ok("Parcours : nombre et « il en faut … » = calcul de la semaine tenue, à chaque coche", not r["bad"] and r["need"] == r["f"] and r["seen"] == r["T"], r)
    r = await pg.evaluate("""()=>{const bad=[];for(let t=1;t<=150;t++){let n=0;while(Math.round(100*n/t)<80)n++;const s=KZT.weekCalc(t),nb=s.match(/(\\d+) missions?( suffisent)?\\.$/);if(KZT.weekNeed(t)!==n||(nb?+nb[1]:Math.round(t*8)/10)!==n)bad.push([t,n,s]);}return [bad,KZT.weekCalc(14),KZT.weekCalc(15),KZT.weekCalc(44)]}""")
    ok("Parcours : le calcul écrit est juste de 1 à 150 missions", not r[0] and r[1] == "80 % de 14 = 11,2, donc 12 missions." and r[2] == "80 % de 15 = 12 missions.", r)
    await pg.locator(".wkcard summary").click(); ok("Parcours : toucher la semaine montre le calcul", "80 % de" in await T(".wk-more"))
    n0 = await T(".wkcard b")
    await pg.evaluate("()=>{KZT.S.plans.find(p=>p.data.days.some(d=>d.date==='2026-12-15')).data.children.leo.blocks['2026-12-17'].push({t:'18h00',k:'dev',l:'Mission en plus',id:'zz'});KZT.render()}"); n1 = await T(".wkcard b")
    ok("Parcours : une mission ajoutée à la synchro en cours de semaine change le total", int(n1.split("/")[1].split()[0]) == int(n0.split("/")[1].split()[0]) + 1, [n0, n1])
    ok("Parcours : 6 grades sur une ligne, chacun nommé", await pg.evaluate("()=>{const g=[...document.querySelectorAll('.gr')];return g.length===6&&new Set(g.map(x=>Math.round(x.getBoundingClientRect().top))).size===1&&g.every(x=>x.getAttribute('aria-label')&&x.offsetHeight>=44&&x.offsetWidth>=44)}"))
    await pg.locator("[data-grade='4']").click(); ok("Parcours : toucher un grade dit ce qu'il demande", "Élite : 18 semaines tenues. Encore 10." in await T(".gr-t"), await T(".gr-t"))
    ok("Parcours : « Nouveau » sur un message pas encore ouvert", await pg.locator("[data-more='pc-msg-leo'] .a-tag").count() == 1 and await pg.locator("[data-more='pc-note-leo'] .a-tag").count() == 1)
    for k in ("msg", "note"): await pg.locator(f"[data-more='pc-{k}-leo']>summary").click()
    await pg.wait_for_timeout(200); await pg.reload(); await pg.wait_for_timeout(1000)
    ok("Parcours : « Nouveau » disparaît une fois lu, même après rechargement", await pg.locator(".pc-line .a-tag").count() == 0)
    await pg.evaluate("()=>{KZT.today('2026-12-09');KZT.render()}"); ok("Parcours : semaine de vacances = ne compte pas", "ni tenue, ni manquée" in await T(".wkcard") and "%" not in await T(".wkcard"))
    await pg.evaluate("()=>{KZT.today('2026-12-15');const S=KZT.S;S._p=S.plans;S.plans=JSON.parse(JSON.stringify(S.plans));S.plans.forEach(p=>{p.data.children.leo.blocks={}});S.extras=[];S.ideas=[];KZT.render()}")
    ok("Parcours : semaine sans mission = ne compte pas", "aucune mission" in await T(".wkcard"), await T(".wkcard")); await pg.reload(); await pg.wait_for_timeout(1000)
    for k in ("leo", "ines", "sarah"):
        await go(k + "/parcours"); m = (await T(".wkcard b")).split(":")[1].split("mission")[0].split("/"); await go(k + "/semaine"); g = (await T(".gl-num b")).split()
        ok(f"Même nombre de missions dans Mon parcours et Ma semaine ({k})", (int(m[0]), int(m[1])) == (int(g[0]), int(g[-1])), [m, g])
    # ---- Conseils
    await go("accueil"); ok("Accueil : un seul lien vers les Conseils (hors menu)", await pg.locator("#root a[href='#conseils']").count() == 1)
    await go("conseils"); ok("Conseils : un écran et demi au plus", await pg.evaluate(HAUT) <= 844 * 1.5, await pg.evaluate(HAUT))
    for j, titre in [("2026-12-15", "Pour ce soir · Devoirs"), ("2026-12-19", "Pour ce samedi · Révisions"), ("2026-12-20", "Pour ce dimanche · Organisation"), ("2026-12-09", "Pour les vacances · Lecture"), ("2026-12-13", "Pour les vacances · Lecture")]:
        await pg.evaluate("j=>{KZT.today(j);KZT.render()}", j); n = await pg.locator(".tips-list .tip p:visible").count()
        ok(f"Conseils du jour, {j} : {titre}", await T("#tips-h") == titre and 1 <= n <= 3, [await T("#tips-h"), n])
        if j == "2026-12-20": ok("Conseils : le rituel du dimanche en premier", "Le rituel du dimanche" in await pg.locator(".tips-list .tip").first.inner_text())
    await pg.evaluate("()=>{KZT.today('2026-12-15');KZT.render()}")
    await pg.locator("[data-tipf=rev]").click(); await pg.evaluate("scrollTo(0,500)"); await pg.wait_for_timeout(150)
    q = await pg.evaluate("()=>{const a=document.querySelector('.topbar').getBoundingClientRect(),b=document.querySelector('.tipfilter').getBoundingClientRect();return [a.bottom,b.top,scrollY]}")
    ok("Conseils : les boutons restent en haut quand on fait défiler", q[2] > 100 and abs(q[0] - q[1]) <= 1, q)
    await pg.locator("[data-tipf=app]").click(); await pg.wait_for_timeout(150)
    ok("Conseils : changer de thème montre le premier conseil", await pg.evaluate("document.getElementById('tips-h').getBoundingClientRect().top>=document.querySelector('.tipfilter').getBoundingClientRect().bottom-1"))
    ok("Conseils : « Conseil de l’Académie » n'est plus répété", "Conseil de l’Académie" not in await T(".tips-list"))
    await go("leo"); await go("conseils"); ok("Conseils : « Du jour » à chaque ouverture", await pg.get_attribute("[data-tipf=jour]", "aria-pressed") == "true")
    # ---- Paramètres
    await go("parametres"); t = await T(".settings")
    ok("Paramètres : tient sur un écran, état sous chaque titre", await pg.evaluate(HAUT) <= 844 and all(x in t for x in ["Non activé", "Lagon, Sakura, Améthyste, Graphite", "Zone C · 1 activité continue", "Non réglée", "Dernière : aucune"]), t)
    ok("Paramètres : bouton du haut, icône seule et entière", await pg.locator(".pm-gear svg").is_visible() and await pg.locator(".pm-name").count() == 0 and "Paramètres" in await pg.get_attribute(".pmenu summary", "aria-label"))
    await pg.locator("[data-rgo$='/couleurs']").click(); await pg.wait_for_timeout(250)
    await pg.locator("[data-th='leo|Jade']").click(); await pg.wait_for_timeout(200)
    ok("Couleurs : un toucher suffit, « C’est gardé », le doigt garde sa place", "C’est gardé" in await T("#sst") and await pg.evaluate("document.activeElement.dataset.th") == "leo|Jade" and await pg.locator(".settings button:has-text('Enregistrer')").count() == 0)
    await pg.locator("[data-sundo]").click(); await pg.wait_for_timeout(200); ok("Couleurs : « Annuler » remet l'ancienne", await pg.get_attribute("[data-th='leo|Lagon']", "aria-pressed") == "true")
    await pg.go_back(); await pg.wait_for_timeout(300); ok("Retour du téléphone : de la rubrique aux Paramètres", await pg.evaluate("location.hash") == "#parametres" and await pg.locator(".setrow").count() >= 6)
    await pg.locator("[data-rgo$='/vacances']").click(); await pg.wait_for_timeout(250)
    await pg.locator("[data-zone=A]").click(); await pg.locator("[data-more='va-leo']>summary").click(); await pg.locator("[data-vacact='leo|0']").click(); await pg.wait_for_timeout(150)
    await pg.select_option("#vac-lever", "10h00"); await pg.wait_for_timeout(150); f = await pg.evaluate("KZT.S.fam")
    ok("Vacances : zone, activité et heure gardées sans bouton", f["zone_vacances"] == "A" and f["children"][0]["activities"][0].get("vacances") is True and f["horaires_vacances"] == {"lever": "10h00", "coucher": "23h30"} and "2 sur 3" in await T("[data-more='va-leo']>summary") and "prochaine synchro" in await T("#sst"), f)
    await pg.locator(".set-back").click(); await pg.wait_for_timeout(300); ok("« ← Paramètres » ramène à la liste, état à jour", "Zone A · 2 activités continuent" in await T(".settings"))
    await go("parametres/meteo"); await pg.fill("#wx-lat", "48,85"); await pg.locator("#wx-lon").focus(); await pg.wait_for_timeout(150)
    ok("Météo : une seule coordonnée = rien de gardé, et c'est dit", "longitude" in await T("#sst") and not await pg.evaluate("KZT.S.fam.meteo") and await pg.evaluate("document.activeElement.id") == "wx-lon")
    await pg.fill("#wx-lon", "99"); await pg.locator("#wx-label").focus(); await pg.wait_for_timeout(150); ok("Météo : coordonnée impossible refusée", "rien n’est gardé" in await T("#sst"))
    await pg.fill("#wx-lon", "2,35"); await pg.locator("#wx-label").focus(); await pg.wait_for_timeout(150); ok("Météo : gardée dès que les deux sont bonnes", await pg.evaluate("KZT.S.fam.meteo.lon") == 2.35)
    await pg.locator("#wx-off").click(); await pg.wait_for_timeout(150); ok("Météo : « Ne plus afficher »", not await pg.evaluate("KZT.S.fam.meteo") and await pg.input_value("#wx-lat") == "")
    await go("parametres/code"); await pg.fill("#l-code", "1234"); ok("Code parent : jamais gardé sans bouton", not await pg.evaluate("KZT.S.lock") and await pg.locator("#lockf button[type=submit]").count() == 1)
    # 0.35.1 : onglets de Ma semaine et bande des jours sur toute la largeur, moitié-moitié
    for w in (360, 390, 1366):
        await pg.set_viewport_size({"width": w, "height": 844}); await go("leo/semaine")
        q = await pg.evaluate("()=>{const r=e=>e.getBoundingClientRect(),b=[...document.querySelectorAll('.wtoggle button')].map(r),n=r(document.querySelector('.wtoggle')),k=r(document.querySelector('.kid-hero'));return [Math.abs(b[0].width-b[1].width),Math.abs(n.left-k.left),Math.abs(n.right-k.right),[...document.querySelectorAll('.wtoggle button')].some(x=>x.scrollWidth>x.clientWidth)]}")
        ok(f"Ma semaine : deux onglets de même largeur, alignés sur le titre ({w} px)", max(q[:3]) <= 1 and not q[3], q)
        await go("leo"); q = await pg.evaluate("()=>{const r=e=>e.getBoundingClientRect(),d=r(document.querySelector('.daybar')),k=r(document.querySelector('.kid-hero')),c=[...document.querySelectorAll('.dchip')].map(r);return [Math.abs(d.left-k.left),Math.abs(d.right-k.right),Math.abs((c[0].left-d.left)-(d.right-c[6].right))]}")
        ok(f"Aujourd'hui : les 7 jours centrés, alignés sur la carte ({w} px)", max(q) <= 1.5, q)
    ok("Démo : zéro erreur JavaScript", not errs, errs); await ctx.close()

async def base(b):
    # la fausse base de recette_saisie : ici « upsert » remplace la ligne qui a la même clé, comme la vraie
    faux = FAKE.replace("const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)", "const o=r.key&&DB[t].find(x=>x.key===r.key);if(o){Object.assign(o,j(r));return j(o)}const n=Object.assign({id:'n'+(++v)},j(r));DB[t].push(n);return j(n)")
    assert faux != FAKE
    ctx, pg, go, errs = await page(b, "2026-12-15", [faux]); T = lambda s: pg.inner_text(s)
    await pg.route("**/config.js*", lambda r: r.fulfill(body="window.PLANNING_CONFIG={SUPABASE_URL:'https://x',SUPABASE_ANON_KEY:'x'};", content_type="application/javascript"))
    await pg.route("**/cdn.jsdelivr.net/**", lambda r: r.abort()); await pg.route("**/fonts.g*", lambda r: r.abort())
    async def app(r):
        s = (SITE / "app.js").read_text(encoding="utf-8"); i = s.rfind("})();")
        await r.fulfill(body=s[:i] + "Object.assign(window,{S,render});" + s[i:], content_type="application/javascript")
    await pg.route("**/app.js*", app)
    await pg.goto(RACINE + "index.html#parametres/couleurs"); await pg.wait_for_timeout(900)
    fam = "__db.settings.find(x=>x.key==='famille').value"
    await pg.locator("[data-th='leo|Jade']").click(); await pg.wait_for_timeout(300)
    ok("Base : la couleur part toute seule", await pg.evaluate(fam + ".children[0].theme") == "Jade" and "C’est gardé" in await T("#sst"))
    await pg.evaluate("()=>{const f=" + fam + ";f.children[1].grade_bonus=3;f.zone_vacances='B'}")   # un autre appareil
    await pg.locator("[data-th='ines|Ombre']").click(); await pg.locator("[data-th='sarah|Brasier']").click(); await pg.wait_for_timeout(500); f = await pg.evaluate(fam)
    ok("Base : deux choix rapides gardés, réglages d'un autre appareil pas écrasés", [c.get("theme") for c in f["children"]] == ["Jade", "Ombre", "Brasier"] and f["children"][1]["grade_bonus"] == 3 and f["zone_vacances"] == "B", f)
    await pg.evaluate("__net=false"); await pg.locator("[data-th='leo|Lagon']").click(); await pg.wait_for_timeout(400)
    ok("Base : réseau coupé, c'est dit et l'écran revient en arrière", "Pas enregistré" in await T("#sst") and await pg.get_attribute("[data-th='leo|Jade']", "aria-pressed") == "true")
    await pg.evaluate("__net=true"); await pg.locator("[data-th='leo|Éclair']").click(); await pg.wait_for_timeout(300); ok("Base : réseau revenu, ça repart", await pg.evaluate(fam + ".children[0].theme") == "Éclair")
    # sauvegarde
    await go("parametres/sauvegarde")
    async with pg.expect_download() as d: await pg.locator("[data-act=backup]").click()
    fich = pathlib.Path(tempfile.gettempdir()) / "kizuna-recette-sauvegarde.json"; await (await d.value).save_as(fich); await pg.wait_for_timeout(300)
    ok("Sauvegarde : la date est notée dans les réglages", (await pg.evaluate("(__db.settings.find(x=>x.key==='derniere_sauvegarde')||{value:{}}).value.at||''")).startswith("2026-12-15") and "15 décembre 2026" in await T(".settings"))
    ok("Sauvegarde : une sauvegarde complète", json.loads(fich.read_text())["settings"]["famille"]["zone_vacances"] == "B")
    d = {"format": "kizuna-sauvegarde", "version": 1, "at": "2026-11-25T18:00:00Z", "settings": {"famille": {**f, "zone_vacances": "A"}, "parent_lock": {"h": "vieux", "s": "x"}, "derniere_sauvegarde": {"at": "2026-01-01"}}, "plans": [], "checks": {"a": 1, "b": 1}, "tables": {"extras": [{"id": "e1", "child": "leo", "due": "2026-12-20", "text": "x", "kind": "dev"}]}}
    fich.write_text(json.dumps(d)); avant = await pg.evaluate("JSON.stringify(__db)")
    await pg.locator("[data-more='bk-imp']>summary").click(); await pg.set_input_files("#imp-file", str(fich)); await pg.wait_for_timeout(300); t = await T(".impsum")
    ok("Remettre : résumé avant d'écrire, rien d'écrit", all(x in t for x in ["Fichier du 25 novembre 2026", "2 coches", "1 mission ajoutée", "les réglages de la famille", "Rien ne sera supprimé"]) and await pg.evaluate("JSON.stringify(__db)") == avant, t)
    await pg.locator("[data-imp=no]").click(); await pg.wait_for_timeout(150); ok("Remettre : « Ne rien changer » n'écrit rien", await pg.evaluate("JSON.stringify(__db)") == avant and await pg.locator(".impsum").count() == 0)
    await pg.set_input_files("#imp-file", str(fich)); await pg.wait_for_timeout(300); await pg.locator("[data-imp=yes]").dblclick(); await pg.wait_for_timeout(700)
    s = await pg.evaluate("Object.fromEntries(__db.settings.map(x=>[x.key,x.value]))")
    ok("Remettre : écrit après « Oui », une seule fois ; code parent et date gardés", s["famille"]["zone_vacances"] == "A" and "parent_lock" not in s and s["derniere_sauvegarde"]["at"].startswith("2026-12-15") and await pg.evaluate("__db.extras.length") == 1 and "Sauvegarde remise" in await T(".settings"), s)
    fich.write_text("[1,2]"); await pg.set_input_files("#imp-file", str(fich)); await pg.wait_for_timeout(300); ok("Remettre : un autre fichier est refusé", "n’est pas une sauvegarde" in await T(".settings")); fich.unlink()
    # rappel des 3 mois
    r = await pg.evaluate("""()=>{const v=(at,ws)=>{S.lastBk=at;S.plans=[{week_start:ws,data:{week_start:ws,title:'x',days:[{date:ws,wd:1,num:1,short:'lun.',long:'lundi'}],children:{},notes:[]}}];S.day=ws;location.hash='#parents';render();return document.querySelectorAll('.bk-late').length};
     return [v('2026-12-01T10:00:00Z','2026-01-05'),v('2026-09-01T10:00:00Z','2026-01-05'),v(null,'2026-11-23'),v(null,'2026-08-31')]}""")
    ok("Rappel de sauvegarde : seulement au-delà de 3 mois", r == [0, 1, 0, 1], r)
    ok("Base : zéro erreur JavaScript", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for f in (demo, base):
            try: await f(b)
            except Exception as e: R.append("ÉCHEC " + f.__name__ + " interrompu : " + str(e)[:500])
        await b.close()
    print("\n".join(R)); print(sum(x.startswith("OK") for x in R), "OK,", sum(x.startswith("ÉCHEC") for x in R), "échec(s)")
if __name__ == "__main__": asyncio.run(main())
