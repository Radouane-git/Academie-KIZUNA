# Coches avec une base qui dépasse 1 000 lignes (fausse base, aucune vraie donnée). Site servi sur le port 8765.
import sys, asyncio, pathlib
from playwright.async_api import async_playwright
from navigateur import CHROME
SITE = pathlib.Path(__file__).resolve().parent.parent / "site"
# Fausse base Supabase : comme la vraie, elle rend au plus 1000 lignes par demande.
FAKE = """
(()=>{const DB={checks:[]};for(let i=0;i<1100;i++)DB.checks.push({id:'ancien|'+String(i).padStart(5,'0')});
window.__db=DB;window.__delay=0;
function q(t){let rows=()=>DB[t]||[],o=null,after=null,lim=1000,op=null,arg=null,eqv=null;
 const b={select(){return b},order(c){o=c;return b},gt(c,v){after=[c,v];return b},gte(){return b},limit(n){lim=Math.min(n,1000);return b},eq(c,v){eqv=[c,v];return b},
 upsert(r){op='up';arg=[].concat(r);return b},delete(){op='del';return b},
 then(ok,ko){const d=window.__delay;return new Promise(res=>{let out;
   if(op==='up'){DB[t]=DB[t]||[];arg.forEach(r=>{const i=DB[t].findIndex(x=>x.id===r.id);if(i>=0)Object.assign(DB[t][i],r);else DB[t].push({...r})});out=[];}
   else if(op==='del'){DB[t]=DB[t].filter(x=>x[eqv[0]]!==eqv[1]);out=[];}
   else{out=rows().slice();if(o)out.sort((a,z)=>a[o]<z[o]?-1:a[o]>z[o]?1:0);if(after)out=out.filter(x=>x[after[0]]>after[1]);out=out.slice(0,lim).map(x=>({...x}));}
   setTimeout(()=>res({data:out,error:null}),d);}).then(ok,ko)}};return b}
window.supabase={createClient:()=>({from:q,rpc:()=>Promise.resolve({data:null,error:{message:"absent"}}),channel:()=>({on(){return this},subscribe(){return this}}),
 auth:{getSession:()=>Promise.resolve({data:{session:{user:{}}}}),onAuthStateChange(){},mfa:{}}})};})();
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        pg = await b.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.add_init_script(FAKE)
        await pg.route("**/config.js*", lambda r: r.fulfill(body="window.PLANNING_CONFIG={SUPABASE_URL:'https://x',SUPABASE_ANON_KEY:'x',SUPABASE_KEY:'x'};", content_type="application/javascript"))
        await pg.route("**/cdn.jsdelivr.net/**", lambda r: r.abort())
        await pg.route("**/fonts.g*", lambda r: r.abort())
        async def app(r):
            s=(SITE/"app.js").read_text(encoding="utf-8"); i=s.rfind("})();")
            await r.fulfill(body=s[:i]+"Object.assign(window,{S,setDone,refreshChecks});"+s[i:], content_type="application/javascript")
        await pg.route("**/app.js*", app)
        await pg.goto("http://localhost:8765/index.html"); await pg.wait_for_timeout(1500)
        await pg.evaluate("setDone('zz|nouvelle-coche',true)"); await pg.wait_for_timeout(300)
        print("cochee:", await pg.evaluate("!!S.done['zz|nouvelle-coche']"))
        await pg.evaluate("refreshChecks()"); await pg.wait_for_timeout(500)
        print("apres relecture:", await pg.evaluate("!!S.done['zz|nouvelle-coche']"), "| lues:", await pg.evaluate("Object.keys(S.done).length"))
        # coche faite pendant qu'une relecture lente est en route
        await pg.evaluate("window.__delay=400;refreshChecks()"); await pg.wait_for_timeout(100)
        await pg.evaluate("setDone('zz|pendant',true)"); await pg.wait_for_timeout(3000)
        print("coche pendant relecture:", await pg.evaluate("!!S.done['zz|pendant']"))
        await pg.evaluate("setDone('zz|pendant',false)"); await pg.wait_for_timeout(600); await pg.evaluate("refreshChecks()"); await pg.wait_for_timeout(2500)
        print("decochee reste decochee:", not await pg.evaluate("!!S.done['zz|pendant']"), "| erreurs:", errs)
        await b.close()
asyncio.run(main())
