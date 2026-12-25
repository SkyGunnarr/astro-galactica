// The phone side of the game, written by hand. game.js is made from the C# source by Convert.cs and holds the game itself;
// this file supplies what Windows did there: number and text helpers, saved files, graphics (WebGL 2), touch controls and the main loop.
'use strict';

// ---------------------------------------------------------------- helpers used by the converted code
function $arr(n, make) { const a = new Array(n); for (let i = 0; i < n; i++) a[i] = make(); return a; }
function $s(v) { return v === null || v === undefined ? '' : String(v); }
function $ds(v) { return Number.isFinite(v) ? String(v) : Number.isNaN(v) ? 'NaN' : v > 0 ? 'Infinity' : '-Infinity'; }
function $fs(v) { return Number.isFinite(v) ? String(Number(v.toPrecision(7))) : $ds(v); }
function $round(v, digits) { const k = 10 ** (digits || 0), x = v * k, f = Math.floor(x), d = x - f; return (d < .5 ? f : d > .5 ? f + 1 : f % 2 === 0 ? f : f + 1) / k; }
function $fmt(v, f) {
  if (!f || f === 'R' || f === 'G') return $ds(v); if (!Number.isFinite(v)) return $ds(v);
  let m = /^([NFD])(\d*)$/i.exec(f), sign = v < 0 ? '-' : '', a = Math.abs(v);
  if (m) {
    const kind = m[1].toUpperCase(); if (kind === 'D') return sign + String(Math.trunc(a)).padStart(Number(m[2] || 0), '0');
    let t = a.toFixed(m[2] === '' ? 2 : Number(m[2])); if (kind === 'N') { const p = t.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ','); t = p.join('.'); } return (Number(t.replace(/,/g, '')) === 0 ? '' : sign) + t;
  }
  m = /^([^0#]*)([0#,]*)(?:\.([0#]*))?([^0#]*)$/.exec(f); if (!m) return $ds(v);
  const must = (m[3] || '').replace(/#/g, '').length, most = (m[3] || '').length; let t = a.toFixed(most); while (most > must && t.includes('.') && t.endsWith('0') && t.length - t.indexOf('.') - 1 > must) t = t.slice(0, -1); if (t.endsWith('.')) t = t.slice(0, -1);
  const p = t.split('.'); p[0] = p[0].padStart(m[2].replace(/[#,]/g, '').length, '0'); if (m[2].includes(',')) p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ','); return (Number(t) === 0 ? '' : sign) + m[1] + p.join('.') + m[4];
}
function $format(f, args) { return f.replace(/\{(\d+)(?::([^}]*))?\}/g, (m, i, how) => how ? $fmt(args[i], how) : $s(args[i])); }
function $join(a, sep) { return Array.from(a).join(sep); }
function $split(s, by, skipEmpty) {
  const seps = Array.from(by, c => typeof c === 'number' ? String.fromCharCode(c) : c), out = []; let word = '';
  for (let i = 0; i < s.length;) { const hit = seps.find(q => q.length > 0 && s.startsWith(q, i)); if (hit) { out.push(word); word = ''; i += hit.length; } else word += s[i++]; } out.push(word); return skipEmpty ? out.filter(q => q !== '') : out;
}
function $chars(s) { const a = new Uint16Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function $str(c, n) { return typeof c === 'number' ? String.fromCharCode(c).repeat(n) : String.fromCharCode(...c); }
function $addAll(a, b) { for (let i = 0, n = b.length; i < n; i++) a.push(b[i]); }
function $removeAll(a, test) { let k = 0; const n = a.length; for (let i = 0; i < n; i++) { const x = a[i]; if (!test(x)) a[k++] = x; } a.length = k; return n - k; }
function $remove(a, x) { const i = a.indexOf(x); if (i < 0) return false; a.splice(i, 1); return true; }
function $tryGet(map, key, out) { if (map.has(key)) { out.v = map.get(key); return true; } out.v = null; return false; }
function $put(map, key, v) { map.set(key, v); return v; }
function $copy(a, i, b, j, n) {
  if (a.copyWithin && a === b && ArrayBuffer.isView(a)) a.copyWithin(j, i, i + n); else if (a === b && j > i) for (let k = n - 1; k >= 0; k--) b[j + k] = a[i + k]; else for (let k = 0; k < n; k++) b[j + k] = a[i + k];
}
function $clear(a, i, n) { const none = ArrayBuffer.isView(a) ? 0 : typeof a[i] === 'boolean' ? false : null; a.fill(none, i, i + n); }
function $num(s) { const v = Number(String(s).trim()); if (String(s).trim() === '' || Number.isNaN(v)) throw new Error('Not a number: ' + s); return v; }
function $tryNum(s, out) { const t = String(s).trim().replace(/,/g, ''), v = Number(t); if (t === '' || Number.isNaN(v)) { out.v = 0; return false; } out.v = v; return true; }
function $cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
function $now() { return performance.now(); }

// The same number sequence as System.Random, so a mission plays out from its seed as it does on the PC.
class $Random {
  constructor(seed) {
    if (seed === undefined) seed = Math.floor(Math.random() * 2147483647); seed |= 0; const a = this.a = new Int32Array(56); let mj = (161803398 - (seed === -2147483648 ? 2147483647 : Math.abs(seed))) | 0, mk = 1; a[55] = mj;
    for (let i = 1; i < 55; i++) { const k = 21 * i % 55; a[k] = mk; mk = (mj - mk) | 0; if (mk < 0) mk = (mk + 2147483647) | 0; mj = a[k]; }
    for (let r = 1; r < 5; r++) for (let i = 1; i < 56; i++) { a[i] = (a[i] - a[1 + (i + 30) % 55]) | 0; if (a[i] < 0) a[i] = (a[i] + 2147483647) | 0; }
    this.i = 0; this.j = 21;
  }
  Raw() { if (++this.i >= 56) this.i = 1; if (++this.j >= 56) this.j = 1; let v = (this.a[this.i] - this.a[this.j]) | 0; if (v === 2147483647) v--; if (v < 0) v = (v + 2147483647) | 0; return this.a[this.i] = v; }
  NextDouble() { return this.Raw() * (1 / 2147483647); }
  Next(a, b) { return a === undefined ? this.Raw() : b === undefined ? Math.trunc(this.NextDouble() * a) : Math.trunc(this.NextDouble() * (b - a)) + a; }
}
class $StringBuilder {
  constructor(s) { this.s = $s(s); } get length() { return this.s.length; }
  Append(v) { this.s += $s(v); return this; } AppendLine(v) { this.s += $s(v) + '\r\n'; return this; } Clear() { this.s = ''; return this; } ToString() { return this.s; }
}
class $Stopwatch {
  constructor() { this.t = 0; this.at = -1; } static StartNew() { const w = new $Stopwatch(); w.Start(); return w; }
  Start() { if (this.at < 0) this.at = performance.now(); } Stop() { this.t = this.ElapsedMilliseconds; this.at = -1; } Reset() { this.t = 0; this.at = -1; } Restart() { this.t = 0; this.at = performance.now(); }
  get ElapsedMilliseconds() { return this.t + (this.at < 0 ? 0 : performance.now() - this.at); } get Elapsed() { const t = this.ElapsedMilliseconds; return { TotalSeconds: t / 1000, TotalMilliseconds: t }; }
}
// Saved files live in the phone's storage for this page. If that is switched off, they last until the page is closed.
const $File = {
  mem: new Map(), key(p) { return 'astro/' + p; },
  read(p) { try { const v = localStorage.getItem(this.key(p)); if (v !== null) return v; } catch (e) { } return this.mem.has(p) ? this.mem.get(p) : null; },
  Exists(p) { return this.read(p) !== null; }, ReadAllText(p) { const v = this.read(p); if (v === null) throw new Error('No file ' + p); return v; }, ReadAllLines(p) { const v = this.ReadAllText(p).split(/\r\n|\n|\r/); if (v[v.length - 1] === '') v.pop(); return v; },
  WriteAllText(p, s) { this.mem.set(p, s); try { localStorage.setItem(this.key(p), s); } catch (e) { } }, Delete(p) { this.mem.delete(p); try { localStorage.removeItem(this.key(p)); } catch (e) { } },
  Move(a, b) { if (this.Exists(b)) throw new Error('Exists: ' + b); this.WriteAllText(b, this.ReadAllText(a)); this.Delete(a); }, Copy(a, b) { this.WriteAllText(b, this.ReadAllText(a)); }
};
const $Path = { Combine(...p) { return p.filter(q => q).join('/'); } };
const $AppDomain = { BaseDirectory: '' };
class $Rect {
  constructor(x, y, w, h) { this.X = x || 0; this.Y = y || 0; this.Width = w || 0; this.Height = h || 0; }
  get Left() { return this.X; } get Top() { return this.Y; } get Right() { return this.X + this.Width; } get Bottom() { return this.Y + this.Height; }
}

// ---------------------------------------------------------------- stand-ins for the Windows parts
class Art { static Tex = 2; static Uv = []; }
class Win {
  constructor() { this.down = new Array(256).fill(false); this.hit = new Array(256).fill(false); this.mx = this.my = 0; this.lmb = this.lhit = this.rhit = this.moved = this.lost = this.closing = false; }
  Close() { } EndFrame() { this.hit.fill(false); this.lhit = this.rhit = this.moved = this.lost = false; }
}
class Pad { static On = false; static lx = 0; static ly = 0; static rx = 0; static ry = 0; static rt = false; static Poll() { } static Hit() { return false; } static Down() { return false; } }
// audio.js brings the real ones; without it the game is simply silent
if (typeof Narrator === 'undefined') globalThis.Narrator = class { static Busy = false; static Begin() { } static Ready() { return false; } static Sound() { return null; } static Length() { return 0; } static CharsAt() { return 0; } static Clip(m, after) { return Game.Story.length + m * 2 + (after ? 1 : 0); } };
for (const k of ['Init', 'Play', 'Hush', 'Stop']) if (typeof Audio[k] !== 'function') Audio[k] = () => { };
if (typeof Audio.Say !== 'function') Audio.Say = () => false;
for (const [k, v] of [['SayTime', -1], ['SayLevel', 0], ['OutPeak', 0]]) if (!(k in Audio)) Audio[k] = v;

// ---------------------------------------------------------------- the phone
(() => {
const S = { Title: 0, Play: 1, Pause: 2, Over: 3, Pick: 4, Story: 5, Hangar: 6, Map: 7, Brief: 8, Clear: 9, End: 10, Skills: 11 };     // the order in App.S
const FW = 900, FH = 1200, LIGHTS = 12, SMALLEST = 24, ESC = 27;
const Phone = {
  // picture quality: width of the drawn scene for the 900 units of the field, share of that used for the background, and the most screen dots per point
  steps: [[860, .7, 3], [740, .62, 2.5], [620, .55, 2], [520, .5, 2]], step: 0, dirty: true, css: { w: 0, h: 0 }, safe: { t: 0, r: 0, b: 0, l: 0 }, px: 1, app: null, data: null, gl: null, lost: false,
  stats: { frames: 0, js: 0, worst: 0, gap: 0, flushes: 0, verts: 0, quality: 0 }
};

// ---- graphics ----
const X = { progs: [null], tex: {}, warm: [], up: 0 };
function toES(src, vertex) {
  src = src.replace(/texture2D/g, 'texture'); const head = '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n';
  if (vertex) return head + 'layout(location=0) in vec2 aV; layout(location=1) in vec2 aT; layout(location=2) in vec4 aC;\n' + src.replace(/\bvarying\b/g, 'out').replace(/\bgl_Vertex\b/g, 'vec4(aV,0.,1.)').replace(/\bgl_MultiTexCoord0\b/g, 'vec4(aT,0.,1.)').replace(/\bgl_Color\b/g, 'aC');
  return head + 'out vec4 oColor_;\n' + src.replace(/\bvarying\b/g, 'in').replace(/\bgl_FragColor\b/g, 'oColor_');
}
// Programs are only compiled when they are first needed, or a little ahead of time on browsers that can do it on the side.
R.Program = function (vs, fs) { X.progs.push({ vs, fs, p: null, ok: false, loc: new Map() }); return X.progs.length - 1; };
function start(q) {
  if (q.p) return; const gl = Phone.gl, make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  q.a = make(gl.VERTEX_SHADER, toES(q.vs, true)); q.b = make(gl.FRAGMENT_SHADER, toES(q.fs, false)); q.p = gl.createProgram(); gl.attachShader(q.p, q.a); gl.attachShader(q.p, q.b); gl.linkProgram(q.p); q.loc.clear(); q.at = performance.now();
}
function done(q) { return q.ok || (X.par && q.p && Phone.gl.getProgramParameter(q.p, X.par.COMPLETION_STATUS_KHR)); }
function use(id) {
  const gl = Phone.gl, q = X.progs[id]; start(q);
  if (!q.ok) { if (!gl.getProgramParameter(q.p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('Shader ' + id + ': ' + (gl.getShaderInfoLog(q.a) || '') + (gl.getShaderInfoLog(q.b) || '') + (gl.getProgramInfoLog(q.p) || '')); q.ok = true; gl.deleteShader(q.a); gl.deleteShader(q.b); }
  if (X.cur !== q) { gl.useProgram(q.p); X.cur = q; } return q;
}
function loc(name) { const q = X.cur; let l = q.loc.get(name); if (l === undefined) { l = Phone.gl.getUniformLocation(q.p, name); q.loc.set(name, l); } return l; }
function surface(w, h, old, bytes) {
  const gl = Phone.gl; if (old && old.w === w && old.h === h) return old; if (old) { gl.deleteTexture(old.t); gl.deleteFramebuffer(old.f); }
  const o = { w, h, t: gl.createTexture(), f: gl.createFramebuffer() }; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.t);
  if (bytes) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
  smooth(gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, o.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, o.t, 0);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) throw new Error('This phone cannot draw the picture (' + w + ' by ' + h + ').'); return o;
}
function smooth(min) { const gl = Phone.gl, T = gl.TEXTURE_2D; gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, min); gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
function into(o) { const gl = Phone.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, o ? o.f : null); gl.viewport(0, 0, o ? o.w : R.W, o ? o.h : R.H); }
function bind(t, unit) { const gl = Phone.gl; gl.activeTexture(gl.TEXTURE0 + (unit || 0)); gl.bindTexture(gl.TEXTURE_2D, t); if (unit) gl.activeTexture(gl.TEXTURE0); }
function full() { const gl = Phone.gl; gl.bindVertexArray(X.vaoFull); gl.drawArrays(gl.TRIANGLES, 0, 3); }
function common() { const gl = Phone.gl; gl.uniform4f(loc('m'), R.W / R.scale, R.H / R.scale, R.ox / R.scale, R.oy / R.scale); gl.uniform1f(loc('time'), R.Time % 3600); }
function sky() { const gl = Phone.gl, a = R.skyA, b = R.skyB; gl.uniform1f(loc('scroll'), R.skyScroll); gl.uniform4f(loc('ta'), a.r, a.g, a.b, 1); gl.uniform4f(loc('tb'), b.r, b.g, b.b, 1); gl.uniform4fv(loc('pl'), R.planet); }

async function picture(name) { const i = new Image(); i.decoding = 'async'; i.src = 'data/' + name; await i.decode(); return i; }
function image(img, inner, fmt) {
  const gl = Phone.gl, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, inner, fmt, gl.UNSIGNED_BYTE, img); smooth(gl.LINEAR); return t;
}
// Puts colour and coverage, which travel as two pictures, back together on the graphics chip.
async function artwork(step) {
  const gl = Phone.gl, d = Phone.data, one = async (a, b, bytes, code) => {
    const [pa, pb] = await Promise.all([picture(a), picture(b)]), w = pa.naturalWidth, h = pa.naturalHeight, ta = image(pa, gl.RGB8, gl.RGB), tb = image(pb, gl.R8, gl.RED); step(1);
    const o = surface(w, h, null, bytes), id = R.Program(R.VQ, 'varying vec2 uv; uniform sampler2D a; uniform sampler2D b; uniform float top; void main(){ vec3 c=texture2D(a,uv).rgb; float k=texture2D(b,uv).r; gl_FragColor=' + code + '; }');
    use(id); gl.uniform1i(loc('a'), 0); gl.uniform1i(loc('b'), 1); gl.uniform1f(loc('top'), d.top || 1); gl.disable(gl.BLEND); into(o); bind(tb, 1); bind(ta); full(); bind(null, 1); bind(o.t); gl.generateMipmap(gl.TEXTURE_2D); smooth(gl.LINEAR_MIPMAP_LINEAR); gl.deleteTexture(ta); gl.deleteTexture(tb); gl.deleteFramebuffer(o.f); X.progs.pop(); X.cur = null; step(1); return o.t;
  };
  const [art, nrm, font] = await Promise.all([one('art.webp', 'art_a.webp', false, 'vec4(c*c*top,k)'), one('nrm.webp', 'nrm_a.webp', true, 'vec4(c,k)'), picture('font.webp').then(p => { step(1); return image(p, gl.R8, gl.RED); })]);
  X.tex.art = art; X.tex.nrm = nrm; X.tex.font = font;
}
R.Init = async function (step) {
  const gl = Phone.gl; X.progs = [null]; X.tex = {}; X.cur = null; X.scene = X.back = X.gas = null; X.bloom = []; Phone.dirty = true;
  if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('This browser cannot draw the lighting. Please update iOS.'); gl.getExtension('OES_texture_float_linear'); X.par = gl.getExtension('KHR_parallel_shader_compile');
  const few = R.FS.replace(/\[40\]/g, '[' + LIGHTS + ']').replace(/i<40/g, 'i<' + LIGHTS);
  R.prog = R.Program(R.VS, few); R.pDown = R.Program(R.VQ, R.FD); R.pCopy = R.Program(R.VQ, 'varying vec2 uv; uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,uv).rgb,1.); }'); R.pUp = R.Program(R.VQ, R.FU); R.pFinal = R.Program(R.VQ, R.FF); R.pBack = R.Program(R.VQ, R.FB_SRC); R.pGas = R.Program(R.VQ, R.FB_GAS); X.first = X.progs.length;
  R.Pump = null; R.MakePlaces(); for (let i = 1; i < X.first; i++) start(X.progs[i]); X.warm = X.par ? X.progs.slice(X.first) : [];
  X.vaoFull = gl.createVertexArray(); gl.bindVertexArray(X.vaoFull); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  X.sets = []; for (let i = 0; i < 8; i++) { const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); [[2, 0], [2, 8], [4, 16]].forEach(([k, at], j) => { gl.enableVertexAttribArray(j); gl.vertexAttribPointer(j, k, gl.FLOAT, false, 32, at); }); X.sets.push({ a, b }); }
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.DITHER); R.font = 1; R.page = R.font; R.wu = R.wv = 40 / Phone.data.art[2]; R.zs = 1; step(1); await artwork(step);
};
// Sizes of everything that is drawn into. The canvas has every dot of the screen, so words stay sharp; the scene behind them can be coarser.
R.Resize = function () {
  if (!Phone.dirty) return; Phone.dirty = false; const q = Phone.steps[Phone.step], w = R.W, h = R.H, k = Math.min(1, q[0] / FW / R.scale), sw = Math.max(16, Math.round(w * k)), sh = Math.max(16, Math.round(h * k)), bw = Math.max(16, Math.round(sw * q[1])), bh = Math.max(16, Math.round(sh * q[1]));
  X.scene = surface(sw, sh, X.scene); X.back = surface(bw, bh, X.back); X.gas = surface(bw >> 1, bh >> 1, X.gas); let a = sw, b = sh; for (let i = 0; i < R.bw.length; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); X.bloom[i] = surface(a, b, X.bloom[i]); }
};
R.BeginWorld = function (sx, sy) {
  const gl = Phone.gl; R.n = 0; R.waveN = 0; R.waves.fill(0); gl.disable(gl.BLEND); let id = R.kind ? R.places[R.kind] : 0;
  if (id && X.par) { start(X.progs[id]); if (!done(X.progs[id]) && performance.now() - X.progs[id].at < 4000) id = 0; }       // still being prepared: a nebula stands in for a moment
  if (!id) { into(X.gas); use(R.pGas); common(); sky(); full(); bind(X.gas.t); id = R.pBack; }
  into(X.back); use(id); common(); sky(); full(); into(X.scene); use(R.pCopy); bind(X.back.t); full(); R.cx = sx; R.cy = sy; R.lit = true;
};
const lamps = new Float32Array(LIGHTS * 4), glows = new Float32Array(LIGHTS * 4); let pickList = [];
function sendLights() {
  const gl = Phone.gl; let all = Voxels.Lights, c = 0;
  if (R.lit && R.page === Art.Tex) {
    if (all.length > LIGHTS) { pickList = all.slice(); for (const l of pickList) l.$p = R.Strength(l); pickList.sort((a, b) => b.$p - a.$p); all = pickList; } c = Math.min(LIGHTS, all.length);
    for (let i = 0, k = 0; i < c; i++, k += 4) { const l = all[i]; lamps[k] = l.x; lamps[k + 1] = l.y; lamps[k + 2] = Math.max(1, l.r); glows[k] = l.col.r; glows[k + 1] = l.col.g; glows[k + 2] = l.col.b; } bind(X.tex.nrm, 1);
  }
  gl.uniform1f(loc('ln'), c); if (c > 0) { gl.uniform4fv(loc('lp'), lamps, 0, c * 4); gl.uniform4fv(loc('lc'), glows, 0, c * 4); }
}
R.Flush = function () {
  const n = R.n; if (n === 0) return; const gl = Phone.gl, q = use(R.prog), k = R.scale; if (!q.set) { q.set = true; gl.uniform1i(loc('t'), 0); gl.uniform1i(loc('nt'), 1); }
  gl.uniform4f(loc('xf'), 2 * k / R.W, -2 * k / R.H, (R.ox + R.cx * k) * 2 / R.W - 1, 1 - (R.oy + R.cy * k) * 2 / R.H); sendLights(); const words = R.page === R.font; gl.uniform1f(loc('fn'), words ? 1 : 0); bind(words ? X.tex.font : X.tex.art);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); const o = X.sets[X.up = (X.up + 1) % X.sets.length]; gl.bindVertexArray(o.a); gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.bufferData(gl.ARRAY_BUFFER, R.v, gl.STREAM_DRAW, 0, n); gl.drawArrays(gl.TRIANGLES, 0, n / 8); Phone.stats.flushes++; Phone.stats.verts += n / 8; R.n = 0;
};
R.EndWorld = function (ab, hurt, dim) {
  R.Flush(); R.lit = false; const gl = Phone.gl, B = X.bloom; gl.disable(gl.BLEND); use(R.pDown);
  for (let i = 0; i < B.length; i++) { into(B[i]); bind(i ? B[i - 1].t : X.scene.t); gl.uniform2f(loc('px'), .5 / B[i].w, .5 / B[i].h); gl.uniform1f(loc('cut'), i ? 0 : .74); full(); }
  use(R.pUp); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.uniform1f(loc('k'), .72); for (let i = B.length - 1; i > 0; i--) { into(B[i - 1]); bind(B[i].t); gl.uniform2f(loc('px'), .5 / B[i].w, .5 / B[i].h); full(); }
  gl.disable(gl.BLEND); into(null); use(R.pFinal); gl.uniform1i(loc('s'), 0); gl.uniform1i(loc('b'), 1); gl.uniform1f(loc('ab'), ab); gl.uniform1f(loc('hurt'), hurt); gl.uniform1f(loc('dim'), dim); common(); gl.uniform4fv(loc('w'), R.waves); bind(B[0].t, 1); bind(X.scene.t); full(); R.cx = R.cy = 0;
  if (Phone.low) R.Rect(0, FH - 1, FW, (R.H - R.oy) / R.scale - FH + 1, Game.Ink);      // the burning city stands on the bottom of the screen
  // below the field is the part of the screen for the thumb
  if (Phone.inPlay) { const y = FH, h = (R.H - R.oy) / R.scale - FH; if (h > 4) { R.Quad(0, y, FW, y, FW, y + Math.min(h, 90), 0, y + Math.min(h, 90), Game.Ink.A(.10), Game.Ink.A(.62)); if (h > 90) R.Rect(0, y + 90, FW, h - 90, Game.Ink.A(.62)); R.Rect(0, y, FW, 2, App.Soft.A(.25)); } }
};

// A shade over the whole field covers the whole screen, so its edges never show on a tall phone.
const rect = R.Rect; R.Rect = function (x, y, w, h, c) { if (x <= 0 && y <= 0 && x + w >= FW && y + h >= FH) { const l = -R.ox / R.scale - 30, t = -R.oy / R.scale - 30; rect(l, t, R.W / R.scale + 60, R.H / R.scale + 60, c); } else rect(x, y, w, h, c); };

// ---- words: touch instead of keys, and nothing too small to read on a phone ----
const Words = [
  [/^WASD or arrow keys.*/, 'Drag anywhere to fly. Your ship fires by itself.'], [/^Mouse buttons work too.*/, 'Tap MEGA when it is charged for the big laser.'], [/^Esc pause .*/, ''],
  [/^Arrows to choose, Enter to start.*/, 'Tap a mission to choose it, then tap START.'], [/^Arrows to choose, Enter to upgrade\.\s*/, 'Tap a skill to choose it. '], [/^Space to launch now.*/, 'Tap to launch now'], [/^Press Enter to go back to the map\./, 'Tap to go back to the map.'],
  [/^Left and right or 1 to \d+ to choose.*/, 'Tap a ship to choose it.'], [/^Space to jump ahead.*/, 'Tap to jump ahead'], [/^Press 1, 2 or 3.*/, 'Tap a card to choose it'], [/\s*\[SHIFT\]/, ''], [/^Sound (?:off|\d+%).*/, ''], [/ \((?:[A-Z]|Esc|Enter|Space)\)/, '']
];
const KEYS = /\b(?:WASD|Arrows to|arrow keys|Enter|Space (?:to|bar)|Shift|SHIFT|Esc|[Cc]lick|[Mm]ouse|[Kk]eys?|F11|volume|Xbox)\b|\([A-Z]\)|\b1 to \d\b|\[/, said = new Map();
function touchWords(s) { let t = said.get(s); if (t === undefined) { t = s; if (KEYS.test(s)) { for (const [a, b] of Words) t = t.replace(a, b); if (KEYS.test(t)) console.warn('Text still talks about keys: ' + t); } if (said.size > 400) said.clear(); said.set(s, t); } return t; }
R.Text = function (s, x, y, size, c, align) {
  if (!R.shading) {
    s = touchWords(s); if (s === '' || (s.length === 1 && s >= '1' && s <= '9' && y > 680 && Phone.app.st === S.Pick)) return;      // the cards need no number keys
    const least = align > 0 && y < 150 && inGame(Phone.app.st) ? 19 : SMALLEST; if (size < least) { y -= (least - size) * (least < SMALLEST ? 0 : .55); size = least; }      // the labels under the two bars in the corner have less room
    const w = R.Width(s, size), l = align === 0 ? x - w / 2 : align > 0 ? x - w : x, room = align === 0 ? 2 * Math.min(x - 12, FW - 12 - x) : align > 0 ? x - 12 : FW - 12 - x; if ((l < 12 || l + w > FW - 12) && room > 60 && !R.lit && w > room) { const k = room / w; y += size * (1 - k) * .55; size *= k; }
    if (!R.lit && .3 * c.r + .6 * c.g + .1 * c.b > .35 * c.a) { R.shading = true; R.Text(s, x + size * .045, y + size * .06, size, Game.Ink.A(.70 * c.a), align); R.shading = false; }
  }
  R.Use(R.font); const EM = 150, PAD = 18, AT = Phone.data.art[2], k = size / EM, soft = R.shading ? 2 : 0, low = size >= 34 && !R.shading ? new Col().$c0(c.r * .88, c.g * .90, c.b * .94, c.a) : c, gx = R.gx, gy = R.gy, gw = R.gw, adv = R.adv, h = R.cellH;
  if (align === 0) x -= R.Width(s, size) / 2; else if (align > 0) x -= R.Width(s, size); if (!R.lit && !R.shading && R.zs === 1) y = (Math.round(R.oy + (y + R.rise * k) * R.scale) - R.oy) / R.scale - R.rise * k;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i); if (ch >= 127 || ch < 32) continue;
    if (ch !== 32) { R.Room(6); const x0 = x - PAD * k, y0 = y - PAD * k, x1 = x0 + gw[ch] * k, y1 = y0 + h * k, u0 = gx[ch] / AT + soft, v0 = gy[ch] / AT, u1 = (gx[ch] + gw[ch]) / AT + soft, v1 = (gy[ch] + h) / AT; R.V(x0, y0, u0, v0, c); R.V(x1, y0, u1, v0, c); R.V(x1, y1, u1, v1, low); R.V(x0, y0, u0, v0, c); R.V(x1, y1, u1, v1, low); R.V(x0, y1, u0, v1, low); }
    x += adv[ch] * k;
  }
};

