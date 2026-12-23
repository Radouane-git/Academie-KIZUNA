# 0.36.0 : primaire et atelier d'origami. 1) démo « ?demo&primaire » (Malo) ; 2) avec une fausse base (aucune vraie donnée).
# Site servi sur le port 8765 depuis site/. Préversion : python3 tests/recette_primaire.py "http://localhost:8765/preview/?demo"
import asyncio, datetime, json
from playwright.async_api import async_playwright
from navigateur import CHROME
from recette_saisie import FAKE, INIT, RACINE, U
R = []
def ok(n, c, i=""): R.append(("OK " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)))
TOURS = "for (const k of ['ori-jour','ori-semaine','ori-collection']) localStorage.setItem('kizuna-tour-'+k,'1');"
J = "2026-12-15"   # un mardi d'école : les dates de la démo primaire se ramènent à cette semaine
MES = """()=>{const W=document.documentElement;const v=e=>e.offsetParent&&!e.closest('.topbar');const r=[...document.querySelectorAll('#root button,#root select')].filter(v);
 return {debord:W.scrollWidth-W.clientWidth,petits:r.filter(e=>e.getBoundingClientRect().height<43.5).map(e=>e.textContent.slice(0,20)),coupes:r.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,24)),
 pct:/%/.test(document.querySelector('.ori')?document.querySelector('.ori').innerText:'')}}"""

async def page(b, w=390, h=844, extra=(), j=J):
    ctx = await b.new_context(viewport={"width": w, "height": h}, service_workers="block")
    for x in (INIT, TOURS) + tuple(extra): await ctx.add_init_script(x)
    await ctx.clock.install(time=datetime.datetime.fromisoformat(j + "T17:00:00")); pg = await ctx.new_page(); pg.set_default_timeout(6000); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    async def go(x): await pg.evaluate("h=>{location.hash=h}", "#" + x); await pg.wait_for_timeout(250)
    return ctx, pg, go, errs

