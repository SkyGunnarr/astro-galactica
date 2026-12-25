// Installing, playing offline and updating. This one file has two jobs:
//   1. The page loads it with <script src="sw.js"></script>. That part registers the worker and asks it to look for updates.
//   2. The browser runs it as the service worker. That part keeps a complete copy of the game on the phone.
//
// How an update works: files.json lists every file with a fingerprint of its contents. When the game is opened online, the worker
// reads that list first. If it changed, only the changed files are fetched and checked, and the page switches over once all of
// them are here. A page always gets all of its files from one version, so old and new files are never mixed.
'use strict';
if (typeof window !== 'undefined') {
  // ---------------------------------------------------------------- on the page
  if ('serviceWorker' in navigator) {
    const src = document.currentScript.src, sw = navigator.serviceWorker; let touched = false;
    for (const n of ['pointerdown', 'keydown']) window.addEventListener(n, () => { touched = true; }, { capture: true, passive: true });
    const ask = () => sw.ready.then(r => r.active && r.active.postMessage({ type: 'check' })).catch(() => { });
    sw.addEventListener('message', e => {
      if (!e.data || e.data.type !== 'update-ready') return; window.dispatchEvent(new CustomEvent('update-ready', { detail: e.data.v }));
      // Load the new version now if nothing would be lost. Otherwise it is used the next time the game opens.
      const safe = typeof window.$mayReload === 'function' ? window.$mayReload() : !touched; let tried = null; try { tried = sessionStorage.getItem('ag-update'); } catch (x) { }
      if (safe && tried !== e.data.v) { try { sessionStorage.setItem('ag-update', e.data.v); } catch (x) { } location.reload(); }
    });
    const start = () => sw.register(src, { updateViaCache: 'none' }).then(ask).catch(e => console.warn('No offline copy: ' + e));
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    // A home-screen game is often only brought back, not opened again, so look for an update then too.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { sw.getRegistration(src).then(r => r && r.update()).catch(() => { }); ask(); } });
  }
} else {
  // ---------------------------------------------------------------- the worker
  const FILES = 'ag-files-1', META = 'ag-meta-1', scope = self.registration.scope, LIST_WAIT = 3500, STAGE_WAIT = 9000;
  const url = p => new URL(p, scope).href, text = /\.(html|js|json|webmanifest|css|txt|svg)$/;
  const metaGet = async k => { const r = await (await caches.open(META)).match(url('$meta/' + k)); return r ? r.json() : null; };
  const metaSet = async (k, v) => { const c = await caches.open(META); return v === null ? c.delete(url('$meta/' + k)) : c.put(url('$meta/' + k), new Response(JSON.stringify(v))); };
  const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms, null))]);
  const tell = async m => { for (const c of await self.clients.matchAll({ includeUncontrolled: true })) c.postMessage(m); };

  const getList = async () => { const r = await fetch(url('files.json'), { cache: 'no-store' }); if (!r.ok) throw new Error('files.json ' + r.status); const m = await r.json(); if (!m.v || !m.files) throw new Error('bad files.json'); return m; };
  async function mark(path, bytes) {
    let b = new Uint8Array(bytes); if (text.test(path)) b = b.filter(x => x !== 13);
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', b)), x => x.toString(16).padStart(2, '0')).join('').slice(0, 20);
  }
  const key = h => url('$file/' + h);
  // Fetches one file and keeps it. If its contents do not fit the fingerprint it is not kept, and what came instead is returned.
  async function bring(path, hash, store) {
    let got = '';
    for (const [q, cache] of [['', 'no-cache'], ['?h=' + hash, 'reload']]) {
      const r = await fetch(url(path) + q, { cache }); if (!r.ok) throw new Error(path + ' ' + r.status); const b = await r.arrayBuffer(); got = await mark(path, b);
      if (got === hash || await settled(path, hash, got)) { await store.put(key(hash), new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream' } })); return ''; }
    }
    return got;
  }
  // Normally a file that does not fit means that the site is changing at this moment, so the old version stays in use. But some hosts
  // add their own lines to files. If the same misfit is still there after ten minutes, it is the host, and the file is accepted.
  async function settled(path, hash, got) {
    const k = 'odd/' + hash, was = await metaGet(k), now = Date.now(); if (was && was.got === got) return now - was.t > 600000;
    await metaSet(k, { got, t: now, path }); return false;
  }
  // Fetches everything that is missing for this list. It throws unless the whole set is here and belongs together.
  let staging = null, stagingV = '';
  function stage(m) {
    if (staging && stagingV === m.v) return staging; stagingV = m.v;
    return staging = (async () => {
      const store = await caches.open(FILES), todo = []; for (const p in m.files) if (!await store.match(key(m.files[p]))) todo.push(p);
      let odd = 0, next = 0; const lane = async () => { while (next < todo.length) { const p = todo[next++]; if (await bring(p, m.files[p], store)) odd++; } };
      await Promise.all([lane(), lane(), lane(), lane()]); if (odd) throw new Error('the site is being updated');
      await metaSet('list/' + m.v, m); return m;
    })().finally(() => { staging = null; });
  }
  async function adopt(m) { await metaSet('current', m); await metaSet('next', null); }
  // Looks for a new version while the game is open. A finished one waits for the next start.
  async function check() {
    const m = await getList(), cur = await metaGet('current'); if (cur && cur.v === m.v) { await metaSet('next', null); return; }
    await stage(m); if (!cur) { await adopt(m); return; }
    await metaSet('next', m); await tell({ type: 'update-ready', v: m.v });
  }
  async function pin(id, v) {
    const pins = await metaGet('pins') || {}, now = Date.now(); for (const k in pins) if (now - pins[k].t > 60000 && !await self.clients.get(k)) delete pins[k];
    if (id) pins[id] = { v, t: now }; await metaSet('pins', pins); return pins;
  }
  async function tidy(pins) {
    const cur = await metaGet('current'), next = await metaGet('next'), live = new Set([cur && cur.v, next && next.v, stagingV, ...Object.values(pins).map(p => p.v)]), keep = new Set(), meta = await caches.open(META);
    if (staging) return;
    for (const r of await meta.keys()) { const i = r.url.indexOf('$meta/list/'); if (i < 0) continue; if (!live.has(r.url.slice(i + 11))) { await meta.delete(r); continue; } for (const h of Object.values((await (await meta.match(r)).json()).files)) keep.add(key(h)); }
    const store = await caches.open(FILES); for (const r of await store.keys()) if (!keep.has(r.url)) await store.delete(r);
  }
  async function fromVersion(m, path) {
    const h = m.files[path]; if (!h) return null; const store = await caches.open(FILES); let r = await store.match(key(h)); if (r) return r;
    if (await bring(path, h, store)) { return new Response('This file belongs to a newer version. Open the game again.', { status: 504 }); }     // the phone lost this file and the site has moved on
    return store.match(key(h));
  }
  async function openPage(e, path) {
    let cur = await metaGet('current'); if (!cur) return fetch(e.request);
    const next = await metaGet('next'); if (next) { await adopt(next); cur = next; }
    if (!(path in cur.files)) return fetch(e.request);
    const m = await within(getList().catch(() => null), LIST_WAIT);
    if (m && m.v !== cur.v) {
      const job = stage(m), done = await within(job.catch(() => null), STAGE_WAIT);
      if (done) { await adopt(m); cur = m; } else e.waitUntil(job.then(async () => { await metaSet('next', m); await tell({ type: 'update-ready', v: m.v }); }).catch(() => { }));
    }
    e.waitUntil(pin(e.resultingClientId, cur.v).then(tidy).catch(() => { }));
    return await fromVersion(cur, path) || fetch(e.request);
  }
  async function openFile(e, path) {
    let m = await metaGet('current'); if (!m) return fetch(e.request);
    const p = (await metaGet('pins') || {})[e.clientId]; if (p && p.v !== m.v) m = await metaGet('list/' + p.v) || m;
    return await fromVersion(m, path) || fetch(e.request);
  }
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
  self.addEventListener('message', e => { if (e.data && e.data.type === 'check') e.waitUntil(check().catch(() => { })); });
  self.addEventListener('fetch', e => {
    const u = e.request.url.split(/[?#]/)[0]; if (e.request.method !== 'GET' || !u.startsWith(scope)) return;
    const path = decodeURI(u.slice(scope.length)) || 'index.html'; if (path === 'files.json') return;
    e.respondWith(e.request.mode === 'navigate' ? openPage(e, path) : openFile(e, path));
  });
}
