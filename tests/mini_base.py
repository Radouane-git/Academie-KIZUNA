"""Base d'essai locale : parle comme Supabase (lecture, écriture, connexion), au-dessus d'un vrai PostgreSQL et de ses règles d'accès.

Sert seulement aux tests (voir recette_familles.py). Il faut PostgreSQL ; PGHOST, PGPORT, PGUSER comme pour psql. Jamais la vraie base.
"""
import json
import re
import subprocess
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, unquote, urlsplit

NOM = re.compile(r"^[a-z_]+$")
OPS = {"eq": "=", "gt": ">", "gte": ">=", "lt": "<", "lte": "<="}


def lit(v):
    return "'" + str(v).replace("'", "''") + "'"


def nom(x):
    if not NOM.match(x):
        raise ValueError("nom refusé : " + x)
    return '"' + x + '"'


def psql(base, sql):
    r = subprocess.run(["psql", "-qAtX", "-v", "ON_ERROR_STOP=1", base], input=sql, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr.strip().split("ERROR:")[-1].strip().split("\n")[0])
    return r.stdout.strip()


def executer(base, qui, methode, table, params, corps, prefer):
    """qui : « service » ou l'identifiant du compte connecté."""
    role = "service_role" if qui == "service" else "authenticated"
    claims = {"role": role} if qui == "service" else {"role": role, "sub": qui}
    where, order, limit, cols = [], "", "", "*"
    for k, v in params:
        if k == "select":
            cols = v if v == "*" else ",".join(nom(c) for c in v.split(","))
        elif k == "order":
            order = " order by " + ",".join(nom(o.split(".")[0]) + (" desc" if ".desc" in o else "") for o in v.split(","))
        elif k == "limit":
            limit = f" limit {int(v)}"
        elif k != "columns":
            op, x = v.split(".", 1)
            where.append(f"{nom(k)} {OPS[op]} {lit(x)}")
    w = " where " + " and ".join(where) if where else ""
    if methode == "RPC":
        q = f"select to_json(public.{nom(table)}())"
    elif methode == "GET":
        q = f"select coalesce(json_agg(r),'[]') from (select {cols} from public.{nom(table)}{w}{order}{limit or ' limit 1000'}) r"
    else:
        rows = corps if isinstance(corps, list) else [corps]
        ks = list(dict.fromkeys(k for r in rows for k in r)) if corps else []
        if methode == "DELETE":
            q = f"delete from public.{nom(table)}{w}"
        elif methode == "PATCH":
            src = f"json_populate_record(null::public.{nom(table)}, {lit(json.dumps(corps, ensure_ascii=False))})"
            q = f"update public.{nom(table)} t set " + ",".join(f"{nom(k)}=(select {nom(k)} from {src})" for k in ks) + w
        else:
            c = ",".join(nom(k) for k in ks)
            q = f"insert into public.{nom(table)}({c}) select {c} from json_populate_recordset(null::public.{nom(table)}, {lit(json.dumps(rows, ensure_ascii=False))})"
            if "merge-duplicates" in prefer:   # comme PostgREST : le conflit porte sur la clé primaire de la table
                pk = psql(base, "select string_agg(quote_ident(a.attname), ',') from pg_constraint k join pg_attribute a on a.attrelid=k.conrelid "
                                f"and a.attnum=any(k.conkey) where k.contype='p' and k.conrelid='public.{table}'::regclass")
                q += f" on conflict ({pk}) do update set " + ",".join(f"{nom(k)}=excluded.{nom(k)}" for k in ks)
        q = f"with r as ({q} returning *) select coalesce(json_agg(r),'[]') from r"
    out = psql(base, f"begin; set local role {role}; set local request.jwt.claims = {lit(json.dumps(claims))};\n{q};\ncommit;")
    return json.loads(out or "null")