async def demo(b, w, cl):
    ctx, pg, go, errs = await page(b, w); T = lambda s: pg.inner_text(s); X = lambda n: f"{n} ({cl}, {w} px)"
    async def mes(n):
        m = await pg.evaluate(MES); ok(X("Mise en page : " + n), m["debord"] <= 0 and not m["petits"] and not m["coupes"] and not m["pct"], m)
    gagnes = lambda: pg.evaluate("KZT.ori.all('malo').map(x=>[x.d,x.m,x.p])")
    fig = lambda: pg.evaluate("document.querySelector('.ofold').innerHTML")
    await pg.goto(U + "&primaire&classe=" + cl + "#malo"); await pg.wait_for_timeout(900)
    n = await pg.locator(".orow").count(); await mes("aujourd'hui")
    ok(X("Trois sections"), await pg.locator(".secnav .sec").count() == 3)
    ok(X("Le titre dit le nombre de plis"), (await T(".ori-top h1")) == f"Encore {n} plis !", await T(".ori-top h1"))
    if w == 390: ok(X("Pliage et premières missions sans défiler"), await pg.evaluate("document.querySelectorAll('.orow')[2].getBoundingClientRect().bottom<innerHeight-76"))
    t = await T("#root"); ok(X("Pas de mot des grands"), not any(x in t for x in ["EcoleDirecte", "Grade", "semaine tenue", "C’était comment", "lave-vaisselle"]))
    vus, avant = {await fig()}, await gagnes()
    for i in range(n):
        await pg.locator(".orow:not(.done) .ock").first.click(); await pg.wait_for_timeout(120); vus.add(await fig())
    ok(X("Chaque mission change le pliage"), len(vus) == n + 1, (len(vus), n))
    g = await gagnes()
    ok(X("Journée finie : un pliage gagné, daté du jour"), len(g) == len(avant) + 1 and g[-1][0] == J, g)
    ok(X("Bravo, sans rien demander de plus"), "Bravo Malo" in await T(".ori-top") and await pg.locator(".raterow").count() == 0)
    await mes("journée finie")
    await pg.click("[data-undo]"); await pg.wait_for_timeout(150)
    ok(X("« Annuler » : le pliage repart"), len(await gagnes()) == len(avant) and "Encore 1 pli !" in await T(".ori-top"))
    await pg.locator(".orow:not(.done) .ock").first.click(); await pg.wait_for_timeout(120)
    ok(X("Refait : le même pliage"), await gagnes() == g)
    await pg.reload(); await pg.wait_for_timeout(900); ok(X("Gardé après fermeture"), await gagnes() == g)
    await pg.click(".ori-top .cta"); await pg.wait_for_timeout(150); await mes("pliage en grand"); await pg.keyboard.press("Escape"); await pg.wait_for_timeout(100)
    ok(X("« Échap » ferme"), await pg.locator(".focus").count() == 0)
    # une mission en grand, minuteur
    m1 = pg.locator(".orow:has-text('minutes') .oopen").first
    await m1.click(); await pg.wait_for_timeout(150); await pg.click("[data-ori^=undo]"); await pg.wait_for_timeout(150); await m1.click(); await pg.wait_for_timeout(150); await mes("une mission")
    await pg.click("[data-ori^='tm|']"); await pg.clock.run_for(61000); t = await T("#otm")
    mn = int((await T("[data-ori=stop]") and t).split()[0]); ok(X("Le minuteur descend"), mn < 20, t)
    await pg.clock.run_for(20 * 60000); ok(X("Le minuteur s'arrête à la fin"), "C’est fini" in await T("#otm"), await T("#otm"))
    await pg.dblclick("[data-ori^=done]"); await pg.wait_for_timeout(200); ok(X("« C'est fait ! » deux fois : cochée"), await pg.locator(".orow:not(.done)").count() == 0)
    # semaine
    await go("malo/semaine"); await mes("semaine"); ok(X("Sept jours"), await pg.locator(".oday").count() == 7)
    await pg.locator(".oday").nth(3).click(); await pg.wait_for_timeout(250); ok(X("Un autre jour s'ouvre, avec retour"), "jeudi" in (await T(".oback")).lower()); await mes("un autre jour")
    for _ in range(await pg.locator(".orow").count()): await pg.locator(".orow:not(.done) .ock").first.click()
    ok(X("Un jour à venir ne donne pas son pliage en avance"), await gagnes() == g and "Tout est prêt" in await T(".ori-top"))
    await pg.click(".secnav .sec >> nth=0"); await pg.wait_for_timeout(200); ok(X("« Aujourd'hui » ramène à aujourd'hui"), await pg.locator(".oback").count() == 0)
    # collection
    await go("malo/collection"); await mes("collection"); nb = {"CP": 24, "CE1": 48, "CE2": 72, "CM1": 96, "CM2": 120}[cl]
    ok(X("Collection : le bon total"), f"sur {nb}." in await T(".osum"), await T(".osum"))
    ok(X("Collection : sa classe d'abord"), (await T(".oh2 >> nth=0")) == "Mes pliages de " + cl)
    ok(X("Aucune erreur"), not errs, errs)
    await ctx.close()

