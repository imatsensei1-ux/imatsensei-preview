// Shared by the student app and the admin page: login, requests and small helpers.
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const URL_ = LOCAL ? location.origin : 'https://qslsmkwjtwvjjaeclahy.supabase.co';
const KEY = 'sb_publishable_OVo46Bfj1_WYxkGcQz0ALA_-WpL5PIC';
const mem = {};
export const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('mb-' + k)); } catch { return mem[k] ?? null; } },
  set(k, v) { mem[k] = v; try { v == null ? localStorage.removeItem('mb-' + k) : localStorage.setItem('mb-' + k, JSON.stringify(v)); } catch {} }
};
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
export const num = n => Number(n ?? 0).toLocaleString('en-GB');
export const plural = (n, w) => `${num(n)} ${w}${n === 1 ? '' : 's'}`;
export const day = (d, o = { day: 'numeric', month: 'short' }) => new Date(d).toLocaleDateString('en-GB', o);
const utc = () => Date.parse(new Date().toISOString().slice(0, 10));
export const inDays = d => Math.round((Date.parse(String(d).slice(0, 10)) - utc()) / 864e5);
export const ago = d => { if (String(d).length === 10) { const n = -inDays(d); return n < 1 ? 'today' : n < 2 ? 'yesterday' : n < 30 ? n + ' days ago' : day(d); } const x = (Date.now() - new Date(d)) / 864e5; return x < 1 / 24 ? 'just now' : x < 1 ? Math.floor(x * 24) + ' h ago' : x < 2 ? 'yesterday' : x < 30 ? Math.floor(x) + ' days ago' : day(d); };
export const clock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
export const mins = ms => { const m = Math.round(ms / 6e4); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };

