(() => { 'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim().split(' ').map(w => w.length > 3 ? w.replace(/[sx]$/, '') : w).join(' ');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const now = () => Date.now();
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Données fixes ---------- */
const RAY = { fl: ['Fruits et légumes', '#3f8f55'], bo: ['Boucherie', '#b83a3a'], po: ['Poissonnerie', '#2f7fb5'], fr: ['Crèmerie et frais', '#c9a800'], pa: ['Boulangerie', '#c08a45'], es: ['Épicerie salée', '#8a5a2b'], eu: ['Épicerie sucrée', '#c7679a'], bs: ['Boissons', '#5a62b8'], hy: ['Hygiène et maison', '#7a8791'], su: ['Surgelés', '#7fbfe0'], di: ['Divers', '#566673'] };
const TYPES = { pg: ['Poisson gras', 'poisson gras'], pm: ['Poisson, fruits de mer', 'poisson'], vo: ['Volaille', 'volaille'], vr: ['Viande', 'viande'], ls: ['Légumes secs', 'légumes secs'], oe: ['Œufs', 'œufs'], vg: ['Végétarien', 'végétarien'] };
const EXCL = { V: 'Viande (hors volaille)', C: 'Porc', O: 'Volaille', F: 'Poisson', G: 'Crustacés et coquillages', E: 'Œufs', L: 'Laitages', M: 'Champignons' };
const CAT = {}, CATN = {};
for (const l of window.CATALOGUE.trim().split('\n')) {
  const [k, n, r, u, w, f = ''] = l.split('|');
  CAT[k] = { k, n, r, u, w: +w || 0, f }; CATN[norm(n)] = CATN[norm(n.replace(/ en boîte| surgelés?| complètes?| nature/g, ''))] = CAT[k];
}
for (const l of window.QUOTIDIEN.trim().split('\n')) { const [k, n, r, u] = l.split('|'); CAT[k] = { k, n, r, u, w: 0, f: '' }; CATN[norm(n)] ||= CAT[k]; }
CAT.fruits = { k: 'fruits', n: 'Fruits de saison', r: 'fl', u: 'p', w: 0, f: '' };
const IMG = {}, PAQ = {};
for (const x of window.IMAGES.split('|')) { const [k, e, q] = x.split(' '); IMG[k] = e; PAQ[k] = { q: parseFloat(q), p: q.endsWith('!') }; }
for (const l of window.QUOTIDIEN.trim().split('\n')) { const [k, , , , e, q] = l.split('|'); IMG[k] = e; PAQ[k] = { q: +q, p: false }; }
const IMGR = { fl: '🥬', bo: '🥩', po: '🐟', fr: '🥛', pa: '🥖', es: '🥫', eu: '🍪', bs: '🧃', hy: '🧻', su: '🧊', di: '🛒' };
const image = (k, r) => IMG[k] || IMGR[r] || '🛒';
const MOTS = { fl: 'fruit legume salade banane orange clementine poire kiwi raisin fraise melon ananas radi mai basilic ciboulette menthe', bo: 'steak roti cotelette saucisse merguez viande lardon chipolata escalope', po: 'truite crevette poisson bar dorade huitre', fr: 'fromage camembert gruyere emmental skyr faisselle petit suisse oeuf beurre creme lait jambon houmous', pa: 'pain baguette brioche croissant burger', es: 'conserve sel poivre huile sauce chip cracker moutarde mayonnaise ketchup soupe mai', eu: 'sucre chocolat confiture cafe the biscuit cereale avoine farine compote miel gateau levure amande', bs: 'eau jus biere vin soda sirop coca limonade', hy: 'papier lessive savon shampoing dentifrice eponge deodorant sac vaisselle javel mouchoir rasoir gel coton', su: 'surgele glace frite pizza' };
const guess = n => {
  const x = norm(n); if (S.hab[x]) return S.hab[x].r; if (CATN[x]) return CATN[x].r;
  const w = x.split(' ');
  if (w.includes('surgele')) return 'su';
  for (const r in MOTS) if (MOTS[r].split(' ').some(m => m === w[0])) return r;
  for (const r in MOTS) if (MOTS[r].split(' ').some(m => w.includes(m))) return r;
  for (const c of Object.values(CAT)) if (norm(c.n).split(' ')[0] === w[0]) return c.r;
  return 'di';
};
const BASE = {};
for (const b of window.RECETTES.trim().split(/^#/m).filter(Boolean)) {
  const [h, i, e] = b.trim().split('\n'), [id, n, t, y, s, g, ref = '', mod = ''] = h.split('|');
  BASE[id] = { id, n, ref, mod, t: +t, y, s, g: g === '1', st: e.split(' / '), ing: i.split(',').map(x => { const [k, q] = x.trim().split(' '); if (!CAT[k]) throw Error('Ingrédient inconnu : ' + k); return { k, q: +q }; }) };
}
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = (s, n = 0) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d + n, 12); };
const today = () => iso(new Date());

/* ---------- État ---------- */
const LS = 'mescourses.data', LT = 'mescourses.session', LU = 'mescourses.uid';
const SET0 = { u: 0, pers: 1, midi: [0, 0, 0, 0, 0, 0, 0], soir: [1, 1, 1, 1, 1, 1, 1], dbl: 1, fruits: 1, vite: 30, ex: '', non: '', ray: Object.keys(RAY), mode: 'courses', hz: 7 };
const vide = () => ({ plan: { u: 0, sl: [] }, set: { ...SET0 }, hist: { u: 0, ids: [] }, chk: {}, man: {}, hab: {}, rec: {}, fav: {}, fri: {}, bas: {} });
const SOLO = ['plan', 'set', 'hist'], MAPS = ['chk', 'man', 'hab', 'rec', 'fav', 'fri', 'bas'];
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } };
const lire = k => { try { return JSON.parse(get(k)); } catch { return null; } };
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
function merge(a, b) {
  const o = vide();
  for (const k of SOLO) { const x = a?.[k] || o[k], y = b?.[k] || o[k]; o[k] = (x.u || 0) >= (y.u || 0) ? x : y; }
  o.set = { ...SET0, ...o.set };
  for (const k of MAPS) { const x = a?.[k] || {}, y = b?.[k] || {}; for (const i of new Set([...Object.keys(x), ...Object.keys(y)])) o[k][i] = !y[i] || (x[i] && x[i].u >= y[i].u) ? x[i] : y[i]; }
  const old = now() - 90 * 864e5;
  for (const k of ['chk', 'man', 'rec', 'fri']) for (const i in o[k]) if (o[k][i].u < old && (k === 'chk' || o[k][i].del)) delete o[k][i];
  return o;
}
let S = merge(lire(LS) || vide(), vide()), sess = lire(LT), tab = 'repas', filt = '', T0;
const touch = o => { o.u = Math.max(now(), (o.u || 0) + 1); return o; };
function save(render = true) { put(LS, JSON.stringify(S)); if (render) draw(); clearTimeout(T0); T0 = setTimeout(sync, 700); }

