{
const ART_URL = 'https://finals-game.vercel.app/';
const $ = s => document.querySelector(s);
const app = $('#app');
let view = 'home';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = {
  get(k, d) { try { const v = localStorage.getItem('eg-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('eg-' + k, JSON.stringify(v)); } catch (e) {} }
};
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2400); }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function shuffle(a, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const LETTERS = 'abcdefghijkmnpqrstuvwxyz23456789';
const newCode = () => Array.from({ length: 6 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
const toHex = s => Array.from(new TextEncoder().encode(s)).map(b => b.toString(16).padStart(2, '0')).join('');
const fromHex = h => { try { return new TextDecoder().decode(new Uint8Array((h.match(/../g) || []).map(x => parseInt(x, 16)))); } catch (e) { return ''; } };

// ---------- sound ----------
let muted = ls.get('mute', false), actx = null;
function beep(ok) {
  if (muted) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = 'triangle'; o.frequency.setValueAtTime(ok ? 660 : 220, t); if (ok) o.frequency.setValueAtTime(880, t + 0.08);
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.26);
  } catch (e) {}
}

// ---------- player ----------
let pid = ls.get('pid', null); if (!pid) { pid = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); ls.set('pid', pid); }
let pname = ls.get('name', '');
let ppts = ls.get('pts', 0);
function hdr() { $('#pname').textContent = pname || 'اكتب اسمك'; $('#ppts').textContent = ppts.toLocaleString('en'); $('#snd').textContent = muted ? 'الصوت: طافي' : 'الصوت: شغال'; }
function setName(v) { pname = String(v || '').trim().slice(0, 20); ls.set('name', pname); hdr(); return !!pname; }

// ---------- install as an app ----------
let installEvt = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (view === 'home') render(); });
addEventListener('appinstalled', () => { installEvt = null; ls.set('installed', 1); toast('تمت! اللعبة صارت بشاشتك الرئيسية'); if (view === 'home') render(); });
function installCard() {
  if (standalone() || ls.get('noinstall', 0) || ls.get('installed', 0)) return '';
  if (!installEvt && !isIOS) return '';
  return `<div class="card install"><div><b>نزّلها بجوالك مثل التطبيق</b><span>${installEvt ? 'تفتح من الشاشة الرئيسية بضغطة، وتشتغل حتى بدون نت.' : 'من سفاري: اضغط زر المشاركة <b>⬆︎</b> وبعدها «إضافة إلى الشاشة الرئيسية».'}</span></div>
    <div class="row">${installEvt ? '<button class="primary" id="install">نزّلها</button>' : ''}<button class="ghost" id="noinstall">لا شكرًا</button></div></div>`;
}

// ---------- lessons ----------
const lessons = [window.LESSON_ENG, window.LESSON_CHEM8].filter(Boolean);
let curId = ls.get('lesson', 'eng-final');
const cur = () => lessons.find(l => l.id === curId) || lessons[0];
const lessonTag = L => L.tag || (L.builtIn ? 'e' : L.id);
const lessonFromTag = t => !t || t === 'e' ? lessons[0] : lessons.find(l => (l.tag || l.id) === t);
function customLesson(d) {
  const sections = (d.sections || []).map((s, si) => ({
    id: 'c' + si, name: String(s.name || 'قسم ' + (si + 1)), group: 'custom', learn: (s.learn || []).map(String),
    gen: () => (s.questions || []).map((q, qi) => ({ id: 'c' + si + 'q' + qi, q: String(q.q || ''), o: (q.o || []).map(String), a: 0, x: String(q.x || '') })).filter(q => q.q && q.o.length >= 2)
  }));
  const ids = sections.map(s => s.id);
  return { id: d.id, title: String(d.title || 'درس'), sub: String(d.sub || ''), by: String(d.by || ''), sections, exam: [{ from: ids, n: 30, label: 'الكل' }], raw: d };
}
ls.get('mylessons', []).forEach(d => { try { lessons.push(customLesson(d)); } catch (e) {} });

// ---------- stats ----------
let stats = ls.get('stats', {});
let miss = ls.get('miss', {});
let chals = ls.get('chals', {}); // code -> {mine:{pct,points,correct,total}, opp:{name,pct,points}, role}
const GOAL = 20;
const dayKey = (o = 0) => { const d = new Date(); d.setDate(d.getDate() + o); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
let today = ls.get('today', { d: '', n: 0 }), streak = ls.get('streak', { last: '', n: 0 });
function todayN() { return today.d === dayKey() ? today.n : 0; }
function streakN() { return streak.last === dayKey() || streak.last === dayKey(-1) ? streak.n : 0; }
function countToday() {
  if (today.d !== dayKey()) today = { d: dayKey(), n: 0 };
  today.n++; ls.set('today', today);
  if (today.n === GOAL) {
    streak = { last: dayKey(), n: streak.last === dayKey(-1) ? streak.n + 1 : streak.last === dayKey() ? streak.n : 1 }; ls.set('streak', streak);
    setTimeout(() => toast(`خلصت هدف اليوم! 🔥 ${streak.n} ${streak.n === 1 ? 'يوم' : 'أيام'} ورا بعض`), 600);
  }
}
function record(q, ok) {
  countToday();
  const L = cur().id, k = q.sec + '|' + q.id;
  (stats[L] = stats[L] || {})[k] = ok ? 1 : 0;
  miss[L] = miss[L] || {};
  if (ok) delete miss[L][k]; else miss[L][k] = { id: q.id, sec: q.sec, q: q.q, o: q.o, a: q.a, fixed: q.fixed, x: q.x, ctx: q.ctx || null, sent: q.sent || null };
  ls.set('stats', stats); ls.set('miss', miss);
}
const secTotals = {};
function mastery(sec) {
  const L = cur().id, st = stats[L] || {}, key = L + sec.id;
  if (!secTotals[key]) secTotals[key] = sec.gen(rng(1)).length || 1;
  let n = 0; for (const k in st) if (k.startsWith(sec.id + '|') && st[k]) n++;
  return Math.min(1, n / secTotals[key]);
}

// ---------- db / sample ----------
let db = null, sample = null;
(async () => {
  try { if (window.claude && claude.use) db = await claude.use('db'); } catch (e) { db = null; }
  if (db) { loadSharedLessons(); if (view === 'home') render(); }
})();
// live room over PeerJS (free public broker, no accounts). The host is the hub; guests connect to it.
let peerLibP = null;
function loadPeer() {
  return peerLibP = peerLibP || new Promise((res, rej) => {
    if (window.Peer) return res(window.Peer);
    const sc = document.createElement('script');
    sc.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
    sc.onload = () => window.Peer ? res(window.Peer) : rej(new Error('peer')); sc.onerror = () => { peerLibP = null; rej(new Error('peer')); };
    document.head.appendChild(sc);
  });
}
const roomP = Promise.resolve({ join: (name, host) => new Promise(async (resolve, reject) => {
  let Peer; try { Peer = await loadPeer(); } catch (e) { return reject(e); }
  const hid = 'finalsgame-' + name;
  const peer = host ? new Peer(hid) : new Peer();
  const state = {}, fns = [], lostFns = [], msgFns = [], kept = {}, chatLog = [];
  let myId = null, mine = {}, conns = [], hostConn = null, done = false, gone = false;
  const emit = () => fns.forEach(f => { try { f(); } catch (e) {} });
  const lost = () => { if (!gone) lostFns.forEach(f => { try { f(); } catch (e) {} }); };
  const broadcast = () => conns.forEach(c => { if (c.open) c.send({ t: 'all', s: state }); });
  const api = {
    presence(p) {
      mine = { ...mine, ...p }; if (myId) state[myId] = mine;
      if (host) broadcast(); else if (hostConn && hostConn.open) hostConn.send({ t: 'me', p: mine });
      emit(); return Promise.resolve();
    },
    peers() { return Object.entries(state).map(([id, p]) => ({ peer: id, sameTab: id === myId, kind: 'viewer', presence: p })); },
    onPeers(fn, onLost) { fns.push(fn); if (onLost) lostFns.push(onLost); },
    get id() { return myId; },
    chat(text) {
      text = String(text || '').trim().slice(0, 200); if (!text) return;
      if (host) hostChat(myId, text); else if (hostConn && hostConn.open) hostConn.send({ t: 'chat', text });
    },
    send(m) { if (!host) return; kept[m.k] = m; conns.forEach(c => { if (c.open) c.send({ t: 'msg', m }); }); },
    onMsg(fn) { msgFns.push(fn); },
    leave() { gone = true; try { peer.destroy(); } catch (e) {} return Promise.resolve(); }
  };
  const hostChat = (from, text) => {
    const m = { k: 'chat', nm: String((state[from] && state[from].nm) || 'لاعب').slice(0, 20), text: String(text).slice(0, 200), from, at: Date.now() };
    chatLog.push(m); if (chatLog.length > 40) chatLog.shift();
    conns.forEach(c => { if (c.open) c.send({ t: 'msg', m }); });
    msgFns.forEach(f => { try { f(m); } catch (e) {} });
  };
  const fail = e => { if (!done) { done = true; gone = true; try { peer.destroy(); } catch (x) {} reject(e); } };
  peer.on('open', id => {
    myId = id;
    if (host) { state[id] = mine; done = true; return resolve(api); }
    hostConn = peer.connect(hid, { reliable: true });
    hostConn.on('open', () => { done = true; state[id] = mine; hostConn.send({ t: 'me', p: mine }); resolve(api); });
    hostConn.on('data', d => { if (d && d.t === 'msg' && d.m) { msgFns.forEach(f => { try { f(d.m); } catch (e) {} }); return; } if (d && d.t === 'all' && d.s) { for (const k in state) delete state[k]; Object.assign(state, d.s); state[id] = mine; emit(); } });
    hostConn.on('close', lost); hostConn.on('error', lost);
  });
  if (host) peer.on('connection', c => {
    conns.push(c);
    c.on('open', () => { c.send({ t: 'all', s: state }); ['lesson', 'qs', 'go'].forEach(k => { if (kept[k]) c.send({ t: 'msg', m: kept[k] }); }); if (chatLog.length) c.send({ t: 'msg', m: { k: 'chatlog', list: chatLog } }); });
    c.on('data', d => { if (d && d.t === 'chat' && typeof d.text === 'string') return hostChat(c.peer, d.text); if (d && d.t === 'me' && d.p && typeof d.p === 'object') { state[c.peer] = d.p; broadcast(); emit(); } });
    c.on('close', () => { delete state[c.peer]; conns = conns.filter(x => x !== c); broadcast(); emit(); });
  });
  peer.on('error', e => { if (!done) fail(e); else if (e && e.type === 'network') lost(); });
  peer.on('disconnected', () => { if (!gone) try { peer.reconnect(); } catch (e) {} });
  setTimeout(() => fail(new Error('timeout')), 15000);
}) });
(async () => { try { if (window.claude && claude.use) sample = await claude.use('sample'); } catch (e) { sample = null; } if (view === 'add') render(); })();
function withTimeout(p, ms) { return Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]); }
async function loadSharedLessons() {
  try {
    const snap = await withTimeout(db.collection('lessons').get(), 10000);
    snap.docs.forEach(d => { const v = d.data(); if (!lessons.find(l => l.id === d.id)) { try { const L = customLesson({ ...JSON.parse(v.json || '{}'), id: d.id, by: v.by }); if (L.sections.length) lessons.push(L); } catch (e) {} } });
    if (view === 'home') render();
  } catch (e) {}
}
async function saveScore(res) {
  if (!db) return;
  try {
    const ref = db.doc('players/' + pid);
    const old = await withTimeout(ref.get(), 10000);
    const o = old.exists ? old.data() : {};
    await ref.set({ name: pname || 'ضيف', total: (o.total || 0) + res.points, best: Math.max(o.best || 0, res.pct), games: (o.games || 0) + 1, at: Date.now() });
  } catch (e) {}
  if (res.code) {
    try {
      const ref = db.doc('challenges/' + res.code + '/scores/' + pid);
      const old = await withTimeout(ref.get(), 10000);
      if (!old.exists || (old.data().points || 0) < res.points) await ref.set({ name: pname || 'ضيف', points: res.points, correct: res.correct, total: res.total, at: Date.now() });
    } catch (e) {}
  }
}