// ---- menus with rows big enough for a finger ----
const ROW = 104, TALL = 88, HALF = 250, rows = items => items.filter(t => !/^(?:Fullscreen|Windowed|Quit)$/.test(t));
const menuTop = a => a.st === S.Title ? 676 : a.st === S.Over ? 720 : 500;
const [MOVE, PICK] = Array.from(String(App.prototype.Menu).matchAll(/Audio\.Play\((\d+)/g), m => Number(m[1]));      // the numbers of the two menu sounds
App.prototype.Menu = function (n) {
  n = this.st === S.Title ? 2 : n; const all = this.st === S.Pause ? n + 1 : n, was = this.sel, top = menuTop(this); let over = -1; for (let i = 0; i < all; i++) if (Math.abs(this.wx - FW / 2) < HALF && this.wy > top + i * ROW && this.wy < top + i * ROW + TALL) over = i;
  if (this.win.hit[38]) this.sel = (this.sel + all - 1) % all; if (this.win.hit[40]) this.sel = (this.sel + 1) % all; if (this.win.moved && over >= 0) this.sel = over; if (this.sel !== was) Audio.Play(MOVE, .3, 1, 0); if (this.stT < (this.st === S.Over ? .9 : .35)) return -1;
  if (!((this.win.lhit && over >= 0) || this.win.hit[13])) return -1; if (this.win.lhit) this.sel = over; Audio.Play(PICK, .35, 1, 0); if (this.sel >= n) { Audio.Mute = !Audio.Mute; return -1; } return this.sel;
};
App.prototype.DrawMenu = function (items) {
  items = rows(items); if (this.st === S.Pause) items.push(Audio.Mute ? 'Sound is off' : 'Sound is on');
  items.forEach((t, i) => { const y = menuTop(this) + i * ROW, on = i === this.sel, l = FW / 2 - HALF, r = FW / 2 + HALF, a = on ? Game.Amber.Hot(1.10) : Col.Mix(App.Panel, Game.MenuLight, .16).A(.90), b = on ? Col.Mix(Game.Amber, Game.MenuWarm, .45) : App.Panel.A(.88); R.Quad(l, y, r, y, r, y + TALL, l, y + TALL, a, b); R.Rect(l, y, r - l, 2, (on ? Game.Cream : Game.MenuLight).A(on ? .75 : .30)); R.Text(t, FW / 2, y + 24, 38, on ? Game.Ink : Game.Cream, 0); });
};
App.prototype.ToggleFull = function () { };

// ---------------------------------------------------------------- touch
const $id = n => document.getElementById(n);
const inGame = st => st === S.Play || st === S.Pause || st === S.Pick || st === S.Over;
// Where things sit on the screen: while playing the field is at the top and the thumb has the rest; menus are in the middle.
function layout() {
  const w = innerWidth, h = innerHeight, a = Phone.app, play = !!a && inGame(a.st), low = !!a && a.st === S.Story, q = Phone.steps[Phone.step], c = Phone.canvas; if (w === Phone.css.w && h === Phone.css.h && play === Phone.inPlay && low === Phone.low && Phone.laid === Phone.step) return;
  const box = getComputedStyle($id('safe')), s = Phone.safe; s.t = parseFloat(box.paddingTop) || 0; s.r = parseFloat(box.paddingRight) || 0; s.b = parseFloat(box.paddingBottom) || 0; s.l = parseFloat(box.paddingLeft) || 0;
  const px = Math.min(devicePixelRatio || 1, q[2]), W = Math.round(w * px), H = Math.round(h * px); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } Phone.css.w = w; Phone.css.h = h; Phone.px = px; Phone.inPlay = play; Phone.low = low; Phone.laid = Phone.step; Phone.dirty = true;
  const free = h - s.t - s.b, k = Math.min((w - s.l - s.r) / FW, free / FH); R.W = W; R.H = H; R.scale = k * px; R.ox = (s.l + (w - s.l - s.r - FW * k) / 2) * px; R.oy = (s.t + (play && w < h ? Math.min(4, free - FH * k) : (free - FH * k) / (low ? 1 : 2))) * px;
  // buttons
  const under = h - (R.oy / px + FH * k) - s.b, root = document.documentElement.style; root.setProperty('--band', Math.max(0, under) + 'px'); document.body.classList.toggle('roomy', under > 110);
}
const Drag = { id: null, x: 0, y: 0, tx: 0, ty: 0 }, Tap = { id: null, x: 0, y: 0, far: false };
const field = e => ({ x: (e.clientX * Phone.px - R.ox) / R.scale, y: (e.clientY * Phone.px - R.oy) / R.scale });
function point(p) { const w = Phone.app.win; w.mx = p.x * R.scale + R.ox; w.my = p.y * R.scale + R.oy; w.moved = true; }
const OnLaunch = Object.getOwnPropertyDescriptor(App.prototype, 'OnLaunch').get;
// Fingers are wide: a tap that just misses a button still counts, if one is close by.
function target(a, x, y) {
  const has = n => typeof Game[n] === 'function', on = n => has(n) && Game[n](x, y), launch = OnLaunch.call({ wx: x, wy: y });
  switch (a.st) {
    case S.Hangar: return launch || (has('BayAt') && Game.BayAt(x, y) >= 0); case S.Clear: return launch; case S.Map: return on('OnGo') || on('OnSwap') || on('OnTree') || Game.NodeAt(x, y) >= 0;
    case S.Skills: return on('OnBuy') || on('OnReset') || on('OnDone') || Game.SkillAt(x, y) >= 0; case S.Pick: return !!a.g && a.g.CardAt(x, y) >= 0;
  } return true;
}
function near(a, p) { if (target(a, p.x, p.y)) return p; for (let r = 8; r <= 56; r += 8) for (let i = 0; i < 12; i++) { const x = p.x + r * Math.cos(i * Math.PI / 6), y = p.y + r * Math.sin(i * Math.PI / 6); if (target(a, x, y)) return { x, y }; } return p; }
const PACE = () => App.Pace || 1.2;
// The finger pulls a point along with it, and the ship flies to that point as fast as this ship can.
function steer(dt) {
  const a = Phone.app, g = a.g; Pad.lx = Pad.ly = 0; Pad.rt = a.st === S.Play; if (a.st !== S.Play || !g) { Drag.id = null; return; }
  if (Drag.id === null || g.enterT > 0 || g.deadT > 0) { Drag.tx = g.px; Drag.ty = g.py; return; }
  let ex = Drag.tx - g.px, ey = Drag.ty - g.py; const top = g.topSpeed * (g.megaT > 0 ? .58 : 1), more = Math.min(4, .8 / (1 - Math.exp(-14 * PACE() * Math.max(.004, dt)))) - 1, far = Math.hypot(ex, ey); if (far > 170) { ex *= 170 / far; ey *= 170 / far; Drag.tx = g.px + ex; Drag.ty = g.py + ey; }
  let ux = (ex * 14 * (1 + more) - g.pvx * more) / top, uy = (ey * 14 * (1 + more) - g.pvy * more) / top; const l = Math.hypot(ux, uy); if (l > 1) { ux /= l; uy /= l; } Pad.lx = ux; Pad.ly = uy;
}
function touches() {
  const c = Phone.canvas, a = () => Phone.app, busy = () => !a() || !Phone.running;
  c.addEventListener('pointerdown', e => {
    e.preventDefault(); if (busy()) return; try { c.setPointerCapture(e.pointerId); } catch (q) { }
    if (a().st === S.Play) { if (Drag.id !== null) return; Drag.id = e.pointerId; Drag.x = e.clientX; Drag.y = e.clientY; if (a().g) { Drag.tx = a().g.px; Drag.ty = a().g.py; } $id('hint').classList.remove('on'); return; }
    if (Tap.id !== null) return; Tap.id = e.pointerId; Tap.x = e.clientX; Tap.y = e.clientY; Tap.far = false; Tap.st = a().st; point(near(a(), field(e)));
  });
  c.addEventListener('pointermove', e => {
    if (busy()) return; if (e.pointerId === Drag.id) { const k = Phone.px / R.scale * 1.25; Drag.tx = Math.max(50, Math.min(850, Drag.tx + (e.clientX - Drag.x) * k)); Drag.ty = Math.max(170, Math.min(1136, Drag.ty + (e.clientY - Drag.y) * k)); Drag.x = e.clientX; Drag.y = e.clientY; }
    if (e.pointerId === Tap.id && Math.hypot(e.clientX - Tap.x, e.clientY - Tap.y) > 24) Tap.far = true;
  });
  const up = (e, ok) => {
    if (e.pointerId === Drag.id) Drag.id = null; if (e.pointerId !== Tap.id) return; Tap.id = null; if (busy()) return;
    if (ok && !Tap.far && Tap.st === a().st) { point(near(a(), field(e))); a().win.lhit = true; } Tap.away = 2;
  };
  c.addEventListener('pointerup', e => up(e, true)); c.addEventListener('pointercancel', e => up(e, false));
  const press = (id, act) => $id(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (!busy()) act(); });
  press('mega', () => { a().win.rhit = true; }); press('pause', () => { a().win.hit[ESC] = true; }); press('back', () => { a().win.hit[ESC] = true; });
  for (const n of ['touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu', 'selectstart']) document.addEventListener(n, e => e.preventDefault(), { passive: false });
  // a keyboard works as well, which also helps when testing on a computer
  addEventListener('keydown', e => { if (busy() || e.metaKey || e.ctrlKey || e.repeat) return; const k = e.keyCode & 255; a().win.hit[k] = a().win.down[k] = true; if (k !== 116 && k !== 123) e.preventDefault(); }); addEventListener('keyup', e => { if (a()) a().win.down[e.keyCode & 255] = false; });
}
const Back = { [S.Story]: 'Skip', [S.Hangar]: 'Back', [S.Map]: 'Title', [S.Brief]: 'Map', [S.Skills]: 'Map' }; let shown = '';
function buttons() {
  const a = Phone.app, play = a.st === S.Play, g = a.g, on = play && g ? Math.round((g.megaT > 0 ? 1 : Math.min(1, g.charge)) * 50) : 0, ready = play && !!g && g.charge >= 1, now = a.st + '|' + on + ready; if (now === shown) return;
  if (shown.split('|')[0] !== String(a.st)) { const t = Back[a.st]; $id('back').textContent = t || ''; $id('back').classList.toggle('on', !!t); $id('mega').classList.toggle('on', play); $id('pause').classList.toggle('on', play); $id('hint').classList.toggle('on', play && !Phone.flown); if (play && !Phone.flown) { Phone.flown = true; setTimeout(() => $id('hint').classList.remove('on'), 7000); } }
  $id('mega').style.setProperty('--k', on * 2 + '%'); $id('mega').classList.toggle('ready', ready); shown = now;
}

