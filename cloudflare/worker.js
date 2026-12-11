// Cloudflare Worker + D1 — monitorim Online/Offline për licensat
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });

const isAdmin = (req, env) => !!env.ADMIN_TOKEN && req.headers.get('Authorization') === 'Bearer ' + env.ADMIN_TOKEN;

async function handle(req, env) {
    const u = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    // Aplikacioni i klientit dërgon sinjal: POST /ping  {"h":"<hash 32 karaktere>"}
    if (u.pathname === '/ping' && req.method === 'POST') {
      let h; try { h = JSON.parse(await req.text()).h; } catch {}
      if (typeof h !== 'string' || !/^[0-9a-f]{32}$/.test(h)) return json({ error: 'bad request' }, 400);
      await env.DB.prepare('INSERT INTO seen(h,ts) VALUES(?,?) ON CONFLICT(h) DO UPDATE SET ts=excluded.ts').bind(h, Date.now()).run();
      return json({ ok: true });
    }

    // License Server-i lexon statusin: GET /status  (kërkon ADMIN_TOKEN)
    if (u.pathname === '/status' && req.method === 'GET') {
      if (!isAdmin(req, env)) return json({ error: 'unauthorized' }, 401);
      const { results } = await env.DB.prepare('SELECT h, ts FROM seen').all();
      return json(Object.fromEntries(results.map(r => [r.h, r.ts])));
    }

    // Kopja e koduar e licensave (License Server): GET /state  |  PUT /state  {data, since}
    if (u.pathname === '/state') {
      if (!isAdmin(req, env)) return json({ error: 'unauthorized' }, 401);
      if (req.method === 'GET') {
        const id = u.searchParams.get('v') === 'prev' ? 'prev' : 'main';
        const r = await env.DB.prepare('SELECT data, ts FROM store WHERE id=?').bind(id).first();
        return json(r ? { data: r.data, ts: r.ts } : { data: null, ts: 0 });
      }
      if (req.method === 'PUT') {
        let b; try { b = JSON.parse(await req.text()); } catch {}
        if (!b || typeof b.data !== 'string' || b.data.length > 1500000) return json({ error: 'bad request' }, 400);
        const cur = await env.DB.prepare("SELECT ts FROM store WHERE id='main'").first();
        if (cur && Number(b.since) !== cur.ts) return json({ error: 'conflict', ts: cur.ts }, 409);   // mbron nga mbishkrimi aksidental
        const ts = Date.now();
        await env.DB.batch([
          env.DB.prepare("INSERT OR REPLACE INTO store(id,data,ts) SELECT 'prev', data, ts FROM store WHERE id='main'"),   // mban versionin e mëparshëm
          env.DB.prepare("INSERT OR REPLACE INTO store(id,data,ts) VALUES('main',?,?)").bind(b.data, ts)
        ]);
        return json({ ok: true, ts });
      }
    }
    return json({ error: 'not found' }, 404);
}

// Çdo gabim kthehet si JSON me CORS (që shfletuesi të shohë shkakun, jo vetëm "Failed to fetch")
export default {
  async fetch(req, env) {
    try { return await handle(req, env); }
    catch (e) { return json({ error: String((e && e.message) || e) }, 500); }
  }
};
