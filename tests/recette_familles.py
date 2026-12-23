"""0.37.0 : deux familles dans la même base. Vrai PostgreSQL, vraies règles d'accès, vrai site, vraie synchro ; données fictives.

Il faut une base d'essai qui contient déjà la famille de démo (famille-un@famille.com) et le bloc v0.37.0.
Usage : python3 tests/recette_familles.py <base d'essai> [dossier du site]     (PGHOST, PGPORT, PGUSER comme pour psql)
"""
import asyncio
import functools
import http.server
import json
import os
import sys
import threading

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [ICI, os.path.join(os.path.dirname(ICI), "scripts")]
from playwright.async_api import async_playwright  # noqa: E402
import calendrier, ed_fetch, mini_base, simulation_ent_ferme as sf, simulation_vacances as sv, sync  # noqa: E402,E401
from navigateur import CHROME, DOSSIER  # noqa: E402

BASE, SITE = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(ICI), "site")
P_BASE, P_SITE = 8791, 8792
UN, DEUX = "famille-un@famille.com", "dupre-eloi-69003@famille.com"
R = []


def ok(n, c, i=""):
    R.append(bool(c))
    print(("OK    " if c else "ÉCHEC ") + n + ("" if c or i == "" else " — " + str(i)[:400]))


def sql(q):
    return mini_base.psql(BASE, q)


class Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def lancer_synchro(jour="2026-12-23"):
    calendrier.vacances_avec_cache = lambda zone, since, cache, acad=None: (calendrier.parse_records(sv.API_RECORDS), None, "ok")
    ed_fetch.fetch = sf.fake_fetch
    sync._console_visible = lambda: False
    os.environ.update({"SUPABASE_URL": f"http://127.0.0.1:{P_BASE}", "SUPABASE_SERVICE_KEY": "secret", "ED_USERNAME": "u", "ED_PASSWORD": "p", "PLAN_TODAY": jour})
    return sync.main()


