// Faux serveur Supabase pour les tests : sert l'application construite (dist/) et répond aux appels
// /auth/v1 et /rest/v1 en exécutant de vraies requêtes SQL (avec les règles d'accès) sur un PostgreSQL local.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const USERS = {}; // email -> { id, password }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (sub, email) => b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub, email, role: 'authenticated', aud: 'authenticated', exp: Math.floor(Date.now() / 1000) + 86400 }) + '.sig';
const subOf = req => { const a = req.headers.authorization || ''; const tk = a.replace(/^Bearer /, '').split('.')[1]; try { return JSON.parse(Buffer.from(tk, 'base64url').toString()).sub } catch (e) { return null } };
const ident = s => { if (!/^[a-z_][a-z0-9_]*$/.test(s)) throw new Error('bad ident ' + s); return s };

export function makeSql(pgArgs) {
  return function sql(uid, query) {
    const pre = uid ? `set role authenticated; set test.uid = '${uid.replace(/[^0-9a-f-]/g, '')}';` : 'set role anon;';
    try {
      const out = execFileSync('psql', [...pgArgs, '-At', '-q', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose', '-c', pre + query], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
      return { data: JSON.parse(out.trim() || 'null') };
    } catch (e) {
      const msg = String(e.stderr || e.message); const m = msg.match(/ERROR:\s+([0-9A-Z]{5}):\s*(.*)/);
      return { error: { code: m ? m[1] : 'XX000', message: m ? m[2] : msg } };
    }
  };
}

export function startServer({ port, dist, pgArgs, log = [] }) {
  const sql = makeSql(pgArgs);
  const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'content-type': type }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
  const srv = http.createServer((req, res) => {
    let body = ''; req.on('data', d => body += d); req.on('end', () => {
      const u = new URL(req.url, 'http://x'); const p = u.pathname;
      log.push(req.method + ' ' + p + u.search);
      try {
        // ---------- auth ----------
        if (p === '/auth/v1/token') {
          const b = JSON.parse(body || '{}'), us = USERS[b.email];
          if (!us || us.password !== b.password) return send(res, 400, { error: 'invalid_grant', error_description: 'Invalid login credentials', code: 'invalid_credentials', msg: 'Invalid login credentials' });
          const user = { id: us.id, aud: 'authenticated', role: 'authenticated', email: b.email, app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() };
          return send(res, 200, { access_token: jwt(us.id, b.email), token_type: 'bearer', expires_in: 86400, expires_at: Math.floor(Date.now() / 1000) + 86400, refresh_token: 'r-' + us.id, user });
        }
        if (p === '/auth/v1/user') { const s = subOf(req); return s ? send(res, 200, { id: s, aud: 'authenticated', role: 'authenticated', email: '' }) : send(res, 401, {}); }
        if (p === '/auth/v1/logout') { res.writeHead(204); return res.end(); }
        // ---------- rest ----------
        if (p.startsWith('/rest/v1/')) {
          const uid = subOf(req), rest = p.slice(9), single = /vnd\.pgrst\.object/.test(req.headers.accept || '');
          const reply = r => {
            if (r.error) return send(res, r.error.code === '42501' ? 403 : r.error.code === '23505' ? 409 : 400, { code: r.error.code, message: r.error.message, details: null, hint: null });
            let d = r.data; if (single) d = Array.isArray(d) ? d[0] : d; return send(res, 200, d == null ? (single ? null : []) : d);
          };
          if (rest.startsWith('rpc/')) {
            const a = JSON.parse(body || '{}'), args = Object.entries(a).map(([k, v]) => `${ident(k)} => ${v == null ? 'null' : "'" + String(v).replace(/'/g, "''") + "'"}`).join(',');
            const r = sql(uid, `select coalesce(json_agg(t),'[]') from ${ident(rest.slice(4))}(${args}) t`);
            if (!r.error && Array.isArray(r.data) && r.data.length === 1 && (r.data[0] === null || typeof r.data[0] !== 'object')) r.data = r.data[0]; // fonction scalaire
            if (!r.error && !Array.isArray(r.data)) return send(res, 200, JSON.stringify(r.data));
            return reply(r);
          }
          const table = ident(rest), cols = (u.searchParams.get('select') || '*').split(',').map(c => c === '*' ? c : ident(c)).join(',');
          const where = []; for (const [k, v] of u.searchParams) {
            if (['select', 'order', 'limit', 'offset', 'columns', 'on_conflict'].includes(k)) continue;
            const [op, ...val] = v.split('.'); const vv = val.join('.');
            if (op === 'is' && vv === 'null') where.push(`${ident(k)} is null`);
            else if (op === 'eq') where.push(`${ident(k)} = '${vv.replace(/'/g, "''")}'`);
          }
          const W = where.length ? ' where ' + where.join(' and ') : '';
          if (req.method === 'GET') {
            const ord = (u.searchParams.get('order') || '').split(',').filter(Boolean).map(o => { const [c, d] = o.split('.'); return ident(c) + (d === 'desc' ? ' desc' : '') }).join(',');
            const lim = u.searchParams.get('limit'), off = u.searchParams.get('offset');
            return reply(sql(uid, `select coalesce(json_agg(t),'[]') from (select ${cols} from ${table}${W}${ord ? ' order by ' + ord : ''}${lim ? ' limit ' + (+lim) : ''}${off ? ' offset ' + (+off) : ''}) t`));
          }
          const obj = JSON.parse(body || '{}'), rows = Array.isArray(obj) ? obj : [obj], keys = Object.keys(rows[0]).map(ident).join(',');
          const J = '$J$' + JSON.stringify(rows) + '$J$';
          const ret = /return=representation/.test(req.headers.prefer || '') ? cols : null;
          if (req.method === 'POST') {
            const q = `with r as (insert into ${table} (${keys}) select ${keys} from json_populate_recordset(null::${table}, ${J}::json) returning ${ret || 'id'}) select coalesce(json_agg(r),'[]') from r`;
            const r = sql(uid, q); if (r.error) return reply(r); if (!ret) { res.writeHead(201); return res.end(); } return reply(r);
          }
          if (req.method === 'PATCH') {
            const q = `with r as (update ${table} set (${keys}) = (select ${keys} from json_populate_record(null::${table}, (${J}::json)->0))${W} returning ${ret || 'id'}) select coalesce(json_agg(r),'[]') from r`;
            const r = sql(uid, q); if (r.error) return reply(r); if (!ret) { res.writeHead(204); return res.end(); } return reply(r);
          }
          return send(res, 405, {});
        }
        // ---------- application ----------
        let f = path.join(dist, decodeURIComponent(p === '/' ? '/index.html' : p));
        if (!f.startsWith(dist) || !fs.existsSync(f)) f = path.join(dist, 'index.html');
        const ext = path.extname(f), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
        return send(res, 200, fs.readFileSync(f), types[ext] || 'application/octet-stream');
      } catch (e) { return send(res, 500, { message: String(e.message) }); }
    });
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r({ srv, sql })));
}
