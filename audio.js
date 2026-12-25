// Sound for the phone version. Load this after game.js: it adds the parts of Audio and Narrator that the converter leaves out.
// Effects and music are made on the phone by the game's own converted code, in a background worker, so nothing freezes.
// The mix is the same as Audio.Mix in the PC game: four music layers, a duck under the voice, then soft limiting.
(() => {
'use strict';
const SR = 44100, MAX_VOICES = 32, TALK = 1.15, SCENE_PAD = .2, KEEP = 4;
const base = new URL('data/', document.currentScript.src);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const tc = k => 1 / (k * SR);                 // the PC game's per-sample easing, as a time in seconds

// ---------------------------------------------------------------- making the sounds
let sfx = [], music = null, making = null, problem = '';

// The worker gets the source text of the converted class, so it always matches the game.js on the page.
function workerSource() {
  const own = `
class $Random { constructor(s){ this.s=(s|0)||1; } NextDouble(){ let t=this.s=this.s+0x6D2B79F5|0; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }
  Next(a,b){ if(a===undefined) return Math.floor(this.NextDouble()*2147483647); if(b===undefined){ b=a; a=0; } return a+Math.floor(this.NextDouble()*(b-a)); } }
class $Stopwatch { static StartNew(){ return new $Stopwatch(); } constructor(){ this.t=Date.now(); } get ElapsedMilliseconds(){ return Date.now()-this.t; } }
function $tryGet(m,k,r){ if(m.has(k)){ r.v=m.get(k); return true; } r.v=null; return false; }
function $put(m,k,v){ m.set(k,v); }
`;
  // Any other helper the class uses is copied from the page.
  const have = new Set(['$Random', '$Stopwatch', '$tryGet', '$put']), parts = [Audio.toString()];
  for (let i = 0; i < parts.length; i++) for (const name of new Set(parts[i].match(/\$[A-Za-z]\w*/g) || [])) {
    if (have.has(name)) continue; have.add(name);
    let f; try { f = new Function('return typeof ' + name + "==='function'?" + name + ':null')(); } catch (e) { f = null; }
    if (f) { const s = f.toString(); parts.push(/^(class|function|async)\b/.test(s) ? s : 'const ' + name + '=' + s + ';'); }
  }
  const plain = {}, small = [];
  for (const k of Object.getOwnPropertyNames(Audio)) {
    const d = Object.getOwnPropertyDescriptor(Audio, k), v = d.value;
    if (typeof v === 'number' || typeof v === 'boolean' || (Array.isArray(v) && v.length && v.every(q => typeof q === 'string'))) plain[k] = v;
    else if (v instanceof Float32Array && v.length < 100) small.push('Audio.' + k + '=new Float32Array(' + v.length + ');');
  }
  delete plain.length;
  return own + parts.reverse().join('\n') + `
Object.assign(Audio,${JSON.stringify(plain)}); ${small.join(' ')}
Audio.sfx=new Array(${Audio.sfx ? Audio.sfx.length : 64}).fill(null); Audio.layers=new Array(${Audio.layers ? Audio.layers.length : 4}).fill(null); Audio.rnd=new $Random(7);
const send=(kind,list,ms,id)=>{ const a=Array.from(list,x=>x||null); postMessage({kind,a,ms,id},a.filter(x=>x).map(x=>x.buffer)); };
let t=Date.now(); Audio.MakeSfx(); send('sfx',Audio.sfx,Date.now()-t); t=Date.now(); Audio.MakeMusic(); send('music',Audio.layers,Date.now()-t);
onmessage=e=>{ const t=Date.now(); let q=null; try { q=Audio.Compose(e.data); } catch(x){ postMessage({kind:'song',id:e.data,why:String(x)}); return; } send('song',q,Date.now()-t,e.data); };`;
}
function toBuffer(channels) { const b = new AudioBuffer({ numberOfChannels: channels.length, length: channels[0].length, sampleRate: SR }); channels.forEach((c, i) => b.copyToChannel(c, i)); return b; }
// The theme always stays; of the tracks made for the places, only the latest one is kept, to save memory.
let maker = null, track = null, asked = 0;
function tune() {
  if (!music) return; const want = Audio.Song | 0;
  if (!want) { asked = 0; if (g) g.startMusic(music, 0); return; }
  if (track && track.id === want) { asked = want; if (g) g.startMusic(track.buffer, want); return; }
  if (asked === want) return; asked = want;
  if (maker) maker.postMessage(want); else setTimeout(() => { try { const t = Date.now(); took('song', Audio.Compose(want), Date.now() - t, want); } catch (e) { problem = String(e); } }, 30);
}
function took(kind, list, ms, id) {
  if (kind === 'song') { if (id !== (Audio.Song | 0)) return; track = { id, buffer: toBuffer(list) }; Audio.ComposeMs = ms; tune(); return; }
  if (kind === 'sfx') { sfx = list.map(a => a && a.length ? toBuffer([a]) : null); Audio.SfxMs = ms; }
  else { music = toBuffer(list); Audio.MusicMs = ms; tune(); }
}
function make() {
  return making || (making = new Promise(done => {
    let w, url;
    const end = () => { maker = w; if (url) URL.revokeObjectURL(url); done(); };
    const here = why => {       // no worker: do it on the page, which may pause the picture for a moment
      problem = 'made on the page: ' + why; if (w) w.terminate(); w = null;
      setTimeout(() => { try { let t = Date.now(); if (!sfx.length) { Audio.MakeSfx(); took('sfx', Audio.sfx, Date.now() - t); }
        setTimeout(() => { try { t = Date.now(); Audio.MakeMusic(); took('music', Audio.layers, Date.now() - t); Audio.layers.fill(null); Audio.sfx.fill(null); } catch (e) { problem = String(e); } end(); }, 30); } catch (e) { problem = String(e); end(); } }, 0);
    };
    try {
      url = URL.createObjectURL(new Blob([workerSource()], { type: 'text/javascript' })); w = new Worker(url);
      w.onmessage = e => { if (e.data.why) { problem = 'track ' + e.data.id + ': ' + e.data.why; return; } took(e.data.kind, e.data.a, e.data.ms, e.data.id); if (e.data.kind === 'music') end(); };
      w.onerror = e => { e.preventDefault(); here(e.message || 'worker failed'); };
    } catch (e) { here(String(e)); }
  }));
}

// ---------------------------------------------------------------- the mixer
// The last step of the PC mix: soft limiting, then a rounded top, so the loudest moments never crackle.
const RANGE = 12, curve = new Float32Array(16385);
for (let i = 0; i < curve.length; i++) {
  let x = (i / (curve.length - 1) * 2 - 1) * RANGE; x = x / (1 + Math.abs(x) * .45); const a = Math.abs(x);
  curve[i] = (a < .75 ? x : Math.sign(x) * (.75 + .24 * Math.tanh((a - .75) / .24))) * 32000 / 32768;
}
// Works on a live context, and on an offline one for tests.
function build(ctx) {
  const gain = (v, to, ch) => { const n = ctx.createGain(); n.gain.value = v; if (ch) { n.channelCount = ch; n.channelCountMode = 'explicit'; } if (to) n.connect(to); return n; };
  const limit = ctx.createWaveShaper(); limit.curve = curve; limit.connect(ctx.destination);
  const master = gain(0, gain(1 / RANGE, limit, 2), 2);
  const duck = gain(.55, master), muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.Q.value = -3; muffle.frequency.value = ctx.sampleRate / 2; muffle.connect(duck);
  const sceneDuck = gain(1, master), sceneVol = gain(0, sceneDuck), talkBus = gain(TALK, master);
  const pan = ctx.createChannelMerger(2); pan.connect(master);
  const layer = [0, 1, 2, 3].map(() => gain(0, muffle)), aims = new Map(); let song = null, songId = -1, songGain = null, sceneSrc = null, sceneEnd = 0;
  const aim = (param, v, t) => { if (aims.get(param) === v) return; aims.set(param, v); const now = ctx.currentTime; param.setValueAtTime(param.value, now); param.setTargetAtTime(v, now, t); };
  const G = {
    ctx, master, limit, voices: [], talk: null,
    startMusic(buf, id) {
      if (!buf || (song && songId === id)) return; const now = ctx.currentTime, first = !song, at = first ? now : now + .55;
      if (song) { const s = song, n = songGain; n.gain.setValueAtTime(n.gain.value, now); n.gain.setTargetAtTime(0, now, .1); s.onended = () => { s.disconnect(); n.disconnect(); }; s.stop(at + .05); }
      songId = id; Audio.Playing = id; song = ctx.createBufferSource(); song.buffer = buf; song.loop = true; song.playbackRate.value = Audio.Tempo || 1; aims.delete(song.playbackRate); const split = ctx.createChannelSplitter(buf.numberOfChannels); songGain = ctx.createGain(); songGain.channelCount = buf.numberOfChannels; songGain.channelCountMode = 'explicit'; songGain.channelInterpretation = 'discrete'; songGain.gain.value = first ? 1 : 0; if (!first) songGain.gain.setTargetAtTime(1, at, .06); song.connect(songGain); songGain.connect(split); layer.forEach((n, i) => { if (i < buf.numberOfChannels) split.connect(n, i); }); song.start(at); },
    // Follows the values the game sets, with the same easing as on the PC.
    follow() {
      const L = Audio.LayerTarget || [0, 0, 0, 0]; layer.forEach((n, i) => aim(n.gain, L[i] || 0, tc(.00004)));
      if (song) aim(song.playbackRate, Audio.Tempo || 1, tc(.00002));
      aim(muffle.frequency, Audio.Muffle ? 330 : ctx.sampleRate / 2, tc(.0002) * (Audio.Muffle ? 1 : 2.5));
      const d = G.talk ? .34 : 1; aim(duck.gain, .55 * d, tc(.00012)); aim(sceneDuck.gain, .18 + .82 * d, tc(.00012));
      aim(master.gain, Audio.Mute ? 0 : Audio.Volume, tc(.001));
      if (Audio.SceneOn) { sceneEnd = 0; if (!sceneSrc && scene) { sceneSrc = ctx.createBufferSource(); sceneSrc.buffer = scene; sceneSrc.loop = true; sceneSrc.loopStart = SCENE_PAD; sceneSrc.loopEnd = SCENE_PAD + sceneLoop(scene); sceneSrc.connect(sceneVol); sceneSrc.start(0, SCENE_PAD); } }
      else if (sceneSrc) { if (!sceneEnd) sceneEnd = ctx.currentTime + 1.6; else if (ctx.currentTime > sceneEnd) { sceneSrc.stop(); sceneSrc.disconnect(); sceneSrc = null; } }
      aim(sceneVol.gain, Audio.SceneOn ? 1 : 0, tc(.00012));
    },
    play(buf, volume, pitch, p) {
      const V = G.voices; if (V.length >= MAX_VOICES) { const old = V.shift(); try { old.stop(); } catch (e) { } }
      p = clamp(p || 0, -.7, .7); const s = ctx.createBufferSource(), l = ctx.createGain(), r = ctx.createGain(); s.buffer = buf; s.playbackRate.value = clamp(pitch, .05, 16);
      l.gain.value = volume * (1 - Math.max(0, p)); r.gain.value = volume * (1 + Math.min(0, p)); s.connect(l); s.connect(r); l.connect(pan, 0, 0); r.connect(pan, 0, 1);
      s.onended = () => { s.disconnect(); l.disconnect(); r.disconnect(); const i = V.indexOf(s); if (i >= 0) V.splice(i, 1); }; V.push(s); s.start();
    },
    say(sound) {
      G.hush(); const s = ctx.createBufferSource(), n = ctx.createGain(); s.buffer = sound.buffer; s.connect(n); n.connect(talkBus); const t = G.talk = { s, n, sound, at: ctx.currentTime };
      s.onended = () => { n.disconnect(); if (G.talk === t) { G.talk = null; G.follow(); } }; s.start(); G.follow();
    },
    hush() { const t = G.talk; if (!t) return; G.talk = null; t.n.gain.setTargetAtTime(0, ctx.currentTime, .006); try { t.s.stop(ctx.currentTime + .04); } catch (e) { } },
    said() { const t = G.talk; if (!t) return -1; const q = ctx.currentTime - t.at; return q >= t.sound.buffer.duration ? -1 : Math.max(0, q); }
  };
  return G;
}
// The scene file has 0.2 s of wrapped sound at both ends. Its real length is a whole number of seconds (14), so any silence an MP3 decoder adds is ignored.
const sceneLoop = b => Math.max(1, Math.min(Math.round(b.duration - 2 * SCENE_PAD), b.duration - SCENE_PAD));

// ---------------------------------------------------------------- the device: first tap, calls, app switching
let g = null, run = false, timer = 0, meter = null, peak = 0, frozen = 0, lastT = 0, lastAt = 0, asleepSince = 0;
const last = [];
const awake = () => run && g && g.ctx.state === 'running';
function open() {
  const C = window.AudioContext || window.webkitAudioContext; if (!C) { problem = 'no Web Audio'; return; }
  const old = g; g = build(new C({ latencyHint: 'interactive' })); meter = null; frozen = 0; lastT = 0; lastAt = performance.now();
  g.ctx.onstatechange = () => { if (g && g.ctx.state !== 'running' && !document.hidden) wake(); };
  tune(); g.follow(); if (old) { old.ctx.onstatechange = null; old.ctx.close().catch(() => { }); }
}
function wake() { if (run && g && !document.hidden && g.ctx.state !== 'running' && g.ctx.state !== 'closed') g.ctx.resume().catch(() => { }); }
// Every tap checks the sound. The first one unlocks it. Later ones bring it back after a phone call or an alarm.
function tapped() {
  if (!run) return; const now = performance.now();
  if (!g || g.ctx.state === 'closed' || frozen > 1) { open(); wake(); asleepSince = 0; return; }
  if (g.ctx.state === 'running') { asleepSince = 0; return; }
  if (!asleepSince) asleepSince = now; else if (now - asleepSince > 2500) { open(); asleepSince = now; }     // it would not come back, so start the sound again from new
  wake(); try { const s = g.ctx.createBufferSource(); s.buffer = new AudioBuffer({ length: 1, sampleRate: SR }); s.connect(g.ctx.destination); s.start(); } catch (e) { }
}
function watch() {
  if (!run || !g || document.hidden) { lastAt = performance.now(); return; }
  tune(); g.follow(); if (g.ctx.state !== 'running') { lastAt = performance.now(); return; }
  // iPhones can say "running" after a call although the clock stands still
  const t = g.ctx.currentTime, now = performance.now(); if (t !== lastT) { lastT = t; lastAt = now; frozen = 0; } else if (now - lastAt > 1200) { lastAt = now; frozen++; const c = g.ctx; c.suspend().then(() => { if (!document.hidden) return c.resume(); }).catch(() => { }); }
}
function seen() { if (!run || !g) return; if (document.hidden) g.ctx.suspend().catch(() => { }); else wake(); }

const members = {
  Init() {
    if (run) return; run = true; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    make(); open(); for (const n of ['touchend', 'pointerup', 'mousedown', 'click', 'keydown']) window.addEventListener(n, tapped, { capture: true, passive: true });
    document.addEventListener('visibilitychange', seen); window.addEventListener('pageshow', seen); timer = setInterval(watch, 40);
  },
  Play(s, volume, pitch, pan) {
    if (!awake() || !sfx[s] || !(volume > 0)) return; const now = performance.now(); if (now - (last[s] || -99) < 28 && s !== PICK) return; last[s] = now; g.play(sfx[s], volume, pitch, pan);
  },
  Say(sound) { if (!awake() || !sound || !sound.buffer) return false; g.say(sound); return true; },
  Hush() { if (g) { g.hush(); g.follow(); } },
  Stop() {
    if (!run) return; run = false; clearInterval(timer); for (const n of ['touchend', 'pointerup', 'mousedown', 'click', 'keydown']) window.removeEventListener(n, tapped, { capture: true });
    document.removeEventListener('visibilitychange', seen); window.removeEventListener('pageshow', seen); if (g) { g.ctx.onstatechange = null; g.ctx.close().catch(() => { }); g = null; }
  }
};
// Sfx.Pick may repeat quickly, as on the PC. Its number is read from the menu code (the second sound there), because the list of effects may grow.
const PICK = (() => { try { return Number([...String(App.prototype.Menu).matchAll(/Audio\.Play\((\d+)/g)][1][1]); } catch (e) { return 9; } })();
for (const k in members) Object.defineProperty(Audio, k, { value: members[k], writable: true, configurable: true });
const getters = {
  SayTime: () => g ? g.said() : -1,
  SayLevel: () => { const t = g ? g.said() : -1; if (t < 0) return 0; const e = g.talk.sound.level; return e[Math.min(e.length - 1, t * 200 | 0)]; },
  // The loudest moment so far; set it to 0 to start again. It only costs anything while it is being read.
  OutPeak: () => { if (!g) return peak; if (!meter) { meter = g.ctx.createAnalyser(); meter.fftSize = 8192; g.limit.connect(meter); meter.data = new Float32Array(8192); } meter.getFloatTimeDomainData(meter.data); for (const v of meter.data) { const a = Math.abs(v); if (a > peak) peak = a; } return peak; },
  Ready: () => sfx.length > 0 && !!music, State: () => g ? g.ctx.state : 'none', Problem: () => problem
};
for (const k in getters) Object.defineProperty(Audio, k, { get: getters[k], set: k === 'OutPeak' ? v => { peak = v; } : undefined, configurable: true });

// ---------------------------------------------------------------- the voices
const offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
const decode = bytes => new Promise((ok, no) => { const p = new offline(1, 1, SR).decodeAudioData(bytes.slice(0), ok, no); if (p && p.catch) p.catch(no); });
let scene = null, rows = null, pages = [], recent = [], begun = false, storyDone = false, allReady = false;
const get = name => fetch(new URL(name, base)).then(r => { if (!r.ok) throw new Error(name + ' ' + r.status); return r; });
const page = i => pages[i] || (pages[i] = { bytes: null, sound: null, busy: null, failed: 0 });
function load(i) { const p = page(i); return p.bytes ? Promise.resolve(p) : p.loading || (p.loading = get('clip' + i + '.mp3').then(r => r.arrayBuffer()).then(b => { p.bytes = b; p.loading = null; return p; }, e => { p.loading = null; p.failed = performance.now(); throw e; })); }
// Only the last few calls stay unpacked, because unpacked sound takes a lot of a phone's memory.
function unpack(i) {
  const p = page(i); if (p.sound) return Promise.resolve(p); if (p.busy) return p.busy;
  return p.busy = load(i).then(() => decode(p.bytes)).then(buffer => {
    const d = buffer.getChannelData(0), hop = buffer.sampleRate / 200, level = new Float32Array(Math.ceil(d.length / hop)); let y = 0, n = 0;
    for (let k = 0; k < d.length; k++) { y += (Math.abs(d[k]) - y) * .002; if (k >= n * hop) level[n++] = y; }
    p.sound = { buffer, level, page: i }; p.busy = null; recent = recent.filter(q => q !== i); recent.push(i); while (recent.length > KEEP) { const q = recent.shift(); if (g && g.talk && g.talk.sound.page === q) recent.push(q); else pages[q].sound = null; } return p;
  }).catch(e => { p.busy = null; p.failed = performance.now(); Narrator.Problem = String(e); throw e; });
}
const quiet = () => { };
class Narrator {
  static VoiceName = 'recorded caller';
  static Problem = '';
  static get Busy() { return begun && !storyDone; }
  static get AllReady() { return allReady; }
  static Clip(mission, after) { return Game.Story.length + mission * 2 + (after ? 1 : 0); }
  // Asking also fetches and unpacks the call, so it is normally ready a few frames later.
  static Ready(i) { const p = page(i); if (p.sound && rows) { return true; } if (begun && !p.busy && performance.now() - p.failed > (p.failed ? 3000 : -1)) unpack(i).then(() => { if (rows && i + 1 < rows.length) unpack(i + 1).catch(quiet); }).catch(quiet); return false; }
  static Sound(i) { return page(i).sound; }
  static Length(i) { return rows && rows[i] ? rows[i].len : 0; }
  // How many letters of the page have been spoken after this many seconds.
  static CharsAt(i, t) { let n = 0; if (rows && rows[i]) for (const [at, secs, chars] of rows[i].at) { if (t < at) break; n += Math.ceil(chars * Math.min(1, (t - at) / (secs * .92))); } return n; }
  // Give it the parsed data.json if the page already has it.
  static async Begin(data) {
    if (begun) return; begun = true; const story = typeof Game !== 'undefined' && Game.Story ? Game.Story.length : 3;
    const table = data && data.clips ? Promise.resolve(data) : get('data.json').then(r => r.json());
    const first = [table.then(d => { rows = d.clips; }), unpack(0), get('scene.mp3').then(r => r.arrayBuffer()).then(decode).then(b => { scene = b; })];
    for (let i = 1; i < story; i++) first.push(load(i));
    for (const r of await Promise.allSettled(first)) if (r.status === 'rejected') Narrator.Problem = String(r.reason);
    storyDone = true; if (!rows) return; await make();          // the rest can wait until the music is made
    let next = story, bad = 0; const lane = async () => { while (next < rows.length) { try { await load(next++); } catch (e) { bad++; } } }; await Promise.all([lane(), lane(), lane()]); allReady = !bad;
  }
}
window.Narrator = Narrator;
Audio.$test = { build, decode, sfx: () => sfx, music: () => music, scene: () => scene, sceneLoop, rows: () => rows, unpack, workerSource, live: () => g, tapped, reopen: open, pages };
})();