def servir(base, port, comptes=None):
    """comptes : {adresse: mot de passe} acceptés par la fausse connexion."""
    class H(BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def rep(self, code, d):
            b = json.dumps(d, ensure_ascii=False).encode()
            self.send_response(code)
            for k, v in (("Content-Type", "application/json"), ("Content-Length", str(len(b))), ("Access-Control-Allow-Origin", "*"),
                         ("Access-Control-Allow-Headers", "*"), ("Access-Control-Allow-Methods", "*")):
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(b)

        def do_OPTIONS(self):
            self.rep(200, {})

        def tout(self):
            u = urlsplit(self.path)
            n = int(self.headers.get("Content-Length") or 0)
            corps = json.loads(self.rfile.read(n) or "null") if n else None
            try:
                if u.path == "/auth":
                    if (comptes or {}).get(corps["email"]) != corps["password"]:
                        return self.rep(400, {"message": "Invalid login credentials"})
                    return self.rep(200, {"id": psql(base, f"select id from auth.users where email={lit(corps['email'])}")})
                if u.path == "/signup":
                    e, p = corps["email"], corps["password"]
                    if comptes is None or psql(base, f"select 1 from auth.users where email={lit(e)}"):
                        return self.rep(422, {"message": "User already registered"})
                    try:
                        psql(base, f"insert into auth.users(email,raw_user_meta_data) values({lit(e)},{lit(json.dumps(corps['options']['data']))})")
                    except RuntimeError:
                        return self.rep(500, {"message": "Database error saving new user"})   # Supabase ne dit rien de plus
                    comptes[e] = p
                    return self.rep(200, {"id": psql(base, f"select id from auth.users where email={lit(e)}")})
                qui = "service" if self.headers.get("apikey") == "secret" else self.headers.get("Authorization", "")[7:]
                m = re.match(r"^/rest/v1/(rpc/)?(\w+)$", u.path)
                d = executer(base, qui, "RPC" if m[1] else self.command, m[2], [(k, unquote(v)) for k, v in parse_qsl(u.query)], corps, self.headers.get("Prefer", ""))
                self.rep(200, d)
            except Exception as e:  # noqa: BLE001
                self.rep(404 if "does not exist" in str(e) else 400, {"message": str(e)})
        do_GET = do_POST = do_PATCH = do_DELETE = tout
    return ThreadingHTTPServer(("127.0.0.1", port), H)


# Remplace supabase-js dans les pages de test : mêmes appels, vers la base d'essai
FAUX_CLIENT = r"""
(function(){var B="__URL__";
function sess(){try{return JSON.parse(localStorage.getItem("sb-essai"));}catch(e){return null;}}
function call(m,p,b,pr){var s=sess();return fetch(B+p,{method:m,headers:{"Content-Type":"application/json",Authorization:"Bearer "+(s?s.user.id:""),Prefer:pr||""},body:b==null?undefined:JSON.stringify(b)})
 .then(function(r){return r.json().then(function(d){return r.ok?{data:d,error:null}:{data:null,error:d};});},function(e){return {data:null,error:{message:"Failed to fetch"}};});}
function entre(p,x){return call("POST",p,x).then(function(r){if(r.error)return r;var s={user:{id:r.data.id}};localStorage.setItem("sb-essai",JSON.stringify(s));return {data:{user:s.user,session:s},error:null};});}
function Q(t){var m="GET",b=null,pr="",p=[],q={};
 q.select=function(c){if(m==="GET")p.push("select="+(c||"*"));return q;};
 q.insert=function(x){m="POST";b=x;return q;};q.upsert=function(x){m="POST";b=x;pr="resolution=merge-duplicates";return q;};
 q.update=function(x){m="PATCH";b=x;return q;};q["delete"]=function(){m="DELETE";return q;};
 ["eq","gt","gte"].forEach(function(o){q[o]=function(k,v){p.push(k+"="+o+"."+encodeURIComponent(v));return q;};});
 q.order=function(k,o){p.push("order="+k+(o&&o.ascending===false?".desc":""));return q;};q.limit=function(n){p.push("limit="+n);return q;};
 q.then=function(a,z){return call(m,"/rest/v1/"+t+(p.length?"?"+p.join("&"):""),b,pr).then(a,z);};q["catch"]=function(z){return q.then(null,z);};return q;}
window.supabase={createClient:function(){var c={on:function(){return c;},subscribe:function(){return c;}};return {from:Q,rpc:function(f){return call("POST","/rest/v1/rpc/"+f,{});},channel:function(){return c;},
 auth:{getSession:function(){return Promise.resolve({data:{session:sess()}});},signOut:function(){localStorage.removeItem("sb-essai");return Promise.resolve({});},
  signUp:function(x){return entre("/signup",x);},signInWithPassword:function(x){return entre("/auth",x);}}};}};})();
"""