// ---------------------------------------------------------------- start, and the main loop
// Coarser pictures if the phone cannot keep up. A phone that is simply set to 30 frames a second is left alone.
const Speed = Phone.speed = { t: 0, n: 0, before: 0, hold: 0 };
const remember = () => { try { localStorage.setItem('astro/quality', Phone.step); } catch (e) { } };
function adapt(gap) {
  if (gap > .25) { Speed.t = Speed.n = 0; return; } Speed.t += gap; if (++Speed.n < 90) return; const avg = Speed.t / Speed.n; Speed.t = Speed.n = 0; Phone.stats.gap = avg * 1000; if (Speed.hold > 0) { Speed.hold--; return; }
  if (Speed.before) { if (avg > Speed.before * .94) { Phone.step = Speed.back; remember(); Speed.before = 0; Speed.hold = 40; return; } Speed.before = 0; }
  if (avg > .0195 && Phone.step < Phone.steps.length - 1 && !Phone.fixed) { Speed.before = avg; Speed.back = Phone.step; Phone.step++; remember(); }
}
let last = 0, warmAt = 0;
function frame(now) {
  if (!Phone.running) return; Phone.raf = requestAnimationFrame(frame); const gap = Math.max(0, (now - last) / 1000); last = now; if (!Phone.lost && Phone.tick(gap, now)) adapt(gap);
}
Phone.tick = function (gap, now) {
  const dt = Math.min(.05, gap), t0 = performance.now(), a = Phone.app;
  try {
    layout(); R.Resize(); steer(dt); a.Update(dt); layout(); R.Resize(); a.wx = (a.win.mx - R.ox) / R.scale; a.wy = (a.win.my - R.oy) / R.scale; a.Draw(); buttons(); a.win.EndFrame(); if (Tap.away && Tap.id === null && --Tap.away === 0) { a.win.mx = R.ox + 450 * R.scale; a.win.my = R.oy - 60 * R.scale; }
    if (X.warm.length && now - warmAt > 350) { warmAt = now; const q = X.warm[0]; if (!q.p) start(q); else if (done(q)) X.warm.shift(); }
  } catch (e) { fail(e); return false; }
  const st = Phone.stats, ms = performance.now() - t0; st.frames++; st.js += (ms - st.js) * .03; st.worst = Math.max(st.worst * .995, ms); st.quality = Phone.step; return true;
};
function go() { if (Phone.running || !Phone.app) return; Phone.running = true; last = performance.now(); Phone.raf = requestAnimationFrame(frame); }
function rest() { const a = Phone.app; if (!a) return; if (a.st === S.Play) a.Go(S.Pause); Phone.running = false; cancelAnimationFrame(Phone.raf); Drag.id = Tap.id = null; a.win.down.fill(false); }
function fail(e) { console.error(e); Phone.running = false; const b = $id('load'); b.classList.remove('gone'); $id('say').textContent = 'Astro Galactica hit a problem: ' + (e && e.message || e); $id('bar').style.display = 'none'; $id('again').classList.add('on'); }