async def site():
    f1 = sql("select family_id from family_members m join auth.users u on u.id=m.user_id where email='%s'" % UN)
    compte = lambda t, f: int(sql(f"select count(*) from {t} where family_id='{f}'"))
    avant = {t: compte(t, f1) for t in ("checks", "extras", "settings", "plans")}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME)
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, service_workers="block")
        await ctx.add_init_script(mini_base.FAUX_CLIENT.replace("__URL__", f"http://127.0.0.1:{P_BASE}") + "const g=Storage.prototype.getItem;Storage.prototype.getItem=function(k){return String(k).indexOf('kizuna-tour-')===0?'1':g.call(this,k);};")
        await ctx.route("**/*", lambda r: r.continue_() if "127.0.0.1" in r.request.url else r.abort())
        await ctx.clock.install(time="2026-12-23T18:00:00")
        pg = await ctx.new_page()
        pg.set_default_timeout(6000)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        U = f"http://127.0.0.1:{P_SITE}/"
        att = lambda ms=600: pg.wait_for_timeout(ms)
        txt = lambda: pg.inner_text("#root")

        async def entrer(i, m):
            await pg.fill("#fid", i)
            await pg.fill("#pw", m)
            await pg.click("#login button")
            await att(900)

        async def aller(h):
            await pg.evaluate("h=>{location.hash=h}", h)
            await att(300)

        async def photo(n):
            await pg.screenshot(path=os.path.join(DOSSIER, f"familles-{n}.png"))

        await pg.goto(U)
        await att()
        await photo("connexion")
        await entrer("famille-un", "faux")
        a = await pg.inner_text(".msg.err")
        await entrer("inconnue", "faux")
        ok("Même message pour un mot de passe faux et un identifiant inconnu", a == await pg.inner_text(".msg.err") == "Identifiant ou mot de passe incorrect.", a)
        ok("L'identifiant tapé reste affiché", await pg.input_value("#fid") == "inconnue")
        await entrer(" Famille-Un ", "mdp-un")
        ok("Famille 1 : ses enfants", "Léo" in await txt() and "Sarah" in await txt(), (await txt())[:200])
        ok("Famille 1 : ses 2 500 coches", await pg.evaluate("JSON.parse(localStorage.getItem('kizuna-snap')).checks.length") >= 2500)
        await pg.evaluate("localStorage.setItem('kizuna-queue',JSON.stringify([{id:'leo|attente',v:1}]));localStorage.setItem('kizuna-brouillons','{\"x\":1}')")
        await pg.locator("[data-act=logout]").first.click()
        await att(900)
        ok("Déconnexion : plus de copie du planning sur l'appareil", await pg.evaluate("localStorage.getItem('kizuna-snap')") is None)
        ok("Identifiant proposé à la reconnexion", (await pg.input_value("#fid")).strip().lower() == "famille-un")

        # la famille 2 crée elle-même son compte, avec son code
        code = sql("select public.invite('Famille 2')")

        async def creer(c, i, m, m2=None):
            await pg.fill("#sc", c)
            await pg.fill("#fid", i)
            await pg.fill("#np", m)
            await pg.fill("#np2", m2 or m)
            await pg.click("#signup [type=submit]")
            await att(900)
        await pg.click("#to-new")
        await creer(code, "Dupré Éloi", "motdepasse-deux", "autre-chose")
        ok("Création : deux mots de passe différents", "différents" in await pg.inner_text(".msg.err"))
        await photo("creation")
        await creer("AAAA-BBBB-CCCC", "Dupré Éloi", "motdepasse-deux")
        ok("Création : faux code refusé, aucun compte créé", "code d’invitation est faux" in await pg.inner_text(".msg.err") and sql("select count(*) from auth.users where email like 'dupre%'") == "0", await txt())
        await creer(code, "Famille Un", "motdepasse-deux")
        ok("Création : identifiant pris, une lettre proposée et déjà remplie, code pas consommé", len(await pg.input_value("#fid")) == 12 and (await pg.input_value("#fid")).startswith("famille-un-") and await pg.input_value("#fid") in await pg.inner_text(".msg.err") and await pg.input_value("#np") == "motdepasse-deux" and sql("select count(*) from invitations where used_at is not null") == "0", await txt())
        await creer(code, "Dupré Éloi 69003", "motdepasse-deux")
        ok("Création : compte dupre-eloi-69003", sql("select count(*) from auth.users where email='dupre-eloi-69003@famille.com'") == "1", await txt())
        t = await txt()
        ok("Famille 2 : accueil d'une famille neuve", "Ajouter mon premier enfant" in t, t[:200])
        ok("Famille 2 : aucun prénom de la famille 1", not any(x in t for x in ("Léo", "Inès", "Sarah")), t)
        ok("Coches en attente de la famille 1 : mises de côté, pas envoyées", await pg.evaluate("localStorage.getItem('kizuna-queue')") is None and sql("select count(*) from checks where id='leo|attente'") == "0")
        await photo("bienvenue")
        for h in ("parents", "conseils", "parametres", "accueil"):
            await aller(h)
            ok(f"Famille 2 vide, écran « {h} » : toujours l'accueil", "Ajouter mon premier enfant" in await txt())
        await pg.click("text=Ajouter mon premier enfant")
        await att(300)
        await pg.fill("#kd-name", "Léo")   # même prénom que chez la famille 1 : même identifiant d'enfant
        await pg.click("[data-kd='k|CE2']")
        await pg.click("#next1")
        await att(600)
        await pg.click("#next2")
        await att(600)
        await pg.click("#add")
        await att(900)
        ok("Premier enfant enregistré", "Son espace est prêt" in await txt(), (await txt())[:300])
        f2 = sql("select family_id from family_members m join auth.users u on u.id=m.user_id where email='%s'" % DEUX)
        ok("Base : l'enfant est dans la famille 2", sql(f"select value->'children'->0->>'name' from settings where key='famille' and family_id='{f2}'") == "Léo")
        await aller("parents/actions")
        await photo("actions")
        await aller("leo")
        await photo("enfant-sans-planning")
        ok("Espace de l'enfant avant la première synchro", len(await txt()) > 60 and not errs, (await txt(), errs))
        for h in ("leo/semaine", "leo/collection", "parents", "parents/enfants", "parents/actions", "parents/bilan", "conseils", "parametres", "parametres/enfants", "accueil"):
            await aller(h)
            d = await pg.evaluate("document.documentElement.scrollWidth-innerWidth")
            ok(f"Sans planning, « {h} » s'affiche", len(await txt()) > 60 and d <= 0 and not errs, (d, errs))
        # une mission ajoutée par un parent, exactement comme le fait l'appli (sans parler de famille)
        await pg.evaluate("supabase.createClient().from('extras').insert({child:'leo',due:'2026-12-24',subject:'Français',text:'Lire deux pages',kind:'lec'}).then(()=>1)")
        await pg.reload()
        await att(900)
        await aller("leo")
        ok("La mission du parent apparaît sans attendre la synchro", "Lire" in await txt(), await txt())
        await photo("mission")
        await pg.click(".ock")
        await att(500)
        n = compte("checks", f2)
        ok("La mission se coche, chez la famille 2 seulement", n >= 1 and compte("checks", f1) == avant["checks"], n)

        rc = await asyncio.to_thread(lancer_synchro)
        ok("Synchro des deux familles", rc == 0, rc)
        ok("Synchro : chaque famille a son planning", compte("plans", f2) == 2 and compte("plans", f1) >= avant["plans"], (compte("plans", f1), compte("plans", f2)))
        noms = lambda f: sql(f"select string_agg(distinct k,',' order by k) from plans, jsonb_object_keys(data->'children') k where family_id='{f}' and week_start='2026-12-21'")
        ok("Synchro : les enfants ne se mélangent pas", noms(f2) == "leo" and "sarah" in noms(f1), (noms(f1), noms(f2)))
        f0 = sql("select id from families where demo")
        ok("Famille 0 : remplie par la synchro, 4 enfants", noms(f0) == "ines,leo,malo,sarah" and compte("books", f0) == 3 and compte("extras", f0) > 5 and compte("stamps", f0) == 2, (noms(f0), compte("extras", f0)))
        ok("Synchro : chacune son journal", sql(f"select details->>'ed' from sync_log where family_id='{f2}'") == "aucun" and compte("sync_log", f1) == 2)
        await pg.reload()
        await att(900)
        await aller("leo")
        ok("Après la synchro : l'espace de l'enfant", "Lire" in await txt() and not errs, (await txt(), errs))
        await photo("apres-synchro")
        await aller("accueil")
        ok("Pied de page : pas de mention d'EcoleDirecte", "Planning à jour" in await txt() and "EcoleDirecte" not in await txt(), (await txt())[-200:])

        # sauvegarde de la famille 1 remise chez la 2 : la famille du fichier est ignorée
        await pg.locator("[data-act=logout]").first.click()
        await att(900)
        await entrer("famille-un", "mdp-un")
        await att(500)
        ok("Retour de la famille 1 : ses enfants, ses coches en attente envoyées", "Sarah" in await txt() and sql(f"select count(*) from checks where id='leo|attente' and family_id='{f1}'") == "1", (await txt())[:150])
        ok("Famille 1 : rien perdu", compte("checks", f1) == avant["checks"] + 1 and compte("extras", f1) == avant["extras"] and compte("settings", f1) == avant["settings"], avant)
        await pg.locator("[data-act=logout]").first.click()
        await att(900)
        # le père crée un deuxième compte pour SA famille : il retrouve ses données, et ce que l'appareil gardait
        await pg.evaluate("localStorage.setItem('kizuna-queue',JSON.stringify([{id:'leo|attente2',v:1}]))")
        await pg.goto("about:blank")
        await pg.goto(U + "#invitation=" + sql("select public.invite('Famille 1')"))
        await att()
        ok("Lien d'invitation : le code est déjà rempli", len(await pg.input_value("#sc")) == 14)
        await creer(await pg.input_value("#sc"), "Martin", "motdepasse-un")
        await att(500)
        ok("Nouveau compte de la famille 1 : mêmes enfants, coche en attente envoyée", "Sarah" in await txt() and sql(f"select count(*) from checks where id='leo|attente2' and family_id='{f1}'") == "1", (await txt())[:200])
        ok("Le code ne reste pas dans l'adresse", "invitation" not in pg.url, pg.url)
        await pg.locator("[data-act=logout]").first.click()
        await att(900)
        await pg.evaluate("location.hash=''")
        # famille 0
        await pg.click("#to-new")
        await creer(sql("select public.invite('Famille 0')"), "famille-0", "motdepasse-zero")
        await att(500)
        t = await txt()
        ok("Famille 0 : connexion, ses 4 enfants", all(x in t for x in ("Léo", "Inès", "Sarah", "Malo")), (await txt())[:300])
        await photo("famille-0")
        for h in ("leo", "leo/semaine", "sarah/livres", "malo", "malo/semaine", "malo/collection", "parents", "parents/enfants", "parametres/enfants", "accueil"):
            await aller(h)
            ok(f"Famille 0, « {h} »", len(await txt()) > 80 and not errs, errs)
        await pg.locator("[data-act=logout]").first.click()
        await att(900)
        await entrer("sans-famille", "mdp-sans")
        ok("Compte sans famille : message clair, rien d'autre", "pas encore de famille" in await txt() and "Sarah" not in await txt(), await txt())
        ok("Aucune erreur dans les pages", not errs, errs)
        await b.close()

    # synchro : une famille en échec n'arrête pas l'autre
    sql(f"update settings set value=jsonb_set(value,'{{children,0,bedtime}}','\"abc\"') where key='famille' and family_id='{f2}'")
    n1 = compte("sync_log", f1)
    rc = await asyncio.to_thread(lancer_synchro)
    ok("Réglages abîmés chez la famille 2 : la famille 1 est synchronisée quand même", compte("sync_log", f1) == n1 + 1 and sql(f"select status from sync_log where family_id='{f1}' order by id desc limit 1") == "ok", rc)
    ok("… et l'échec est noté chez la famille 2", sql(f"select status from sync_log where family_id='{f2}' order by id desc limit 1") == "error" and rc == 1, rc)