/* ---------- Synchronisation ---------- */
const C = window.COURSES_CONFIG || window.FIN_CONFIG || {}, CLOUD = !!(C.url && C.key);
let etat = CLOUD ? '' : 'local', busy = false, again = false;
const LAB = { ok: 'À jour', att: 'Synchronisation…', off: 'Hors ligne, tout est gardé ici', exp: 'Reconnecte-toi pour synchroniser', sql: 'Table Supabase absente', err: 'Synchronisation impossible, toucher pour réessayer', local: 'Enregistré sur cet appareil' };
const setEtat = e => { etat = e; $('#etat').textContent = LAB[e] || ''; };
async function auth(type, body) {
  const r = await fetch(`${C.url}/auth/v1/token?grant_type=${type}`, { method: 'POST', headers: { apikey: C.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(Error(j.error_description || j.msg || 'auth'), { status: r.status, code: j.error_code });
  sess = { at: j.access_token, rt: j.refresh_token, exp: now() + j.expires_in * 1000, uid: j.user.id }; put(LT, JSON.stringify(sess));
}
async function token() {
  const s = lire(LT); if (s) sess = s;               // un autre onglet a pu renouveler la session
  if (sess.exp - now() < 60000) await auth('refresh_token', { refresh_token: sess.rt });
  return sess.at;
}
async function rest(q, o = {}) {
  const r = await fetch(`${C.url}/rest/v1/courses${q}`, { ...o, cache: 'no-store', headers: { apikey: C.key, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json', Prefer: 'return=representation' } });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw Object.assign(Error(j.message || 'rest'), { status: r.status, code: j.code }); }
  return r.json();
}
async function sync() {
  if (!CLOUD || !sess?.rt) return;
  if (busy) { again = true; return; }
  busy = true; setEtat('att');
  try {
    let fait = false;
    for (let i = 0; i < 5 && !fait; i++) {
      const id = sess.uid, [row] = await rest(`?select=data,rev&user_id=eq.${id}`);
      const m = merge(S, row?.data);
      const before = canon(S); 
      if (row && canon(merge(row.data, vide())) === canon(m)) fait = true;
      else if (row) fait = (await rest(`?user_id=eq.${id}&rev=eq.${row.rev}`, { method: 'PATCH', body: JSON.stringify({ data: m, rev: row.rev + 1, updated_at: new Date().toISOString() }) })).length > 0;
      else try { await rest('', { method: 'POST', body: JSON.stringify({ user_id: id, data: m }) }); fait = true; } catch (e) { if (e.status !== 409) throw e; }
      S = merge(S, m); put(LS, JSON.stringify(S));
      if (canon(S) !== before) draw();
    }
    if (!fait) throw Error('conflit');
    setEtat('ok'); pret = true;
  } catch (e) {
    if (e instanceof TypeError || !navigator.onLine) setEtat('off');
    else if (e.code === '42P01' || e.code === 'PGRST205') setEtat('sql');
    else if ([400, 401, 403].includes(e.status)) setEtat('exp');
    else setEtat('err');
  }
  if (etat !== 'exp' || Object.keys(S.fri).length) pret = true;
  busy = false; auto(); if (again) { again = false; sync(); }
}

/* ---------- Recettes ---------- */
const REC = id => S.rec[id] && !S.rec[id].del ? S.rec[id] : BASE[id];
const all = () => [...Object.values(S.rec).filter(r => !r.del), ...Object.values(BASE)];
const ingOf = i => i.k ? { ...CAT[i.k], q: i.q } : { k: norm(i.n), n: i.n, r: i.r || guess(i.n), u: i.u || 'p', w: 0, f: '', q: i.q };
const flags = r => new Set(r.ing.flatMap(i => i.k ? [...CAT[i.k].f] : []));
const saison = (() => { const m = new Date().getMonth(); return m >= 3 && m <= 8 ? 'e' : 'h'; })();
function permis(r) {
  if (S.fav[r.id]?.v === -1) return false;
  const f = flags(r); if ([...S.set.ex].some(x => f.has(x))) return false;
  const non = S.set.non.split(',').map(norm).filter(Boolean), t = r.ing.map(i => norm(ingOf(i).n)).join(' | ') + ' | ' + norm(r.n);
  return !non.some(x => t.includes(x));
}
const viande = r => r.y === 'vr' ? r.ing.reduce((s, i) => s + (i.k && CAT[i.k].f.includes('V') ? (CAT[i.k].u === 'tranche' ? i.q * 40 : i.q) : 0), 0) || 120 : 0;
const QF = q => { const e = Math.floor(q + .001), d = q - e, f = Math.abs(d - .5) < .06 ? '½' : Math.abs(d - .25) < .06 ? '¼' : Math.abs(d - .75) < .06 ? '¾' : ''; return f ? (e || '') + f : String(Math.round(q * 10) / 10).replace('.', ','); };
const PLU = { tranche: 'tranches', gousse: 'gousses', 'boîte': 'boîtes', botte: 'bottes', cube: 'cubes' };
function qte(q, u, w, achat) {
  if (!q) return '';
  if (u === 'g' || u === 'ml') {
    const s = q < 20 ? 5 : 10; q = achat ? Math.ceil(q / s - .001) * s : Math.max(1, q < 20 ? Math.round(q) : Math.round(q / 5) * 5);
    const t = q >= 1000 ? String(Math.round(q / 10) / 100).replace('.', ',') + (u === 'g' ? ' kg' : ' l') : q + ' ' + u;
    return w ? `${t} (env. ${Math.max(1, Math.round(q / w))})` : t;
  }
  if (achat) q = Math.ceil(q - .001);
  return u === 'p' ? QF(q) : `${QF(q)} ${q >= 2 ? PLU[u] || u : u}`;
}
const PC = { pg: '--pg', pm: '--pm', vo: '--vo', vr: '--vr', ls: '--ls', oe: '--oe', vg: '--vg' };
const plate = y => `<svg class="plate" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26.5" fill="var(--plate)" stroke="var(--rim)" stroke-width="1.5"/><path d="M27 9a19 19 0 0 0 0 38z" fill="var(--leg)"/><path d="M29.500 9a19 19 0 0 1 17.500 17.500H29.500z" fill="var(${PC[y] || '--vg'})"/><path d="M47 29.500A19 19 0 0 1 29.500 47V29.500z" fill="var(--fec)"/></svg>`;

const origine = r => {
  if (!r.ref) return '';
  const m = r.ref.match(/^([a-z]+) (.+)$/), [n, u] = window.SOURCES[m ? m[1] : 'mb'];
  return `<p style="margin-top:18px">D'après ${esc(n)}${m ? ', ' + esc(m[2]) : ''}.${r.mod ? ` Modifié : ${esc(r.mod)}.` : ''} <a href="${m ? u : u + r.ref}" target="_blank" rel="noopener">Voir la recette d'origine</a></p>`;
};
const duree = t => t < 60 ? t + ' min' : Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + String(t % 60).padStart(2, '0') : '');
const frais = r => ({ po: r.ing.some(i => ingOf(i).r === 'po'), bo: r.ing.some(i => ingOf(i).r === 'bo') });

/* ---------- Frigo ---------- */
/* Un article : n nom, k code, un unité, q quantité, r rayon, d ajouté le, x date limite, z congelé, l pris en courses le, c article de liste */
const EQ = { epinards: 'epinard', haricotvs: 'haricotv', banane: 'fruits', clementine: 'fruits', poire: 'fruits', kiwi: 'fruits', orange: 'fruits' }, ck = k => EQ[k] || k;
const ALIAS = {};
for (const l of `champi:champignon,champignon de paris|poulet:poulet,blanc de poulet,filet de poulet,escalope de poulet,haut de cuisse|dinde:dinde,escalope,filet de dinde|colin:colin,lieu,lieu noir,filet de lieu,filet de colin,merlu|cabillaud:cabillaud,filet de cabillaud|saumon:saumon,filet de saumon|boeufhache:boeuf hache,steak hache,viande hachee|jambon:jambon|crevette:crevette|herbes:persil,coriandre,ciboulette|mache:mache,roquette,salade|epinard:epinard,epinard frai|tomateb:tomate concassee,conserve de tomate,tomate en boite,tomate pelee|sardine:sardine|thon:thon|creme:creme,creme fraiche,creme liquide|riz:riz|pates:pate,spaghetti,tagliatelle,penne,coquillette|paincomplet:pain|butternut:butternut,courge,potiron,potimarron|patate:patate,pomme de terre|boulgour:boulgour|petitspois:petit poi|yaourt:yaourt|nouille:nouille|lentillev:lentille|poivron:poivron rouge,poivron vert,poivron jaune|endive:endive|noix:noix,cajou|choublanc:chou|haricotb:haricot blanc|haricotr:haricot rouge|comte:comte,gruyere,emmental,fromage rape|feta:feta|citron:citron|oignon:oignon jaune|semoule:semoule,couscou|passata:puree de tomate,coulis de tomate|celeri:celeri|laitcoco:lait de coco|olivev:olive|choucroute:choucroute`.split('|')) { const [k, v] = l.split(':'); for (const x of v.split(',')) ALIAS[norm(x)] = k; }
const connu = n => CATN[norm(n)] || CAT[ALIAS[norm(n)]];
const LENT = new Set(['patate', 'patatedouce', 'oignon', 'oignonr', 'echalote', 'butternut', 'carotte', 'citron', 'choublanc', 'chourouge', 'pomme', 'betterave', 'fruits', 'clementine', 'orange', 'kiwi', 'gingembre']);
const COURT = new Set(['champi', 'mache', 'epinard', 'herbes', 'brocoli', 'avocat', 'fraise']);
const DUREE = { po: 2, bo: 3, fl: 7, fr: 10, pa: 4 };
const jours = (x, y) => Math.round((day(y) - day(x)) / 864e5);
const paquet = (k, un) => PAQ[k]?.q || (un === 'g' ? 250 : un === 'ml' ? 500 : 1);
const frigo = () => Object.entries(S.fri).filter(([, x]) => !x.del).map(([id, x]) => ({ id, ...x, left: x.x ? jours(today(), x.x) : x.z || !DUREE[x.r] ? 99 : (LENT.has(x.k) ? 21 : COURT.has(x.k) ? 4 : DUREE[x.r]) - jours(x.d, today()) }));
const perime = o => !!o.x && o.left < 0 && !o.z, vite = o => !o.z && o.left <= 2;
const delai = o => o.z ? 'au congélateur' : o.x ? o.left < 0 ? 'date dépassée' : o.left === 0 ? "à manger aujourd'hui" : o.left === 1 ? 'à manger demain au plus tard' : `avant le ${day(o.x).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}` : vite(o) ? (o.r === 'po' || o.r === 'bo' ? "vérifie la date sur l'emballage" : 'à utiliser bientôt') : '';
/* Les articles identiques sont regroupés à l'affichage */
function groupes() {
  const m = {};
  for (const o of frigo()) { const g = m[[o.k, o.un, o.z ? 1 : 0].join('|')] ||= { ...o, ids: [], q: 0, flou: false }; g.ids.push(o.id); if (o.q == null) g.flou = true; else g.q += o.q; if (o.left < g.left) { g.left = o.left; g.x = o.x; } }
  return Object.values(m);
}
const PLACARD = new Set(['patate', 'patatedouce', 'oignon', 'oignonr', 'echalote', 'butternut', 'ail', 'banane']);
const zone = o => o.z || o.r === 'su' ? 'gel' : PLACARD.has(o.k) ? 'pla' : o.r === 'fr' ? 'fr' : o.r === 'bo' || o.r === 'po' ? 'vp' : o.r === 'fl' ? 'bac' : 'pla';
function stock() {
  const m = {};
  for (const o of frigo()) { if (perime(o)) continue; const s = m[ck(o.k)] ||= { q: {}, flou: false, vite: false }; if (o.q == null) s.flou = true; else s.q[o.un] = (s.q[o.un] || 0) + o.q; if (vite(o)) s.vite = true; }
  return m;
}
const couvre = (st, i, n) => { const s = st[ck(i.k)]; return !!s && (s.flou || (s.q[i.u] || 0) >= i.q * n * .6 - .01); };
function dispo(rec, st = stock(), n = S.set.pers) {
  let a = 0, t = 0, soon = 0; const manque = [], ai = [];
  for (const x of rec.ing) {
    const i = ingOf(x); if (i.f.includes('P')) continue;
    const w = i.r === 'bo' || i.r === 'po' || i.k === 'oeuf' || i.u === 'boîte' ? 3 : i.r === 'fl' && i.u === 'g' ? 2 : 1; t += w;
    if (couvre(st, i, n)) { a += w; ai.push(i); if (st[ck(i.k)].vite) soon++; } else manque.push(i);
  }
  return { ai, manque, soon, part: t ? a / t : 0 };
}
function lireStock(t) {
  t = t.trim(); let i = lireIng(t, 1); if (!i) return null;
  const m = !/^\d/.test(t) && t.match(/^(.+?)\s*[:x]?\s+(\d.*)$/); if (m) i = lireIng(m[2] + ' ' + m[1], 1) || i;          // « œufs 6 »
  const nom = i.k ? CAT[i.k].n : i.n, c = i.k ? CAT[i.k] : connu(i.n); let un = i.k ? c.u : i.u, q = i.q || null;
  if (c && un !== c.u) { if (c.u === 'g' && un === 'p' && c.w && q) { q *= c.w; un = 'g'; } else if (un === 'p') { q = null; un = c.u; } }
  if (c?.f.includes('P')) q = null;
  return { n: c ? c.n : nom, k: c ? c.k : norm(nom) || nom, un, q, r: c ? c.r : guess(nom) };
}
function mettre(o) {
  const e = !o.l && Object.values(S.fri).find(x => !x.del && !x.x && !x.z && !x.l && x.k === o.k && x.un === o.un && x.q != null && o.q != null && x.d === today());
  if (e) { e.q += o.q; touch(e); return; }
  S.fri[uid()] = touch({ ...o, d: today(), ...(o.r === 'su' ? { z: 1 } : {}) });
}
/* Retire les ingrédients d'un plat et rend la liste de ce qui a été pris, pour pouvoir le remettre */
function consomme(rec, n) {
  const pris = [], L = rec.ing.map(ingOf); if (S.set.fruits) L.push({ ...CAT.fruits, q: 1 });
  for (const i of L) {
    let b = i.q * n;
    for (const o of frigo().filter(o => ck(o.k) === ck(i.k) && o.un === i.u && o.q != null && !perime(o)).sort((p, q) => p.left - q.left)) {
      if (b <= .001) break; const e = S.fri[o.id], p = Math.min(b, e.q); b -= p; pris.push({ n: e.n, k: e.k, un: e.un, r: e.r, z: e.z || 0, q: p });
      e.q = Math.round((e.q - p) * 100) / 100; if (e.q <= (i.u === 'g' || i.u === 'ml' ? 9 : .15)) e.del = 1; touch(e);
    }
  }
  return pris;
}
/* Fait une action et permet de l'annuler */
function avec(msg, f) {
  const av = JSON.parse(JSON.stringify(S)); f(); save();
  toast(msg, 'Annuler', () => {
    for (const k of SOLO) if (canon(S[k]) !== canon(av[k])) S[k] = touch({ ...av[k], u: S[k].u });
    for (const k of MAPS) for (const i in S[k]) if (canon(S[k][i]) !== canon(av[k][i])) S[k][i] = touch(av[k][i] ? { ...av[k][i], del: av[k][i].del || 0, u: S[k][i].u } : { ...S[k][i], del: 1 });
    save();
  });
}

/* ---------- Repas automatiques ---------- */
const futur = s => s.j >= today() && !s.f, groupe = g => S.plan.sl.filter(s => s.g === g && s.r);
function creneaux() { const o = []; for (let d = 0; d < 7; d++) { const D = day(today(), d); for (const m of ['midi', 'soir']) if (S.set[m][D.getDay()]) o.push({ j: iso(D), m, r: null, g: '' }); } return o; }
function bilan(sl) {
  const b = { poisson: 0, gras: 0, ls: 0, viande: 0, nv: 0, n: 0 };
  for (const s of sl) { const r = s.r && REC(s.r); if (!r) continue; b.n++; if (r.y === 'pg' || r.y === 'pm') b.poisson++; if (r.y === 'pg') b.gras++; if (r.y === 'ls') b.ls++; if (r.y === 'vr') { b.nv++; b.viande += viande(r); } }
  return b;
}
const NON_P = {}; const base = r => NON_P[r.id + (r.u || '')] ||= r.ing.map(ingOf).filter(i => !i.f.includes('P'));
/* Complète les créneaux vides : essaie beaucoup de semaines, en simulant ce qui reste dans le frigo après chaque plat */
function remplir(fixe) {
  const pool = all().filter(permis); if (!pool.length || !fixe.some(s => !s.r && !s.vide)) return fixe;
  const P = S.set.pers, vide_ = S.set.mode === 'frigo', st = stock(), recents = new Set([...S.hist.ids, ...S.plan.sl.filter(s => !futur(s)).map(s => s.r)]);
  const w0 = {}, fraisP = {}; for (const r of pool) { const d = dispo(r, st); w0[r.id] = (r.s && r.s !== saison ? .08 : 1) * (recents.has(r.id) ? .15 : 1) * (S.fav[r.id]?.v === 1 ? 2.2 : 1) * (vide_ ? .04 + 6 * d.part ** 3 + d.soon : 1 + 2 * d.part + d.soon); fraisP[r.id] = frais(r).po; }
  const has = y => pool.some(r => y.includes(r.y)); let best = null, bs = -1e9;
  for (let n = 0; n < 600; n++) {
    const sl = fixe.map(s => ({ ...s })), used = new Set(sl.map(s => s.r)); let sc = 0;
    for (let i = 0; i < sl.length; i++) {
      if (sl[i].r || sl[i].vide) continue;
      const we = [0, 6].includes(day(sl[i].j).getDay());
      let ok = pool.filter(r => !used.has(r.id) && (we || r.t <= S.set.vite)); if (!ok.length) ok = pool.filter(r => !used.has(r.id)); if (!ok.length) ok = pool;
      let tot = 0; for (const r of ok) tot += w0[r.id]; let x = Math.random() * tot, k = 0; while (k < ok.length - 1 && (x -= w0[ok[k].id]) > 0) k++;
      const r = ok[k], g = 'n' + i; used.add(r.id); sl[i].r = r.id; sl[i].g = g; sc += Math.min(2, w0[r.id]);
      if (S.set.dbl && r.g) { const e = j => jours(sl[i].j, sl[j].j), c = [i + 2, i + 1].find(j => sl[j] && !sl[j].r && !sl[j].vide && e(j) >= 1 && e(j) <= 2); if (c) { sl[c].r = r.id; sl[c].g = g; } }
    }
    const b = bilan(sl), cib = b.n >= 5 ? 2 : 1, eq = vide_ ? .35 : 1;
    if (has(['pg', 'pm'])) sc -= eq * (14 * Math.max(0, cib - b.poisson) + 5 * Math.max(0, b.poisson - cib - (b.n > 9 ? 2 : 0)));
    if (has(['pg']) && !b.gras) sc -= eq * 10;
    if (has(['ls'])) sc -= eq * (14 * Math.max(0, cib - b.ls) + 4 * Math.max(0, b.ls - 4));
    sc -= (b.viande > 500 ? 30 : 0) + eq * 5 * Math.max(0, b.nv - 2);
    const q = {}, achat = new Set(), fec = {}, ty = {}; for (const k in st) q[k] = st[k].flou ? null : { ...st[k].q };
    for (const s of sl) {
      if (!s.r) continue; const r = REC(s.r); if (!r) continue; const dj = jours(today(), s.j); let m = 0;
      for (const i of base(r)) {
        const k = ck(i.k), nb = i.q * P; if (q[k] === null) continue;
        const a = q[k]?.[i.u] || 0; if (a >= nb * .6) { q[k][i.u] = Math.max(0, a - nb); if (st[k].vite) sc += dj <= 2 ? 2 : .5; } else { m++; achat.add(k); if (i.r === 'po' && dj > 2) sc -= 5; }
      }
      if (vide_ && !m) sc += 5;
      if (s.g[0] === 'n' && !ty['v' + s.g]) { ty['v' + s.g] = 1; ty[r.y] = (ty[r.y] || 0) + 1; for (const i of r.ing) if (['riz', 'pates', 'patate', 'semoule', 'boulgour', 'quinoa', 'nouille'].includes(i.k)) fec[i.k] = (fec[i.k] || 0) + 1; }
    }
    sc -= achat.size * (vide_ ? 3.5 : .35);
    for (const k in fec) if (fec[k] > 2) sc -= 3 * (fec[k] - 2);
    for (const k in TYPES) if (ty[k] > 2) sc -= 3 * (ty[k] - 2);
    if (sc > bs) { bs = sc; best = sl; }
  }
  const neuf = {}; for (const s of best) if (s.g[0] === 'n' && !fixe.some(f => f.j === s.j && f.m === s.m && f.r)) s.g = neuf[s.g] ||= 'g' + uid();
  return best;
}
/* refaire : false complète seulement, true recalcule les plats dont on n'a pas encore les ingrédients, 'tout' recalcule tout sauf les choix faits à la main */
function planifier(refaire) {
  const st = stock(), sl = S.plan.sl, passe = sl.filter(s => s.j < today() && s.j >= iso(day(today(), -3)));
  const fin = sl.reduce((a, s) => s.j > a ? s.j : a, ''), prolonge = !fin || jours(today(), fin) < 2 || refaire;
  const cr = creneaux().map(c => {
    const o = sl.find(s => s.j === c.j && s.m === c.m); if (!o) return c;
    const g = o.r ? groupe(o.g) : [], garde = o.vide || o.f || (o.r && REC(o.r) && (!refaire || o.v || g.some(x => x.f) || (refaire !== 'tout' && dispo(REC(o.r), st, S.set.pers * g.length).part >= .7)));
    return garde ? { ...o } : c;
  });
  const cible = prolonge ? cr : cr.filter(c => c.r || c.vide || sl.some(s => s.j === c.j && s.m === c.m));
  S.plan = touch({ u: S.plan.u, sl: [...passe, ...remplir(cible)] });
}
let pret = false;
/* À chaque ouverture : les repas passés sont considérés comme mangés, puis les prochains jours se remplissent */
function auto() {
  if (!pret || $('#app').hidden) return; const p = S.plan, av = canon(S.plan);
  if (p.start && p.sl.some(s => s.j == null)) { const v = p.start; S.plan = touch({ u: p.u, sl: p.sl.map(s => ({ j: iso(day(v, s.d)), m: s.m, r: s.r, g: s.g, f: s.f || 0, ...(s.r ? {} : { vide: 1 }) })) }); }
  const sl = S.plan.sl; let change = false;
  for (const s of sl) if (s.j < today() && s.r && !s.f && REC(s.r)) {
    const g = sl.filter(x => x.g === s.g && x.r && !x.f); s.c = jours(s.j, today()) > 7 ? [] : consomme(REC(s.r), g.length * S.set.pers); s.a = 1; g.forEach(x => x.f = 1); change = true;
    S.hist = touch({ u: S.hist.u, ids: [s.r, ...S.hist.ids.filter(i => i !== s.r)].slice(0, 12) });
  }
  if (change) touch(S.plan);
  const fin = sl.reduce((a, s) => s.j > a ? s.j : a, ''); if (!fin || jours(today(), fin) < 2) planifier(false);
  for (const x of Object.values(S.man)) if (!x.del && x.ok && x.t !== today()) { x.del = 1; touch(x); change = true; }
  if (canon(S.plan) !== av || change) save();
}
const etatRepas = (s, st) => dispo(REC(s.r), st, S.set.pers * groupe(s.g).filter(x => !x.f).length);
const minis = L => [...new Set(L.map(i => image(i.k, i.r)))].slice(0, 6).join(' ');
function drawMenu() {
  const v = $('#v-repas'), sl = S.plan.sl, idx = s => sl.indexOf(s), F = sl.filter(s => s.j >= today()), mode = S.set.mode;
  let h = `<h1>Repas</h1><div class="seg" role="group" aria-label="Comment prévoir les repas"><button data-a="mode" data-m="courses" aria-pressed="${mode === 'courses'}">🛒 Je peux acheter</button><button data-a="mode" data-m="frigo" aria-pressed="${mode === 'frigo'}">🧊 Je vide le frigo</button></div>`;
  if (!F.length) { v.innerHTML = h + `<p class="mut" style="margin-top:20px">${pret ? "Aucun repas à prévoir. Choisis tes jours dans les réglages." : 'Préparation de tes repas…'}</p>`; return; }
  // simulation : ce qui restera après chaque plat
  const st = stock(), etats = new Map(), vus = new Set();
  for (const s of F) { if (!s.r || s.f || vus.has(s.g) || !REC(s.r)) continue; vus.add(s.g); const e = etatRepas(s, st); etats.set(s.g, e); for (const i of base(REC(s.r))) { const q = st[ck(i.k)]; if (q && !q.flou && q.q[i.u]) q.q[i.u] = Math.max(0, q.q[i.u] - i.q * S.set.pers * groupe(s.g).filter(x => !x.f).length); } }
  const prets = F.filter(s => s.r && (s.f || !etats.get(s.g)?.manque.length)).length, tot = F.filter(s => s.r).length;
  h += `<p class="phrase">${prets === tot ? 'Tu as tout pour tes prochains repas.' : prets ? `${prets} repas sur ${tot} prêts avec ce que tu as.` : 'Il te manque des ingrédients pour ces repas.'}${prets < tot ? ' <button class="lien" data-t="liste">Voir les courses</button>' : ''}</p>`;
  const hier = sl.filter(s => s.j < today() && s.a && s.r && !s.vu && jours(s.j, today()) <= 2).pop();
  if (hier) h += `<div class="note"><p><b>${esc(REC(hier.r)?.n)}</b> : j'ai retiré les ingrédients du frigo.</p><div class="row"><button class="btn s" data-a="vu" data-i="${idx(hier)}">C'est bon</button><button class="btn t" data-a="pasmange" data-i="${idx(hier)}">Je ne l'ai pas mangé</button></div></div>`;
  let prem = true;
  for (const s of F) {
    const i = idx(s), r = s.r && REC(s.r), D = day(s.j), deux = F.filter(x => x.j === s.j).length > 1, qd = (s.j === today() ? (s.m === 'midi' ? 'Ce midi' : 'Ce soir') : s.j === iso(day(today(), 1)) ? 'Demain' : D.toLocaleDateString('fr-FR', { weekday: 'long' })) + (deux && s.j !== today() ? ' ' + s.m : '');
    if (!r) { h += `<div class="carte vide"><div class="qd">${qd}</div><button class="lien" data-a="remplir" data-i="${i}">Rien de prévu, ajouter un repas</button></div>`; continue; }
    const e = etats.get(s.g), g = groupe(s.g), reste = g[0] !== s && jours(g[0].j, s.j) > 0, ing = base(r);
    const etat_ = s.f ? (reste ? '<span class="tag ok">reste à réchauffer</span>' : '<span class="tag ok">cuisiné</span>') : reste ? '<span class="tag">reste du même plat</span>' : e.manque.length ? `<span class="tag ko">à acheter ${minis(e.manque)}</span>` : '<span class="tag ok">tu as tout</span>';
    if (prem && !s.f) h += `<div class="carte une"><button class="corps" data-a="repas" data-i="${i}"><span class="qd">${qd}</span><span class="gros" aria-hidden="true">${minis(ing.slice(0, 5))}</span><strong>${esc(r.n)}</strong><span class="li"><span class="mut">${reste ? '10 min' : duree(r.t)}</span>${etat_}</span></button><div class="row"><button class="btn" data-a="repas" data-i="${i}">Voir la recette</button><button class="btn s" data-a="autre" data-i="${i}">Autre idée</button></div></div>`;
    else h += `<div class="carte"><button class="corps" data-a="repas" data-i="${i}">${plate(r.y)}<span><span class="qd">${qd}</span><strong>${esc(r.n)}</strong><span class="li">${reste || s.f ? '' : `<span class="mut">${duree(r.t)}</span>`}${etat_}</span></span></button>${s.f || reste ? '' : `<button class="tour" data-a="autre" data-i="${i}" aria-label="Autre idée pour ${qd}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.300 6M20 5v6h-6"/></svg></button>`}</div>`;
    if (!s.f) prem = false;
  }
  const b = bilan(F), cib = b.n >= 5 ? 2 : 1, ex = S.set.ex, fois = n => n < cib ? `${n} sur ${cib}` : `${n} fois`, li = (c, t, val, ko) => `<li class="${ko ? 'ko' : ''}"><i class="dot" style="background:var(${c})"></i>${t}<b>${val}</b></li>`;
  h += `<button class="rep" data-a="reperes" style="width:100%;display:block;margin-top:20px"><h3>Équilibre de ces repas</h3><ul>${ex.includes('F') ? '' : li('--pm', 'Poisson', fois(b.poisson), b.poisson < cib) + li('--pg', 'Dont gras', b.gras ? 'oui' : 'non', !b.gras)}${li('--ls', 'Légumes secs', fois(b.ls), b.ls < cib)}${li('--vr', 'Viande', `${Math.round(b.viande / 10) * 10} g`, b.viande > 500)}</ul></button>`;
  v.innerHTML = h;
}

/* ---------- Frigo : dessin ---------- */
let neuf = new Set();
const alim = g => {
  const nb = g.un === 'p' && !g.flou ? Math.max(1, Math.min(4, Math.round(g.q))) : 1, niv = g.flou ? 1 : Math.min(1, g.q / paquet(g.k, g.un)), t = g.flou ? '' : qte(g.q, g.un, 0);
  return `<button class="alim ${perime(g) ? 'mort' : vite(g) ? 'vite' : ''} ${g.ids.some(i => neuf.has(i)) ? 'neuf' : ''}" data-a="stock" data-id="${g.ids[0]}" aria-label="${esc(g.n)}${t ? ', ' + t : ''}${delai(g) ? ', ' + delai(g) : ''}"><span class="im n${nb}" aria-hidden="true">${`<i>${image(g.k, g.r)}</i>`.repeat(nb)}</span><span class="nv" aria-hidden="true"><i style="width:${Math.round(niv * 100)}%"></i></span><span class="nom">${esc(court(g.n))}</span><span class="q">${t || 'oui'}</span></button>`;
};
const court = n => n.replace(/ (en boîte|surgelés|complètes?|ou .*|de Paris|à l'huile d'olive|au naturel|de saison|fumé|nature|légère|5 %)/g, '').replace('Blanc', 'Poulet').replace(/^Filets? de /, '').replace(/^./, c => c.toUpperCase());
function drawFrigo() {
  const G = groupes().sort((x, y) => x.left - y.left || x.n.localeCompare(y.n, 'fr')), v = $('#v-frigo'), Z = z => G.filter(g => zone(g) === z), et = (z, vide) => Z(z).length ? Z(z).map(alim).join('') : `<span class="rien">${vide}</span>`;
  const al = G.filter(g => vite(g));
  v.innerHTML = `<div class="top"><h1>Mon frigo</h1><button class="btn" data-a="choisir">+ Ajouter</button></div>
  ${al.length ? `<p class="phrase">À utiliser vite : ${al.slice(0, 4).map(g => `${image(g.k, g.r)} ${esc(court(g.n).toLowerCase())}`).join(', ')}.</p>` : G.length ? '' : '<p class="phrase">Touche « Ajouter » et choisis en images ce que tu as. Tes repas et tes courses s\'adaptent ensuite tout seuls.</p>'}
  <div class="frigo"><div class="gel"><h2>Congélateur</h2><div class="et">${et('gel', 'Vide')}</div></div>
  <div class="int"><div class="et"><h2>Frais</h2>${et('fr', 'Œufs, yaourts, fromage…')}</div><div class="et"><h2>Viande et poisson</h2>${et('vp', 'Rien pour le moment')}</div><div class="et bac"><h2>Bac à légumes</h2>${et('bac', 'Rien pour le moment')}</div></div></div>
  <div class="placard"><h2>Placard</h2><div class="et">${et('pla', 'Pâtes, riz, conserves…')}</div></div>`;
  neuf = new Set();
}
function ficheStock(id) {
  const g = groupes().find(g => g.ids.includes(id)); if (!g) return fermer(); const pq = paquet(g.k, g.un), P = g.un === 'p' || !['g', 'ml'].includes(g.un), pas = P ? 1 : pq >= 400 ? 100 : 50, b = S.bas[g.k];
  sheet(`<div id="fst" data-id="${g.ids[0]}" style="text-align:center"><div class="grand" aria-hidden="true">${image(g.k, g.r)}</div><h2>${esc(g.n)}</h2>${delai(g) ? `<p class="mut">${delai(g)}</p>` : ''}
  <div class="step" style="justify-content:center;margin:18px 0"><button data-a="qmod" data-q="${Math.max(0, g.q - pas)}" aria-label="Moins">−</button><b class="f" style="font-size:26px;min-width:110px">${g.flou ? 'il y en a' : qte(g.q, g.un, 0)}</b><button data-a="qmod" data-q="${g.q + pas}" aria-label="Plus">+</button></div>
  ${P ? '' : `<div class="chips" style="justify-content:center">${[['Plein', 1], ['La moitié', .5], ['Un fond', .2]].map(([t, f]) => `<button class="chip" data-a="qmod" data-q="${Math.round(pq * f)}" aria-pressed="${Math.abs(g.q - pq * f) < pq * .06}">${t}</button>`).join('')}</div>`}
  <button class="btn w" style="margin-top:18px" data-a="fini">C'est fini</button></div>
  <button class="sw" role="switch" aria-checked="${!!b && !b.del}" data-a="toujours" style="margin-top:18px"><span>Toujours en avoir<br><span class="mut sm">Revient dans les courses dès qu'il n'y en a presque plus.</span></span><i></i></button>
  <button class="sw" role="switch" aria-checked="${!!g.z}" data-a="geler"><span>Au congélateur</span><i></i></button>
  <label class="fld"><span>Date limite sur l'emballage</span><input type="date" id="sx" value="${g.x || ''}"></label>`);
  $('#sx').onchange = e => { g.ids.forEach(i => { S.fri[i].x = e.target.value; touch(S.fri[i]); }); save(); ficheStock(id); };
}
const gcour = () => { const id = $('#fst').dataset.id; return groupes().find(g => g.ids.includes(id)); };
function fixeQ(g, q) { g.ids.forEach((i, n) => { const e = S.fri[i]; if (n) e.del = 1; else { e.q = q; if (q <= 0) e.del = 1; } touch(e); }); }
/* Choix en images */
let ajout = false;
const SECT = [['fr', 'Frais'], ['fl', 'Fruits et légumes'], ['bo', 'Viande'], ['po', 'Poisson'], ['pa', 'Pain'], ['es', 'Placard salé'], ['eu', 'Placard sucré'], ['su', 'Surgelés'], ['bs', 'Boissons']];
function choisir() {
  ajout = false;
  sheet(`<h2>Qu'est-ce que tu as ?</h2><p class="mut" style="margin:6px 0 14px">Touche une image pour l'ajouter, encore pour en mettre plus.</p><form id="fch"><input type="search" id="ich2" placeholder="Chercher, ou écrire « 3 œufs »" aria-label="Chercher un aliment" autocomplete="off" enterkeyhint="done"></form><div id="lch2"></div><div class="colle"><button class="btn w" data-a="fermer">Terminé</button></div>`);
  onClose = () => { if (ajout) { const av = canon(S.plan.sl); planifier(true); save(); if (canon(S.plan.sl) !== av) toast('Tes repas ont été adaptés à ton frigo'); } };
  $('#ich2').oninput = grille; $('#fch').onsubmit = e => { e.preventDefault(); ecrit(); }; grille();
}
function grille() {
  const w = norm($('#ich2').value.replace(/^[\d.,]+\s*(kg|g|ml|cl|l)?\s*(de |d'|d’)?/i, '')), G = {}; for (const g of groupes()) if (!g.z || CAT[g.k]?.r === 'su') G[g.k] = g;
  let h = '', n = 0;
  for (const [r, t] of SECT) {
    const L = Object.values(CAT).filter(c => c.r === r && c.k !== 'fruits' && !c.f.includes('P') && (!w || norm(c.n).includes(w) || ALIAS[w] === c.k)).sort((a, b) => a.n.localeCompare(b.n, 'fr')); if (!L.length) continue; n += L.length;
    h += `<h3>${t}</h3><div class="gr">${L.map(c => `<button class="tu ${G[c.k] ? 'la' : ''}" data-a="prendre" data-k="${c.k}"><span class="e" aria-hidden="true">${image(c.k, c.r)}</span><span class="nom">${esc(court(c.n))}</span><span class="q">${G[c.k] ? G[c.k].flou ? 'oui' : qte(G[c.k].q, c.u, 0) : ''}</span></button>`).join('')}</div>`;
  }
  $('#lch2').innerHTML = (w && ($('#ich2').value.match(/^\d/) || !n) ? `<button class="btn s w" style="margin-top:12px" data-a="ecrit">Ajouter « ${esc($('#ich2').value.trim())} »</button>` : '') + h;
}
function ecrit() { const L = $('#ich2').value.split(/,\s+|,(?=\D)|;/).filter(x => x.trim()).map(lireStock).filter(Boolean); if (!L.length) return; for (const o of L) { if (o.q == null && !CAT[o.k]?.f.includes('P')) o.q = paquet(o.k, o.un); mettre(o); } ajout = true; $('#ich2').value = ''; save(); grille(); toast(`${L.map(o => o.n).join(', ')} : ajouté`); }

/* ---------- Courses ---------- */
const achat = (k, un, q) => { const p = PAQ[k]; if (p?.p) return Math.ceil(q / p.q - .02) * p.q; return un === 'g' || un === 'ml' ? Math.ceil(q / 10 - .001) * 10 : Math.ceil(q - .02); };
function besoins(hz = S.set.hz) {
  const m = {}, P = S.set.pers, st = stock(), pris = {}, add = (i, q, de) => { const key = ck(i.k) + '|' + i.u; const o = m[key] ||= { key, k: i.k, n: i.n, r: i.r, un: i.u, w: i.w, pl: i.f.includes('P'), q: 0, de: new Set() }; o.q += q; o.de.add(de); };
  for (const s of S.plan.sl) { const r = s.r && futur(s) && jours(today(), s.j) < hz && REC(s.r); if (!r) continue; for (const x of r.ing) { const i = ingOf(x); add(i, i.q * P, r.n); } if (S.set.fruits) add(CAT.fruits, P, 'Un fruit par repas'); }
  const L = Object.values(m).filter(o => { const s = st[ck(o.k)]; if (!s) return true; if (s.flou) return false; o.q -= s.q[o.un] || 0; return o.q > (o.un === 'g' || o.un === 'ml' ? 9 : .1); });
  for (const b of Object.values(S.bas)) if (!b.del) { const s = st[ck(b.k)], pq = paquet(b.k, b.un); if (s && (s.flou || (s.q[b.un] || 0) > pq * .2)) continue; const o = L.find(o => ck(o.k) === ck(b.k)); if (o) { o.q = Math.max(o.q, pq); o.pl = false; } else L.push({ key: ck(b.k) + '|' + b.un, k: b.k, n: b.n, r: b.r, un: b.un, w: 0, pl: false, q: pq, de: new Set(['Toujours en avoir']) }); }
  for (const o of L) if (!o.pl) o.q = achat(o.k, o.un, o.q);
  return L;
}
const manuels = () => Object.entries(S.man).filter(([, x]) => !x.del).map(([id, x]) => ({ id, n: x.n, r: x.r, qt: x.q, k: connu(x.n)?.k, ok: !!x.ok }));
const tuile = (o, a, extra = '') => `<div class="tw"><button class="tu ${a === 'reposer' ? 'la' : ''}" data-a="${a}" ${extra}><span class="e" aria-hidden="true">${image(o.k, o.r)}</span><span class="nom">${esc(court(o.n))}</span><span class="q">${esc(o.t || '')}</span></button>${a === 'pris' && o.id ? `<button class="x" data-a="artdel" data-id="${o.id}" aria-label="Supprimer ${esc(o.n)}">×</button>` : ''}</div>`;
function drawListe() {
  const B = besoins(), M = manuels(), noms = new Set(M.filter(x => !x.ok).map(x => ck(x.k))), A = [...B.filter(x => !x.pl && !noms.has(ck(x.k))).map(x => ({ ...x, t: qte(x.q, x.un, x.w && x.w < 400 ? x.w : 0, 1).replace('env. ', '≈ ') })), ...M.filter(x => !x.ok).map(x => ({ ...x, t: x.qt }))];
  const panier = [...frigo().filter(o => o.l === today()).map(o => ({ ...o, sid: o.id, id: 0, t: o.q == null ? '' : qte(o.q, o.un, 0) })), ...M.filter(x => x.ok && !Object.values(S.fri).some(f => f.c === x.id && !f.del)).map(x => ({ ...x, mid: x.id, id: 0, t: x.qt }))], tot = A.length + panier.length;
  $('#reste').textContent = A.length ? `${A.length} à prendre` : panier.length ? 'Tout est pris' : '';
  $('#barre').parentElement.hidden = !panier.length; $('#barre').style.width = tot ? 100 * panier.length / tot + '%' : 0;
  $('#hz').innerHTML = [[3, 'Pour 3 jours'], [7, 'Pour la semaine']].map(([n, t]) => `<button data-a="hz" data-n="${n}" aria-pressed="${S.set.hz === n}">${t}</button>`).join('');
  let h = '';
  if (!A.length) h += `<div class="note" style="margin-top:20px"><p>${panier.length ? 'Les courses sont faites. Tout est déjà dans ton frigo.' : "Rien à acheter : tu as ce qu'il faut pour tes repas."}</p></div>`;
  for (const r of S.set.ray) { const L = A.filter(x => x.r === r).sort((a, b) => a.n.localeCompare(b.n, 'fr')); if (L.length) h += `<div class="ray" style="--rc:${RAY[r][1]}"><h2>${RAY[r][0]}<span>${L.length}</span></h2><div class="gr">${L.map(o => tuile(o, 'pris', o.id ? `data-id="${o.id}"` : `data-k="${esc(o.key)}"`)).join('')}</div></div>`; }
  if (panier.length) h += `<div class="ray" style="--rc:var(--leg)"><h2>Pris, rangé dans le frigo<span>${panier.length}</span></h2><div class="gr">${panier.map(o => tuile(o, 'reposer', o.sid ? `data-s="${o.sid}"` : `data-m="${o.mid}"`)).join('')}</div></div>`;
  const pl = B.filter(x => x.pl && !noms.has(ck(x.k))); if (pl.length) h += `<details ${dOpen ? 'open' : ''} id="plac"><summary>Huiles et épices : je suppose que tu en as</summary><p class="mut sm" style="margin-bottom:10px">Touche ce qui te manque pour l'ajouter à la liste.</p><div class="gr">${pl.sort((a, b) => a.n.localeCompare(b.n, 'fr')).map(o => tuile(o, 'manqueP', `data-n="${esc(o.n)}"`)).join('')}</div></details>`;
  $('#lbody').innerHTML = h; const d = $('#plac'); if (d) d.ontoggle = () => dOpen = d.open;
  $('#sug').innerHTML = [...new Set([...Object.values(S.hab).map(x => x.n), ...Object.values(CAT).map(x => x.n)])].map(n => `<option value="${esc(n)}">`).join('');
}
let dOpen = false;
function ajouter(t) {
  t = t.trim(); if (!t) return;
  let q = '', n = t; const m = t.match(/^(\d+(?:[.,]\d+)?\s*(?:kg|g|cl|ml|l)?)\s+(?:de\s+|d['’])?(.+)$/i); if (m) { q = m[1]; n = m[2]; }
  n = n[0].toUpperCase() + n.slice(1); const k = norm(n) || n, ex = Object.entries(S.man).find(([, x]) => !x.del && !x.ok && norm(x.n) === k);
  if (ex) { if (q) { ex[1].q = q; touch(ex[1]); save(); } return toast(`${n} est déjà dans la liste`); }
  const r = guess(n); S.man[uid()] = touch({ n, q, r }); S.hab[k] = touch({ n, r, c: (S.hab[k]?.c || 0) + 1, u: S.hab[k]?.u }); save();
}

/* ---------- Recettes : écran ---------- */
const ligneR = (r, a) => `<button class="meal" data-a="${a}" data-r="${esc(r.id)}">${plate(r.y)}<div><b>${esc(r.n)}</b><span>${TYPES[r.y][0]}, ${duree(r.t)}${S.fav[r.id]?.v === 1 ? ', favori' : S.fav[r.id]?.v === -1 ? ', jamais proposée' : ''}</span></div></button>`;
function filtre(q, y) {
  const w = norm(q); return all().filter(r => (!y || (y === 'fav' ? S.fav[r.id]?.v === 1 : r.y === y || (y === 'pg' && r.y === 'pm'))) && (!w || (norm(r.n) + ' ' + r.ing.map(i => norm(ingOf(i).n)).join(' ')).includes(w))).sort((a, b) => a.n.localeCompare(b.n, 'fr'));
}
function drawRec() {
  const F = [['', 'Toutes'], ['fav', 'Favoris'], ['ls', 'Légumes secs'], ['pg', 'Poisson'], ['vo', 'Volaille'], ['vr', 'Viande'], ['oe', 'Œufs'], ['vg', 'Végétarien']];
  $('#rfil').innerHTML = F.map(([k, n]) => `<button class="chip" data-a="filtre" data-f="${k}" aria-pressed="${filt === k}">${n}</button>`).join('');
  const L = filtre($('#irec').value, filt);
  $('#rbody').innerHTML = L.map(r => ligneR(r, 'voir')).join('') || `<p class="mut" style="padding:20px 0">${filt === 'fav' ? "Ouvre une recette et touche « Mettre en favori » pour la retrouver ici." : 'Aucune recette trouvée.'}</p>`;
}

/* ---------- Feuilles ---------- */
const D = $('#dlg'); let onClose = null;
function sheet(h) { $('#dbody').innerHTML = h; if (!D.open) D.showModal(); D.scrollTop = 0; }
const fermer = () => D.open && D.close();
D.addEventListener('close', () => { const f = onClose; onClose = null; f && f(); });
D.addEventListener('click', e => { if (e.target === D) D.close(); });
function fiche(id, i) {
  const r = REC(id); if (!r) return; const s = i != null ? S.plan.sl[i] : null, g = s ? groupe(s.g).filter(x => !x.f) : [1], P = S.set.pers, n = P * Math.max(1, g.length), fv = S.fav[id]?.v || 0, st = stock(), loin = s && !s.f && jours(today(), s.j) > 2 && base(r).filter(o => (o.r === 'po' || o.r === 'bo') && !frigo().some(f => ck(f.k) === ck(o.k) && f.z));
  sheet(`<div class="gros" aria-hidden="true">${minis(base(r))}</div><h2>${esc(r.n)}</h2><p class="mut" style="margin:6px 0 14px">${TYPES[r.y][0]}, ${duree(r.t)}. Quantités pour ${P} personne${P > 1 ? 's' : ''}${g.length > 1 ? ` et ${g.length} repas` : ''}.</p>
  ${s && !s.f ? `<div class="row"><button class="btn" data-a="fait" data-i="${i}">Je l'ai cuisiné</button><button class="btn s" data-a="changer" data-i="${i}">Choisir un autre plat</button><button class="btn t" data-a="retirer" data-i="${i}">Je ne mange pas là</button></div>` : !s ? `<button class="btn" data-a="cesoir" data-r="${esc(id)}">Le prévoir au prochain repas</button>` : ''}
  ${loin?.length ? `<p class="note" style="margin-top:16px">${loin.some(o => o.r === 'po') ? "Le poisson frais se garde un à deux jours. Pour ce repas, prends-le surgelé ou congèle-le dès l'achat." : "Vérifie que la date limite de la viande va jusqu'à ce repas, ou congèle-la dès l'achat."}</p>` : ''}
  <h3>Ingrédients</h3><ul class="ing">${r.ing.map(x => { const o = ingOf(x); return `<li><span>${image(o.k, o.r)} ${esc(o.n)}${!o.f.includes('P') && couvre(st, o, n) ? '<small class="ok">chez toi</small>' : ''}</span><span class="mut">${esc(qte(o.q * n, o.u, o.w))}</span></li>`; }).join('')}</ul>
  <h3>Préparation</h3><ol>${r.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  ${origine(r)}
  ${g.length > 1 ? '<p class="mut sm" style="margin-top:12px">Mets la part restante au frigo dès qu\'elle a refroidi et réchauffe-la bien.</p>' : ''}
  <div class="row" style="margin-top:22px"><button class="btn s" data-a="fav" data-r="${esc(id)}" data-v="${fv === 1 ? 0 : 1}" data-i="${i ?? ''}">${fv === 1 ? 'Retirer des favoris' : 'Mettre en favori'}</button><button class="btn t" data-a="fav" data-r="${esc(id)}" data-v="${fv === -1 ? 0 : -1}" data-i="${i ?? ''}">${fv === -1 ? 'Proposer à nouveau' : 'Ne plus proposer'}</button>${S.rec[id] ? `<button class="btn t" data-a="modrec" data-r="${esc(id)}">Modifier</button>` : ''}</div>`);
}
function alternatives(i, nb = 4) {
  const sl = S.plan.sl, s = sl[i], cur = s.r && REC(s.r), g = s.r ? groupe(s.g).filter(x => !x.f).length : 1, F = sl.filter(futur), pris = new Set(F.map(x => x.r)), autres = F.filter(x => !(s.r && x.g === s.g)), b = bilan(autres), cib = F.length >= 5 ? 2 : 1, st = stock(), fr = S.set.mode === 'frigo';
  return all().filter(r => permis(r) && !pris.has(r.id) && !refus.has(r.id) && (g < 2 || r.g) && (!r.s || r.s === saison)).map(r => { const d = dispo(r, st, S.set.pers * g), poi = r.y === 'pg' || r.y === 'pm', k = fr ? .4 : 1; return [(r.y === cur?.y ? 1 : 0) + k * ((poi && b.poisson < cib ? 4 : 0) + (r.y === 'pg' && !b.gras ? 3 : 0) + (r.y === 'ls' && b.ls < cib ? 4 : 0)) - (r.y === 'vr' && b.nv >= 2 ? 6 : 0) + (S.fav[r.id]?.v === 1 ? 1.5 : 0) + Math.random() * (fr ? 1 : 3) - (r.t > S.set.vite && ![0, 6].includes(day(s.j).getDay()) ? 3 : 0) + d.part * (fr ? 12 : 5) + d.soon * 1.5, r]; }).sort((a, b) => b[0] - a[0]).slice(0, nb).map(x => x[1]);
}
let refus = new Set();
let cible = null;
function changer(i) {
  cible = i; const L = alternatives(i);
  sheet(`<h2>Choisir un plat</h2><p class="mut" style="margin:6px 0 12px">Choisis pour garder une semaine équilibrée.</p><div class="rl">${L.map(r => ligneR(r, 'poser')).join('') || '<p class="mut" style="padding:14px 0">Aucune autre idée avec tes réglages.</p>'}</div>
  <div class="row" style="margin:14px 0"><button class="btn s" data-a="changer" data-i="${i}">D'autres idées</button></div><h3>Toutes les recettes</h3><input type="search" id="ich" placeholder="Chercher un plat ou un ingrédient" aria-label="Chercher une recette"><div class="rl" id="lch" style="margin-top:10px"></div>`);
  const f = () => $('#lch').innerHTML = filtre($('#ich').value, '').map(r => ligneR(r, 'poser')).join(''); $('#ich').oninput = f; f();
}
function majPlan(f) { const sl = S.plan.sl.map(s => ({ ...s })); f(sl); S.plan = touch({ ...S.plan, sl }); save(); }
const placer = (sl, i, id) => { const s = sl[i], g = s.r ? s.g : (s.g = 'g' + uid()); s.r = s.r || id; s.vide = 0; sl.forEach(x => { if (x.g === g && x.r && !x.f) { x.r = id; x.v = 1; } }); };
function poser(id) { const i = cible; majPlan(sl => placer(sl, i, id)); fermer(); toast('Repas et courses mis à jour'); }
function reglages() {
  const s = S.set, J = [1, 2, 3, 4, 5, 6, 0], sw = (k, t, d) => `<button class="sw" role="switch" aria-checked="${!!s[k]}" data-a="sw" data-k="${k}"><span>${t}<br><span class="mut sm">${d}</span></span><i></i></button>`;
  const y = D.open && $('#rgl') ? D.scrollTop : 0;
  sheet(`<div id="rgl"><h2>Réglages</h2><h3>Nombre de personnes</h3><div class="step"><button data-a="pers" data-n="-1" aria-label="Une personne de moins">−</button><b class="f" style="font-size:24px">${s.pers}</b><button data-a="pers" data-n="1" aria-label="Une personne de plus">+</button></div>
  <h3>Repas à prévoir</h3><div class="grid7"><span></span>${J.map(j => `<span>${JOURS[j].slice(0, 2)}</span>`).join('')}${['midi', 'soir'].map(m => `<span>${m === 'midi' ? 'Midi' : 'Soir'}</span>` + J.map(j => `<button data-a="cren" data-m="${m}" data-j="${j}" aria-pressed="${!!s[m][j]}" aria-label="${JOURS[j]} ${m}">${s[m][j] ? '✓' : ''}</button>`).join('')).join('')}</div>
  <div style="margin-top:14px">${sw('dbl', 'Cuisiner une fois pour deux repas', 'Le reste est servi le lendemain ou le surlendemain.')}${sw('fruits', 'Ajouter des fruits à la liste', 'Un fruit par personne et par repas prévu.')}</div>
  <h3>Temps de cuisine en semaine</h3><div class="chips">${[20, 30, 45, 999].map(t => `<button class="chip" data-a="vite" data-n="${t}" aria-pressed="${s.vite === t}">${t === 999 ? 'Peu importe' : t + ' min au plus'}</button>`).join('')}</div>
  <h3>Je ne mange pas</h3><div class="chips">${Object.entries(EXCL).map(([k, n]) => `<button class="chip" data-a="ex" data-k="${k}" aria-pressed="${s.ex.includes(k)}">${n}</button>`).join('')}</div>
  <label class="fld"><span>Autres ingrédients à éviter</span><input type="text" id="inon" value="${esc(s.non)}" placeholder="Brocoli, coriandre"></label><p class="mut sm" style="margin-top:6px">En cas d'allergie, vérifie toujours les étiquettes : l'app ne connaît pas la composition des produits.</p>
  <p class="mut sm" style="margin-top:12px">Tes repas et tes courses s'adaptent tout de suite.</p>
  <h3>Ordre des rayons</h3><p class="mut sm">Range-les dans l'ordre de ton magasin.</p>${s.ray.map((r, i) => `<div class="sw"><span>${RAY[r][0]}</span><span class="step"><button data-a="ray" data-i="${i}" data-n="-1" ${i ? '' : 'disabled style="opacity:.3"'} aria-label="Monter ${RAY[r][0]}">↑</button><button data-a="ray" data-i="${i}" data-n="1" ${i < s.ray.length - 1 ? '' : 'disabled style="opacity:.3"'} aria-label="Descendre ${RAY[r][0]}">↓</button></span></div>`).join('')}
  ${Object.values(S.bas).some(b => !b.del) ? `<h3>Toujours en avoir</h3><div class="chips">${Object.values(S.bas).filter(b => !b.del).map(b => `<button class="chip" data-a="plusbas" data-k="${esc(b.k)}">${image(b.k, b.r)} ${esc(court(b.n))} ×</button>`).join('')}</div>` : ''}<h3>Compte</h3>${CLOUD ? sess ? '<button class="btn s" data-a="sortir">Se déconnecter</button>' : '<button class="btn s" data-a="entrer">Se connecter pour synchroniser</button>' : '<p class="mut">Synchronisation non configurée.</p>'}</div>`);
  D.scrollTop = y; $('#inon').onchange = e => { S.set = touch({ ...S.set, non: e.target.value }); planifier('tout'); save(); };
}
const setS = (o, re) => { S.set = touch({ ...S.set, ...o }); if (re) planifier(re); save(); reglages(); };
const UN = { g: 'g', kg: 'g', ml: 'ml', cl: 'ml', l: 'ml', cas: 'c. à s.', cs: 'c. à s.', cac: 'c. à c.', cc: 'c. à c.', boite: 'boîte', tranche: 'tranche', gousse: 'gousse', botte: 'botte' }, MU = { kg: 1000, cl: 10, l: 1000 };
function lireIng(t, p) {
  const m = t.trim().match(/^(\d+(?:[.,]\d+)?)?\s*(?:(kg|g|cl|ml|l|càs|cas|cs|càc|cac|cc|boîtes?|boites?|tranches?|gousses?|bottes?)(?=[\s]))?\s*(?:de\s+|d['’])?(.+)$/i); if (!m) return null;
  const k = m[2] ? norm(m[2]).replace(/s$/, w => m[2].length > 3 ? '' : w) : '', u = UN[k] || 'p', q = (m[1] ? +m[1].replace(',', '.') : 0) * (MU[k] || 1) / p, n = m[3].trim(), c = CATN[norm(n)];
  if (c && c.u === u) return { k: c.k, q };
  if (c && u === 'p' && c.u === 'g' && c.w) return { k: c.k, q: q * c.w };
  return { n: n[0].toUpperCase() + n.slice(1), q, u, r: c ? c.r : guess(n) };
}
function editeur(id) {
  const r = id && S.rec[id], P = r?.p || S.set.pers;
  sheet(`<h2>${r ? 'Modifier la recette' : 'Ma recette'}</h2><form id="frec"><label class="fld"><span>Nom</span><input type="text" id="rn" required value="${esc(r?.n)}"></label>
  <label class="fld"><span>Ce qui domine dans le plat</span><select id="ry">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}" ${r?.y === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
  <div class="row" style="flex-wrap:nowrap"><label class="fld" style="flex:1"><span>Minutes</span><input type="number" id="rt" min="1" max="600" inputmode="numeric" value="${r?.t || 30}"></label><label class="fld" style="flex:1"><span>Personnes</span><input type="number" id="rp" min="1" max="20" inputmode="numeric" value="${P}"></label></div>
  <label class="fld"><span>Ingrédients, un par ligne</span><textarea id="ri" required placeholder="200 g de courgettes\n2 œufs\n1 boîte de pois chiches">${esc(r?.ti)}</textarea></label>
  <label class="fld"><span>Étapes, une par ligne</span><textarea id="rs">${esc(r?.st?.join('\n'))}</textarea></label>
  <button type="button" class="sw" role="switch" id="rg" aria-checked="${r ? r.g : true}"><span>Se garde un ou deux jours au frigo</span><i></i></button>
  <div class="row" style="margin-top:20px"><button class="btn">Enregistrer</button>${r ? `<button type="button" class="btn t" data-a="delrec" data-r="${id}">Supprimer</button>` : ''}</div></form>`);
  $('#rg').onclick = e => e.currentTarget.setAttribute('aria-checked', e.currentTarget.getAttribute('aria-checked') !== 'true');
  $('#frec').onsubmit = e => {
    e.preventDefault(); const p = Math.max(1, +$('#rp').value || 1), ti = $('#ri').value, ing = ti.split('\n').filter(x => x.trim()).map(x => lireIng(x, p)).filter(Boolean), k = id || 'm' + uid();
    S.rec[k] = touch({ id: k, n: $('#rn').value.trim(), y: $('#ry').value, t: +$('#rt').value || 30, p, s: '', g: $('#rg').getAttribute('aria-checked') === 'true', ti, ing, st: $('#rs').value.split('\n').map(x => x.trim()).filter(Boolean), u: S.rec[k]?.u });
    save(); fermer(); toast('Recette enregistrée');
  };
}

/* ---------- Actions ---------- */
const A = {
  fermer, reglages, reperes: () => sheet(`<h2>Les repères utilisés</h2><p style="margin:10px 0">Chaque plat suit la même assiette : une moitié de légumes, un quart de féculents, un quart de protéines. La couleur du quart en haut à droite indique la protéine.</p><ul class="ing">${Object.entries(TYPES).map(([k, v]) => `<li><span style="display:flex;align-items:center;gap:10px"><i class="dot" style="background:var(${PC[k]})"></i>${v[0]}</span></li>`).join('')}</ul><h3>Sur une semaine</h3><ul><li>Poisson 2 fois, dont un poisson gras</li><li>Légumes secs au moins 2 fois</li><li>Viande hors volaille : 500 g au plus</li><li>Féculents complets chaque jour</li></ul><p class="mut sm" style="margin-top:14px">Source : recommandations de Santé publique France pour les adultes. L'app ne compte que les repas prévus ici. En cas de régime médical, suis l'avis de ton médecin.</p>`),
  etat: () => ['exp'].includes(etat) ? porte() : etat === 'sql' ? sheet('<h2>Une étape manque</h2><p style="margin-top:10px">Dans Supabase, ouvre SQL Editor, colle le contenu de supabase.sql et lance-le. Ta liste est gardée sur cet appareil en attendant.</p>') : sync(),
  mode: e => { if (S.set.mode === e.dataset.m) return; avec(e.dataset.m === 'frigo' ? 'Repas refaits avec ce que tu as' : 'Repas refaits, courses comprises', () => { S.set = touch({ ...S.set, mode: e.dataset.m }); refus = new Set(); planifier('tout'); }); },
  autre: e => { const i = +e.dataset.i, s = S.plan.sl[i]; refus.add(s.r); let [r] = alternatives(i, 1); if (!r) { refus = new Set([s.r]); [r] = alternatives(i, 1); } if (!r) return toast('Aucune autre idée avec tes réglages'); majPlan(sl => placer(sl, i, r.id)); },
  vu: e => majPlan(sl => { sl[+e.dataset.i].vu = 1; }),
  pasmange: e => { const i = +e.dataset.i; avec('Ingrédients remis dans le frigo', () => { const sl = S.plan.sl.map(s => ({ ...s })), s = sl[i]; for (const c of s.c || []) mettre({ ...c }); sl.forEach(x => { if (x.g === s.g && x.j >= today()) x.f = 0; }); s.r = null; s.vide = 1; S.plan = touch({ ...S.plan, sl }); }); },
  repas: e => fiche(S.plan.sl[+e.dataset.i].r, +e.dataset.i), remplir: e => changer(+e.dataset.i), changer: e => changer(+e.dataset.i), poser: e => poser(e.dataset.r), voir: e => fiche(e.dataset.r),
  cesoir: e => { const i = S.plan.sl.findIndex(futur); if (i < 0) return toast('Aucun repas prévu dans les réglages'); cible = i; poser(e.dataset.r); tab = 'repas'; draw(); scrollTo(0, 0); },
  retirer: e => { const i = +e.dataset.i; fermer(); avec('Repas retiré', () => { const sl = S.plan.sl.map(s => ({ ...s })); sl[i].r = null; sl[i].vide = 1; S.plan = touch({ ...S.plan, sl }); }); },
  fait: e => { const i = +e.dataset.i; fermer(); avec('Bon appétit ! Ingrédients retirés du frigo', () => { const sl = S.plan.sl.map(s => ({ ...s })), s = sl[i], g = sl.filter(x => x.g === s.g && x.r && !x.f); s.c = consomme(REC(s.r), g.length * S.set.pers); g.forEach(x => x.f = 1); S.plan = touch({ ...S.plan, sl }); }); },
  fav: e => { const v = +e.dataset.v; S.fav[e.dataset.r] = touch({ v, u: S.fav[e.dataset.r]?.u }); if (v === -1) planifier(true); save(); if (v === -1) { fermer(); toast('Ce plat ne sera plus proposé'); } else fiche(e.dataset.r, e.dataset.i === '' ? undefined : +e.dataset.i); },
  filtre: e => { filt = e.dataset.f; drawRec(); }, nouvelle: () => editeur(), modrec: e => editeur(e.dataset.r),
  delrec: e => { const id = e.dataset.r; fermer(); avec('Recette supprimée', () => { S.rec[id].del = 1; touch(S.rec[id]); planifier(true); }); },
  choisir, ecrit, stock: e => ficheStock(e.dataset.id),
  prendre: e => { const c = CAT[e.dataset.k]; mettre({ n: c.n, k: c.k, un: c.u, q: paquet(c.k, c.u), r: c.r }); ajout = true; save(); const y = D.scrollTop; grille(); D.scrollTop = y; },
  qmod: e => { const g = gcour(), id = g.ids[0], q = +e.dataset.q; fixeQ(g, q); save(); q > 0 ? ficheStock(id) : fermer(); },
  fini: () => { const g = gcour(); fermer(); avec(`${g.n} : terminé`, () => fixeQ(g, 0)); },
  toujours: () => { const g = gcour(), b = S.bas[g.k]; S.bas[g.k] = touch({ n: g.n, k: g.k, un: g.un, r: g.r, del: b && !b.del ? 1 : 0, u: b?.u }); save(); ficheStock(g.ids[0]); },
  plusbas: e => { const b = S.bas[e.dataset.k]; b.del = 1; touch(b); save(); reglages(); },
  geler: () => { const g = gcour(); g.ids.forEach(i => { S.fri[i].z = g.z ? 0 : 1; touch(S.fri[i]); }); save(); ficheStock(g.ids[0]); },
  hz: e => { S.set = touch({ ...S.set, hz: +e.dataset.n }); save(); },
  pris: e => {
    if (e.dataset.id) { const id = e.dataset.id, x = S.man[id]; x.ok = 1; x.t = today(); touch(x); if (x.r !== 'hy' && x.r !== 'di') { const o = lireStock(((x.q || '') + ' ' + x.n).trim()); if (o) mettre({ ...o, r: connu(x.n) ? o.r : x.r, q: o.q ?? (CAT[o.k]?.f.includes('P') ? null : paquet(o.k, o.un)), l: today(), c: id }); } }
    else { const b = besoins().find(b => b.key === e.dataset.k); if (b) mettre({ n: b.n, k: b.k, un: b.un, q: b.q, r: b.r, l: today() }); }
    save();
  },
  reposer: e => { if (e.dataset.m) { const x = S.man[e.dataset.m]; x.ok = 0; touch(x); } else { const f = S.fri[e.dataset.s]; f.del = 1; touch(f); if (f.c && S.man[f.c]) { S.man[f.c].ok = 0; touch(S.man[f.c]); } } save(); },
  manqueP: e => ajouter(e.dataset.n),
  artdel: e => { const id = e.dataset.id; avec(`${S.man[id].n} supprimé`, () => { S.man[id].del = 1; touch(S.man[id]); }); },
  pers: e => setS({ pers: Math.min(10, Math.max(1, S.set.pers + +e.dataset.n)) }), sw: e => setS({ [e.dataset.k]: S.set[e.dataset.k] ? 0 : 1 }, e.dataset.k === 'dbl' && 'tout'), vite: e => setS({ vite: +e.dataset.n }, 'tout'),
  cren: e => { const a = [...S.set[e.dataset.m]]; a[+e.dataset.j] ^= 1; setS({ [e.dataset.m]: a }, true); },
  ex: e => { const k = e.dataset.k; setS({ ex: S.set.ex.includes(k) ? S.set.ex.replace(k, '') : S.set.ex + k }, 'tout'); },
  ray: e => { const a = [...S.set.ray], i = +e.dataset.i, j = i + +e.dataset.n; if (!a[j]) return; [a[i], a[j]] = [a[j], a[i]]; setS({ ray: a }); },
  entrer: () => { fermer(); porte(); }, sansco: () => { put('mescourses.local', '1'); entree(); },
  sortir: async () => { await sync(); if (etat !== 'ok' && !confirm("Les derniers changements ne sont pas synchronisés et seront perdus. Se déconnecter quand même ?")) return; const at = sess?.at; clearTimeout(T0); sess = null; [LT, LU, LS, 'mescourses.local'].forEach(k => put(k, null)); S = vide(); pret = false; fermer(); fetch(`${C.url}/auth/v1/logout?scope=local`, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + at } }).catch(() => { }); porte(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) return A[b.dataset.a](b); const t = e.target.closest('[data-t]'); if (t) { tab = t.dataset.t; draw(); scrollTo(0, 0); } });
$('#fadd').onsubmit = e => { e.preventDefault(); ajouter($('#iadd').value); $('#iadd').value = ''; $('#iadd').focus(); };
$('#irec').oninput = drawRec;
let tt; function toast(m, b, f) { const t = $('#toast'); t.innerHTML = `<span>${esc(m)}</span>${b ? `<button>${b}</button>` : ''}`; t.hidden = false; if (b) t.querySelector('button').onclick = () => { t.hidden = true; f(); }; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, b ? 6000 : 2600); }

/* ---------- Affichage ---------- */
const large = matchMedia('(min-width:960px)');
function draw() {
  const duo = large.matches && (tab === 'repas' || tab === 'liste'); $('#app').classList.toggle('duo', duo);
  $('#v-repas').hidden = !(tab === 'repas' || duo); $('#v-liste').hidden = !(tab === 'liste' || duo); $('#v-recettes').hidden = tab !== 'recettes'; $('#v-frigo').hidden = tab !== 'frigo';
  $$('#nav [data-t]').forEach(b => b.dataset.t === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  drawMenu(); drawListe(); drawRec(); drawFrigo();
}
large.onchange = draw;
function entree() { $('#porte').hidden = true; $('#app').hidden = $('#nav').hidden = false; $('.ico').hidden = false; setEtat(sess ? etat || 'att' : 'local'); draw(); if (!sess) pret = true; auto(); sync(); }
function porte() {
  fermer(); $('#app').hidden = $('#nav').hidden = true; $('.ico').hidden = true; $('#etat').textContent = ''; const p = $('#porte'); p.hidden = false;
  p.innerHTML = `<h1>Mes courses</h1><p style="margin:10px 0 4px">Connecte-toi avec le même compte que Mes finances.</p><form id="flog"><label class="fld"><span>E-mail</span><input type="email" id="lm" required autocomplete="username"></label><label class="fld"><span>Mot de passe</span><input type="password" id="lp" required autocomplete="current-password"></label><p class="err" id="lerr" role="alert"></p><button class="btn w" style="margin-top:14px">Se connecter</button></form><button class="btn t w" style="margin-top:10px" data-a="sansco">Continuer sans compte sur cet appareil</button>`;
  $('#flog').onsubmit = async e => {
    e.preventDefault(); const b = e.target.querySelector('.btn'); b.disabled = true; $('#lerr').textContent = '';
    try {
      await auth('password', { email: $('#lm').value.trim(), password: $('#lp').value });
      if (get(LU) && get(LU) !== sess.uid) S = vide(); pret = false; put(LU, sess.uid); etat = 'att'; entree();
    } catch (x) { $('#lerr').textContent = x instanceof TypeError ? 'Connexion impossible. Vérifie ton réseau et réessaie.' : x.code === 'invalid_credentials' || x.status === 400 ? 'E-mail ou mot de passe incorrect.' : 'Supabase a refusé la connexion. Réessaie dans quelques minutes.'; b.disabled = false; }
  };
}
addEventListener('online', sync); addEventListener('offline', () => sess && setEtat('off'));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (!$('#app').hidden) { draw(); sess ? 0 : auto(); } sync(); } });
if (sess || !CLOUD || get('mescourses.local')) entree(); else porte();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
window.__t = { S: () => S, bilan, besoins, all, REC, merge, lireIng, lireStock, frigo, groupes, dispo, planifier, stock, consomme, CAT, IMG, couvre };
})();