let S = store.get('session'), refreshing = null;
const keep = r => { S = { at: r.access_token, rt: r.refresh_token, exp: Date.now() + (r.expires_in - 60) * 1e3, user: r.user }; store.set('session', S); return S; };
async function call(path, body, method = 'POST', token = S?.at) {
  let r;
  try {
    r = await fetch(URL_ + path, { method, headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch { throw Object.assign(new Error('offline'), { code: 'offline' }); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.message || j.msg || j.error_description || 'error'), { code: j.message || j.error_code || j.msg || 'error', status: r.status });
  return j;
}
async function fresh() {
  if (!S) throw Object.assign(new Error('signed_out'), { code: 'signed_out' });
  if (Date.now() < S.exp) return;
  refreshing ||= call('/auth/v1/token?grant_type=refresh_token', { refresh_token: S.rt }, 'POST', null).then(keep).catch(e => { if (e.code !== 'offline') { S = null; store.set('session', null); e.code = 'signed_out'; } throw e; }).finally(() => refreshing = null);
  await refreshing;
}
export const auth = {
  get user() { return S?.user; },
  async signIn(email, password) { return keep(await call('/auth/v1/token?grant_type=password', { email, password }, 'POST', null)); },
  async signOut() { try { await call('/auth/v1/logout', {}); } catch {} S = null; store.set('session', null); },
  forgot: email => call('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email }, 'POST', null),
  async password(password) { await fresh(); return call('/auth/v1/user', { password }, 'PUT'); },
  // a "reset password" email brings the student back here with a token in the address
  recovery() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get('type') !== 'recovery' || !h.get('access_token')) return false;
    keep({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: +h.get('expires_in') || 3600 });
    history.replaceState(null, '', location.pathname); return true;
  },
  level() { try { return JSON.parse(atob(S.at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).aal; } catch { return S?.aal; } },
  async factors() { await fresh(); return (await call('/auth/v1/user', undefined, 'GET')).factors || []; },
  async enrol() { await fresh(); return call('/auth/v1/factors', { friendly_name: 'IMAT Sensei admin ' + Date.now().toString(36), factor_type: 'totp' }); },
  async verify(id, code) { await fresh(); const c = await call(`/auth/v1/factors/${id}/challenge`, {}); keep(await call(`/auth/v1/factors/${id}/verify`, { challenge_id: c.id, code })); S.aal = 'aal2'; store.set('session', S); }
};
export const device = () => { let d = store.get('device'); if (!d) { d = (crypto.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36)); store.set('device', d); } return d; };
export const label = () => { const u = navigator.userAgent, o = /iPhone|iPad/.exec(u)?.[0] || (/Android/.test(u) ? 'Android phone' : /Windows/.test(u) ? 'Windows computer' : /Mac/.test(u) ? 'Mac' : 'Computer'); return `${o}, ${/Edg/.test(u) ? 'Edge' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Firefox/.test(u) ? 'Firefox' : 'Safari'}`; };
export const mb = async (a, p = {}) => { await fresh(); return call('/rest/v1/rpc/mb', { a, d: device(), p }); };
export const admin = async (a, p = {}) => { await fresh(); return call('/rest/v1/rpc/mb_admin', { a, p }); };

export const figure = q => q.f ? `<img class="fig" alt="${esc(q.fa || 'Diagram for this question')}" src="data:image/svg+xml,${encodeURIComponent(q.f)}">` : '';
export const say = (t, bad) => { let e = $('#say'); if (!e) { document.body.insertAdjacentHTML('beforeend', '<div id="say" role="status"></div>'); e = $('#say'); } e.textContent = t; e.className = bad ? 'on bad' : 'on'; clearTimeout(say.t); say.t = setTimeout(() => e.className = '', 3600); };
export function sheet(html, cls = '') {
  const d = document.createElement('dialog'); d.className = cls; d.innerHTML = html; document.body.append(d);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.showModal(); return d;
}
export const theme = v => { if (v !== undefined) store.set('theme', v); const t = store.get('theme'); t ? document.documentElement.dataset.theme = t : delete document.documentElement.dataset.theme; return t; };
theme();
// small line/bar charts drawn as SVG
export function line(pts, { max, min = 0, h = 190, marks = [], unit = '' }) {
  const w = 640, l = 34, b = 26, t = 12, x = i => l + (w - l - 14) * (pts.length > 1 ? i / (pts.length - 1) : .5), y = v => t + (h - t - b) * (1 - (v - min) / (max - min));
  const g = [min, min + (max - min) / 2, max].map(v => `<line x1="${l}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${l - 7}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');
  const m = marks.map(([v, n]) => `<line x1="${l}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" class="mark"/><text x="${w - 8}" y="${y(v) - 6}" text-anchor="end" class="mk">${esc(n)}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(pts.map(p => p.n + ' ' + p.v + unit).join(', '))}">${g}${m}<polyline points="${pts.map((p, i) => x(i) + ',' + y(p.v)).join(' ')}"/>${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.v)}" r="5"/><text x="${x(i)}" y="${y(p.v) - 11}" text-anchor="middle" class="val">${p.v}</text><text x="${x(i)}" y="${h - 6}" text-anchor="middle">${esc(p.n)}</text>`).join('')}</svg>`;
}
/* days without practice still get a place on the chart */
export const fill = (rows, n) => { const m = Object.fromEntries((rows || []).map(r => [r.d, r])); return Array.from({ length: n }, (_, i) => { const d = new Date(utc() - (n - 1 - i) * 864e5).toISOString().slice(0, 10); return m[d] || { d, n: 0, ok: 0 }; }); };
export const bars = (rows, k = 'n') => { const m = Math.max(1, ...rows.map(r => r[k])); return `<div class="bars" role="img" aria-label="${esc(rows.map(r => day(r.d) + ': ' + r[k]).join(', '))}">${rows.map(r => `<i title="${esc(day(r.d))}: ${num(r[k])}" style="height:${r[k] ? Math.max(6, 100 * r[k] / m) : 2}%"${r[k] ? '' : ' class="z"'}></i>`).join('')}</div>`; };