if __name__ == "__main__":
    sql("alter table auth.users disable trigger new_account; insert into auth.users(email) values('sans-famille@famille.com'); alter table auth.users enable trigger new_account")
    for s in (mini_base.servir(BASE, P_BASE, {UN: "mdp-un", "sans-famille@famille.com": "mdp-sans"}),
              http.server.ThreadingHTTPServer(("127.0.0.1", P_SITE), functools.partial(Muet, directory=SITE))):
        threading.Thread(target=s.serve_forever, daemon=True).start()
    asyncio.run(site())
    n = [sql(f"select count(*) from {t} t join families f on f.id=t.family_id where f.demo") for t in ("books", "extras", "ideas")]
    for j in ("2026-12-24", "2027-01-04", "2027-01-11"):
        lancer_synchro(j)
    m = [sql(f"select count(*) from {t} t join families f on f.id=t.family_id where f.demo") for t in ("books", "extras", "ideas")]
    ok("Famille 0, synchros suivantes : exemples pas répétés, nouvelles missions pour Malo", n[0] == m[0] and n[2] == m[2] and int(n[1]) < int(m[1]) < 80, (n, m))
    d = sql("select data->'children'->'leo'->'due' from plans p join families f on f.id=p.family_id where f.demo and week_start='2027-01-11'")
    ok("Famille 0 : des devoirs chaque semaine d'école", "Exercices" in d, d)
    print(f"{sum(R)} sur {len(R)} OK")
    sys.exit(0 if all(R) else 1)