async def regles(b):
    ctx, pg, go, errs = await page(b); T = lambda s: pg.inner_text(s)
    await pg.goto(U + "&primaire#malo"); await pg.wait_for_timeout(900)
    # règle du nombre de plis : tous les pliages, de 1 à 14 missions
    bad = await pg.evaluate("""()=>{const o=[];Object.keys(ORI.m).forEach(m=>{const S=ORI.m[m].length-1;for(let n=1;n<=14;n++){let p=-1,k=new Set();for(let d=0;d<=n;d++){const s=KZT.ori.state(m,d,n),v=s[0]*2+(s[1]?1:0);if(v<p)o.push([m,n,d,'recule']);if(d<n&&s[0]>=S)o.push([m,n,d,'fini trop tôt']);if(s[1]&&!ORI.m[m][s[0]][1].length)o.push([m,n,d,'pli absent']);k.add(v);p=v;}if(n<=8&&k.size!==n+1)o.push([m,n,'étape répétée']);}});return o}""")
    ok("Plis : 20 pliages, 1 à 14 missions", not bad, bad[:5])
    # ordre : 5 couleurs puis le doré, classe d'abord, jamais deux fois avant d'avoir tout
    s = await pg.evaluate("""()=>{const k=Object.keys(KZT.S.done).filter(i=>i.startsWith('ori|'));k.forEach(i=>delete KZT.S.done[i]);return KZT.ori.next(KZT.S.fam.children.find(c=>c.id==='malo'),80).map(x=>[x.m,x.p])}""")
    u = [tuple(x) for x in s]; ce2 = {"lapin", "pingouin", "renard", "colombe"}
    ok("Ordre : 72 pliages différents, puis on recommence", len(set(u[:72])) == 72 and u[72:] == u[:8])
    ok("Ordre : les 24 premiers sont ceux du CE2, chaque jour un autre", {m for m, _ in u[:24]} == ce2 and all(u[i][0] != u[i + 1][0] for i in range(71)))
    ok("Ordre : le doré après les 5 couleurs", all(len({p for q, p in u[:u.index((m, "Doré"))] if q == m}) == 5 for m in ce2))
    # mission ajoutée : visible tout de suite, modifiable, supprimable
    await pg.evaluate("KZT.render()"); n = await pg.locator(".orow").count()
    await pg.evaluate("KZT.S.extras.push({id:'z9',child:'malo',due:'2026-12-16',subject:'Maths',text:'Compter jusqu’à 100 (5 min)',kind:'app'});KZT.render()")
    ok("Mission des parents : visible tout de suite", await pg.locator(".orow").count() == n + 1 and "Maths : Compter jusqu’à 100" in await T(".olist") and "5 minutes" in await T(".orow:has-text('Compter')"))
    await pg.evaluate("KZT.S.extras.find(e=>e.id==='z9').due='2026-12-18';KZT.render()"); ok("Mission déplacée : quitte la journée", await pg.locator(".orow").count() == n)
    # autre jour pas fini : ne change pas le pliage d'aujourd'hui
    a = await pg.evaluate("[KZT.ori.model(KZT.S.fam.children.find(c=>c.id==='malo'),'2026-12-15'),KZT.ori.model(KZT.S.fam.children.find(c=>c.id==='malo'),'2026-12-14')].map(x=>x.m)")
    ok("Hier et aujourd'hui : deux pliages différents", a[0] != a[1], a)
    # défi d'équipe
    await pg.click(".ori-team [data-ori]"); await pg.wait_for_timeout(100); ok("Défi : sa part comptée, 1 sur 4", "1 sur 4" in await T(".ori-team") and "Ma part est faite" in await T(".ori-team"))
    ok("Défi : ne donne pas de pliage", await pg.evaluate("KZT.ori.all('malo').length") == 0)
    # avec un parent
    await pg.evaluate("KZT.S.fam.children.find(c=>c.id==='malo').coche='parent';KZT.render()"); await pg.click(".orow:not(.done) .ock >> nth=0"); await pg.wait_for_timeout(150)
    ok("Avec un parent : le rond ouvre la mission, sans cocher", "Montre ton travail" in await T(".focus") and await pg.locator(".orow.done").count() == 0)
    await pg.click("[data-ori^=done]"); ok("Avec un parent : cochée ensemble", await pg.locator(".orow.done").count() == 1)
    ok("Visite guidée", await pg.evaluate("document.getElementById('tour-btn').click(),!!document.getElementById('tour')") and "Ton pliage" in await T("#tour-t"))
    await pg.click("[data-tour=skip]")
    # accueil et Parents
    await go("accueil"); ok("Accueil : le pliage de Malo, sans grade", await pg.locator(".hc-ori svg").count() == 1 and "Recrue" not in await T(".home-card:has-text('Malo')"))
    await go("parents"); ok("Parents : Malo dans la liste", "Malo" in await T(".kidcards")); await go("parents/actions"); ok("Coup de pouce : pas pour l'atelier", "Malo" not in await pg.evaluate("document.getElementById('bo-child').textContent"))
    ok("Règles : aucune erreur", not errs, errs); await ctx.close()

