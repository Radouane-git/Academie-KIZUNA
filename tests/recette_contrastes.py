import asyncio, json, sys
U=sys.argv[1] if len(sys.argv)>1 else "http://localhost:8765/?demo"   # préversion : http://localhost:8765/preview/?demo
from playwright.async_api import async_playwright
from navigateur import CHROME
KIDS=["leo","ines","sarah"]
ROUTES=["accueil"]+[f"{k}{s}" for k in KIDS for s in ["","/semaine","/edt","/equipe","/livres","/parcours"]]+["ines/livres/r1/carnet","ines/livres/r1/carnet-ecrire","ines/livres/r1/fiche","ines/livres/r1/fiche-1","ines/livres/r1/fiche-5"]+["parents","parents/enfants","parents/retours","parents/actions","parents/bilan","conseils","parametres","parametres/enfants","parametres/enfants/ajout","parametres/enfants/k/leo","parametres/enfants/k/ines/devoirs","parametres/enfants/k/leo/coucher","parametres/code","parametres/couleurs","parametres/vacances","parametres/meteo","parametres/appareil","parametres/sauvegarde"]
KEYS=["accueil","jour","semaine","edt","livres","parcours","equipe","parents","parents-enfants","parents-retours","parents-actions","bilan","conseils","parametres","enfants"]
JS="""()=>{function rgb(s){const m=s.match(/[\\d.]+/g);return m?m.map(Number):[0,0,0,0];}
function lum(c){const a=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2];}
function bg(e){let comps=[];while(e){const s=getComputedStyle(e);const c=rgb(s.backgroundColor);if(c.length<4)c.push(1);if(c[3]>0){comps.push(c);if(c[3]>=1)break;}e=e.parentElement;}
 let base=[255,255,255];for(let i=comps.length-1;i>=0;i--){const c=comps[i],a=c[3];base=base.map((v,j)=>v*(1-a)+c[j]*a);}return base;}
const bad=[];const seen=new Set();
document.querySelectorAll('#root *').forEach(e=>{if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')return;if(e.closest('[aria-hidden="true"]'))return;
 const t=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');if(!t)return;
 const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)return;
 const fg=rgb(s.color);const b=bg(e);const fa=fg[3]===undefined?1:fg[3];const f=fg.slice(0,3).map((v,j)=>v*fa+b[j]*(1-fa));
 const L1=lum(f),L2=lum(b);const r=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
 const size=parseFloat(s.fontSize),w=+s.fontWeight;const big=size>=24||(size>=18.66&&w>=700);
 if(r<(big?3:4.5)){const k=(e.className||e.tagName).toString().slice(0,28)+' «'+t.slice(0,22)+'» '+r.toFixed(2);if(!seen.has(k)){seen.add(k);bad.push(k);}}});
return bad.slice(0,15);}"""
# Les 9 couleurs de héros (0.26.1) : la démo n'en utilise que 3 ; on rejoue les écrans des enfants avec les 6 autres,
# toutes les missions cochées pour faire apparaître le bandeau « Journée bouclée » (cas Éclair du 01/12).
THEME_SETS=[None,["Jade","Ombre","Brasier"],["Émeraude","Éclair","Graphite"],["Lagon","Sakura","Améthyste"]]
KID_ROUTES=[f"{k}{s}" for k in KIDS for s in ["","/semaine","/equipe","/parcours"]]
DEMO=json.load(open(__import__("pathlib").Path(__file__).resolve().parent.parent/"site"/"demo.json",encoding="utf-8"))
def all_done(demo):
  ids={}
  for p in demo["plans"]:
    for ch in p["data"]["children"].values():
      for bl in (ch.get("blocks") or {}).values():
        for b in bl:
          if b.get("id"): ids[b["id"]]=True
          rel=b.get("rel")
          if rel:
            for t,key in (("today","t"),("tomorrow","d")):
              for x in rel.get(t) or []:
                if x and str(x).strip(): ids[rel["idp"]+"|"+key+"|"+x]=True
  return ids
async def run():
  res={}
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=CHROME,args=["--no-sandbox"])
    for ts in THEME_SETS:
     for vp in [(390,844),(1366,900)]:
      ctx=await b.new_context(viewport={"width":vp[0],"height":vp[1]})
      await ctx.add_init_script("for (const k of %s) localStorage.setItem('kizuna-tour-'+k,'1');"%json.dumps(KEYS))
      routes=ROUTES
      if ts:
        demo=json.loads(json.dumps(DEMO))
        for c,t in zip(demo["settings"]["famille"]["children"],ts): c["theme"]=t
        body=json.dumps(demo,ensure_ascii=False)
        def make(body):
          async def fulfill(route): await route.fulfill(status=200,content_type="application/json",body=body)
          return fulfill
        await ctx.route("**/demo.json*",make(body))
        await ctx.add_init_script("localStorage.setItem('planning-demo-done',%s);"%json.dumps(json.dumps(all_done(DEMO))))
        routes=KID_ROUTES
      tag="" if not ts else "["+"/".join(ts)+"] "
      pg=await ctx.new_page()
      await pg.goto(U+"#accueil"); await pg.wait_for_timeout(1500)
      for r in routes:
        await pg.evaluate("h=>location.hash=h","#"+r); await pg.wait_for_timeout(400)
        bad=await pg.evaluate(JS)
        if bad: res[f"{tag}{vp[0]} {r}"]=bad
      if ts:
        await pg.evaluate("h=>location.hash=h","#"+KIDS[1]); await pg.wait_for_timeout(400)
        if not await pg.evaluate("()=>!!document.querySelector('.boom small')"):
          res[f"{tag}{vp[0]} bandeau"]=["« Journée bouclée » absent : test incomplet"]
      await ctx.close()
    await b.close()
  print(json.dumps(res,ensure_ascii=False,indent=0))
asyncio.run(run())