// ---------- challenge links ----------
// #c-CODE-PCT-POINTS-NAMEHEX-LESSON   (invite)   #r-...  (reply with the friend's result)
const DEF_CFG = () => ({ mask: allMask(), n: 20, t: 30 });
const allMask = () => (2 ** cur().sections.length - 1);
const maskIds = m => cur().sections.filter((s, i) => m & (2 ** i)).map(s => s.id);
function cfgOf(code) { return (chals[code] && chals[code].cfg) || (G && G.opts.cfg) || null; }
// short link: #<kind><code6><pct2><points3><mask5><n2><t2><name...>  (all base36, name = 2 chars per letter)
const b36 = (v, w) => Math.max(0, Math.min(36 ** w - 1, Math.round(v))).toString(36).padStart(w, '0');
function packName(nm) {
  let o = '';
  for (const ch of [...(nm || '')].slice(0, 12)) {
    const c = ch.codePointAt(0);
    if (c >= 0x600 && c < 0x700) o += b36(c - 0x600, 2);
    else if (c >= 32 && c < 127) o += b36(256 + c, 2);
  }
  return o;
}
function unpackName(t) {
  let o = '';
  for (let i = 0; i + 1 < t.length; i += 2) { const v = parseInt(t.substr(i, 2), 36); o += String.fromCodePoint(v < 256 ? 0x600 + v : v - 256); }
  return o.trim();
}
function chalLink(kind, code, res) {
  const c = cfgOf(code) || DEF_CFG();
  const tg = lessonTag(cur());
  return ART_URL + '#' + kind + code + b36(res.pct, 2) + b36(res.points, 3) + b36(c.mask, 5) + b36(c.n, 2) + b36(c.t, 2) + packName(pname) + (tg !== 'e' ? '_' + tg : '');
}
function cfgText(c) { return cfgParts(c).join(' · '); }
function cfgParts(c) {
  if (!c) return ['20 سؤال منوع'];
  const ids = maskIds(c.mask), names = cur().sections.filter(s => ids.includes(s.id)).map(s => s.name);
  const cats = ids.length === cur().sections.length ? 'كل الفئات' : names.length <= 3 ? names.join('، ') : names.length + ' فئات';
  return [`${c.n} سؤال`, cats, c.t ? `${c.t} ثانية لكل سؤال` : 'بدون وقت'];
}
function parseHash() {
  const h = location.hash;
  let m = h.match(/^#([cr])([a-z0-9]{6})([a-z0-9]{2})([a-z0-9]{3})([a-z0-9]{5})([a-z0-9]{2})([a-z0-9]{2})([a-z0-9]*)(?:_([a-z0-9]{1,12}))?$/);
  if (m) return { kind: m[1], code: m[2], opp: { pct: parseInt(m[3], 36), points: parseInt(m[4], 36), name: unpackName(m[8]) || 'صاحبك' }, tag: m[9] || 'e', cfg: { mask: parseInt(m[5], 36), n: Math.min(100, Math.max(1, parseInt(m[6], 36))), t: parseInt(m[7], 36) } };
  m = h.match(/^#([cr])-([a-z0-9]{6})-(\d{1,3})-(\d{1,6})-([0-9a-f]{0,120})-([A-Za-z0-9]+)(?:-([0-9a-z]{1,12})-(\d{1,3})-(\d{1,3}))?$/);
  if (m) return { kind: m[1], code: m[2], opp: { pct: +m[3], points: +m[4], name: fromHex(m[5]) || 'صاحبك' }, tag: m[6], cfg: m[7] ? { mask: parseInt(m[7], 36), n: Math.min(100, Math.max(1, +m[8])), t: +m[9] } : null };
  m = h.match(/^#c-([a-z0-9]{6})$/);
  if (m) return { kind: 'c', code: m[1], opp: null, tag: 'e' };
  return null;
}
function shareBlock(kind, code, res, oppName) {
  const link = chalLink(kind, code, res);
  const msg = kind === 'c'
    ? `أتحداك! جبت ${res.pct}% و ${res.points} نقطة بـ «${cur().title}» (${cfgText(cfgOf(code))}). تقدر تغلبني؟ افتح الرابط وابدأ على طول:\n${link}`
    : `خلصت تحديك! جبت ${res.pct}% و ${res.points} نقطة. افتح الرابط وشوف منو فاز:\n${link}`;
  return `<div class="share">
    <h2>${kind === 'c' ? 'أرسل الرابط لصاحبك' : 'أرسل النتيجة لـ ' + esc(oppName)}</h2>
    <p class="note">${kind === 'c' ? 'يفتح الرابط ويلعب نفس الأسئلة بنفس الترتيب على طول، بدون كود ولا خطوات.' : 'يفتح الرابط ويشوف المقارنة بينكم.'}</p>
    <div class="row"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">أرسل بالواتساب</a><button class="primary" data-copy="${esc(msg)}">انسخ الرسالة</button></div>
  </div>`;
}
function versus(me, opp) {
  const win = me.points > opp.points ? 'me' : me.points < opp.points ? 'opp' : 'tie';
  const title = win === 'me' ? 'فزت عليه!' : win === 'opp' ? `${opp.name} فاز هالمرة` : 'تعادل!';
  const side = (n, r, w) => `<div class="vs-s ${w ? 'win' : ''}"><span class="vs-n" dir="auto">${esc(n)}</span><span class="vs-p">${esc(r.points)}</span><span class="note">${esc(r.pct)}% صح</span></div>`;
  return `<div class="vs"><h2>${esc(title)}</h2><div class="vs-row">${side(pname || 'أنت', me, win === 'me')}<span class="vs-x">ضد</span>${side(opp.name, opp, win === 'opp')}</div></div>`;
}

// ---------- building question sets ----------
function prep(q, sec, r) {
  const o = q.o.map((t, i) => ({ t, c: i === (q.a || 0) }));
  const opts = q.fixed ? o : shuffle(o, r);
  return { ...q, sec, opts, ans: opts.findIndex(x => x.c) };
}
function fromSections(ids, n, r, prefer) {
  const L = cur(); let pool = [];
  ids.forEach(id => { const s = L.sections.find(x => x.id === id); if (s) pool = pool.concat(s.gen(r).map(q => ({ q, s: s.id }))); });
  pool = shuffle(pool, r);
  if (prefer) { const st = stats[L.id] || {}; pool.sort((a, b) => (st[a.s + '|' + a.q.id] || 0) - (st[b.s + '|' + b.q.id] || 0)); }
  return pool.slice(0, n).map(p => prep(p.q, p.s, r));
}
function buildExam(r, scale) {
  const out = [];
  cur().exam.forEach(part => { const n = Math.max(1, Math.round(part.n * scale)); fromSections(part.from, n, r).forEach(q => { q.part = part.label; out.push(q); }); });
  return out;
}

// ---------- game ----------
let G = null, timerId = null, autoId = null;
const TLIM = 30;
function start(mode, opts = {}) {
  clearTimeout(autoId);
  const seed = opts.code ? hash(opts.code + cur().id) : (Math.random() * 1e9) | 0;
  const r = rng(seed);
  let qs;
  if (mode === 'sec') qs = fromSections([opts.sec], 15, r, true);
  else if (mode === 'exam') qs = buildExam(r, 1);
  else if (mode === 'chal' && opts.cfg) { const ids = maskIds(opts.cfg.mask); qs = fromSections(ids.length ? ids : maskIds(allMask()), opts.cfg.n, r); }
  else if (mode === 'quick' || mode === 'chal') qs = buildExam(r, 1 / 3);
  else if (mode === 'miss') { const m = Object.values(miss[cur().id] || {}); qs = shuffle(m, r).slice(0, 20).map(q => prep(q, q.sec, r)); }
  if (!qs || !qs.length) { toast('ما في أسئلة هني'); return; }
  G = { mode, opts, qs, i: 0, pts: 0, streak: 0, best: 0, correct: 0, answers: [], timed: mode === 'quick' || (mode === 'chal' && (!opts.cfg || opts.cfg.t > 0)), tlim: mode === 'chal' && opts.cfg ? opts.cfg.t || 30 : 30 };
  view = 'quiz'; render(); scrollTo(0, 0);
}
function answer(k) {
  const q = G.qs[G.i]; if (q.done) return;
  clearInterval(timerId);
  q.done = true; q.pick = k;
  const ok = k === q.ans;
  let gain = 0;
  if (ok) {
    G.streak++; G.best = Math.max(G.best, G.streak); G.correct++;
    gain = 100 + (G.timed ? Math.round(50 * Math.max(0, G.left) / G.tlim) : 0) + Math.min(G.streak - 1, 5) * 10;
    G.pts += gain;
  } else G.streak = 0;
  q.gain = gain; beep(ok);
  record(q, ok);
  G.answers[G.i] = ok;
  if (G.opts.live) pres({ i: G.i + 1, pts: G.pts, cor: G.correct, tot: G.qs.length });
  renderQuiz();
  if (G.opts.live) { liveCheck(); return; }
  if (ok && G.timed) { const at = G.i; autoId = setTimeout(() => { if (view === 'quiz' && G.i === at) next(); }, 1100); }
}
function next() { clearTimeout(autoId); G.i++; if (G.i >= G.qs.length) finish(); else { renderQuiz(); scrollTo(0, 0); } }
function finish() {
  clearInterval(timerId);
  const res = { points: G.pts, correct: G.correct, total: G.qs.length, pct: Math.round(100 * G.correct / G.qs.length), code: G.opts.live ? null : G.opts.code || null };
  if (G.opts.live) pres({ ph: 'done', i: G.qs.length, pts: G.pts, cor: G.correct, tot: G.qs.length });
  ppts += G.pts; ls.set('pts', ppts); hdr();
  if (res.code) {
    const c = chals[res.code] || { role: G.opts.opp ? 'guest' : 'host' };
    if (!c.mine || c.mine.points < res.points) c.mine = { pct: res.pct, points: res.points };
    if (G.opts.opp) c.opp = G.opts.opp;
    if (G.opts.cfg) c.cfg = G.opts.cfg;
    chals[res.code] = c; ls.set('chals', chals);
  }
  G.res = res; view = 'result'; render(); scrollTo(0, 0);
  saveScore(res).then(() => { if (res.code && view === 'result') loadChalBoard(res.code); });
}

// ---------- live match (room) ----------
let live = null;
const packCfg = c => ({ m: c.mask, n: c.n, t: c.t, l: lessonTag(cur()) });
const unpackCfg = c => c && typeof c === 'object' ? { mask: +c.m || 0, n: Math.min(100, Math.max(1, +c.n || 20)), t: [0, 15, 30, 60].includes(+c.t) ? +c.t : 30, l: String(c.l || 'e') } : null;
function pres(p) { if (live && live.rm) live.rm.presence(p).catch(() => {}); }
function players() {
  if (!live || !live.rm) return [];
  const seen = new Set();
  return live.rm.peers().filter(p => p.presence && typeof p.presence.nm === 'string' && p.kind === 'viewer' && !seen.has(p.peer) && seen.add(p.peer)).map(p => ({ peer: p.peer, me: p.sameTab, nm: String(p.presence.nm).slice(0, 20), host: !!p.presence.host, ph: String(p.presence.ph || ''), rd: +p.presence.rd || 0, i: +p.presence.i || 0, pts: +p.presence.pts || 0, cor: +p.presence.cor || 0, tot: +p.presence.tot || 0, cfg: p.presence.cfg }));
}
const hostOf = () => players().find(p => p.host && !p.me);
async function liveJoin(code, host, cfg) {
  live = { code, host, cfg: cfg || null, rd: 0, lastRd: -1, rm: null, st: 'connecting' };
  view = 'lobby'; render(); scrollTo(0, 0);
  const R = await Promise.race([roomP, new Promise(r => setTimeout(() => r(null), 20000))]);
  if (!live || live.code !== code) return;
  if (!R) { live.st = 'none'; return render(); }
  try { live.rm = await R.join(code, host); } catch (e) { if (live && live.code === code) { live.st = 'none'; render(); } return; }
  if (!live || live.code !== code) return;
  live.st = 'ok';
  chatLog = []; chatUnread = 0; chatOpen = false; chatRender();
  if (live.rm.onMsg) live.rm.onMsg(onLiveMsg);
  live.rm.onPeers(onLive, () => { if (live) { live.st = 'lost'; if (view === 'lobby') render(); } });
  pres({ nm: pname || 'لاعب', host, ph: 'lobby', rd: 0, cfg: host ? packCfg(cfg) : null });
  if (host && !cur().builtIn && cur().raw && live.rm.send) live.rm.send({ k: 'lesson', d: cur().raw });
  if (view === 'lobby') render();
}
function onLive() {
  if (!live) return;
  if (live.host) liveCheck();
  if (view === 'lobby') render();
  else if (view === 'quiz' || view === 'result') { const el = $('#race'); if (el) el.innerHTML = raceHTML(); const w = $('#wait'); if (w && !(live.host && live.adv)) w.textContent = waitText(); }
}
// host builds the questions once and sends them as they are; everyone moves to the next question together
const packQ = q => { const o = {}; for (const k in q) if (!['done', 'pick', 'gain'].includes(k)) o[k] = q[k]; return o; };
function startLive() {
  live.lastRd = live.rd; chatOpen = false;
  start('chal', { code: live.code + 'r' + live.rd, cfg: live.cfg, live: true });
  if (!G || !G.opts.live) return;
  if (!cur().builtIn && cur().raw) live.rm.send({ k: 'lesson', d: cur().raw });
  const secName = id => (cur().sections.find(x => x.id === id) || {}).name;
  live.rm.send({ k: 'qs', rd: live.rd, qs: G.qs.map(q => ({ ...packQ(q), part: q.part || secName(q.sec) })), timed: G.timed, tlim: G.tlim });
  live.rm.send({ k: 'go', rd: live.rd, i: 0 });
  pres({ ph: 'play', rd: live.rd, i: 0, pts: 0, cor: 0, tot: G.qs.length, cfg: packCfg(live.cfg) });
}
function startFromHost(m) {
  clearTimeout(autoId); clearInterval(timerId);
  live.lastRd = live.rd = m.rd;
  G = { mode: 'chal', opts: { code: live.code + 'r' + m.rd, cfg: live.cfg, live: true }, qs: m.qs.map(q => ({ ...q })), i: 0, pts: 0, streak: 0, best: 0, correct: 0, answers: [], timed: !!m.timed, tlim: +m.tlim || 30 };
  chatOpen = false; view = 'quiz'; render(); scrollTo(0, 0);
  pres({ ph: 'play', rd: m.rd, i: 0, pts: 0, cor: 0, tot: G.qs.length });
}
function onLiveMsg(m) {
  if (!live || !m) return;
  if (m.k === 'chat') return onChat(m);
  if (m.k === 'lesson' && m.d && m.d.id && !live.host) {
    try { const had = lessons.some(l => l.id === m.d.id); const L = saveLesson(m.d); curId = L.id; ls.set('lesson', curId); if (!had) toast('انحفظ عندك درس «' + L.title + '»'); if (view === 'lobby') render(); } catch (e) {}
    return;
  }
  if (m.k === 'chatlog' && Array.isArray(m.list)) { chatLog = m.list.slice(-40).map(x => ({ nm: String(x.nm || ''), text: String(x.text || ''), me: x.from === live.rm.id })); return chatRender(); }
  if (live.host) return;
  if (m.k === 'qs' && Array.isArray(m.qs) && m.qs.length && m.rd !== live.lastRd) return startFromHost(m);
  if (m.k === 'go' && G && G.opts.live && m.rd === live.rd) goTo(+m.i);
}
function goTo(i) {
  if (!G || i <= G.i) return;
  clearTimeout(autoId); clearInterval(timerId);
  for (let j = G.i; j < i && j < G.qs.length; j++) { const q = G.qs[j]; if (!q.done) { q.done = true; q.pick = -1; q.gain = 0; G.answers[j] = false; G.streak = 0; } }
  if (i >= G.qs.length) return finish();
  G.i = i; renderQuiz(); scrollTo(0, 0);
}
function waitingFor() { return G ? players().filter(p => p.ph === 'play' && p.i <= G.i) : []; }
function liveCheck() {
  if (!live || !live.host || !G || !G.opts.live || view !== 'quiz' || live.adv) return;
  const q = G.qs[G.i]; if (!q || !q.done) return;
  if (waitingFor().length) { const el = $('#wait'); if (el) el.textContent = waitText(); return; }
  live.adv = setTimeout(() => {
    live.adv = null; if (!G || !G.opts.live) return;
    const i = G.i + 1; live.rm.send({ k: 'go', rd: live.rd, i });
    if (i >= G.qs.length) finish(); else { G.i = i; renderQuiz(); scrollTo(0, 0); }
  }, 2200);
  const el = $('#wait'); if (el) el.textContent = 'كلكم جاوبتوا، السؤال الجاي بعد ثانيتين…';
}
function waitText() { const w = waitingFor().filter(p => !p.me); return w.length ? 'بانتظار ' + w.map(p => p.nm).join(' و ') + ' يجاوب…' : 'السؤال الجاي يطلع لكم مع بعض…'; }
function raceHTML() {
  const ps = players(); if (!ps.length) return '<span class="note">ما في أحد متصل للحين</span>';
  const max = Math.max(100, ...ps.map(p => p.pts));
  ps.sort((a, b) => b.pts - a.pts);
  const lead = ps.length > 1 && ps[0].pts > ps[1].pts;
  return ps.map((p, k) => `<div class="rrow ${p.me ? 'me' : ''}"><span class="rn" dir="auto">${k === 0 && lead ? '1. ' : ''}${esc(p.nm)}${p.me ? ' (أنت)' : ''}</span><span class="meter"><i style="width:${100 * p.pts / max}%"></i></span><span class="rp">${p.pts}</span><span class="note">${p.ph === 'done' ? 'خلص' : p.ph === 'play' ? 'سؤال ' + Math.min(p.i + 1, p.tot || p.i + 1) + (p.tot ? '/' + p.tot : '') : 'ينتظر'}</span></div>`).join('');
}
function liveLink() { return ART_URL + '?r=' + live.code; }
function renderLobby() {
  if (!live) return goHome();
  const ps = players(), others = ps.filter(p => !p.me), h = hostOf();
  let body;
  if (live.st === 'connecting') body = '<p class="note">جاري الاتصال…</p>';
  else if (live.st === 'none' || live.st === 'lost') body = live.host
    ? `<p>${live.st === 'lost' ? 'انقطع الاتصال.' : 'ما قدرت أفتح الغرفة.'} تأكد إن النت شغال وجرب مرة ثانية.</p><button class="primary" data-go="setup">جرب مرة ثانية</button>`
    : `<p>${live.st === 'lost' ? 'انقطع الاتصال بصاحبك.' : 'ما لقيت غرفة بالكود ' + esc(live.code) + '.'}</p><p class="note">تأكد من الكود، ولازم صاحبك يكون فاتح الغرفة بنفس الوقت.</p><div class="row" style="justify-content:center"><button class="primary" id="liveretry">جرب مرة ثانية</button><button data-go="join">اكتب كود ثاني</button></div>`;
  else if (live.host) {
    const msg = `تعال العب ضدي الحين بـ ${cur().title}!
افتح finals-game.vercel.app واضغط «ادخل بكود» واكتب الكود: ${live.code}
أو افتح الرابط على طول: ${liveLink()}`;
    body = `<div class="bigcode"><span class="note">الكود</span><b dir="ltr">${esc(live.code)}</b><span class="note">صاحبك يفتح <b dir="ltr">finals-game.vercel.app</b> ويضغط «ادخل بكود»</span></div>
      <div class="steps"><span class="${others.length ? 'done' : 'now'}">1. عطه الكود</span><span class="${others.length ? 'done' : ''}">2. ينتظر يدخل</span><span class="${others.length ? 'now' : ''}">3. اضغط ابدأ</span></div>
      <div class="row" style="justify-content:center"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">أرسل بالواتساب</a><button data-copy="${esc(live.code)}">انسخ الكود</button></div>
      <div class="chips" style="justify-content:center">${cfgParts(live.cfg).map(t => `<span class="cfgline" dir="auto">${esc(t)}</span>`).join('')}</div>
      <div class="plist">${ps.map(p => `<span class="pl ${p.me ? 'me' : ''}" dir="auto">${esc(p.nm)}${p.me ? ' (أنت)' : ''}</span>`).join('')}${others.length ? '' : '<span class="pl wait">بانتظار صاحبك…</span>'}</div>
      <button class="primary go" id="livego" ${others.length ? '' : 'disabled'}>${others.length ? 'ابدأ اللعب (' + ps.length + ' لاعبين)' : 'بانتظار أحد يدخل'}</button>`;
  } else {
    body = `${h ? `<p class="big-n" dir="auto">${esc(h.nm)} عازمك</p>` : '<p class="note">بانتظار صاحبك اللي أرسل الرابط…</p>'}
      ${h && unpackCfg(h.cfg) ? `<div class="chips" style="justify-content:center">${(() => { const c = unpackCfg(h.cfg), L = lessonFromTag(c.l), k = curId; if (L) curId = L.id; const t = cfgParts(c); curId = k; return t; })().map(t => `<span class="cfgline" dir="auto">${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="plist">${ps.map(p => `<span class="pl ${p.me ? 'me' : ''}" dir="auto">${esc(p.nm)}${p.me ? ' (أنت)' : ''}</span>`).join('')}</div>
      <p class="pulse">أول ما ${h ? esc(h.nm) : 'صاحبك'} يضغط ابدأ، تبدأ اللعبة عندك على طول</p>`;
  }
  app.innerHTML = `<main><div class="quiz"><div class="card invite"><p class="kick">لعب مباشر</p><h1>${live.host ? 'غرفتك جاهزة' : live.st === 'none' || live.st === 'lost' ? 'ما قدرت تدخل' : live.st === 'connecting' ? 'جاري الدخول…' : 'دخلت الغرفة'}</h1>${body}<button class="ghost" data-go="home">طلع</button></div></div></main>`;
}
function leaveLive() { setTimeout(chatShow, 0); if (live && live.adv) clearTimeout(live.adv); if (live && live.rm) live.rm.leave().catch(() => {}); live = null; }

// ---------- live chat ----------
let chatLog = [], chatOpen = false, chatUnread = 0;
const QUICK = ['يلا!', 'صعبة هذي', 'سهلة 😎', 'حظ أوفر', 'أحسنت 👏', 'جولة ثانية؟'];
function chatShow() {
  const el = $('#chat'); if (!el) return;
  const on = !!(live && live.st === 'ok' && (view === 'lobby' || view === 'quiz' || view === 'result'));
  el.hidden = !on; if (!on) return;
  const n = $('#chatn'); n.textContent = chatUnread; n.hidden = !chatUnread;
  $('#chatp').hidden = !chatOpen;
}
function chatRender() {
  const lg = $('#clog'); if (!lg) return;
  lg.innerHTML = chatLog.length ? chatLog.map(m => `<div class="cm ${m.me ? 'me' : ''}"><b dir="auto">${esc(m.me ? 'أنت' : m.nm)}</b><span dir="auto">${esc(m.text)}</span></div>`).join('') : '<p class="note">قولوا شي لبعض…</p>';
  lg.scrollTop = lg.scrollHeight;
}
function onChat(m) {
  const mine = live && live.rm && m.from === live.rm.id;
  chatLog.push({ nm: String(m.nm || ''), text: String(m.text || ''), me: mine }); if (chatLog.length > 40) chatLog.shift();
  chatRender();
  if (!chatOpen && !mine) { chatUnread++; const pk = $('#chatpeek'); if (pk) { pk.textContent = m.nm + ': ' + m.text; pk.classList.add('on'); clearTimeout(onChat.t); onChat.t = setTimeout(() => pk.classList.remove('on'), 3500); } }
  chatShow();
}
function chatSend(t) { if (live && live.rm && live.rm.chat) live.rm.chat(t); }

// ---------- rendering ----------
function render() {
  setTimeout(chatShow, 0);
  hdr(); clearInterval(timerId);
  const f = { home: renderHome, quiz: renderQuiz, result: renderResult, learn: renderLearn, code: renderCode, board: renderBoard, add: renderAdd, name: renderName, invite: renderInvite, reply: renderReply, setup: renderSetup, lobby: renderLobby, join: renderJoin }[view] || renderHome;
  f();
}
const GROUPS = { grammar: 'القواعد', exam: 'أقسام الامتحان', vocab: 'الكلمات', custom: 'الأقسام', gas1: 'المفاهيم', gas2: 'القوانين' };
function heroArt() {
  return `<svg viewBox="0 0 320 220" aria-hidden="true"><rect x="20" y="30" width="280" height="170" rx="26" fill="#0f4a4b"/><path d="M160 178 C92 132 70 104 70 78 C70 56 88 40 110 40 C132 40 148 54 160 70 C172 54 188 40 210 40 C232 40 250 56 250 78 C250 104 228 132 160 178Z" fill="#ff5d5d"/><path d="M40 112 H110 L124 84 L140 142 L156 98 L168 120 H280" fill="none" stroke="#ffc83d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g font-family="Lalezar" font-size="22" fill="#fff"><text x="34" y="28">A+</text><text x="262" y="214">100%</text></g><circle cx="270" cy="40" r="16" fill="#ffc83d"/><path d="M262 40 l6 6 l11 -12" stroke="#3a2a00" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
}
function renderHome() {
  const L = cur(), mcount = Object.keys(miss[L.id] || {}).length;
  const groups = {};
  L.sections.forEach(s => { (groups[s.group] = groups[s.group] || []).push(s); });
  for (const g in groups) groups[g].sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0));
  const total = L.sections.length ? Math.round(100 * L.sections.reduce((a, s) => a + mastery(s), 0) / L.sections.length) : 0;
  const recent = Object.entries(chals).filter(([, c]) => c.mine && c.opp).slice(-3).reverse();
  app.innerHTML = `<section class="hero"><div class="in"><div>

    <h1>${pname ? 'هلا ' + esc(pname) + '!' : esc(L.title)}</h1>
    <div class="goal" title="هدف اليوم: ${GOAL} سؤال"><span>هدف اليوم <b>${Math.min(todayN(), GOAL)}/${GOAL}</b></span><span class="meter"><i style="width:${Math.min(100, 100 * todayN() / GOAL)}%"></i></span><span>${streakN() ? '🔥 ' + streakN() + (streakN() === 1 ? ' يوم' : ' أيام') : 'ابدأ سلسلتك'}</span></div><p>${esc(L.sub)}. فاهم <b style="color:var(--sun)">${total}%</b> من المادة. جاوب، افهم الشرح، وجمّع نقاط.</p>
    <div class="big">
      <button class="b1" data-start="quick"><b>العب</b><span>20 سؤال منوع من كل المادة</span></button>
      <button class="b2" data-go="setup"><b>تحدى صاحبك</b><span>افتح غرفة وعطه الكود</span></button>
      <button class="b3" data-go="join"><b>ادخل بكود</b><span>صاحبك عطاك كود؟ اكتبه هني</span></button>
      <button class="b4" data-start="miss" ${mcount ? '' : 'disabled'}><b>راجع أخطائك</b><span>${mcount ? mcount + ' سؤال غلطت فيه' : 'ما عندك أخطاء للحين'}</span></button>
    </div></div>${heroArt()}</div></section>
  <main>
    ${installCard()}
    ${recent.length ? `<h2>آخر تحدياتك</h2><div class="grid">${recent.map(([code, c]) => { const w = c.mine.points > c.opp.points ? 'فزت' : c.mine.points < c.opp.points ? 'خسرت' : 'تعادل'; return `<div class="card mini"><b dir="auto">ضد ${esc(c.opp.name)}</b><span>${w} · ${esc(c.mine.points)} مقابل ${esc(c.opp.points)}</span></div>`; }).join('')}</div>` : ''}
    <h2 style="margin-top:6px">المادة</h2><div class="chips lessons">${lessons.map(x => `<button class="chip ${x.id === L.id ? 'on' : ''}" data-lesson="${esc(x.id)}" dir="auto">${esc(x.short || (x.builtIn ? 'English' : x.title))}</button>`).join('')}<button class="chip add" id="addnew">+ أضف ملف</button></div>
    ${L.builtIn ? '' : `<p class="note">درس أضفته أنت · ${L.sections.reduce((a, s) => a + s.gen().length, 0)} سؤال · <button class="linkbtn" id="moreq">زيد أسئلة</button> · <button class="linkbtn" id="delles">احذفه</button></p>`}
    <div class="row" style="margin-top:18px"><button data-start="exam">اختبار شامل (${L.exam.reduce((a, p) => a + p.n, 0)} سؤال)</button><button data-go="learn">${L.learnLabel || (L.builtIn ? 'ملخص القواعد' : 'الملخص')}</button></div><h2>اختار فئة</h2>
    ${Object.entries(groups).map(([g, ss]) => `<h3 class="gh">${GROUPS[g] || g}</h3><div class="grid">${ss.map(s => { const m = Math.round(mastery(s) * 100); return `<button class="sec ${s.top ? 'hl' : ''}" data-sec="${esc(s.id)}"><span class="t en" dir="auto">${esc(s.name)}</span><span class="meter"><i style="width:${m}%"></i></span><span class="m"><span>فاهمه ${m}%</span><span>${m >= 100 ? 'تمام' : 'ابدأ'}</span></span></button>`; }).join('')}</div>`).join('')}
    <p class="note" style="margin-top:20px">كل جولة تدريب تعطيك أول شي الأسئلة اللي ما جاوبتها صح للحين. لين توصل كل الأقسام 100% تكون غطيت كل شي بالملف.</p>
  </main>`;
}
function qText(q) {
  if (q.sent) {
    // find each part as a whole phrase in the raw sentence, without overlaps, then build the markup once
    const raw = q.sent, spans = [];
    const isW = c => /[A-Za-z0-9°]/.test(c || '');
    q.opts.forEach((o, k) => {
      if (o.t === 'No error') return;
      let from = 0, i;
      while ((i = raw.indexOf(o.t, from)) >= 0) {
        const j = i + o.t.length;
        const edge = (!isW(o.t[0]) || !isW(raw[i - 1])) && (!isW(o.t[o.t.length - 1]) || !isW(raw[j]));
        if (edge && !spans.some(sp => i < sp.j && j > sp.i)) { spans.push({ i, j, k }); break; }
        from = i + 1;
      }
    });
    spans.sort((a, b) => a.i - b.i);
    let s = '', at = 0;
    for (const sp of spans) { s += esc(raw.slice(at, sp.i)) + `<u>${esc(raw.slice(sp.i, sp.j))}<sub>${'ABCDE'[sp.k]}</sub></u>`; at = sp.j; }
    s += esc(raw.slice(at));
    return `<p class="note" style="margin:0 0 6px">حدد الجزء الغلط (أو No error)</p><p class="qt en" dir="ltr">${s}</p>`;
  }
  return `<p class="qt" dir="auto">${esc(q.q)}</p>`;
}
function renderQuiz() {
  const q = G.qs[G.i], n = G.qs.length;
  const modeName = { sec: (cur().sections.find(s => s.id === G.opts.sec) || {}).name, exam: 'اختبار شامل', quick: 'جولة سريعة', chal: G.opts.live ? 'لعب مباشر' : G.opts.opp ? 'تحدي ضد ' + G.opts.opp.name : 'تحديك', miss: 'مراجعة الأخطاء' }[G.mode];
  const ok = q.pick === q.ans;
  const fb = q.done ? `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'صح! +' + q.gain : q.pick === -1 ? 'خلص الوقت' : 'غلط'}</b>${!ok ? `الجواب: <span class="en">${esc(q.opts[q.ans].t)}</span>\n` : ''}<span dir="auto">${esc(q.x)}</span></div>${G.opts.live ? `<p class="note pulse" id="wait" style="margin-top:12px">${esc(waitText())}</p>` : `<div class="row" style="margin-top:12px"><button class="primary" id="nx">${G.i + 1 < n ? 'التالي' : 'النتيجة'}</button>${ok && G.timed ? '<span class="note">ينقلك تلقائي…</span>' : ''}</div>`}` : '';
  app.innerHTML = `<main><div class="quiz">
    <div class="qtop"><button class="ghost" id="quit">خروج</button><span dir="auto">${esc(modeName || '')}</span><span class="sp"></span>${q.part ? `<span class="en">${esc(q.part)}</span>` : ''}<span>${G.i + 1} / ${n}</span>${G.streak > 1 ? `<span class="hot">سلسلة ${G.streak}</span>` : ''}<b style="color:var(--acc)">${G.pts}</b></div>
    ${G.opts.live ? `<div class="race live" id="race">${raceHTML()}</div>` : ''}
    ${G.opts.opp ? `<div class="race"><span dir="auto">${esc(G.opts.opp.name)}: ${esc(G.opts.opp.points)}</span><span class="meter"><i style="width:${Math.min(100, 100 * G.pts / Math.max(1, G.opts.opp.points))}%;background:${G.pts > G.opts.opp.points ? 'var(--ok)' : 'var(--sun)'}"></i></span><span>${G.pts > G.opts.opp.points ? 'متقدم عليه!' : 'باقي ' + (G.opts.opp.points - G.pts)}</span></div>` : ''}
    <div class="prog"><i style="width:${100 * (G.i + (q.done ? 1 : 0)) / n}%"></i></div>
    ${G.timed && !q.done ? `<div class="timer"><i id="tm" style="width:100%"></i></div><p class="note" style="margin:-8px 0 8px">باقي <b id="secs">${G.tlim}</b> ثانية · الجواب الصح = 100 نقطة + بونص السرعة والسلسلة</p>` : ''}
    <div class="card ${q.done ? '' : 'pop'}">
      ${q.ctx ? `<div class="ctx en" dir="ltr">${esc(q.ctx)}</div>` : ''}
      ${qText(q)}
      <div class="opts">${q.opts.map((o, k) => `<button class="opt ${q.done ? (k === q.ans ? 'ok' : k === q.pick ? 'bad' : '') : ''}" data-k="${k}" ${q.done ? 'disabled' : ''}><span class="k">${'ABCDE'[k]}</span><span dir="auto">${esc(o.t)}</span></button>`).join('')}</div>
      ${fb}
    </div></div></main>`;
  if (G.timed && !q.done) {
    G.left = G.tlim; const t0 = Date.now();
    timerId = setInterval(() => { G.left = G.tlim - (Date.now() - t0) / 1000; const el = $('#tm'); if (el) el.style.width = Math.max(0, 100 * G.left / G.tlim) + '%'; const sl = $('#secs'); if (sl) sl.textContent = Math.max(0, Math.ceil(G.left)); if (G.left <= 0) answer(-1); }, 100);
  }
}
function renderResult() {
  const r = G.res, c = r.code ? chals[r.code] : null;
  const msg = r.pct >= 95 ? 'فل مارك! جاهز للفاينل' : r.pct >= 80 ? 'ممتاز، باقي شوي وتوصل للكامل' : r.pct >= 60 ? 'زين، راجع أخطاءك تحت' : 'لا تشيل هم، راجع الملخص وعيد';
  const parts = {};
  G.qs.forEach((q, i) => { const p = q.part || (cur().sections.find(s => s.id === q.sec) || {}).name || ''; parts[p] = parts[p] || [0, 0]; parts[p][1]++; if (G.answers[i]) parts[p][0]++; });
  const wrong = G.qs.filter((q, i) => !G.answers[i]);
  let top = '';
  if (G.opts.live) top = `<div class="card"><h2 style="margin:0 0 8px">الترتيب المباشر</h2><div class="race live" id="race">${raceHTML()}</div><div class="row" style="margin-top:12px">${live && live.host ? '<button class="primary" id="liveagain">جولة ثانية</button>' : `<span class="note pulse">إذا ${esc((hostOf() || {}).nm || 'صاحبك')} بدأ جولة ثانية تبدأ عندك على طول</span>`}</div></div>`;
  else if (r.code && G.opts.opp) top = `<div class="card">${versus(r, G.opts.opp)}${shareBlock('r', r.code, r, G.opts.opp.name)}<div class="row" style="margin-top:10px"><button data-go="setup">تحدي جديد ضده</button></div></div>`;
  else if (r.code) top = `<div class="card">${shareBlock('c', r.code, r)}</div>`;
  app.innerHTML = `<main><div class="quiz">
    ${top}
    <div class="card" style="margin-top:${top ? 14 : 0}px"><h2 style="margin:0">${msg}</h2>
      <div class="row" style="margin-top:10px"><span class="score">${r.pct}%</span><span>${r.correct} من ${r.total} صح</span></div>
      <div class="stat"><div><b>${r.points}</b>نقطة</div><div><b>${G.best}</b>أطول سلسلة</div><div><b>${ppts.toLocaleString('en')}</b>مجموع نقاطك</div></div>
      ${Object.keys(parts).length > 1 ? `<div class="parts">${Object.entries(parts).map(([p, [a, b]]) => `<div class="pr"><span class="en" dir="auto">${esc(p)}</span><span class="meter"><i style="width:${100 * a / b}%"></i></span><span>${a}/${b}</span></div>`).join('')}</div>` : ''}
      <div class="row" style="margin-top:14px">${r.code || G.opts.live ? '' : '<button class="primary" id="again">العب مرة ثانية</button><button data-go="setup">تحدى صاحبك</button>'}<button data-go="home">الرئيسية</button></div>
    </div>
    ${r.code && db ? '<div class="card" style="margin-top:14px"><h2 style="margin:0 0 8px">كل اللي لعبوا هالتحدي</h2><div id="cboard" class="note">جاري التحميل…</div></div>' : ''}
    ${wrong.length ? `<h2>راجع أخطاءك (${wrong.length})</h2><div class="card">${wrong.map(q => `<div class="miss"><div dir="auto">${esc(q.sent || q.q)}</div>${q.pick >= 0 ? `<div class="w en" dir="auto">${esc(q.opts[q.pick].t)}</div>` : ''}<div class="a en" dir="auto">${esc(q.opts[q.ans].t)}</div><div class="x" dir="auto">${esc(q.x)}</div></div>`).join('')}</div>` : ''}
  </div></main>`;
  if (r.code) loadChalBoard(r.code);
}
async function loadChalBoard(code) {
  const el = $('#cboard'); if (!el || !db) return;
  try {
    const snap = await withTimeout(db.collection('challenges/' + code + '/scores').get(), 10000);
    const rows = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.points - a.points);
    if (!rows.length) { el.textContent = 'محد لعب للحين.'; return; }
    el.innerHTML = `<table><tr><th>#</th><th>الاسم</th><th>صح</th><th>نقاط</th></tr>${rows.map((x, i) => `<tr class="${x.id === pid ? 'me' : ''}"><td>${i + 1}</td><td>${esc(x.name)}</td><td>${esc(x.correct)}/${esc(x.total)}</td><td>${esc(x.points)}</td></tr>`).join('')}</table>`;
  } catch (e) { el.textContent = 'ما قدرت أحمّل الترتيب.'; }
}
// someone opened an invite link
let inv = null;
function renderInvite() {
  const L = lessonFromTag(inv.tag), c = chals[inv.code];
  const own = c && c.role === 'host' && c.mine;
  if (own) {
    app.innerHTML = `<main><div class="quiz"><div class="card">${shareBlock('c', inv.code, c.mine)}<div class="row" style="margin-top:10px"><button data-go="home">الرئيسية</button></div></div></div></main>`;
    return;
  }
  app.innerHTML = `<main><div class="quiz"><div class="card invite">
    <p class="kick">جاك تحدي!</p>
    <h1 dir="auto">${inv.opp ? esc(inv.opp.name) + ' يتحداك' : 'تحدي جديد'}</h1>
    ${inv.opp ? `<p>جاب <b>${esc(inv.opp.pct)}%</b> و <b>${esc(inv.opp.points)}</b> نقطة${L ? ' بـ «' + esc(L.title) + '»' : ''}. نفس الأسئلة بنفس الترتيب تنتظرك. تقدر تغلبه؟</p>` : ''}
    ${L ? `<div class="chips" style="justify-content:center">${(() => { const k = curId; curId = L.id; const t = cfgParts(inv.cfg); curId = k; return t; })().map(t => `<span class="cfgline" dir="auto">${esc(t)}</span>`).join('')}</div>` : ''}
    ${L ? `<label for="nm">اسمك</label><input id="nm" maxlength="20" value="${esc(pname)}" placeholder="اكتب اسمك" autocomplete="nickname">
    <button class="primary go" id="accept">يلا ابدأ التحدي</button>
    <p class="note">كل جواب صح = 100 نقطة. كل ما جاوبت أسرع تاخذ بونص لين 50، والسلسلة الصح تعطيك بونص لين 50.</p>` : '<p class="note">هالتحدي من درس مو موجود عندك. اطلب من صاحبك يتأكد إن الدرس محفوظ للكل.</p>'}
    ${c && c.mine ? `<p class="note">لعبت هالتحدي قبل وجبت ${esc(c.mine.points)} نقطة. تقدر تعيد.</p>` : ''}
  </div></div></main>`;
  const nm = $('#nm'); if (nm && !pname) nm.focus();
}
// the challenger opened the reply link
function renderReply() {
  const c = chals[inv.code] || {};
  const me = c.mine;
  app.innerHTML = `<main><div class="quiz"><div class="card">
    ${me ? versus(me, inv.opp) : `<h2 dir="auto">${esc(inv.opp.name)} خلص التحدي</h2><p>جاب ${esc(inv.opp.pct)}% و ${esc(inv.opp.points)} نقطة.</p>`}
    <div class="row" style="margin-top:12px"><button class="primary" data-go="setup">تحدي جديد</button><button data-go="home">الرئيسية</button></div>
  </div></div></main>`;
  if (me) { c.opp = inv.opp; chals[inv.code] = c; ls.set('chals', chals); }
}
let setup = ls.get('setup', null);
function renderSetup() {
  const L = cur();
  if (!setup || setup.lesson !== L.id) setup = { lesson: L.id, ...DEF_CFG() };
  const on = i => !!(setup.mask & (2 ** i));
  const avail = maskIds(setup.mask).reduce((a, id) => a + (secTotals[L.id + id] || (mastery(L.sections.find(s => s.id === id)), secTotals[L.id + id]) || 0), 0);
  const groups = {};
  L.sections.forEach((s, i) => { (groups[s.group] = groups[s.group] || []).push([s, i]); });
  for (const g in groups) groups[g].sort((a, b) => (b[0].top ? 1 : 0) - (a[0].top ? 1 : 0));
  const presets = [['all', 'كل شي']].concat(Object.keys(groups).length > 1 ? Object.keys(groups).map(g => [g, GROUPS[g] || g]) : []).concat([['none', 'مسح']]);
  app.innerHTML = `<main><div class="quiz"><div class="row"><h2 style="flex:1">تحدى صاحبك</h2><button data-go="home">رجوع</button></div>
    <div class="card"><label for="nm">اسمك</label><input id="nm" maxlength="20" value="${esc(pname)}" placeholder="اكتب اسمك" autocomplete="nickname"></div>
    <div class="card" style="margin-top:12px"><h3 class="gh" style="margin-top:0">1. اختار الفئات</h3>
      <div class="chips">${presets.map(([k, t]) => `<button class="chip pre" data-pre="${esc(k)}">${esc(t)}</button>`).join('')}</div>
      ${Object.entries(groups).map(([g, ss]) => `<p class="note" style="margin:10px 0 4px">${esc(GROUPS[g] || g)}</p><div class="chips">${ss.map(([s, i]) => `<button class="chip cat ${on(i) ? 'on' : ''}" data-cat="${i}" aria-pressed="${on(i)}"><span dir="auto">${esc(s.name)}</span></button>`).join('')}</div>`).join('')}
    </div>
    <div class="card" style="margin-top:12px"><h3 class="gh" style="margin-top:0">2. كم سؤال؟</h3>
      <div class="chips">${[5, 10, 20, 30, 40, 60].map(n => `<button class="chip ${setup.n === n ? 'on' : ''}" data-n="${n}">${n}</button>`).join('')}<input id="ncustom" type="number" min="1" max="100" inputmode="numeric" value="${setup.n}" aria-label="عدد الأسئلة" style="width:90px"></div>
      <p class="note">${avail ? 'فيه ' + avail + ' سؤال بالفئات اللي اخترتها' : 'اختار فئة وحدة على الأقل'}${avail && setup.n > avail ? ' — بيلعب ' + avail + ' بس' : ''}</p>
    </div>
    <div class="card" style="margin-top:12px"><h3 class="gh" style="margin-top:0">3. وقت كل سؤال</h3>
      <div class="chips">${[[15, '15 ثانية'], [30, '30 ثانية'], [60, 'دقيقة'], [0, 'بدون وقت']].map(([t, l]) => `<button class="chip ${setup.t === t ? 'on' : ''}" data-t="${t}">${l}</button>`).join('')}</div>
      <p class="note">الجواب الصح = 100 نقطة، والأسرع ياخذ بونص لين 50، والسلسلة الصح بونص لين 50.</p>
    </div>
    <div class="two">
      <button class="primary go" id="golive" ${avail ? '' : 'disabled'}><b>العب ضده الحين</b><span>تعطيه الكود، يدخل من بيته، وتلعبون بنفس الوقت</span></button>
      ${L.builtIn ? `<button class="go alt" id="gochal" ${avail ? '' : 'disabled'}><b>تحدي يلعبه بوقته</b><span>تلعب أنت الحين وهو يلعب متى ما فضى</span></button>` : `<p class="note">الدروس اللي تضيفها تنلعب مباشر بس. أول ما صاحبك يدخل غرفتك، الدرس ينحفظ عنده بعد.</p>`}
    </div>
  </div></main>`;
}
function saveSetup() { ls.set('setup', setup); renderSetupKeep(); }
function renderSetupKeep() { const y = scrollY; const nmv = ($('#nm') || {}).value; renderSetup(); if (nmv != null) $('#nm').value = nmv; scrollTo(0, y); }
function renderJoin() {
  app.innerHTML = `<main><div class="quiz"><div class="card invite"><p class="kick">لعب مباشر</p><h1>ادخل بكود</h1>
    <p class="note">اكتب الكود اللي عطاك إياه صاحبك (5 أرقام)</p>
    <input id="rcode" class="codein" inputmode="numeric" pattern="[0-9]*" maxlength="5" autocomplete="off" placeholder="00000" dir="ltr">
    <label class="note" for="nm" style="display:block;margin-top:14px">اسمك</label>
    <input id="nm" value="${esc(pname)}" placeholder="اكتب اسمك" maxlength="20">
    <button class="primary go" id="joinroom" style="width:100%;margin-top:14px">ادخل</button>
    <button class="ghost" data-go="home">رجوع</button></div></div></main>`;
  setTimeout(() => { const c = $('#rcode'); if (c) c.focus(); }, 50);
}
function renderCode() {
  app.innerHTML = `<main><div class="quiz"><div class="row"><h2 style="flex:1">عندي كود تحدي</h2><button data-go="home">رجوع</button></div>
    <div class="card"><p class="note">إذا صاحبك أرسل لك كود بدل الرابط، اكتبه هني.</p><div class="row"><input id="cc" class="en" maxlength="6" placeholder="k7m2pq" style="flex:1;min-width:140px"><button class="primary" id="joinc">العب التحدي</button></div></div></div></main>`;
}
function renderName() {
  app.innerHTML = `<main><div class="quiz"><div class="card invite"><p class="kick">أهلًا</p><h1>شنو اسمك؟</h1><p>يطلع لأصحابك لما تتحداهم.</p>
    <input id="nm" maxlength="20" value="${esc(pname)}" placeholder="اسمك" autocomplete="nickname"><button class="primary go" id="savename">تمام</button></div></div></main>`;
  $('#nm').focus();
}
let afterName = null;
function needName(fn) { if (pname) return fn(); afterName = fn; view = 'name'; render(); }
let learnSec = null;
function renderLearn() {
  const L = cur(), s = L.sections.find(x => x.id === learnSec) || L.sections[0];
  app.innerHTML = `<main><div class="row"><h2 style="flex:1">ملخص: <span class="en">${esc(L.title)}</span></h2><button data-go="home">رجوع</button></div>
    <div class="chips">${L.sections.map(x => `<button class="chip ${x === s ? 'on' : ''}" data-learn="${esc(x.id)}"><span dir="auto">${esc(x.name)}</span></button>`).join('')}</div>
    <div class="card learn"><h2 style="margin:0 0 6px" dir="auto">${esc(s.name)}</h2><ul>${s.learn.map(t => `<li dir="auto">${esc(t)}</li>`).join('')}</ul><button class="primary" data-sec="${esc(s.id)}">اختبر نفسك بهالقسم</button></div></main>`;
}
async function renderBoard() {
  app.innerHTML = `<main><div class="quiz"><div class="row"><h2 style="flex:1">لوحة الأبطال</h2><button data-go="home">رجوع</button></div><div class="card" id="gb">جاري التحميل…</div></div></main>`;
  const el = $('#gb');
  if (!db) { el.innerHTML = `<p>مجموع نقاطك: <b>${ppts.toLocaleString('en')}</b></p><p class="note">اللوحة المشتركة تطلع لما تفتح اللعبة من رابطها.</p>`; return; }
  try {
    const snap = await withTimeout(db.collection('players').get(), 10000);
    const rows = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.total || 0) - (a.total || 0)).slice(0, 30);
    el.innerHTML = rows.length ? `<table><tr><th>#</th><th>الاسم</th><th>نقاط</th><th>أعلى %</th><th>جولات</th></tr>${rows.map((x, i) => `<tr class="${x.id === pid ? 'me' : ''}"><td>${i + 1}</td><td>${esc(x.name)}</td><td>${esc((x.total || 0).toLocaleString('en'))}</td><td>${esc(x.best || 0)}%</td><td>${esc(x.games || 0)}</td></tr>`).join('')}</table>` : 'محد لعب للحين، كن أول واحد!';
  } catch (e) { el.textContent = 'ما قدرت أحمّل اللوحة.'; }
}
let addState = { busy: false, msg: '' };
const AI_PROMPT = `I want to turn the attached lecture/file into a study quiz game. I must get full marks in the exam, so cover EVERY rule, definition, term, fact, number and example in the file.

Reply with ONLY one \`\`\`json code block (no text before or after it), in exactly this shape:
{"title":"short title of the subject","sub":"one line in Kuwaiti Arabic saying what it covers","sections":[{"name":"section name","learn":["short summary point in Kuwaiti Arabic"],"questions":[{"q":"question","o":["CORRECT answer","wrong 1","wrong 2","wrong 3"],"x":"short explanation in Kuwaiti Arabic of why it is correct"}]}]}

Rules:
- Follow the file's own chapters/topics: 3–10 sections.
- 8–15 multiple-choice questions per section, about 60–120 questions in total.
- The CORRECT answer is ALWAYS the first item in "o". Wrong options must be believable but clearly wrong.
- Write questions in the same language as the file. If there are English terms, also add questions asking for their Arabic meaning.
- 3–6 "learn" points per section summarising what to memorise.
- Check every answer against the file before you reply.`;
const AI_MORE = `Great. Now give me MORE questions from the same file: cover anything you skipped, plus harder questions on the important parts. Do NOT repeat earlier questions. Reply with ONLY one \`\`\`json code block in exactly the same shape as before (title, sub, sections with name, learn, questions). Use the same section names when the questions belong to an existing section. The CORRECT answer is ALWAYS first in "o".`;
let aiReady = null; // null = unknown, true/false after asking the server
function checkAI() { if (aiReady !== null) return; fetch('/api/lesson').then(r => r.ok ? r.json() : { ready: false }).then(j => { aiReady = !!j.ready; if (view === 'add') render(); }).catch(() => { aiReady = false; if (view === 'add') render(); }); }
function pasteBlock(more) {
  return `<details class="card alt" ${aiReady === false ? 'open' : ''}><summary><b>${aiReady === false ? 'الطريقة الحين: عن طريق Claude' : 'طريقة ثانية: عن طريق Claude'}</b></summary>
    <p>${more ? 'ارجع لنفس محادثة Claude، والصق الرسالة.' : 'انسخ الرسالة، وافتح Claude وحط ملفك والصقها.'} بعدها انسخ رده والصقه هني.</p>
    <div class="row"><button id="${more ? 'cpmore' : 'cpprompt'}">انسخ الرسالة</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">افتح Claude</a></div>
    <textarea id="lx" rows="5" dir="auto" placeholder="الصق رد Claude هني…" style="margin-top:10px"></textarea>
    <div class="row" style="margin-top:10px"><button class="primary" id="${more ? 'mergeles' : 'addles'}">${more ? 'زيدها على الدرس' : 'أضف الدرس'}</button></div>
    <p class="note" id="am" role="status"></p></details>`;
}
function fileBlock(more) {
  const busy = addState.busy;
  return `<div class="card">
    ${aiReady === false ? `<p class="note bad">هالميزة محتاجة تجهيز مرة وحدة من صاحب اللعبة. لين يخلص، استخدم الطريقة اللي تحت.</p>` : ''}
    <label class="drop ${busy ? 'busy' : ''}" for="lf"><input id="lf" type="file" multiple accept="application/pdf,image/*,.txt,text/plain" ${busy || aiReady === false ? 'disabled' : ''}>
      <b id="lfn">${esc(addState.files || (more ? 'حط نفس الملف (PDF أو صور)' : 'اختار ملف المحاضرة (PDF أو صور)'))}</b><span>تقدر تختار أكثر من صورة</span></label>
    ${more ? '' : '<label for="lt">اسم المادة (اختياري)</label><input id="lt" placeholder="مثال: Biology">'}
    <div class="row" style="margin-top:12px"><button class="primary big1" id="${more ? 'aimore' : 'aigen'}" ${busy || aiReady === false ? 'disabled' : ''}>${busy ? 'جاري التجهيز…' : more ? 'زيد أسئلة' : 'سوّ الأسئلة'}</button></div>
    <p class="note ${addState.err ? 'bad' : ''}" id="aim" role="status">${esc(addState.msg || '')}</p></div>`;
}
function renderAdd() {
  checkAI();
  const tgt = addState.more && lessons.find(l => l.id === addState.more);
  app.innerHTML = `<main><div class="quiz"><div class="row"><h2 style="flex:1" dir="auto">${tgt ? 'زيد أسئلة على «' + esc(tgt.title) + '»' : 'أضف ملف'}</h2><button data-go="home" ${addState.busy ? 'disabled' : ''}>رجوع</button></div>
    <p>${tgt ? 'حط نفس ملف المحاضرة، واللعبة تسوي أسئلة جديدة على الأجزاء اللي ما تغطت وتزيدها على الدرس.' : 'حط ملف المحاضرة واضغط «سوّ الأسئلة». اللعبة تقرا الملف وتسوي منه أسئلة وملخص، ومع كل سؤال شرح بالعربي.'}</p>
    ${fileBlock(!!tgt)}${pasteBlock(!!tgt)}
  </div></main>`;
}
const b64 = buf => { let s = '', a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
async function shrinkImage(f) {
  const img = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.8));
  return { mime: 'image/jpeg', data: b64(await blob.arrayBuffer()) };
}
async function filesPayload(list, say) {
  const files = [], texts = []; let size = 0;
  const pdfs = list.filter(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name));
  const pdfBytes = pdfs.reduce((a, f) => a + f.size, 0);
  for (const f of list) {
    if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) {
      if (pdfBytes <= 3000000) { const d = b64(await f.arrayBuffer()); files.push({ mime: 'application/pdf', data: d }); size += d.length; }
      else { say('الملف كبير، أطلع النص منه…'); const t = await pdfText(f); if (t.replace(/\s/g, '').length < 200) throw new Error('الملف كبير وكله صور. صوّر الصفحات المهمة وحطها كصور، أو قسمه ملفين.'); texts.push(t); }
    } else if (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name)) {
      try { const im = await shrinkImage(f); files.push(im); size += im.data.length; } catch (e) { throw new Error('ما قدرت أفتح الصورة «' + f.name + '». جرب صورة JPG أو PNG.'); }
    } else texts.push(await f.text());
  }
  if (size > 4200000) throw new Error('الملفات كبيرة وايد مع بعض. حطها على دفعتين.');
  return { files, text: texts.join('\n\n') };
}
async function aiGenerate(more) {
  const inp = $('#lf'); let list = inp ? [...inp.files] : [];
  if (!list.length && aiGenerate.last && addState.files) list = aiGenerate.last;
  aiGenerate.last = list;
  if (!list.length) { addState.err = true; addState.msg = 'اختار ملف أول.'; return render(); }
  const title = (($('#lt') || {}).value || '').trim();
  const tgt = more && lessons.find(l => l.id === addState.more);
  addState = { ...addState, busy: true, err: false, msg: 'أجهز الملف…', files: list.map(f => f.name).join('، ') }; render();
  const say = t => { addState.msg = t; const el = $('#aim'); if (el) el.textContent = t; };
  const t0 = Date.now(); let tick;
  try {
    const pl = await filesPayload(list, say);
    if (tgt) pl.more = tgt.sections.flatMap(s => s.gen().map(q => '- ' + q.q)).join('\n');
    tick = setInterval(() => say(`اللعبة تقرا الملف وتسوي الأسئلة… ${Math.round((Date.now() - t0) / 1000)} ثانية (عادة تاخذ دقيقة أو ثنتين، لا تسكر الصفحة)`), 1000);
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 310000);
    const r = await fetch('/api/lesson', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(pl), signal: ctl.signal });
    clearTimeout(to);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error === 'busy' ? 'وايد ناس يستخدمونها الحين. انطر دقيقة وجرب مرة ثانية.' : j.error === 'nokey' ? 'هالميزة محتاجة تجهيز من صاحب اللعبة.' : j.error === 'cut' ? 'الملف طويل وايد وما خلصت الأسئلة. قسمه على دفعتين، أو استخدم «زيد أسئلة» بعدين.' : r.status === 413 ? 'الملف كبير وايد. قسمه على دفعتين.' : 'ما زبطت هالمرة. جرب مرة ثانية.');
    const d = parseLesson(JSON.stringify(j));
    clearInterval(tick);
    if (tgt) { addState = { busy: false, msg: '', more: tgt.id }; return mergeInto(tgt, d); }
    if (title) d.title = title.slice(0, 60);
    d.id = 'L' + Date.now().toString(36); d.by = pname || '';
    const L = saveLesson(d); curId = L.id; ls.set('lesson', curId); addState = { busy: false, msg: '' };
    toast(`انضاف «${L.title}»: ${L.sections.reduce((a, s) => a + s.gen().length, 0)} سؤال`);
    view = 'home'; render(); scrollTo(0, 0);
  } catch (e) {
    clearInterval(tick);
    addState = { ...addState, busy: false, err: true, msg: e.name === 'AbortError' ? 'طولت وايد. جرب ملف أصغر أو على دفعتين.' : (e.message || 'صار خطأ، جرب مرة ثانية.') };
    if (view === 'add') render();
  }
}
function mergeLesson() {
  const am = $('#am'), L = lessons.find(l => l.id === addState.more);
  try { mergeInto(L, parseLesson($('#lx').value)); } catch (e) { am.textContent = e.message; am.classList.add('bad'); }
}
function mergeInto(L, add) {
  {
    const d = JSON.parse(JSON.stringify(L.raw));
    const norm = t => String(t).toLowerCase().replace(/\s+/g, ' ').trim();
    const seen = new Set(d.sections.flatMap(s => s.questions.map(q => norm(q.q))));
    let n = 0;
    add.sections.forEach(ns => {
      const fresh = ns.questions.filter(q => !seen.has(norm(q.q)) && seen.add(norm(q.q))); n += fresh.length;
      if (!fresh.length) return;
      const ex = d.sections.find(s => norm(s.name) === norm(ns.name));
      if (ex) { ex.questions.push(...fresh); ns.learn.forEach(x => { if (!(ex.learn || []).includes(x)) (ex.learn = ex.learn || []).push(x); }); }
      else if (d.sections.length < 20) d.sections.push({ ...ns, questions: fresh });
    });
    if (!n) throw new Error('كل الأسئلة اللي بالرد موجودة أصلًا بالدرس. اطلب من Claude أسئلة جديدة.');
    saveLesson(d); addState = { busy: false, msg: '' };
    toast(`انضاف ${n} سؤال جديد`); view = 'home'; render(); scrollTo(0, 0);
  }
}
function parseLesson(t) {
  t = String(t || '').replace(/```(?:json)?/gi, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0) throw new Error('ما لقيت الأسئلة بالنص اللي لصقته. انسخ رد Claude كامل (زر النسخ اللي فوق الكود).');
  let j = b > a ? t.slice(a, b + 1) : t.slice(a), d;
  try { d = JSON.parse(j); } catch (e) {
    try { d = JSON.parse(j.replace(/,\s*([}\]])/g, '$1')); } catch (e2) {
      const open = (j.match(/[{[]/g) || []).length - (j.match(/[}\]]/g) || []).length;
      throw new Error(open > 0 ? 'الرد ناقص، Claude ما كمله. قول له: «سوها أقصر، 60 سؤال بس» وانسخ الرد الجديد.' : 'الرد فيه خطأ. اطلب من Claude يرسله مرة ثانية كـ JSON بس.');
    }
  }
  const secs = (Array.isArray(d) ? d : d.sections || []).map(s => ({
    name: String(s.name || s.title || '').slice(0, 80),
    learn: (s.learn || s.summary || []).map(String).slice(0, 12),
    questions: (s.questions || s.qs || []).map(q => {
      let o = (q.o || q.options || []).map(x => String(x).trim()).filter(Boolean);
      const ans = q.answer != null ? q.answer : q.a;
      const k = typeof ans === 'number' ? ans : typeof ans === 'string' ? o.indexOf(ans.trim()) : 0;
      if (k > 0 && k < o.length) o = [o[k], ...o.filter((_, i) => i !== k)];
      o = o.filter((x, i) => o.indexOf(x) === i).slice(0, 5);
      return { q: String(q.q || q.question || '').trim(), o, x: String(q.x || q.explain || q.explanation || '') };
    }).filter(q => q.q && q.o.length >= 2)
  })).filter(s => s.questions.length);
  if (!secs.length) throw new Error('ما طلعت أسئلة من الرد. تأكد إنك نسخت الرد كامل.');
  return { title: String(d.title || 'درس جديد').slice(0, 60), sub: String(d.sub || '').slice(0, 140), sections: secs.slice(0, 20) };
}
function saveLesson(d, quiet) {
  const my = ls.get('mylessons', []).filter(x => x.id !== d.id); my.push(d); ls.set('mylessons', my);
  const old = lessons.findIndex(l => l.id === d.id); const L = customLesson(d);
  if (old >= 0) lessons[old] = L; else lessons.push(L);
  return L;
}
function addLesson() {
  const am = $('#am');
  try {
    const d = parseLesson($('#lx').value);
    const t = $('#lt').value.trim(); if (t) d.title = t.slice(0, 60);
    d.id = 'L' + Date.now().toString(36); d.by = pname || '';
    const L = saveLesson(d);
    curId = L.id; ls.set('lesson', curId); addState = { busy: false, msg: '' };
    const n = L.sections.reduce((a, s) => a + s.gen().length, 0);
    toast(`انضاف «${L.title}»: ${n} سؤال`);
    view = 'home'; render(); scrollTo(0, 0);
  } catch (e) { addState.msg = e.message; am.textContent = e.message; am.classList.add('bad'); }
}
function goHome() { leaveLive(); view = 'home'; if (location.hash) history.replaceState(null, '', location.pathname + location.search); render(); scrollTo(0, 0); }

// ---------- events ----------
document.addEventListener('click', async e => {
  if (chatOpen && !e.target.closest('#chat')) { chatOpen = false; chatShow(); }
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'chatx') { chatOpen = false; return chatShow(); }
  if (b.id === 'chatbtn') { chatOpen = !chatOpen; if (chatOpen) { chatUnread = 0; chatRender(); setTimeout(() => { const i = $('#cin'); if (i && matchMedia('(pointer:fine)').matches) i.focus(); }, 30); } return chatShow(); }
  if (b.dataset.say) return chatSend(b.dataset.say);
  if (b.id === 'csend') { const i = $('#cin'); chatSend(i.value); i.value = ''; return i.focus(); }
  if (b.id === 'home') return goHome();
  if (b.id === 'who') { afterName = () => goHome(); view = 'name'; return render(); }
  if (b.id === 'pts') {
    if (!ppts) return toast('نقاطك صفر');
    if (!confirm('تبي تصفّر نقاطك (' + ppts.toLocaleString('en') + ')؟')) return;
    ppts = 0; ls.set('pts', 0); hdr(); return toast('صفّرت نقاطك');
  }
  if (b.id === 'snd') { muted = !muted; ls.set('mute', muted); return hdr(); }
  if (b.dataset.go) { if (b.dataset.go === 'home') return goHome(); view = b.dataset.go; if (view === 'learn') learnSec = null; render(); return scrollTo(0, 0); }
  if (b.dataset.lesson) { curId = b.dataset.lesson; ls.set('lesson', curId); return render(); }
  if (b.dataset.cat != null) { setup.mask ^= 2 ** +b.dataset.cat; return saveSetup(); }
  if (b.dataset.pre) { const k = b.dataset.pre; setup.mask = k === 'all' ? allMask() : k === 'none' ? 0 : cur().sections.reduce((m, s, i) => s.group === k ? m | 2 ** i : m, 0); return saveSetup(); }
  if (b.dataset.n) { setup.n = +b.dataset.n; return saveSetup(); }
  if (b.dataset.t != null) { setup.t = +b.dataset.t; return saveSetup(); }
  if (b.id === 'golive') {
    if (!setName($('#nm').value)) { toast('اكتب اسمك أول'); return $('#nm').focus(); }
    if (!maskIds(setup.mask).length) return toast('اختار فئة وحدة على الأقل');
    return liveJoin(String(10000 + Math.floor(Math.random() * 90000)), true, { mask: setup.mask, n: setup.n, t: setup.t });
  }
  if (b.id === 'joinroom') {
    const c = ($('#rcode').value || '').replace(/\D/g, '');
    if (c.length !== 5) { toast('الكود 5 أرقام'); return $('#rcode').focus(); }
    if (!setName($('#nm').value)) { toast('اكتب اسمك أول'); return $('#nm').focus(); }
    leaveLive(); return liveJoin(c, false);
  }
  if (b.id === 'liveretry') { const c = live && live.code; leaveLive(); return c ? liveJoin(c, false) : goHome(); }
  if (b.id === 'livego' || b.id === 'liveagain') { if (!live) return; live.rd++; return startLive(); }
  if (b.id === 'gochal') {
    if (!setName($('#nm').value)) { toast('اكتب اسمك أول'); return $('#nm').focus(); }
    const avail = maskIds(setup.mask).length; if (!avail) return toast('اختار فئة وحدة على الأقل');
    return start('chal', { code: newCode(), cfg: { mask: setup.mask, n: setup.n, t: setup.t } });
  }
  if (b.dataset.start) return start(b.dataset.start);
  if (b.dataset.sec) return start('sec', { sec: b.dataset.sec });
  if (b.dataset.learn) { learnSec = b.dataset.learn; return render(); }
  if (b.dataset.k != null && view === 'quiz') return answer(+b.dataset.k);
  if (b.id === 'nx') return next();
  if (b.id === 'quit') { clearInterval(timerId); clearTimeout(autoId); return goHome(); }
  if (b.id === 'again') return start(G.mode, G.opts);
  if (b.dataset.copy != null) { try { await navigator.clipboard.writeText(b.dataset.copy); toast('انسخ! الصقه لصاحبك'); } catch (err) { toast('ما قدرت أنسخ، جرب زر الواتساب'); } return; }
  if (b.id === 'savename') { if (!setName($('#nm').value)) { toast('اكتب اسمك'); return; } const f = afterName || goHome; afterName = null; return f(); }
  if (b.id === 'accept') {
    if (!setName($('#nm').value)) { toast('اكتب اسمك أول'); return $('#nm').focus(); }
    const L = lessonFromTag(inv.tag); if (L) { curId = L.id; }
    return start('chal', { code: inv.code, opp: inv.opp, cfg: inv.cfg });
  }
  if (b.id === 'joinc') {
    const code = $('#cc').value.trim().toLowerCase();
    if (!/^[a-z0-9]{6}$/.test(code)) { toast('الكود 6 حروف وأرقام'); return; }
    inv = { kind: 'c', code, opp: null, tag: lessonTag(cur()) };
    view = 'invite'; return render();
  }
  if (b.id === 'addles') return addLesson();
  if (b.id === 'mergeles') return mergeLesson();
  if (b.id === 'aigen') return aiGenerate(false);
  if (b.id === 'aimore') return aiGenerate(true);
  if (b.id === 'addnew') { addState = { busy: false, msg: '' }; view = 'add'; render(); return scrollTo(0, 0); }
  if (b.id === 'moreq') { addState = { busy: false, msg: '', more: cur().id }; view = 'add'; render(); return scrollTo(0, 0); }
  if (b.id === 'cpmore') { try { await navigator.clipboard.writeText(AI_MORE); toast('نسخت الرسالة'); } catch (e) { window.prompt('انسخ الرسالة:', AI_MORE); } return; }
  if (b.id === 'install') { if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice.catch(() => ({})); installEvt = null; if (r.outcome === 'accepted') ls.set('installed', 1); render(); } return; }
  if (b.id === 'noinstall') { ls.set('noinstall', 1); return render(); }
  if (b.id === 'cpprompt') { try { await navigator.clipboard.writeText(AI_PROMPT); toast('نسخت الرسالة، الحين افتح Claude'); } catch (e) { window.prompt('انسخ الرسالة:', AI_PROMPT); } return; }
  if (b.id === 'delles') { const L = cur(); if (L.builtIn) return; if (!confirm('تبي تحذف «' + L.title + '»؟')) return; ls.set('mylessons', ls.get('mylessons', []).filter(x => x.id !== L.id)); lessons.splice(lessons.indexOf(L), 1); curId = lessons[0].id; ls.set('lesson', curId); toast('انحذف الدرس'); return render(); }
});
document.addEventListener('change', e => { if (e.target.id === 'ncustom') { const v = Math.max(1, Math.min(100, parseInt(e.target.value) || 20)); setup.n = v; saveSetup(); } });
document.addEventListener('change', e => {
  if (e.target.id === 'lf') { aiGenerate.last = [...e.target.files]; const n = [...e.target.files].map(f => f.name).join('، '); addState.files = n; addState.msg = ''; addState.err = false; const el = $('#lfn'); if (el) el.textContent = n || 'اختار ملف'; const m = $('#aim'); if (m) { m.textContent = ''; m.classList.remove('bad'); } }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'cin') { e.preventDefault(); chatSend(e.target.value); e.target.value = ''; return; }
  if (e.key === 'Enter' && e.target.id === 'rcode') { e.preventDefault(); const btn = $('#joinroom'); if (btn) btn.click(); return; }
  if (e.key === 'Enter' && e.target.id === 'nm') { e.preventDefault(); const btn = $('#accept') || $('#savename'); if (btn) btn.click(); return; }
  if (view !== 'quiz' || !G || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const q = G.qs[G.i];
  if (q.done && e.key === 'Enter') { e.preventDefault(); if (!G.opts.live) next(); return; }
  if (!q.done) { const k = '12345'.indexOf(e.key) >= 0 ? '12345'.indexOf(e.key) : 'abcde'.indexOf(e.key.toLowerCase()); if (k >= 0 && k < q.opts.length) answer(k); }
});
function route() {
  const qr = location.search.match(/[?&]r=(\d{5})\b/);
  if (qr) { history.replaceState(null, '', location.pathname); if (live && live.code === qr[1]) return; leaveLive(); return needName(() => liveJoin(qr[1], false)); }
  const m = location.hash.match(/^#m-([a-z0-9]{6})$/);
  if (m) { if (live && live.code === m[1]) return; leaveLive(); return needName(() => liveJoin(m[1], false)); }
  const h = parseHash();
  if (!h) return;
  clearInterval(timerId); clearTimeout(autoId);
  inv = h;
  view = h.kind === 'r' ? 'reply' : 'invite';
  render(); scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
render();
if (parseHash() || /^#m-/.test(location.hash) || /[?&]r=\d{5}/.test(location.search)) route(); else if (!pname) { afterName = goHome; view = 'name'; render(); }
}