async def reglages(b, w):
    ctx, pg, go, errs = await page(b, w); T = lambda s: pg.inner_text(s); X = lambda n: f"{n} ({w} px)"
    kid = lambda i: pg.evaluate("i=>KZT.S.fam.children.find(c=>c.id===i)||null", i)
    async def mes(n):
        m = await pg.evaluate(MES); ok(X("Réglages : " + n), m["debord"] <= 0 and not m["petits"] and not m["coupes"], m)
    await pg.goto(U + "#parametres/enfants/ajout"); await pg.wait_for_timeout(900)
    await pg.fill("#kd-name", "Zoé"); await pg.click("[data-kd='k|CM1']"); await mes("étape 1"); await pg.click("#next1"); await pg.wait_for_timeout(500); await mes("étape 2")
    ok(X("CM1 : 20 min proposées, 5 durées"), (await T(".pri-min [aria-pressed=true]")) == "20 min" and await pg.locator(".pri-min .btn").count() == 5)
    ok(X("Primaire : ni EcoleDirecte ni mot de passe"), await pg.locator(".srcs").count() == 0 and await pg.locator("input[type=password]").count() == 0)
    await pg.click("[data-kd='pri|mer|1']"); await pg.select_option("#pri-fin", "17h30"); await pg.click("[data-kd='pri|max|45']"); await pg.click("#next2"); await pg.wait_for_timeout(500); await mes("étape 3")
    await pg.click("[data-kd='pri|coche|parent']"); await pg.click("[data-kd='pri|paper|Menthe']"); await pg.click("[data-kd='pri|uni|grands']"); await pg.wait_for_timeout(100); await mes("étape 3, écran des grands")
    ok(X("Écran des grands : couleur de héros proposée"), await pg.locator("[data-kd^='th|']").count() == 9); await pg.click("[data-kd='pri|uni|origami']")
    t = await T(".kok"); ok(X("Résumé"), all(x in t for x in ["17 h 30", "mercredi matin", "45 min", "20 h 30"]), await T(".kok"))
    await pg.click("#add"); await pg.wait_for_timeout(500); z = await kid("zoe")
    ok(X("Ajout : réglages exacts"), z["level"] == "primaire" and z["source"] == "aucun" and z["max_min"] == 45 and z["paper"] == "Menthe" and z["coche"] == "parent" and z["bedtime"] == "20h30" and "univers" not in z and z["school_fallback"] == {"1": ["8h30", "17h30"], "2": ["8h30", "17h30"], "4": ["8h30", "17h30"], "5": ["8h30", "17h30"], "3": ["8h30", "11h30"]}, z)
    await go("zoe"); ok(X("Son écran s'ouvre avant toute synchro"), "Rien à faire" in await T(".ori-top"))
    await pg.evaluate("KZT.S.extras.push({id:'y1',child:'zoe',due:'2026-12-16',subject:null,text:'Lire',kind:'lec'});KZT.render()"); await pg.wait_for_timeout(100)
    ok(X("Première mission avant toute synchro"), await pg.locator(".orow").count() == 1 and "Encore 1 pli !" in await T(".ori-top")); await pg.click(".oopen"); await pg.click("[data-ori^=done]"); await pg.wait_for_timeout(100)
    ok(X("Une seule mission : pliage fini"), "Bravo Zoé" in await T(".ori-top"))
    # modifier, changer d'écran, changer de classe
    await go("parametres/enfants/k/zoe"); await mes("fiche"); await pg.click("[data-rgo$='/atelier']"); await pg.wait_for_timeout(200); await mes("son écran"); await pg.click("[data-kd='pri|uni|grands']"); await pg.wait_for_timeout(150)
    await go("zoe"); ok(X("Écran des grands"), await pg.locator(".kid-hero").count() == 1 and await pg.locator(".secnav .sec").count() == 5)
    await go("zoe/parcours"); await pg.click("[data-more='pc-ori-zoe']>summary"); ok(X("Collection gardée dans Mon parcours"), await pg.locator(".pc-line .ocell").count() == 1)
    await go("parametres/enfants/k/zoe/classe"); await pg.click("[data-kd='k|CE1']"); await pg.wait_for_timeout(100); z = await kid("zoe"); ok(X("CE1 : retour à l'atelier, durée choisie gardée"), "univers" not in z and z["max_min"] == 45, z)
    await pg.click("[data-kd='k|6e']"); await pg.wait_for_timeout(100); z = await kid("zoe"); ok(X("6e : règles du collège"), z["level"] == "college" and z["bedtime"] == "21h15" and "max_min" not in z and z["source"] == "aucun", z)
    await pg.click("[data-sundo]"); await pg.wait_for_timeout(100); z = await kid("zoe"); ok(X("« Annuler » remet le primaire"), z["level"] == "primaire" and z["max_min"] == 45 and z["bedtime"] == "20h30", z)
    await go("parametres/enfants/k/leo/classe"); a = await kid("leo"); await pg.click("[data-kd='k|CP']"); await pg.wait_for_timeout(100); await pg.click("[data-sundo]"); await pg.wait_for_timeout(100); c = await kid("leo")
    ok(X("Léo en CP par erreur, puis « Annuler » : rien n'a changé"), a == c, (a, c)); ok(X("Réglages : aucune erreur"), not errs, errs); await ctx.close()

