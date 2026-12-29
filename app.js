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
const SET0 = { u: 0, pers: 1, midi: [0, 0, 0, 0, 0, 0, 0], soir: [1, 1, 1, 1, 1, 1, 1], dbl: 1, fruits: 1, vite: 30, ex: '', non: '', ray: Object.keys(RAY), ok: 0 };
const vide = () => ({ plan: { u: 0, id: '', start: '', sl: [] }, set: { ...SET0 }, hist: { u: 0, ids: [] }, chk: {}, man: {}, hab: {}, rec: {}, fav: {}, fri: {} });
const SOLO = ['plan', 'set', 'hist'], MAPS = ['chk', 'man', 'hab', 'rec', 'fav', 'fri'];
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
  for (const k of ['chk', 'man', 'rec', 'fri']) for (const i in o[k]) if (o[k][i].u < old && (k === 'chk' ? !i.startsWith(o.plan.id + '/') : o[k][i].del)) delete o[k][i];
  return o;
}
let S = merge(lire(LS) || vide(), vide()), sess = lire(LT), tab = 'menu', filt = '', T0;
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
    setEtat('ok');
  } catch (e) {
    if (e instanceof TypeError || !navigator.onLine) setEtat('off');
    else if (e.code === '42P01' || e.code === 'PGRST205') setEtat('sql');
    else if ([400, 401, 403].includes(e.status)) setEtat('exp');
    else setEtat('err');
  }
  busy = false; if (again) { again = false; sync(); }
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
/* Un article : n nom, k code, un unité, q quantité (null = il y en a, sans précision), r rayon, d ajouté le, x date limite, z congelé */
const EQ = { epinards: 'epinard', haricotvs: 'haricotv' }, ck = k => EQ[k] || k;
const ALIAS = {};
for (const l of `champi:champignon,champignon de paris|poulet:poulet,blanc de poulet,filet de poulet,escalope de poulet,haut de cuisse|dinde:dinde,escalope,filet de dinde|colin:colin,lieu,lieu noir,filet de lieu,filet de colin,merlu|cabillaud:cabillaud,filet de cabillaud|saumon:saumon,filet de saumon|boeufhache:boeuf hache,steak hache,viande hachee|jambon:jambon|crevette:crevette|herbes:persil,coriandre,ciboulette|mache:mache,roquette,salade|epinard:epinard,epinard frai|tomateb:tomate concassee,conserve de tomate,tomate en boite,tomate pelee|sardine:sardine|thon:thon|creme:creme,creme fraiche,creme liquide|riz:riz|pates:pate,spaghetti,tagliatelle,penne,coquillette|paincomplet:pain|butternut:butternut,courge,potiron,potimarron|patate:patate,pomme de terre|boulgour:boulgour|petitspois:petit poi|yaourt:yaourt|nouille:nouille|lentillev:lentille|poivron:poivron rouge,poivron vert,poivron jaune|endive:endive|noix:noix,cajou|choublanc:chou|haricotb:haricot blanc|haricotr:haricot rouge|comte:comte,gruyere,emmental,fromage rape|feta:feta|citron:citron|oignon:oignon jaune|semoule:semoule,couscou|passata:puree de tomate,coulis de tomate|celeri:celeri|laitcoco:lait de coco|olivev:olive|choucroute:choucroute`.split('|')) { const [k, v] = l.split(':'); for (const x of v.split(',')) ALIAS[norm(x)] = k; }
const connu = n => CATN[norm(n)] || CAT[ALIAS[norm(n)]];
const LENT = new Set(['patate', 'patatedouce', 'oignon', 'oignonr', 'echalote', 'butternut', 'carotte', 'citron', 'choublanc', 'chourouge', 'pomme', 'betterave', 'fruits']);
const COURT = new Set(['champi', 'mache', 'epinard', 'herbes', 'brocoli', 'avocat']);
const DUREE = { po: 2, bo: 3, fl: 7, fr: 10, pa: 4 };
const jours = (x, y) => Math.round((day(y) - day(x)) / 864e5);
const frigo = () => Object.entries(S.fri).filter(([, x]) => !x.del).map(([id, x]) => ({ id, ...x, left: x.x ? jours(today(), x.x) : x.z || !DUREE[x.r] ? 99 : (LENT.has(x.k) ? 21 : COURT.has(x.k) ? 4 : DUREE[x.r]) - jours(x.d, today()) }));
const perime = o => !!o.x && o.left < 0 && !o.z, vite = o => !o.z && o.left <= 2;
const delai = o => o.z ? 'au congélateur' : o.x ? o.left < 0 ? 'date dépassée' : o.left === 0 ? "à manger aujourd'hui" : o.left === 1 ? 'à manger demain au plus tard' : `avant le ${day(o.x).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}` : vite(o) ? (o.r === 'po' || o.r === 'bo' ? 'vérifie la date limite' : 'à utiliser bientôt') : '';
function stock() {
  const m = {};
  for (const o of frigo()) { if (perime(o)) continue; const s = m[ck(o.k)] ||= { q: {}, flou: false, vite: false }; if (o.q == null) s.flou = true; else s.q[o.un] = (s.q[o.un] || 0) + o.q; if (vite(o)) s.vite = true; }
  return m;
}
/* Pour un ingrédient : 0 absent, 1 présent en quantité suffisante, 2 présent sans quantité comparable */
const couvre = (st, i, n) => { const s = st[ck(i.k)]; if (!s) return 0; if (s.q[i.u] != null) return s.q[i.u] >= i.q * n * .6 ? 1 : s.flou ? 2 : 0; return 2; };
function dispo(rec, st = stock(), n = S.set.pers) {
  let a = 0, t = 0, soon = 0; const manque = [], ai = [];
  for (const x of rec.ing) {
    const i = ingOf(x); if (i.f.includes('P')) continue;
    const w = i.r === 'bo' || i.r === 'po' || i.k === 'oeuf' || i.u === 'boîte' ? 3 : i.r === 'fl' && i.u === 'g' ? 2 : 1; t += w;
    if (couvre(st, i, n)) { a += w; ai.push(i); if (st[ck(i.k)].vite) soon++; } else manque.push(i);
  }
  return { ai, manque, soon, part: t ? a / t : 0 };
}
function idees(max) {
  const st = stock(); if (!Object.keys(st).length) return [];
  return all().filter(permis).map(rec => ({ rec, d: dispo(rec, st) })).filter(x => x.d.ai.length).map(x => ({ ...x, sc: x.d.part + .22 * x.d.soon - .03 * x.d.manque.length + (S.fav[x.rec.id]?.v === 1 ? .1 : 0) })).sort((x, y) => y.sc - x.sc).slice(0, max);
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
  const e = Object.values(S.fri).find(x => !x.del && !x.x && !x.z && x.k === o.k && x.un === o.un && x.q != null && o.q != null && x.d === today());
  if (e) { e.q += o.q; touch(e); } else S.fri[uid()] = touch({ ...o, d: today(), ...(o.r === 'su' ? { z: 1 } : {}) });
}
function consomme(rec, n) {
  for (const x of rec.ing) {
    const i = ingOf(x); let b = i.q * n;
    for (const o of frigo().filter(o => ck(o.k) === ck(i.k) && o.un === i.u && o.q != null && !perime(o)).sort((p, q) => p.left - q.left)) {
      if (b <= 0) break; const e = S.fri[o.id], p = Math.min(b, e.q); b -= p; e.q = Math.round((e.q - p) * 100) / 100;
      if (e.q <= (i.u === 'g' || i.u === 'ml' ? 9 : .15)) e.del = 1; touch(e);
    }
  }
  if (S.set.fruits) for (const o of frigo().filter(o => o.k === 'fruits' && o.q != null).slice(0, 1)) { const e = S.fri[o.id]; e.q -= n; if (e.q < 1) e.del = 1; touch(e); }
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
function ranger() {
  for (const b of besoins()) if (b.ok && !b.pl) { const q = b.u === 'g' || b.u === 'ml' ? Math.ceil(b.q / 10 - .001) * 10 : Math.ceil(b.q - .001); mettre({ n: b.key === 'fruits' ? 'Fruits de saison' : b.n, k: b.k, un: b.u, q: q || null, r: b.r }); const c = S.chk[S.plan.id + '/' + b.key]; c.del = 1; touch(c); }
  for (const x of Object.values(S.man)) if (!x.del && x.ok) { if (x.r !== 'hy' && x.r !== 'di') { const o = lireStock(((x.q || '') + ' ' + x.n).trim()); if (o) mettre({ ...o, r: connu(x.n) ? o.r : x.r }); } x.del = 1; touch(x); }
}
let plus = false;
function drawFrigo() {
  const F = frigo().sort((x, y) => x.left - y.left || x.n.localeCompare(y.n, 'fr')), v = $('#fbody');
  $('#nfri').textContent = F.length ? `${F.length} article${F.length > 1 ? 's' : ''}` : '';
  if (!F.length) { v.innerHTML = `<p class="mut" style="margin-top:20px">Note ce que tu as chez toi, séparé par des virgules. Les recettes possibles s'afficheront ici.</p><p class="mut" style="margin-top:10px">Ensuite, tes courses s'y rangent en un geste depuis la liste, et chaque plat cuisiné retire ses ingrédients.</p>`; return; }
  const I = idees(plus ? 15 : 4), l = o => `<div class="it fr"><button class="ck" data-a="stock" data-id="${o.id}"><span class="nm">${esc(o.n)}${delai(o) ? `<small class="${vite(o) ? 'al' : ''}">${delai(o)}</small>` : ''}</span></button><button class="qt" data-a="stock" data-id="${o.id}" aria-label="Modifier ${esc(o.n)}">${esc(o.q == null ? '···' : qte(o.q, o.un, CAT[o.k]?.w))}</button><button class="fini" data-a="fini" data-id="${o.id}">Fini</button></div>`;
  let h = '';
  if (I.length) h += `<h2 style="margin:24px 0 6px">À cuisiner avec ce que tu as</h2><div class="rl">${I.map(({ rec, d }) => `<button class="meal" data-a="cuisine" data-r="${esc(rec.id)}">${plate(rec.y)}<div><b>${esc(rec.n)}</b><span>${duree(rec.t)}, ${d.manque.length ? `il manque ${esc(d.manque.slice(0, 3).map(i => i.n.toLowerCase()).join(', '))}${d.manque.length > 3 ? ` et ${d.manque.length - 3} de plus` : ''}` : 'tu as tout'}</span></div></button>`).join('')}</div>${plus ? '' : '<button class="btn t" style="padding:0" data-a="plus">Voir plus d\'idées</button>'}`;
  for (const [t, c, L] of [['À utiliser vite', '--vr', F.filter(vite)], ['Frais', '--leg', F.filter(o => !vite(o) && !o.z && DUREE[o.r])], ['Placards et congélateur', '--fec', F.filter(o => !vite(o) && (o.z || !DUREE[o.r]))]]) if (L.length) h += `<div class="ray" style="--rc:var(${c})"><h2>${t}<span>${L.length}</span></h2>${L.map(l).join('')}</div>`;
  v.innerHTML = h;
}
function ficheStock(id) {
  const x = S.fri[id]; if (!x) return;
  sheet(`<h2>${esc(x.n)}</h2><label class="fld"><span>Quantité restante</span><input type="text" id="sq" value="${x.q == null ? '' : esc(x.un === 'p' ? String(x.q).replace('.', ',') : String(Math.round(x.q * 100) / 100).replace('.', ',') + ' ' + x.un)}" placeholder="Vide si tu ne sais pas"></label><label class="fld"><span>Date limite sur l'emballage</span><input type="date" id="sx" value="${x.x || ''}"></label><button class="sw" role="switch" id="sz" aria-checked="${!!x.z}" style="margin-top:10px"><span>Au congélateur</span><i></i></button><div class="row" style="margin-top:20px"><button class="btn" data-a="stockok" data-id="${id}">Enregistrer</button><button class="btn t" data-a="fini" data-id="${id}">C'est fini</button></div>`);
  $('#sz').onclick = e => e.currentTarget.setAttribute('aria-checked', e.currentTarget.getAttribute('aria-checked') !== 'true');
}

/* ---------- Menu ---------- */
const groupe = g => S.plan.sl.filter(s => s.g === g && s.r);
function creneaux(start) {
  const o = [];
  for (let d = 0; d < 7; d++) { const j = day(start, d).getDay(); for (const m of ['midi', 'soir']) if (S.set[m][j]) o.push({ d, m }); }
  return o;
}
/* Tire beaucoup de semaines au hasard et garde celle qui respecte le mieux les repères */
function proposer(start) {
  const base = creneaux(start), pool = all().filter(permis); if (!base.length || !pool.length) return null;
  const recents = new Set(S.hist.ids), poids = r => (r.s && r.s !== saison ? .08 : 1) * (recents.has(r.id) ? .15 : 1) * (S.fav[r.id]?.v === 1 ? 2.2 : 1);
  const st = stock(), aide = Object.fromEntries(pool.map(x => { const d = dispo(x, st); return [x.id, Math.min(6, d.ai.length * 1.2 * d.part + d.soon * 2.5)]; }));
  let best = null, bs = -1e9;
  for (let n = 0; n < 700; n++) {
    const sl = base.map(s => ({ ...s, r: null, g: '' })), used = new Set(); let sc = 0;
    for (let i = 0; i < sl.length; i++) {
      if (sl[i].r) continue;
      const we = [0, 6].includes(day(start, sl[i].d).getDay());
      let ok = pool.filter(r => !used.has(r.id) && (we || r.t <= S.set.vite)); if (!ok.length) ok = pool.filter(r => !used.has(r.id)); if (!ok.length) ok = pool;
      const w = ok.map(x => poids(x) * (1 + aide[x.id])), tot = w.reduce((a, b) => a + b, 0); let x = Math.random() * tot, k = 0; while (k < ok.length - 1 && (x -= w[k]) > 0) k++;
      const r = ok[k], g = 'g' + i; used.add(r.id); sl[i].r = r.id; sl[i].g = g; sc += poids(r) + aide[r.id];
      if (S.set.dbl && r.g) { const c = [i + 2, i + 1].find(j => sl[j] && !sl[j].r && sl[j].d - sl[i].d <= 2 && sl[j].d > sl[i].d); if (c) { sl[c].r = r.id; sl[c].g = g; } }
    }
    const b = bilan(sl), M = sl.length, cible = M >= 5 ? 2 : 1, has = y => pool.some(r => y.includes(r.y));
    if (has(['pg', 'pm'])) sc -= 14 * Math.abs(Math.min(b.poisson, cible) - cible) + 5 * Math.max(0, b.poisson - cible - (M > 9 ? 2 : 0));
    if (has(['pg']) && !b.gras) sc -= 10;
    if (has(['ls'])) sc -= 14 * Math.max(0, cible - b.ls) + 4 * Math.max(0, b.ls - 4);
    sc -= b.viande > 500 ? 30 : 0; sc -= 5 * Math.max(0, b.nv - 2);
    for (const s of sl) if (s.d > 2 && frais(REC(s.r)).po) sc -= 7;
    const rs = [...new Set(sl.map(s => s.g))].map(g => REC(sl.find(s => s.g === g).r));
    const veg = {}, fec = {}, ty = {};
    for (const r of rs) { ty[r.y] = (ty[r.y] || 0) + 1; for (const i of r.ing) if (i.k) { if (CAT[i.k].r === 'fl' && !CAT[i.k].f.includes('P')) veg[i.k] = (veg[i.k] || 0) + 1; if (['riz', 'pates', 'patate', 'semoule', 'boulgour', 'quinoa', 'nouille'].includes(i.k)) fec[i.k] = (fec[i.k] || 0) + 1; } }
    for (const k in veg) if (veg[k] === 2) sc += .5;
    for (const k in fec) if (fec[k] > 2) sc -= 3 * (fec[k] - 2);
    for (const k in ty) if (ty[k] > 2) sc -= 3 * (ty[k] - 2);
    if (sc > bs) { bs = sc; best = sl; }
  }
  return best;
}
function bilan(sl) {
  const b = { poisson: 0, gras: 0, ls: 0, viande: 0, nv: 0, n: 0 };
  for (const s of sl) { const r = s.r && REC(s.r); if (!r) continue; b.n++; if (r.y === 'pg' || r.y === 'pm') b.poisson++; if (r.y === 'pg') b.gras++; if (r.y === 'ls') b.ls++; if (r.y === 'vr') { b.nv++; b.viande += viande(r); } }
  return b;
}
function lancer(start) {
  const sl = proposer(start); if (!sl) return toast(creneaux(start).length ? 'Aucune recette ne correspond à tes réglages' : 'Choisis au moins un repas dans les réglages');
  if (S.plan.id && !finie()) ranger();
  const avant = S.plan, h = S.hist;
  if (avant.id) S.hist = touch({ ids: [...new Set([...avant.sl.map(s => s.r).filter(Boolean), ...h.ids])].slice(0, 14) });
  S.plan = touch({ u: avant.u, id: uid(), start, sl }); save(); scrollTo(0, 0);
  if (avant.id) toast('Nouvelle semaine proposée', 'Annuler', () => { S.plan = touch({ ...avant, u: S.plan.u }); save(); });
}
const finie = () => S.plan.start && iso(day(S.plan.start, 7)) <= today();
function drawMenu() {
  const p = S.plan, v = $('#v-menu');
  if (!p.id || !p.sl.length) { v.innerHTML = `<h1>Qu'est-ce qu'on mange cette semaine ?</h1><p style="margin:12px 0 20px">L'app compose des repas équilibrés, puis en tire la liste de courses, rayon par rayon.</p>${plage()}`; return; }
  const b = bilan(p.sl), M = b.n, cib = M >= 5 ? 2 : 1, ex = S.set.ex, fois = n => n < cib ? `${n} sur ${cib}` : `${n} fois`, li = (c, t, val, ko) => `<li class="${ko ? 'ko' : ''}"><i class="dot" style="background:var(${c})"></i>${t}<b>${val}</b></li>`;
  const d0 = day(p.start), d6 = day(p.start, 6), f = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  let h = `<div class="top"><div><h1>Menu</h1><p class="mut">Du ${f(d0)} au ${f(d6)}</p></div><button class="btn s" data-a="semaine">Nouvelle semaine</button></div>`;
  const oubli = p.sl.findIndex(s => s.r && !s.f && iso(day(p.start, s.d)) < today() && REC(s.r));
  if (finie() && oubli < 0) h += `<div class="rep"><h3>Cette semaine est terminée</h3><p style="margin:6px 0 12px">Propose-toi un nouveau menu pour préparer les prochaines courses.</p><button class="btn" data-a="semaine">Nouvelle semaine</button></div>`;
  if (oubli >= 0) h += `<div class="rep"><h3>Tu as cuisiné ce plat ?</h3><p style="margin:6px 0 12px">${esc(REC(p.sl[oubli].r).n)}, prévu ${day(p.start, p.sl[oubli].d).toLocaleDateString('fr-FR', { weekday: 'long' })}.</p><div class="row"><button class="btn" data-a="fait" data-i="${oubli}">Oui</button><button class="btn s" data-a="retirer" data-i="${oubli}">Non</button></div></div>`;
  h += `<button class="rep" data-a="reperes" style="width:100%;display:block" aria-label="Équilibre de la semaine, voir les repères"><h3>Équilibre de la semaine</h3><ul>
    ${ex.includes('F') ? '' : li('--pm', 'Poisson', fois(b.poisson), b.poisson < cib)}${ex.includes('F') ? '' : li('--pg', 'Dont gras', b.gras ? 'oui' : 'non', !b.gras)}
    ${li('--ls', 'Légumes secs', fois(b.ls), b.ls < cib)}${li('--vr', 'Viande', `${Math.round(b.viande / 10) * 10} g`, b.viande > 500)}</ul></button><div>`;
  for (let d = 0; d < 7; d++) {
    const ss = p.sl.map((s, i) => ({ ...s, i })).filter(s => s.d === d); if (!ss.length) continue;
    const D = day(p.start, d);
    h += `<div class="day ${iso(D) === today() ? 'now' : ''}"><div class="dn">${JOURS[D.getDay()]}<small>${D.getDate()}</small></div><div>`;
    for (const s of ss) {
      const r = s.r && REC(s.r), g = r && groupe(s.g), reste = g && g[0] !== p.sl[s.i], M2 = ss.length > 1 ? (s.m === 'midi' ? 'Midi, ' : 'Soir, ') : '';
      h += r ? `<button class="meal" data-a="repas" data-i="${s.i}">${plate(r.y)}<div><b>${esc(r.n)}</b><span>${M2}${s.f && !reste ? 'cuisiné' : reste ? (s.f ? 'reste à réchauffer' : 'reste du même plat') : `${duree(r.t)}${g.length > 1 ? `, à cuisiner pour ${g.length} repas` : ''}`}</span></div></button>`
        : `<button class="meal" data-a="remplir" data-i="${s.i}"><i class="void"></i><div><b>${M2}Rien de prévu</b><span>Toucher pour choisir un plat</span></div></button>`;
    }
    h += '</div></div>';
  }
  v.innerHTML = h + '</div>';
}
function plage() {
  const o = [0, 1, 2, 3].map(n => { const d = day(today(), n); return `<button class="chip" data-a="lancer" data-d="${iso(d)}">${n === 0 ? "Aujourd'hui" : n === 1 ? 'Demain' : d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric' })}</button>`; });
  return `<h3>Premier repas du menu</h3><div class="chips" style="margin:10px 0 6px">${o.join('')}</div><button class="btn t" data-a="reglages" style="padding:0">Changer le nombre de repas ou de personnes</button>`;
}

/* ---------- Liste ---------- */
function besoins() {
  const m = {}, P = S.set.pers, st = stock(), pris = {};
  for (const s of S.plan.sl) {
    const r = s.r && !s.f && iso(day(S.plan.start, s.d)) >= today() && REC(s.r); if (!r) continue;
    for (const x of r.ing) { const i = ingOf(x), key = i.k + '|' + i.u; (m[key] ||= { key, k: i.k, n: i.n, r: i.r, u: i.u, w: i.w, pl: i.f.includes('P'), q: 0, de: new Set() }).q += i.q * P; m[key].de.add(r.n); }
    if (S.set.fruits) (m.fruits ||= { key: 'fruits', k: 'fruits', n: saison === 'h' ? 'Fruits de saison (pommes, clémentines, kiwis)' : 'Fruits de saison (fraises, pêches, abricots)', r: 'fl', u: 'p', w: 0, q: 0, de: new Set(['Un fruit par repas prévu']) }).q += P;
  }
  for (const o of Object.values(m)) {
    const s = st[ck(o.k)]; if (!s) continue; const id = ck(o.k) + '|' + o.u, reste = Math.max(0, (s.q[o.u] || 0) - (pris[id] || 0)), p = Math.min(reste, o.q); pris[id] = (pris[id] || 0) + p; o.q = Math.round((o.q - p) * 1000) / 1000;
    if (o.q > .01 && !o.pl && (s.flou || s.q[o.u] == null)) o.pl = o.voir = true;                                          // présent sans quantité : à vérifier
    if (o.q <= (o.u === 'g' || o.u === 'ml' ? 9 : .1)) o.nul = true;
  }
  return Object.values(m).filter(o => !o.nul).map(o => { const c = S.chk[S.plan.id + '/' + o.key]; return { ...o, ok: !!c && !c.del && c.q >= o.q - .01 }; });
}
const manuels = () => Object.entries(S.man).filter(([, x]) => !x.del).map(([id, x]) => ({ id, n: x.n, r: x.r, qt: x.q, ok: !!x.ok }));
const COCHE = '<span class="box"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>';
const ligne = o => `<div class="it"><button class="ck" role="checkbox" aria-checked="${o.ok}" data-a="cocher" ${o.id ? `data-id="${o.id}"` : `data-k="${esc(o.key)}" data-q="${o.q}"`}>${COCHE}<span class="nm">${esc(o.n)}</span></button><button class="qt" data-a="article" ${o.id ? `data-id="${o.id}"` : `data-k="${esc(o.key)}"`} aria-label="Détail de ${esc(o.n)}">${esc(o.id ? o.qt || '···' : o.pl ? '···' : qte(o.q, o.u, o.w, 1))}</button></div>`;
function drawListe() {
  const B = besoins(), main = [...B.filter(x => !x.pl), ...manuels()], pl = B.filter(x => x.pl), reste = main.filter(x => !x.ok).length;
  $('#reste').textContent = main.length ? reste ? `${reste} sur ${main.length} à prendre` : 'Tout est pris' : '';
  $('#barre').style.width = main.length ? (100 * (main.length - reste) / main.length) + '%' : 0;
  const deja = new Set(main.map(x => norm(x.n)));
  const hab = Object.values(S.hab).filter(h => h.c > 1 && !deja.has(norm(h.n))).sort((a, b) => b.c - a.c).slice(0, 6);
  let h = hab.length ? `<div class="chips" style="margin-top:12px" aria-label="Articles habituels">${hab.map(x => `<button class="chip" data-a="hab" data-n="${esc(x.n)}">+ ${esc(x.n)}</button>`).join('')}</div>` : '';
  if (!main.length) h += `<p class="mut" style="margin-top:24px">${S.plan.sl.some(s => s.r) ? 'Tu as tout ce qu\'il faut pour ton menu.' : 'Ta liste est vide. Propose un menu pour la remplir, ou ajoute un article ci-dessus.'}</p>`;
  for (const r of S.set.ray) {
    const L = main.filter(x => x.r === r).sort((a, b) => a.ok - b.ok || a.n.localeCompare(b.n, 'fr')); if (!L.length) continue;
    const k = L.filter(x => !x.ok).length;
    h += `<div class="ray" style="--rc:${RAY[r][1]}"><h2>${RAY[r][0]}<span>${k || 'fini'}</span></h2>${L.map(ligne).join('')}</div>`;
  }
  if (main.some(x => x.ok)) h += `<button class="btn w" style="margin-top:22px" data-a="ranger">Ranger mes courses dans le frigo</button>`;
  if (pl.length) h += `<details ${dOpen ? 'open' : ''} id="plac"><summary>Vérifier mes placards (${pl.filter(x => !x.ok).length})</summary><p class="mut sm">Condiments de la semaine, et articles de ton frigo sans quantité. Coche ce que tu as en quantité suffisante.</p>${pl.sort((a, b) => a.n.localeCompare(b.n, 'fr')).map(ligne).join('')}</details>`;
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
function fiche(id, i, fr) {
  const r = REC(id); if (!r) return; const g = i != null ? groupe(S.plan.sl[i].g) : [1], P = S.set.pers, n = P * g.length, fv = S.fav[id]?.v || 0, ST = stock();
  sheet(`<h2>${esc(r.n)}</h2><p class="mut" style="margin:6px 0 14px">${TYPES[r.y][0]}, ${duree(r.t)}. Quantités pour ${P} personne${P > 1 ? 's' : ''}${g.length > 1 ? ` et ${g.length} repas` : ''}.</p>
  ${i != null ? `${S.plan.sl[i].f ? '<p class="mut">Déjà cuisiné.</p>' : ''}<div class="row" ${S.plan.sl[i].f ? 'hidden' : ''}><button class="btn" data-a="fait" data-i="${i}">C'est cuisiné</button><button class="btn s" data-a="changer" data-i="${i}">Changer de plat</button><button class="btn s" data-a="retirer" data-i="${i}">Je ne mange pas là</button></div>` : ''}
  ${i != null && S.plan.sl[i].d > 2 && (frais(r).po || frais(r).bo) ? `<p class="rep" style="margin:16px 0 0">${frais(r).po ? 'Le poisson frais se garde un à deux jours. Pour ce repas, prends-le surgelé ou congèle-le dès l\'achat.' : 'Vérifie que la date limite de la viande va jusqu\'à ce repas, ou congèle-la dès l\'achat.'}</p>` : ''}
  ${fr ? `<div class="row"><button class="btn" data-a="cuit" data-r="${esc(id)}">C'est cuisiné</button>${dispo(r).manque.length ? `<button class="btn s" data-a="manque" data-r="${esc(id)}">Ajouter ce qui manque à la liste</button>` : ''}</div>` : ''}
  <h3>Ingrédients</h3><ul class="ing">${r.ing.map(x => { const o = ingOf(x); return `<li><span>${esc(o.n)}${!o.f.includes('P') && couvre(ST, o, n) ? '<small class="ok">chez toi</small>' : ''}</span><span class="mut">${esc(qte(o.q * n, o.u, o.w))}</span></li>`; }).join('')}</ul>
  <h3>Préparation</h3><ol>${r.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  ${origine(r)}
  ${g.length > 1 ? '<p class="mut sm" style="margin-top:12px">Mets la part restante au frigo dès qu\'elle a refroidi et réchauffe-la bien.</p>' : ''}
  <div class="row" style="margin-top:22px"><button class="btn s" data-a="fav" data-r="${esc(id)}" data-v="${fv === 1 ? 0 : 1}" data-i="${i ?? ''}">${fv === 1 ? 'Retirer des favoris' : 'Mettre en favori'}</button><button class="btn t" data-a="fav" data-r="${esc(id)}" data-v="${fv === -1 ? 0 : -1}" data-i="${i ?? ''}">${fv === -1 ? 'Proposer à nouveau' : 'Ne plus proposer'}</button>${S.rec[id] ? `<button class="btn t" data-a="modrec" data-r="${esc(id)}">Modifier</button>` : ''}</div>`);
}
function alternatives(i) {
  const sl = S.plan.sl, s = sl[i], cur = s.r && REC(s.r), g = s.r ? groupe(s.g).length : 1, pris = new Set(sl.map(x => x.r));
  const autres = sl.filter(x => !(s.r && x.g === s.g)), b = bilan(autres), M = sl.filter(x => x.r).length, cib = M >= 5 ? 2 : 1;
  let L = all().filter(r => permis(r) && !pris.has(r.id) && (g < 2 || r.g) && (!r.s || r.s === saison));
  const sc = r => (r.y === cur?.y ? 2 : 0) + ((r.y === 'pg' || r.y === 'pm') && b.poisson < cib ? 4 : 0) + (r.y === 'pg' && !b.gras ? 3 : 0) + (r.y === 'ls' && b.ls < cib ? 4 : 0) - (r.y === 'vr' && b.nv >= 2 ? 6 : 0) + (S.fav[r.id]?.v === 1 ? 1.5 : 0) + Math.random() * 3 - (r.t > S.set.vite ? 2 : 0) + dispo(r).part * 5;
  return L.map(r => [sc(r), r]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => x[1]);
}
let cible = null;
function changer(i) {
  cible = i; const L = alternatives(i);
  sheet(`<h2>Choisir un plat</h2><p class="mut" style="margin:6px 0 12px">Choisis pour garder une semaine équilibrée.</p><div class="rl">${L.map(r => ligneR(r, 'poser')).join('') || '<p class="mut" style="padding:14px 0">Aucune autre idée avec tes réglages.</p>'}</div>
  <div class="row" style="margin:14px 0"><button class="btn s" data-a="changer" data-i="${i}">D'autres idées</button></div><h3>Toutes les recettes</h3><input type="search" id="ich" placeholder="Chercher un plat ou un ingrédient" aria-label="Chercher une recette"><div class="rl" id="lch" style="margin-top:10px"></div>`);
  const f = () => $('#lch').innerHTML = filtre($('#ich').value, '').map(r => ligneR(r, 'poser')).join(''); $('#ich').oninput = f; f();
}
function majPlan(f) { const sl = S.plan.sl.map(s => ({ ...s })); f(sl); S.plan = touch({ ...S.plan, sl }); save(); }
function poser(id) { const i = cible; majPlan(sl => { const s = sl[i]; if (s.r) { const g = s.g; sl.forEach(x => { if (x.g === g && x.r && !x.f) x.r = id; }); } else { s.r = id; s.g = uid(); } }); fermer(); toast('Menu et liste mis à jour'); }
function reglages() {
  const s = S.set, J = [1, 2, 3, 4, 5, 6, 0], sw = (k, t, d) => `<button class="sw" role="switch" aria-checked="${!!s[k]}" data-a="sw" data-k="${k}"><span>${t}<br><span class="mut sm">${d}</span></span><i></i></button>`;
  const y = D.open && $('#rgl') ? D.scrollTop : 0;
  sheet(`<div id="rgl"><h2>Réglages</h2><h3>Nombre de personnes</h3><div class="step"><button data-a="pers" data-n="-1" aria-label="Une personne de moins">−</button><b class="f" style="font-size:24px">${s.pers}</b><button data-a="pers" data-n="1" aria-label="Une personne de plus">+</button></div>
  <h3>Repas à prévoir</h3><div class="grid7"><span></span>${J.map(j => `<span>${JOURS[j].slice(0, 2)}</span>`).join('')}${['midi', 'soir'].map(m => `<span>${m === 'midi' ? 'Midi' : 'Soir'}</span>` + J.map(j => `<button data-a="cren" data-m="${m}" data-j="${j}" aria-pressed="${!!s[m][j]}" aria-label="${JOURS[j]} ${m}">${s[m][j] ? '✓' : ''}</button>`).join('')).join('')}</div>
  <div style="margin-top:14px">${sw('dbl', 'Cuisiner une fois pour deux repas', 'Le reste est servi le lendemain ou le surlendemain.')}${sw('fruits', 'Ajouter des fruits à la liste', 'Un fruit par personne et par repas prévu.')}</div>
  <h3>Temps de cuisine en semaine</h3><div class="chips">${[20, 30, 45, 999].map(t => `<button class="chip" data-a="vite" data-n="${t}" aria-pressed="${s.vite === t}">${t === 999 ? 'Peu importe' : t + ' min au plus'}</button>`).join('')}</div>
  <h3>Je ne mange pas</h3><div class="chips">${Object.entries(EXCL).map(([k, n]) => `<button class="chip" data-a="ex" data-k="${k}" aria-pressed="${s.ex.includes(k)}">${n}</button>`).join('')}</div>
  <label class="fld"><span>Autres ingrédients à éviter</span><input type="text" id="inon" value="${esc(s.non)}" placeholder="Brocoli, coriandre"></label><p class="mut sm" style="margin-top:6px">En cas d'allergie, vérifie toujours les étiquettes : l'app ne connaît pas la composition des produits.</p>
  <p class="mut sm" style="margin-top:12px">Les changements s'appliquent au prochain menu. Le nombre de personnes et les fruits changent la liste tout de suite.</p>
  <h3>Ordre des rayons</h3><p class="mut sm">Range-les dans l'ordre de ton magasin.</p>${s.ray.map((r, i) => `<div class="sw"><span>${RAY[r][0]}</span><span class="step"><button data-a="ray" data-i="${i}" data-n="-1" ${i ? '' : 'disabled style="opacity:.3"'} aria-label="Monter ${RAY[r][0]}">↑</button><button data-a="ray" data-i="${i}" data-n="1" ${i < s.ray.length - 1 ? '' : 'disabled style="opacity:.3"'} aria-label="Descendre ${RAY[r][0]}">↓</button></span></div>`).join('')}
  <h3>Compte</h3>${CLOUD ? sess ? '<button class="btn s" data-a="sortir">Se déconnecter</button>' : '<button class="btn s" data-a="entrer">Se connecter pour synchroniser</button>' : '<p class="mut">Synchronisation non configurée.</p>'}</div>`);
  D.scrollTop = y; $('#inon').onchange = e => { S.set = touch({ ...S.set, non: e.target.value }); save(); };
}
const setS = o => { S.set = touch({ ...S.set, ...o }); save(); reglages(); };
function article(el) {
  if (el.dataset.id) {
    const id = el.dataset.id, x = S.man[id]; if (!x) return;
    sheet(`<h2>${esc(x.n)}</h2><label class="fld"><span>Quantité</span><input type="text" id="aq" value="${esc(x.q || '')}" placeholder="2 paquets"></label><label class="fld"><span>Rayon</span><select id="ar">${Object.entries(RAY).map(([k, v]) => `<option value="${k}" ${k === x.r ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label><div class="row" style="margin-top:20px"><button class="btn" data-a="artok" data-id="${id}">Enregistrer</button><button class="btn t" data-a="artdel" data-id="${id}">Supprimer</button></div>`);
  } else {
    const o = besoins().find(b => b.key === el.dataset.k); if (!o) return;
    sheet(`<h2>${esc(o.n)}</h2><p style="margin:8px 0">${esc(qte(o.q, o.u, o.w, !o.pl))} au total</p><h3>Prévu pour</h3><ul>${[...o.de].map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
  }
}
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
  semaine: () => sheet(`<h2>Nouvelle semaine</h2><p class="mut" style="margin:6px 0 16px">Le menu et ses ingrédients seront remplacés. Tes articles ajoutés à la main restent.</p>${plage()}`),
  lancer: e => { fermer(); lancer(e.dataset.d); },
  repas: e => fiche(S.plan.sl[+e.dataset.i].r, +e.dataset.i), remplir: e => changer(+e.dataset.i), changer: e => changer(+e.dataset.i), poser: e => poser(e.dataset.r), voir: e => fiche(e.dataset.r),
  retirer: e => { const p = S.plan; majPlan(sl => { sl[+e.dataset.i].r = null; }); fermer(); toast('Repas retiré', 'Annuler', () => { S.plan = touch({ ...p, u: S.plan.u }); save(); }); },
  fav: e => { const v = +e.dataset.v; S.fav[e.dataset.r] = touch({ v, u: S.fav[e.dataset.r]?.u }); save(); fiche(e.dataset.r, e.dataset.i === '' ? undefined : +e.dataset.i); },
  filtre: e => { filt = e.dataset.f; drawRec(); }, nouvelle: () => editeur(), modrec: e => editeur(e.dataset.r),
  delrec: e => { const id = e.dataset.r, r = S.rec[id], p = S.plan; S.rec[id] = touch({ ...r, del: 1 }); majPlan(sl => sl.forEach(s => { if (s.r === id) s.r = null; })); fermer(); toast('Recette supprimée', 'Annuler', () => { S.rec[id] = touch({ ...r, u: S.rec[id].u }); S.plan = touch({ ...p, u: S.plan.u }); save(); }); },
  cocher: e => { if (e.dataset.id) { const x = S.man[e.dataset.id]; x.ok = x.ok ? 0 : 1; touch(x); } else { const k = S.plan.id + '/' + e.dataset.k, on = e.getAttribute('aria-checked') === 'true'; S.chk[k] = touch({ q: +e.dataset.q, del: on ? 1 : 0, u: S.chk[k]?.u }); } save(); },
  article, hab: e => ajouter(e.dataset.n),
  artok: e => { const x = S.man[e.dataset.id]; x.q = $('#aq').value.trim(); x.r = $('#ar').value; touch(x); const k = norm(x.n); if (S.hab[k]) { S.hab[k].r = x.r; touch(S.hab[k]); } save(); fermer(); },
  artdel: e => { const x = S.man[e.dataset.id]; x.del = 1; touch(x); save(); fermer(); toast(`${x.n} supprimé`, 'Annuler', () => { const y = S.man[e.dataset.id]; y.del = 0; touch(y); save(); }); },
  ranger: () => avec('Courses rangées dans le frigo', ranger),
  fait: e => { const i = +e.dataset.i, s = S.plan.sl[i], g = s.g, n = groupe(g).filter(x => !x.f).length, rec = REC(s.r); fermer(); avec('Ingrédients retirés du frigo', () => { consomme(rec, n * S.set.pers); S.plan = touch({ ...S.plan, sl: S.plan.sl.map(x => x.g === g && x.r ? { ...x, f: 1 } : x) }); }); },
  cuisine: e => fiche(e.dataset.r, undefined, true),
  cuit: e => { const rec = REC(e.dataset.r); fermer(); avec('Ingrédients retirés du frigo', () => consomme(rec, S.set.pers)); },
  manque: e => { const d = dispo(REC(e.dataset.r)); fermer(); avec('Ajouté à la liste', () => d.manque.forEach(i => { S.man[uid()] = touch({ n: i.n, q: qte(i.q * S.set.pers, i.u, i.w, 1), r: i.r }); })); },
  stock: e => ficheStock(e.dataset.id), plus: () => { plus = true; drawFrigo(); },
  fini: e => { const id = e.dataset.id; fermer(); avec(`${S.fri[id].n} retiré`, () => { S.fri[id].del = 1; touch(S.fri[id]); }); },
  stockok: e => { const x = S.fri[e.dataset.id], v = $('#sq').value.trim(); if (!v) x.q = null; else { const o = lireStock(v.replace(/^([\d.,]+)$/, `$1${x.un === 'p' ? '' : ' ' + x.un}`) + ' ' + x.n); if (o && o.q != null) { x.q = o.q; x.un = o.un; } } x.x = $('#sx').value || ''; x.z = $('#sz').getAttribute('aria-checked') === 'true' ? 1 : 0; touch(x); save(); fermer(); },
  pers: e => setS({ pers: Math.min(10, Math.max(1, S.set.pers + +e.dataset.n)) }), sw: e => setS({ [e.dataset.k]: S.set[e.dataset.k] ? 0 : 1 }), vite: e => setS({ vite: +e.dataset.n }),
  cren: e => { const a = [...S.set[e.dataset.m]]; a[+e.dataset.j] ^= 1; setS({ [e.dataset.m]: a }); },
  ex: e => { const k = e.dataset.k; setS({ ex: S.set.ex.includes(k) ? S.set.ex.replace(k, '') : S.set.ex + k }); },
  ray: e => { const a = [...S.set.ray], i = +e.dataset.i, j = i + +e.dataset.n; if (!a[j]) return; [a[i], a[j]] = [a[j], a[i]]; setS({ ray: a }); },
  entrer: () => { fermer(); porte(); }, sansco: () => { put('mescourses.local', '1'); entree(); },
  sortir: async () => { await sync(); if (etat !== 'ok' && !confirm("Les derniers changements ne sont pas synchronisés et seront perdus. Se déconnecter quand même ?")) return; const at = sess?.at; clearTimeout(T0); sess = null; [LT, LU, LS, 'mescourses.local'].forEach(k => put(k, null)); S = vide(); fermer(); fetch(`${C.url}/auth/v1/logout?scope=local`, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + at } }).catch(() => { }); porte(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) return A[b.dataset.a](b); const t = e.target.closest('[data-t]'); if (t) { tab = t.dataset.t; draw(); scrollTo(0, 0); } });
$('#fadd').onsubmit = e => { e.preventDefault(); ajouter($('#iadd').value); $('#iadd').value = ''; $('#iadd').focus(); };
$('#ffri').onsubmit = e => { e.preventDefault(); const L = $('#ifri').value.split(/,\s+|,(?=\D)|;|\n/).filter(x => x.trim()).map(lireStock).filter(Boolean); if (!L.length) return; L.forEach(mettre); $('#ifri').value = ''; save(); toast(L.length > 1 ? `${L.length} articles ajoutés` : `${L[0].n} : ajouté`); };
$('#irec').oninput = drawRec;
let tt; function toast(m, b, f) { const t = $('#toast'); t.innerHTML = `<span>${esc(m)}</span>${b ? `<button>${b}</button>` : ''}`; t.hidden = false; if (b) t.querySelector('button').onclick = () => { t.hidden = true; f(); }; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, b ? 6000 : 2600); }

/* ---------- Affichage ---------- */
const large = matchMedia('(min-width:960px)');
function draw() {
  const duo = large.matches && (tab === 'menu' || tab === 'liste'); $('#app').classList.toggle('duo', duo);
  $('#v-menu').hidden = !(tab === 'menu' || duo); $('#v-liste').hidden = !(tab === 'liste' || duo); $('#v-recettes').hidden = tab !== 'recettes'; $('#v-frigo').hidden = tab !== 'frigo';
  $$('#nav [data-t]').forEach(b => b.dataset.t === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  drawMenu(); drawListe(); drawRec(); drawFrigo();
}
large.onchange = draw;
function entree() { $('#porte').hidden = true; $('#app').hidden = $('#nav').hidden = false; $('.ico').hidden = false; setEtat(sess ? etat || 'att' : 'local'); draw(); sync(); }
function porte() {
  fermer(); $('#app').hidden = $('#nav').hidden = true; $('.ico').hidden = true; $('#etat').textContent = ''; const p = $('#porte'); p.hidden = false;
  p.innerHTML = `<h1>Mes courses</h1><p style="margin:10px 0 4px">Connecte-toi avec le même compte que Mes finances.</p><form id="flog"><label class="fld"><span>E-mail</span><input type="email" id="lm" required autocomplete="username"></label><label class="fld"><span>Mot de passe</span><input type="password" id="lp" required autocomplete="current-password"></label><p class="err" id="lerr" role="alert"></p><button class="btn w" style="margin-top:14px">Se connecter</button></form><button class="btn t w" style="margin-top:10px" data-a="sansco">Continuer sans compte sur cet appareil</button>`;
  $('#flog').onsubmit = async e => {
    e.preventDefault(); const b = e.target.querySelector('.btn'); b.disabled = true; $('#lerr').textContent = '';
    try {
      await auth('password', { email: $('#lm').value.trim(), password: $('#lp').value });
      if (get(LU) && get(LU) !== sess.uid) S = vide(); put(LU, sess.uid); etat = 'att'; entree();
    } catch (x) { $('#lerr').textContent = x instanceof TypeError ? 'Connexion impossible. Vérifie ton réseau et réessaie.' : x.code === 'invalid_credentials' || x.status === 400 ? 'E-mail ou mot de passe incorrect.' : 'Supabase a refusé la connexion. Réessaie dans quelques minutes.'; b.disabled = false; }
  };
}
addEventListener('online', sync); addEventListener('offline', () => sess && setEtat('off'));
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (!$('#app').hidden) draw(); sync(); } });
if (sess || !CLOUD || get('mescourses.local')) entree(); else porte();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
window.__t = { S: () => S, bilan, besoins, all, REC, merge, lireIng, proposer, lireStock, idees, frigo, dispo };
})();