async function boot() {
  const total = 8; let n = 0; const step = k => { n += k; $id('fill').style.width = Math.min(100, n / total * 100) + '%'; };
  const c = Phone.canvas = $id('game'), gl = Phone.gl = c.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('This browser is too old. Please update iOS.');
  try { Phone.step = Math.max(0, Math.min(Phone.steps.length - 1, Number(localStorage.getItem('astro/quality')) - 1 || 0)); } catch (e) { }      // start one better than last time, in case the phone was only busy then
  Phone.data = globalThis.GameData = await (await fetch('data/data.json')).json(); step(1); $statics(); const d = Phone.data; Art.Uv = d.uv.map(q => q.map(r => new $Rect(r[0], r[1], r[2], r[3]))); for (const k of ['gx', 'gy', 'gw', 'adv']) R[k] = Float32Array.from(d[k]); R.cellH = d.cell[0]; R.rise = d.cell[1]; R.offscreen = true;
  await R.Init(step);
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); Phone.lost = true; if (Phone.app && Phone.app.st === S.Play) Phone.app.Go(S.Pause); }); c.addEventListener('webglcontextrestored', () => { Phone.laid = -1; R.Init(() => { }).then(() => { Phone.lost = false; }, fail); });
  const a = new App(); a.win = new Win(); try { const o = { v: 0 }; if ($File.Exists(a.savePath) && $tryNum($File.ReadAllText(a.savePath), o)) a.best = o.v; } catch (e) { } try { a.prog.Load(a.campPath); a.ship = a.prog.ship; } catch (e) { console.warn(e); } a.win.my = -1000; a.win.mx = 0; Phone.app = a;
  try { Audio.Init(); if (Narrator.Begin) Narrator.Begin(Phone.data); } catch (e) { console.warn('No sound: ' + e); }
  touches(); addEventListener('resize', () => { Phone.css.w = 0; }); document.addEventListener('visibilitychange', () => document.hidden ? rest() : go()); addEventListener('pagehide', rest); addEventListener('pageshow', go); go(); $id('load').classList.add('gone');
}
$id('again').addEventListener('click', () => location.reload());
Phone.waiting = () => X.warm.length; globalThis.Phone = Phone; globalThis.$mayReload = () => !Phone.app || Phone.app.st === S.Title;      // sw.js asks this before it switches to a new version
boot().catch(fail);
})();