async def base(b):
    fam = {"children": [{"id": "leo", "name": "Léo"}, {"id": "malo", "name": "Malo", "meta": "Élève · CE2", "level": "primaire", "source": "aucun", "max_min": 20, "paper": "Ciel", "school_fallback": {"1": ["8h30", "16h30"]}}]}
    init = FAKE + "\nwindow.__db.settings[0].value=%s;window.__db.extras=[{id:'e1',child:'malo',due:'2026-12-16',subject:'Français',text:'Lire',kind:'lec'}];window.__db.checks=JSON.parse(sessionStorage.getItem('ck')||'[]');" % json.dumps(fam)
    ctx, pg, go, errs = await page(b, extra=(init,))
    await pg.route("**/supabase*.js*", lambda r: r.abort()); await pg.goto(RACINE + "#malo"); await pg.wait_for_timeout(1000)
    ck = lambda: pg.evaluate("window.__db.checks.map(x=>x.id).sort()")
    await pg.click(".ock"); await pg.wait_for_timeout(300)
    ok("Base : la mission et le pliage sont enregistrés", await ck() == ["malo|2026-12-15|x|e1", "ori|malo|2026-12-15|lapin|Ciel"], await ck())
    await pg.click("[data-undo]"); await pg.wait_for_timeout(300); ok("Base : « Annuler » retire les deux", await ck() == [], await ck())
    await pg.evaluate("window.__net=false"); await pg.click(".ock"); await pg.wait_for_timeout(300); q = await pg.evaluate("JSON.parse(localStorage.getItem('kizuna-queue')||'[]').map(x=>x.id)")
    ok("Sans réseau : les deux attendent", len(q) == 2, q); ok("Base : aucune erreur", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME)
        for w, cl in ((390, "CE2"), (320, "CP"), (360, "CM2"), (768, "CM1"), (1366, "CE1")):
            await demo(b, w, cl)
        await regles(b)
        for w in (390, 320, 1366): await reglages(b, w)
        await base(b); await b.close()
    k = [r for r in R if r.startswith("ÉCHEC")]; print("\n".join(k)); print(f"{len(R) - len(k)} OK, {len(k)} échec(s)")

if __name__ == "__main__": asyncio.run(main())
