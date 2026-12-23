# Recette de la fiche du carnet de lecture (0.27.0) : ordre des chapitres, impression, fichier Word.
# Lancer depuis site/ un serveur : python3 -m http.server 8765, puis : python3 tests/recette_carnet.py [URL]
import asyncio,json,re,sys
from playwright.async_api import async_playwright
from navigateur import CHROME, DOSSIER
KEYS=["accueil","jour","semaine","edt","livres","parcours","equipe","parents","parents-enfants","parents-retours","parents-actions","bilan","conseils","parametres","enfants"]
U=sys.argv[1] if len(sys.argv)>1 else "http://localhost:8765/?demo"
R=[]
def ok(n,c,i=""): R.append(("OK " if c else "ÉCHEC ")+n+(" — "+str(i) if i else ""))
async def run():
 async with async_playwright() as p:
  b=await p.chromium.launch(executable_path=CHROME,args=["--no-sandbox"])
  for W,H,tag in [(390,844,"tel"),(1366,900,"pc")]:
   ctx=await b.new_context(viewport={"width":W,"height":H},accept_downloads=True)
   await ctx.add_init_script("if(!sessionStorage.getItem('init')){sessionStorage.setItem('init','1');localStorage.clear();for (const k of %s) localStorage.setItem('kizuna-tour-'+k,'1');}"%json.dumps(KEYS))
   pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
   await pg.goto(U+"#ines/livres"); await pg.wait_for_timeout(1500)
   btn=pg.locator("[data-rgo$='/r1/carnet']")
   ok(tag+" : bouton « Mon carnet »",await btn.count()==1)
   await pg.screenshot(path=f"{DOSSIER}/recette-carnet-{tag}_biblio.png")
   await btn.click(); await pg.wait_for_timeout(500)
   t=await pg.locator(".carnet-view").text_content()
   ok(tag+" : en-tête titre/auteur/rédigé par","Monte-Cristo" in t and "Alexandre Dumas" in t and "Fiche rédigée par Inès" in t)
   dts=await pg.locator(".carnet-view dt").all_inner_texts()
   ch=[x for x in dts if x.startswith("Chapitre")]; pa=[x for x in dts if x.startswith("Page")]
   ok(tag+" : chapitres dans l'ordre",ch==["Chapitre 1","Chapitre 2","Chapitre 3","Chapitre 4"],ch)
   ok(tag+" : passages dans l'ordre",pa==["Page 12","Page 31"],pa)
   ok(tag+" : aucun bouton dans la fiche",await pg.locator(".carnet-view button").count()==0)
   await pg.screenshot(path=f"{DOSSIER}/recette-carnet-{tag}_fiche.png",full_page=True)
   async with pg.expect_download() as dl: await pg.locator("[data-carnetword]").click()
   d=await dl.value; fn=d.suggested_filename; path=await d.path(); body=open(path,encoding="utf-8-sig").read()
   ok(tag+" : Word téléchargé",fn=="Carnet - Le Comte de Monte-Cristo version abrégée - Inès.doc",fn)
   ok(tag+" : Word contient l'en-tête et le chapitre 3","Fiche rédigée par Inès" in body and "Chapitre 3" in body and body.index("Chapitre 3")<body.index("Chapitre 4"))
   if tag=="tel": pass
   await pg.emulate_media(media="print")
   ok(tag+" : à l'impression, tout le carnet et son en-tête",await pg.locator(".cv-part:visible").count()==5 and await pg.locator(".cv-head:visible").count()==1, await pg.locator(".cv-part:visible").count())
   ok(tag+" : à l'impression, pas de boutons visibles",await pg.locator("button:visible").count()==0, await pg.locator("button:visible").count())
   await pg.emulate_media(media="screen")
   if tag=="pc": await pg.pdf(path=f"{DOSSIER}/recette-carnet-impression.pdf",format="A4",print_background=True)
   await pg.locator("[data-rgo$='/carnet-ecrire']").click(); await pg.wait_for_timeout(400)
   ok(tag+" : Modifier rouvre le carnet",await pg.locator("[data-rl$=chapitres]").count()==1)
   # livre fini : carnet et fiche dans la liste des livres lus
   await pg.go_back(); await pg.wait_for_timeout(300)
   await pg.locator("[data-rfinish]").first.click(); await pg.wait_for_timeout(600)
   await pg.evaluate("location.hash='#ines/livres'"); await pg.wait_for_timeout(400)
   await pg.locator(".lus .lo summary").first.click(); await pg.wait_for_timeout(200)
   ok(tag+" : livre fini → « Mon carnet » et « Ma fiche »",await pg.locator(".lus [data-rgo]:visible").count()==2)
   await pg.locator(".lus [data-rgo$='/carnet']").click(); await pg.wait_for_timeout(400)
   # 0.33.0 : un livre fini se complète encore, et sa fiche suit le carnet
   await pg.locator("[data-rgo$='/carnet-ecrire']").click(); await pg.wait_for_timeout(300)
   await pg.fill("[data-rk='note|epoque']","Époque ajoutée après la fin"); await pg.go_back(); await pg.wait_for_timeout(300)
   await pg.locator(".bk-tabs [data-rgo$='/fiche']").click(); await pg.wait_for_timeout(300)
   ok(tag+" : livre fini → carnet modifiable, la fiche suit","Époque ajoutée après la fin" in await pg.locator(".sheet-view").inner_text())
   ok(tag+" : zéro erreur JavaScript",not errs,errs)
   await ctx.close()
  await b.close()
asyncio.run(run()); print("\n".join(R))
