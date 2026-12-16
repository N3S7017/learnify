const schema = [
  "CREATE TABLE IF NOT EXISTS learners (name TEXT PRIMARY KEY, salt TEXT, verifier TEXT, progress TEXT DEFAULT '{}', revision INTEGER DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, name TEXT REFERENCES learners(name), expires INTEGER)",
  "CREATE TABLE IF NOT EXISTS attempts (bucket TEXT PRIMARY KEY, hits INTEGER, expires INTEGER)",
  "CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires)",
  "CREATE INDEX IF NOT EXISTS attempt_expiry ON attempts(expires)"
];
let ready;
const bytes = s => new TextEncoder().encode(s);
const hex = buf => Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2,"0")).join("");
const digest = async s => hex(await crypto.subtle.digest("SHA-256", bytes(s)));

async function verifier(secret, salt) {
  const key = await crypto.subtle.importKey("raw", bytes(secret), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({
    name:"PBKDF2", hash:"SHA-256", salt:bytes(salt), iterations:100000
  }, key, 256));
}

function reply(data, status=200, cookie) {
  const headers = {"Cache-Control":"no-store"};
  if (cookie) headers["Set-Cookie"] = "__Host-learnify=" + cookie +
    "; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=" + (cookie === "deleted" ? 0 : 2592000);
  return Response.json(data,{status, headers});
}

async function handle(req, db, url) {
  const action = url.pathname.slice(5);
  const read = action === "session" && req.method === "GET";
  if (!read && (req.method !== "POST" || req.headers.get("origin") !== url.origin ||
      req.headers.get("content-type") !== "application/json")) return reply({},403);
  if (!ready) ready = db.batch(schema.map(sql => db.prepare(sql))).catch(err => { ready = null; throw err; });
  await ready;
  const query = (sql,...args) => db.prepare(sql).bind(...args);
  const now = Date.now();
  const cookie = req.headers.get("cookie")?.match(/(?:^|; *)__Host-learnify=([a-f0-9]{64})(?:;|$)/)?.[1];
  const token = cookie && await digest(cookie);
  if (action === "logout") {
    if (token) await query("DELETE FROM sessions WHERE digest=?",token).run();
    return reply({},200,"deleted");
  }
  if (Number(req.headers.get("content-length")) > 1500000) return reply({},413);
  const body = read ? {} : await req.json().catch(()=>null);
  if (!body) return reply({},400);
  if (action === "login" || action === "register") {
    const {name,secret} = body;
    if (typeof name !== "string" || !/^[a-z0-9_]{3,30}$/.test(name) ||
        typeof secret !== "string" || !/^[a-f0-9]{64}$/.test(secret)) return reply({},400);
    const bucket = await digest((req.headers.get("cf-connecting-ip") || "local") + ":" + Math.floor(now/600000));
    const limit = await query("INSERT INTO attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits",bucket,now+600000).first();
    if (limit.hits > 30) return reply({},429);
    const account = await query("SELECT salt, verifier FROM learners WHERE name=?",name).first();
    const salt = account?.salt ?? crypto.randomUUID();
    const hash = await verifier(secret,salt);
    if (action === "register") {
      const created = await query("INSERT OR IGNORE INTO learners(name,salt,verifier) VALUES (?,?,?)",name,salt,hash).run();
      if (!created.meta.changes) return reply({},409);
    } else {
      let different = 0;
      const expected = account?.verifier ?? "0".repeat(64);
      for(let i=0;i<64;i++) different |= expected.charCodeAt(i) ^ hash.charCodeAt(i);
      if (!account || different) return reply({},401);
    }
    const id = hex(crypto.getRandomValues(new Uint8Array(32)));
    await db.batch([
      query("DELETE FROM attempts WHERE expires < ?",now),
      query("DELETE FROM sessions WHERE expires < ? OR digest=?",now,token || ""),
      query("INSERT INTO sessions VALUES (?,?,?)",await digest(id),name,now+2592000000)
    ]);
    return reply(await query("SELECT name, progress, revision FROM learners WHERE name=?",name).first(),200,id);
  }
  const user = token && await query("SELECT l.name,l.progress,l.revision FROM sessions s JOIN learners l ON l.name=s.name WHERE digest=? AND expires>?",token,now).first();
  if (read) return reply(user || {});
  if (!user || body.name !== user.name) return reply({},401);
  if (action !== "save" || !Number.isInteger(body.revision) || !body.progress ||
      typeof body.progress !== "object" || Array.isArray(body.progress) ||
      Object.entries(body.progress).some(([k,v]) => !/^learnify-[a-zA-Z0-9-]{1,50}$/.test(k) || typeof v !== "string")) return reply({},400);
  const data = JSON.stringify(body.progress);
  if (bytes(data).length > 1400000) return reply({},413);
  const saved = await query("UPDATE learners SET progress=?, revision=revision+1 WHERE name=? AND revision=? RETURNING revision",data,user.name,body.revision).first();
  return saved ? reply(saved) : reply({},409);
}

export default {
  async fetch(req,env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    try { return await handle(req,env.DB,url); }
    catch (err) { console.error(err.message); return reply({},503); }
  }
};

