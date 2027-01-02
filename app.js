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
for (const l of window.QUOTIDIEN.trim().split('\n')) { const [k, n, r, u, , , f = ''] = l.split('|'); CAT[k] = { k, n, r, u, w: 0, f }; CATN[norm(n)] ||= CAT[k]; }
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
const REC = id => S.rec[id] && !S.rec[id].del ? S.rec[id] : BASE[id] || (id?.startsWith('c~') ? compose(id) : undefined);
const all = () => [...Object.values(S.rec).filter(r => !r.del), ...Object.values(BASE)];
const ingOf = i => i.k ? { ...CAT[i.k], q: i.q, o: i.o } : { k: norm(i.n), n: i.n, r: i.r || guess(i.n), u: i.u || 'p', w: 0, f: '', q: i.q };
const flags = r => new Set(r.ing.flatMap(i => i.k ? [...CAT[i.k].f] : []));
const saison = (() => { const m = new Date().getMonth(); return m >= 3 && m <= 8 ? 'e' : 'h'; })();
function permis(r) {
  if (S.fav[r.id]?.v === -1) return false;
  const f = flags(r); if ([...S.set.ex].some(x => f.has(x))) return false;
  const non = S.set.non.split(',').map(norm).filter(Boolean), t = r.ing.map(i => norm(ingOf(i).n)).join(' | ') + ' | ' + norm(r.n);
  return !non.some(x => t.includes(x));
}
const viande = r => r.y === 'vr' ? r.ing.reduce((s, i) => s + (i.k && CAT[i.k].f.includes('V') ? (CAT[i.k].u === 'g' ? i.q : i.q * (GR[i.k] || 100)) : 0), 0) || 120 : 0;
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
  if (r.ref === 'toi') return '<p class="mut" style="margin-top:18px">Ta recette : tu l\'as déjà cuisinée et trouvée bonne.</p>';
  if (r.compo) return '<p class="mut" style="margin-top:18px">Idée composée par l\'app avec ce que tu as, et non tirée d\'un livre de recettes. Goûte et ajuste.</p>';
  if (!r.ref) return '';
  const m = r.ref.match(/^([a-z]+) (.+)$/), [n, u] = window.SOURCES[m ? m[1] : 'mb'];
  return `<p style="margin-top:18px">D'après ${esc(n)}${m ? ', ' + esc(m[2]) : ''}.${r.mod ? ` Modifié : ${esc(r.mod)}.` : ''} <a href="${m ? u : u + r.ref}" target="_blank" rel="noopener">Voir la recette d'origine</a></p>`;
};
const duree = t => t < 60 ? t + ' min' : Math.floor(t / 60) + ' h' + (t % 60 ? ' ' + String(t % 60).padStart(2, '0') : '');
const frais = r => ({ po: r.ing.some(i => ingOf(i).r === 'po'), bo: r.ing.some(i => ingOf(i).r === 'bo') });

/* Tirages : au hasard pour les repas, reproductibles pour les listes d'idées */
let alea = Math.random;
const semer = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); alea = () => { h = h + 0x6D2B79F5 | 0; let x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; };
/* ---------- Plats composés ---------- */
/* Remplacements possibles, ingrédients facultatifs, poids d'une unité en grammes */
const SUB = Object.fromEntries(`colin:cabillaud|cabillaud:colin|poulet:dinde|dinde:poulet,veau|bavette:steak,hachesurg|boeufhache:steak,hachesurg|rizb:riz,rizrond|riz:rizb,rizrond,quinoa,boulgour,semoule|rizrond:orge|semoule:boulgour,quinoa,rizb,riz|quinoa:boulgour,semoule,rizb,riz|boulgour:quinoa,semoule,rizb,riz|orge:rizb,riz,boulgour,quinoa|pates:gnocchi|oignon:oignonr,echalote|oignonr:oignon,echalote|echalote:oignon,oignonr|creme:yaourt,fromageb|yaourt:fromageb,skyr,creme|ricotta:fromageb,creme|comte:emmental,parmesan,raclette|parmesan:comte,emmental|feta:mozza|mozza:feta,emmental|mache:saladev,endive|endive:mache,saladev|paincomplet:baguette,paindemie|tomate:tomatec,tomateb|tomatec:tomate|tomateb:passata,tomate|passata:tomateb,tomate|haricotr:haricotb|haricotb:haricotr,poischiche|poischiche:haricotb,haricotr|lentillev:lentilleb,lentilleboite|lentilleb:lentillev,lentillec,lentilleboite|lentillec:lentilleb|maquereaub:sardine,thon|sardine:maquereaub,thon|thon:sardine,maquereaub|chourouge:choublanc,chouvert|choublanc:chouvert,chourouge|chouvert:choublanc|brocoli:choufleur,haricotv|choufleur:brocoli|courgette:aubergine|aubergine:courgette|patatedouce:patate,butternut|patate:patatedouce|butternut:patatedouce|navet:panais,carotte|panais:carotte,navet|haricotv:petitspois,brocoli|petitspois:haricotv|filetporc:cotep|jambon:bacon|lardon:bacon,jambon|saucisse:merguez|pomme:poire|lentilleboite:lentillev,lentilleb|paindemie:baguette,paincomplet|bleu:camembert,comte|camembert:raclette,comte`.split('|').map(l => { const [k, v] = l.split(':'); return [k, v.split(',')]; }));
const OPT = new Set(['herbes', 'citron', 'raisin', 'tsechee', 'gingembre', 'olive', 'olivev', 'noix', 'celeri', 'cidre', 'parmesan']);
const GR = { steak: 100, hachesurg: 100, saucisse: 100, merguez: 60, jambon: 40, bacon: 150, lardon: 200, chorizo: 200, cotep: 150, cordonb: 100, pilon: 90, emmental: 200, raclette: 300, camembert: 250, bleu: 150, fromageb: 500, skyr: 140, baguette: 250, paindemie: 500, tomateb: 400, haricotr: 265, haricotb: 265, poischiche: 265, lentilleboite: 130, thon: 100, sardine: 100, maquereaub: 120, saladev: 250, tortilla: 60, oignon: 100, oignonr: 100, echalote: 30, pomme: 150, poire: 150, saumonf: 120 };
const PAQUET = new Set(['lardon', 'emmental', 'fromageb', 'raclette', 'bleu', 'bacon', 'saumonf', 'paindemie', 'frite', 'raviole', 'poissonp', 'pizza', 'radis', 'chorizo']);
/* Protéines : quantité pour 1, nom, type, minutes, préparation, conseils d'usage (p poêlée, a pâtes, r riz sauté, s salade froide, g gratin, m mijoté, w wrap, q quiche, o omelette, t tartine) */
const PRO = {
  poulet: [120, 'poulet', 'vo', 12, "Fais dorer le poulet en morceaux 8 à 10 minutes, jusqu'à ce qu'il soit cuit à cœur", 'parsgmw'], dinde: [120, 'dinde', 'vo', 12, "Fais dorer la dinde en morceaux 8 à 10 minutes, jusqu'à ce qu'elle soit cuite à cœur", 'parsgmw'],
  pilon: [2, 'pilons de poulet', 'vo', 40, "Enfourne les pilons 40 minutes à 200 °C, jusqu'à ce que la chair se détache de l'os", 'p'], cordonb: [1, 'cordon bleu', 'vo', 12, 'Cuis le cordon bleu à la poêle selon le paquet', 'p'],
  steak: [1, 'steak haché', 'vr', 8, "Cuis le steak haché 3 à 4 minutes par face, jusqu'à ce qu'il soit cuit à cœur", 'p'], hachesurg: [1, 'steak haché', 'vr', 12, "Cuis le steak haché encore surgelé, jusqu'à ce qu'il soit cuit à cœur", 'p'], boeufhache: [100, 'bœuf haché', 'vr', 10, "Émiette le bœuf haché dans la poêle et cuis-le complètement", 'pagmw'], bavette: [120, 'steak de bœuf', 'vr', 6, 'Saisis la viande 2 à 3 minutes par face', 'p'], veau: [120, 'escalope de veau', 'vr', 8, "Cuis l'escalope 3 à 4 minutes par face", 'p'],
  cotep: [1, 'côte de porc', 'vr', 12, "Cuis la côte de porc 5 à 6 minutes par face, jusqu'à ce qu'elle soit cuite à cœur", 'p'], filetporc: [120, 'filet mignon', 'vr', 15, "Fais dorer le porc en médaillons 5 minutes par face, jusqu'à ce qu'il soit cuit à cœur", 'pm'], saucisse: [1, 'saucisse', 'vr', 15, "Cuis la saucisse 12 à 15 minutes à feu moyen, jusqu'à ce qu'elle soit cuite à cœur", 'pm'], merguez: [2, 'merguez', 'vr', 12, "Cuis les merguez 10 à 12 minutes, jusqu'à ce qu'elles soient cuites à cœur", 'pm'],
  lardon: [.4, 'lardons', 'vr', 8, 'Fais dorer les lardons à sec, puis retire le gras', 'argqo'], bacon: [.3, 'bacon', 'vr', 5, 'Fais griller le bacon à sec', 'aqot'], chorizo: [.25, 'chorizo', 'vr', 4, 'Fais revenir le chorizo en rondelles à sec', 'arqo'], jambon: [2, 'jambon', 'vr', 2, 'Coupe le jambon en lanières', 'arsgqotw'],
  colin: [130, 'colin', 'pm', 10, 'Cuis le poisson 3 à 5 minutes par face, jusqu\'à ce que la chair se détache', 'pm'], cabillaud: [140, 'cabillaud', 'pm', 10, 'Cuis le poisson 3 à 5 minutes par face, jusqu\'à ce que la chair se détache', 'pm'], saumon: [125, 'saumon', 'pg', 10, 'Cuis le saumon 4 minutes côté peau, puis 3 minutes de l\'autre', 'pag'], maquereau: [130, 'maquereau', 'pg', 10, 'Cuis le maquereau 3 à 4 minutes par face', 'p'], crevette: [110, 'crevettes', 'pm', 4, 'Fais sauter les crevettes 2 à 3 minutes', 'parsw'], poissonp: [.4, 'poisson pané', 'pm', 12, 'Cuis le poisson pané selon le paquet', 'p'],
  saumonf: [.5, 'saumon fumé', 'pg', 2, 'Coupe le saumon fumé en lanières', 'asto'], thon: [.8, 'thon', 'pm', 2, 'Égoutte le thon et émiette-le', 'asqwot'], sardine: [.7, 'sardines', 'pg', 2, 'Égoutte les sardines', 'ast'], maquereaub: [.7, 'maquereau', 'pg', 2, 'Égoutte le maquereau', 'st'], hareng: [2, 'hareng', 'pg', 2, 'Coupe le hareng en morceaux', 's'],
  oeuf: [2, 'œufs', 'oe', 10, 'Cuis les œufs au plat ou 9 minutes à l\'eau', 'prst'], tofu: [120, 'tofu', 'vg', 10, 'Fais dorer le tofu en dés 8 minutes', 'prm'],
  poischiche: [.5, 'pois chiches', 'ls', 5, 'Rince les pois chiches', 'smw'], haricotr: [.5, 'haricots rouges', 'ls', 5, 'Rince les haricots rouges', 'smw'], haricotb: [.5, 'haricots blancs', 'ls', 5, 'Rince les haricots blancs', 'sm'], lentilleboite: [.6, 'lentilles', 'ls', 5, 'Rince les lentilles', 'sm'], lentillec: [60, 'lentilles corail', 'ls', 15, 'Rince les lentilles corail', 'm'], lentillev: [60, 'lentilles', 'ls', 25, 'Cuis les lentilles 20 à 25 minutes à l\'eau', 'sm'], lentilleb: [60, 'lentilles', 'ls', 25, 'Cuis les lentilles 20 à 25 minutes à l\'eau', 'sm']
};
const FEC = { pates: [70, 'pâtes', 'les pâtes', 10], nouille: [65, 'nouilles', 'les nouilles', 5], gnocchi: [180, 'gnocchis', 'les gnocchis', 5], riz: [60, 'riz', 'le riz', 25], rizb: [60, 'riz', 'le riz', 15], rizrond: [60, 'riz', 'le riz', 18], semoule: [60, 'semoule', 'la semoule', 5], boulgour: [60, 'boulgour', 'le boulgour', 12], quinoa: [60, 'quinoa', 'le quinoa', 12], orge: [60, 'épeautre', "l'épeautre", 30], patate: [220, 'pommes de terre', 'les pommes de terre en morceaux', 18], patatedouce: [220, 'patate douce', 'la patate douce en morceaux', 15], frite: [.25, 'frites', 'les frites au four', 20], paincomplet: [80, 'pain', '', 0], baguette: [.3, 'pain', '', 0], paindemie: [.2, 'pain de mie', '', 0] };
/* Légumes : nom, minutes, usages (c cuit, f froid) */
const LEG = { carotte: ['carottes', 12, 'cf'], courgette: ['courgette', 8, 'c'], poireau: ['poireaux', 12, 'c'], champi: ['champignons', 7, 'cf'], brocoli: ['brocoli', 9, 'c'], choufleur: ['chou-fleur', 12, 'c'], epinard: ['épinards', 3, 'cf'], poivron: ['poivron', 9, 'cf'], tomate: ['tomates', 6, 'cf'], tomatec: ['tomates cerises', 5, 'cf'], aubergine: ['aubergine', 12, 'c'], haricotv: ['haricots verts', 10, 'cf'], petitspois: ['petits pois', 8, 'c'], endive: ['endives', 12, 'cf'], chouvert: ['chou', 12, 'c'], choublanc: ['chou blanc', 12, 'cf'], chourouge: ['chou rouge', 15, 'cf'], butternut: ['butternut', 15, 'c'], navet: ['navets', 15, 'c'], panais: ['panais', 15, 'c'], fenouil: ['fenouil', 12, 'cf'], legumess: ['poêlée de légumes', 10, 'c'], celeri: ['céleri', 10, 'c'], concombre: ['concombre', 0, 'f'], mache: ['mâche', 0, 'f'], saladev: ['salade verte', 0, 'f'], betterave: ['betterave', 0, 'f'], avocat: ['avocat', 0, 'f'], radis: ['radis', 0, 'f'], mais: ['maïs', 2, 'cf'] };
const QL = { avocat: .5, radis: .3, mais: .5, saladev: .25, mache: 40 };
const FRO = { emmental: [.2, 'fromage râpé'], comte: [30, 'comté'], raclette: [.15, 'raclette'], mozza: [60, 'mozzarella'], feta: [40, 'feta'], parmesan: [20, 'parmesan'], camembert: [.2, 'camembert'], bleu: [.25, 'bleu'] };
const SAU = { tomateb: [.4, 'tomate', 'les tomates concassées'], passata: [120, 'tomate', 'la purée de tomates'], creme: [50, 'crème', 'la crème'], laitcoco: [80, 'coco', 'le lait de coco'], yaourt: [80, 'yaourt', 'le yaourt, hors du feu'], fromageb: [.15, 'fromage blanc', 'le fromage blanc, hors du feu'] };
/* Gestes détaillés des plats composés */
const FECT = { pates: "Porte une grande casserole d'eau salée à ébullition et cuis les pâtes le temps indiqué sur le paquet. Garde un petit verre d'eau de cuisson avant d'égoutter.", nouille: "Cuis les nouilles dans l'eau bouillante le temps indiqué sur le paquet. Égoutte-les et passe-les sous l'eau froide, pour qu'elles ne collent pas.", gnocchi: "Plonge les gnocchis dans l'eau bouillante salée. Ils sont prêts quand ils remontent à la surface, en 2 à 3 minutes.", riz: "Rince le riz et cuis-le dans l'eau bouillante salée le temps indiqué sur le paquet, souvent 20 à 30 minutes pour du riz complet. Égoutte-le.", rizb: "Rince le riz et cuis-le dans l'eau bouillante salée le temps indiqué sur le paquet, souvent 10 à 12 minutes. Égoutte-le.", rizrond: "Cuis le riz dans l'eau bouillante salée le temps indiqué sur le paquet, puis égoutte-le.", semoule: "Verse sur la semoule le même volume d'eau bouillante salée, couvre et laisse gonfler 5 minutes. Égrène-la à la fourchette.", boulgour: "Cuis le boulgour 10 à 12 minutes dans l'eau bouillante salée, puis égoutte-le.", quinoa: "Rince le quinoa et cuis-le 10 à 12 minutes dans deux fois son volume d'eau salée. Coupe le feu, couvre et laisse gonfler 5 minutes.", orge: "Cuis l'orge ou l'épeautre dans l'eau bouillante salée le temps indiqué sur le paquet, environ 30 minutes, puis égoutte.", patate: "Épluche les pommes de terre et coupe-les en cubes de 2 cm. Mets-les dans l'eau froide salée et compte 12 à 15 minutes à partir de l'ébullition : un couteau doit s'y enfoncer facilement. Égoutte-les.", patatedouce: "Épluche la patate douce, coupe-la en cubes de 2 cm et cuis-la 12 à 15 minutes dans l'eau bouillante salée. Égoutte-la.", frite: "Enfourne les frites à la température et pour la durée indiquées sur le paquet." };
const PREP = { carotte: 'épluche les carottes et coupe-les en fines rondelles', courgette: 'coupe la courgette en petits dés', poireau: 'coupe les poireaux en fines rondelles et rince-les bien', champi: 'coupe les champignons en lamelles', brocoli: 'détache le brocoli en petits bouquets', choufleur: 'détache le chou-fleur en petits bouquets', epinard: 'lave les épinards et essore-les', poivron: 'retire les graines du poivron et coupe-le en lanières', tomate: 'coupe les tomates en dés', tomatec: 'coupe les tomates cerises en deux', aubergine: "coupe l'aubergine en petits dés", haricotv: 'équeute les haricots verts', endive: 'retire la base dure des endives et émince-les', chouvert: 'coupe le chou en fines lanières', choublanc: 'coupe le chou blanc en fines lanières', chourouge: 'coupe le chou rouge en fines lanières', butternut: 'épluche la butternut et coupe-la en cubes de 2 cm', navet: 'épluche les navets et coupe-les en petits cubes', panais: 'épluche les panais et coupe-les en petits cubes', fenouil: 'émince finement le fenouil', celeri: 'coupe le céleri en fines rondelles', concombre: 'coupe le concombre en petits dés', mache: 'rince et essore la mâche', saladev: 'lave, essore et coupe la salade verte', betterave: 'coupe la betterave cuite en dés', avocat: "coupe l'avocat en dés", radis: 'coupe les radis en rondelles', mais: 'égoutte le maïs' };
const et = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1] : L[0] || '', maj = s => s.charAt(0).toUpperCase() + s.slice(1);
const ARTI = { courgette: 'la ', brocoli: 'le ', choufleur: 'le ', poivron: 'le ', aubergine: "l'", chouvert: 'le ', choublanc: 'le ', chourouge: 'le ', butternut: 'la ', fenouil: 'le ', legumess: 'la ', celeri: 'le ', concombre: 'le ', mache: 'la ', saladev: 'la ', betterave: 'la ', avocat: "l'", mais: 'le ' };
const leL = k => (ARTI[k] || 'les ') + LEG[k][0], leP = n => (/[sx]$/.test(n) ? 'les ' : /^[aeéœo]/.test(n) ? "l'" : 'le ') + n;
const MEMO = {};
/* Un code « c~gabarit~protéine~féculent~légumes~sauce~fromage » donne toujours la même recette */
function compose(id) {
  if (MEMO[id]) return MEMO[id];
  const [, tpl, p, f, ls, sa, fr] = id.split('~'), L = ls ? ls.split('+') : [], P = PRO[p], F = FEC[f], X = SAU[sa], Y = FRO[fr], ing = [], add = (k, q, o) => { if (k && CAT[k]) ing.push({ k, q, ...(o ? { o } : {}) }); };
  if (L.some(k => !LEG[k]) || (p && !P) || (f && !F)) return undefined;
  const nl = L.map(k => LEG[k][0]), cuit = L.filter(k => LEG[k][2].includes('c') && tpl !== 'sal'), cru = L.filter(k => !cuit.includes(k)), tl = Math.max(0, ...cuit.map(k => LEG[k][1])), st = [], N = [];
  const ql = L.length === 1 ? 200 : L.length === 2 ? 120 : 80;
  if (P) add(p, tpl === 'ome' || tpl === 'qui' ? CAT[p].u === 'g' ? P[0] * .7 : Math.max(.25, Math.round(P[0] * 2.8) / 4) : P[0]); for (const k of L) add(k, QL[k] ?? ql); if (F) add(f, F[0]); if (X) add(sa, X[0]); if (Y) add(fr, Y[0]);
  const fec = F?.[2] ? FECT[f] : '', pg = (K, oi) => { const o = [...K.map(k => k === 'carotte' && !oi ? 'épluche les carottes et râpe-les' : PREP[k]), oi ? "émince l'oignon" : ''].filter(Boolean); return o.map(x => maj(x) + '.').join(' '); };
  const leg = cuit.length ? [pg(cuit, 1), `Chauffe l'huile à feu moyen et fais revenir l'oignon 3 minutes. Ajoute ${et(cuit.map(leL))} et cuis environ ${tl} minutes en remuant${tl >= 12 ? ", à couvert avec un fond d'eau" : ''}. ${tl >= 8 ? 'Un couteau doit entrer sans forcer. ' : ''}Sale et poivre.`] : [], froid = cru.length ? [pg(cru), `Assaisonne ${et(cru.map(leL))} avec l'huile, le vinaigre, du sel et du poivre.`] : [];
  let n, t, y = P?.[2] || 'vg', g = !(P && /p[gm]/.test(P[2])) && !['oeuf', 'steak', 'hachesurg'].includes(p) && !cru.length, po = 1;
  if (cuit.length) add('oignon', .5, 1); add(tpl === 'sal' || cru.length ? 'huilec' : 'huileo', 1); if (cru.length || tpl === 'sal') add('vinaigre', .5);
  const debut = P ? P[1] : '';
  if (tpl === 'poe' && (L.length || F)) { n = `${maj(debut)}${nl.length || F ? ', ' : ''}${et([...nl, F?.[1]].filter(Boolean))}`; st.push(fec, leg, froid, P[4] + '.', X ? `Ajoute ${X[2]} et mélange 2 minutes.` : '', 'Goûte, rectifie le sel et le poivre, et sers bien chaud.'); t = Math.max(F?.[3] || 0, tl + 5, P[3] + 5); po = 1.1; }
  if (tpl === 'pat') { n = `${maj(F[1])}, ${et([P?.[1], ...nl, X && !['tomate'].includes(X[1]) ? X[1] : X && !L.some(k => /tomate/.test(k)) ? 'tomate' : '', !P && Y ? Y[1] : ''].filter(Boolean))}`; st.push(fec, P && P[3] > 2 ? P[4] + '. Réserve.' : '', leg, froid, X ? `Ajoute ${X[2]}${P && P[3] <= 2 ? ' et ' + leP(P[1]) : ''}, puis laisse quelques minutes.` : P && P[3] <= 2 ? P[4] + ' et ajoute-le.' : '', `Ajoute ${F[2]}${Y ? ', le fromage' : ''} et un peu d'eau de cuisson, et mélange 1 à 2 minutes à feu doux, jusqu'à ce que la sauce enrobe tout.`, 'Goûte, sale et poivre.'); t = Math.max(F[3] + 5, tl + 8, (P?.[3] || 0) + 8); po = 1.2; }
  if (tpl === 'riz') { n = `Riz sauté, ${et([p !== 'oeuf' ? P[1] : '', 'œuf', ...nl].filter(Boolean))}`; if (p !== 'oeuf') add('oeuf', 1); add('soja', 1); st.push(fec + ' Un reste cuit la veille et gardé au frigo marche encore mieux.', p !== 'oeuf' ? P[4] + '. Réserve.' : '', leg, "Pousse les légumes sur le côté, casse l'œuf dans l'espace libre et brouille-le 1 minute, jusqu'à ce qu'il soit pris.", `Monte à feu vif, ajoute le riz${p !== 'oeuf' ? ', ce que tu as réservé' : ''} et la sauce soja, et mélange 2 à 3 minutes.`, "Goûte avant de resaler : la sauce soja l'est déjà."); t = 30; if (y !== 'pm') y = p === 'oeuf' ? 'oe' : y; po = 1; }
  if (tpl === 'ome') { add('oeuf', 2); n = ['Omelette', et([P?.[1], ...nl.slice(0, 2), Y?.[1]].filter(Boolean))].filter(Boolean).join(', '); y = 'oe'; st.push(fec, P ? P[4] + '.' : '', leg, froid, 'Bats les œufs avec un peu de sel et de poivre.', "Verse les œufs et ramène les bords vers le centre pendant 1 à 2 minutes, pour que l'œuf liquide coule dessous.", `Quand le dessus est presque pris, ${Y ? 'ajoute le fromage, replie' : 'replie'} l'omelette et sers${F ? ' avec ' + (F[2] || 'le pain') : ''}.`); t = Math.max(15, tl + 8, F?.[3] || 0); g = false; po = 1; }
  if (tpl === 'sal') { n = `Salade complète, ${et([P[1], ...nl, Y?.[1], F?.[1]].filter(Boolean))}`; add('moutarde', 1); const c = L.filter(k => ['haricotv'].includes(k)); st.push(fec, F?.[2] ? 'Étale dans une assiette et laisse refroidir.' : '', c.length ? 'Cuis les haricots verts 10 minutes à l\'eau.' : '', (p === 'oeuf' ? "Cuis les œufs 9 à 10 minutes dans l'eau bouillante, passe-les sous l'eau froide et écale-les" : P[4]) + '.', pg(L.filter(k => !c.includes(k))), 'Dans un saladier, mélange la moutarde, le vinaigre, du sel et du poivre, puis ajoute l\'huile en remuant.', `Ajoute le reste${Y ? ', avec le fromage en petits morceaux,' : ''} et mélange bien.`, 'Goûte et sers, ou garde au frais jusqu\'au repas.'); t = Math.max(15, (F?.[3] || 0) + 5, P[3] + 5); g = false; po = .8; }
  if (tpl === 'sou') { n = `Soupe, ${et(nl)}${Y ? ' et tartine gratinée' : ''}`; add('bouillon', .3); if (p) y = P[2]; st.push(pg(L, 1), f === 'patate' ? 'Épluche les pommes de terre et coupe-les en petits cubes.' : '', `Chauffe l'huile à feu moyen et fais revenir l'oignon 4 minutes. Ajoute ${et([...L.map(leL), p ? leP(P[1]) : '', f === 'patate' ? 'les pommes de terre' : ''].filter(Boolean))}, et remue 2 minutes.`, 'Ajoute le bouillon et de l\'eau juste à hauteur, puis porte à ébullition.', 'Baisse le feu, couvre et laisse cuire 20 minutes : les légumes doivent s\'écraser facilement.', 'Mixe si tu aimes la soupe lisse, et ajoute de l\'eau si elle est trop épaisse. Goûte avant de saler.', X ? `Ajoute ${X[2]}.` : '', Y ? 'Pose le fromage sur le pain et passe-le 3 à 5 minutes sous le gril du four, en surveillant.' : F && f !== 'patate' ? 'Sers avec le pain.' : ''); t = 30; g = true; po = .7; }
  if (tpl === 'gra') { n = `Gratin, ${et([...nl, P?.[1], F?.[1]].filter(Boolean))}`; st.push(pg(L, 1), fec, L.length ? `Cuis ${et(L.map(leL))} ${Math.max(8, tl)} minutes environ dans l'eau bouillante salée, puis égoutte bien pour que le gratin ne soit pas détrempé.` : '', "Fais revenir l'oignon 4 minutes dans l'huile, à feu moyen. Préchauffe le four à 200 °C.", P ? P[4] + '.' : '', `Mélange le tout dans un plat avec ${X ? X[2] : 'un peu de lait'}, du sel et du poivre, et couvre de fromage.`, 'Enfourne 20 minutes, jusqu\'à ce que le dessus soit doré.'); t = 45; po = 1; }
  if (tpl === 'mij') { n = `${sa === 'laitcoco' ? 'Curry' : 'Mijoté'}, ${et([P[1], ...nl, F?.[1]].filter(Boolean))}`; add(sa === 'laitcoco' ? 'curry' : 'paprika', 1); add('ail', 1); const sec = P[2] === 'ls'; st.push(fec, sec ? '' : P[4] + '. Réserve.', leg, `Ajoute l'ail haché et ${sa === 'laitcoco' ? 'le curry' : 'le paprika'}, et remue 30 secondes.`, `Verse ${X[2]} et un petit verre d'eau.`, `${sec ? P[4].replace(/^Rince (.*)$/, 'Rince $1, ajoute-les').replace(/^Cuis (.*)$/, 'Cuis $1 à part, ajoute-les') : 'Remets la viande ou le poisson'} et laisse mijoter ${p === 'lentillec' ? 15 : 10} minutes à feu doux.`, `Goûte, sale et poivre${F ? ', et sers avec ' + F[2].replace(' en morceaux', '') : ''}.`); t = Math.max(F?.[3] || 0, tl + 15, 25); po = 1.2; }
  if (tpl === 'tar') { n = `Tartines gratinées, ${et([P?.[1], Y[1], ...cuit.map(k => LEG[k][0])].filter(Boolean))}${cru.length ? ', ' + et(cru.map(k => LEG[k][0])) : ''}`; st.push(P && p !== 'oeuf' ? P[4] + '.' : '', leg, 'Préchauffe le four à 200 °C et pose le pain en tranches sur une plaque.', 'Garnis le pain, couvre de fromage et enfourne 8 à 10 minutes, jusqu\'à ce que le fromage soit fondu et doré.', p === 'oeuf' ? P[4] + ', pour poser dessus.' : '', froid); t = Math.max(15, tl + 12); g = false; po = .7; }
  if (tpl === 'wra') { add('tortilla', 2); n = `Wraps, ${et([P[1], ...nl])}`; st.push(P[4] + '.', leg, pg(cru), 'Réchauffe les tortillas 20 secondes par face dans une poêle sèche.', `Étale${X ? ' ' + X[2].replace(', hors du feu', '') + ' et' : ''} la garniture au centre des tortillas. Rabats les côtés et roule en serrant.`); t = Math.max(15, tl + 8); g = false; po = .9; }
  if (tpl === 'qui') { add('pateb', .3); add('oeuf', 1); n = `Quiche, ${et([P?.[1], ...nl.slice(0, 2), Y?.[1]].filter(Boolean))}`; if (y === 'vg') y = 'oe'; st.push(P ? P[4] + '.' : '', leg, 'Préchauffe le four à 180 °C.', 'Étale la pâte dans un moule, pique le fond à la fourchette et répartis la garniture.', `Bats les œufs avec ${X ? X[2].replace(', hors du feu', '') : 'un peu de lait'}, du poivre${Y ? ' et le fromage' : ''}, et verse dessus.`, 'Enfourne 35 minutes, jusqu\'à ce que le dessus soit doré et le centre pris. Laisse reposer 5 minutes.', froid); t = 55; g = true; po = .7; }
  if (tpl === 'cha') { add('oeuf', 2); add('cumin', .5); n = `Chakchouka, ${et([...nl, Y?.[1]].filter(Boolean))}`; y = 'oe'; st.push(fec, leg, `Ajoute ${X[2]}, une pincée de sucre et le cumin, et laisse mijoter 10 minutes à feu doux, sans couvercle.`, "Creuse deux trous avec le dos d'une cuillère, casse les œufs dedans, couvre et cuis 5 à 6 minutes, jusqu'à ce que le blanc soit pris.", `${Y ? 'Ajoute le fromage et sers' : 'Sers'}${F ? ' avec ' + (F[2].replace(' en morceaux', '') || 'le pain') : ''}.`); t = Math.max(tl + 18, F?.[3] || 0); g = false; po = 1.4; }
  if (tpl === 'gal') { add('oeuf', 1.5); add('farine', 20); n = `Galettes de légumes, ${et([...nl, Y?.[1]].filter(Boolean))}`; y = 'oe'; st.length = 0; st.push(fec); const du = cuit.filter(k => !['courgette', 'carotte'].includes(k)), mo = cuit.filter(k => !du.includes(k)); st.push(du.length ? pg(du) : '', du.length ? `Cuis ${et(du.map(leL))} ${Math.max(10, ...du.map(k => LEG[k][1]))} minutes environ dans l'eau bouillante salée, jusqu'à ce que ce soit très tendre. Égoutte bien et écrase à la fourchette.` : '', mo.length ? `Râpe ${et(mo.map(leL))}, puis presse fort dans un torchon pour retirer l'eau.` : '', `Mélange avec les œufs battus, la farine, ${Y ? 'le fromage, ' : ''}l'oignon haché, du sel et du poivre. Si la pâte ne se tient pas, ajoute un peu de farine.`, 'Chauffe l\'huile à feu moyen, dépose des cuillerées et aplatis-les à 1 cm.', 'Cuis 4 à 5 minutes sans y toucher, retourne et cuis 4 minutes de plus.', froid); t = Math.max(30, F?.[3] || 0); g = true; po = 1; }
  if (tpl === 'fla') { add('oeuf', 2); add('lait', 100); n = `Flan de légumes, ${et([...nl, Y?.[1]].filter(Boolean))}`; y = 'oe'; st.push('Préchauffe le four à 180 °C et huile un petit plat.', leg, `Bats les œufs avec le lait${Y ? ', le fromage' : ''}, du sel et du poivre.`, 'Mélange avec les légumes, verse dans le plat et enfourne 30 minutes. Le centre doit être pris.', fec && 'Pendant ce temps : ' + fec.charAt(0).toLowerCase() + fec.slice(1), froid, 'Laisse reposer 3 minutes avant de servir.'); t = tl + 40; g = true; po = .9; }
  if (tpl === 'piz') { add('pizza', .5); n = `Pizza${nl.length ? ' et ' + et(nl) : ''}`; st.push('Cuis la pizza selon le paquet.', froid.length ? froid : leg); t = 20; g = false; po = .25; }
  if (tpl === 'rav') { add('raviole', .5); n = `Ravioles, ${et([...nl, X?.[1]].filter(Boolean))}`; st.push('Cuis les ravioles selon le paquet.', leg, froid, X ? `Ajoute ${X[2]}.` : ''); t = 15; g = false; po = .8; }
  if (!n) return undefined; if (!L.length || L.join() === 'mais' || L.join() === 'radis') po *= .3; if (!F && !['wra', 'qui', 'piz', 'rav', 'riz'].includes(tpl)) po *= .5;
  return MEMO[id] = { id, n: n.replace(/, et /g, ' et '), t: Math.round(t / 5) * 5, y, s: '', g, ing, st: st.flat().filter(Boolean), compo: 1, tpl, pr: p || fr || tpl, fec: f || '', p: po };
}
/* Liste les plats possibles avec le stock */
function plats(st, avecK) {
  const Q = quantites(st), P = S.set.pers, a = (k, q) => { const s = Q[ck(k)]; return s === null || (s?.[CAT[k].u] || 0) >= q * P * .6 - .01; }, la = (T, f = x => x[0]) => Object.keys(T).filter(k => CAT[k] && a(k, f(T[k])) && permisK(k));
  const pr = la(PRO), fe = la(FEC), le = Object.keys(LEG).filter(k => a(k, QL[k] ?? 80) && permisK(k)), sa = la(SAU), fr = la(FRO), out = new Set();
  const val = k => (st[ck(k)]?.vite ? 3 : 0) + (k === avecK ? 9 : 0) + alea() * 2, tri = L => L.map(k => [val(k), k]).sort((x, y) => y[0] - x[0]).map(x => x[1]);
  const lots = (u, m = 2, bannis = []) => { const L = tri(le.filter(k => LEG[k][2].includes(u) && !bannis.includes(k))).slice(0, 6), o = []; for (let i = 0; i < L.length; i++) { o.push([L[i]]); if (m > 1) for (let j = i + 1; j < L.length; j++) if (!(/^chou/.test(L[i]) && /^chou/.test(L[j])) && !(/^tomate/.test(L[i]) && /^tomate/.test(L[j]))) o.push([L[i], L[j]]); } return o.length ? o : [[]]; };
  const un = L => L.length ? L[Math.floor(alea() * L.length)] : '', add = (t, p, f, l, s, y) => out.add(['c', t, p || '', f || '', [...l].sort().join('+'), s || '', y || ''].join('~')), us = c => pr.filter(p => PRO[p][5].includes(c)), pains = fe.filter(k => !FEC[k][2]), chauds = fe.filter(k => FEC[k][2]), pa = chauds.filter(k => ['pates', 'nouille', 'gnocchi'].includes(k)), pr2 = L => tri(L);
  const vert = lots('f', 1, ['champi', 'poivron', 'haricotv', 'epinard', 'mais', 'avocat', 'chourouge', 'choublanc']), chaud = lots('c'), cruSal = lots('f'), viteL = L => [...melange([...L]).slice(0, 5), []], chaudS = lots('c', 2, ['mais', 'champi']);
  for (const p of us('p')) for (const f of chauds.length ? chauds : ['']) for (const l of viteL(chaud)) if (!(p === 'oeuf' && f === 'nouille')) add('poe', p, f, l, PRO[p][2] !== 'oe' && alea() < .4 ? un(sa.filter(s => ['creme'].includes(s))) : '');
  for (const f of pa) { for (const p of us('a')) for (const l of viteL(chaud)) add('pat', p, f, l, un(sa.filter(s => ['tomateb', 'passata', 'creme'].includes(s))), /^p/.test(PRO[p][2]) ? '' : un(fr.filter(y => ['emmental', 'comte', 'parmesan', 'mozza'].includes(y)))); for (const y of fr) for (const l of viteL(chaud).slice(0, 3)) add('pat', '', f, l, un(sa.filter(s => ['tomateb', 'passata', 'creme'].includes(s))), y); }
  if (a('oeuf', 1) && permisK('oeuf')) { for (const f of fe.filter(k => /^riz/.test(k))) for (const p of us('r')) for (const l of viteL(chaud).slice(0, 4)) add('riz', p, f, l);
    if (a('oeuf', 2)) for (const l of viteL(chaud)) for (const p of ['', ...us('o')]) add('ome', p, un(pains.length ? pains : chauds.filter(k => k === 'patate')), l, '', un(fr.filter(y => y !== 'feta')));
    if (a('oeuf', 2)) { for (const s of sa.filter(s => ['tomateb', 'passata'].includes(s))) for (const l of viteL(chaudS)) if (l.length) add('cha', '', un(fe.filter(k => ['riz', 'rizb', 'semoule', 'boulgour', 'quinoa', ...pains].includes(k))), l, s, un(fr.filter(y => ['comte', 'emmental', 'feta', 'mozza'].includes(y))));
      if (a('lait', 100)) for (const l of viteL(chaudS).slice(0, 3)) if (l.length) add('fla', '', un([...pains, ...chauds.filter(k => /^riz|semoule|boulgour/.test(k))]), l, '', un(fr)); }
    for (const l of viteL(lots('c', 2, ['mais', 'champi', 'tomate', 'tomatec', 'poivron', 'petitspois', 'haricotv', 'aubergine', 'legumess', 'endive'])).slice(0, 4)) if (l.length) add('gal', '', un(chauds.filter(k => ['riz', 'rizb', 'quinoa', 'boulgour', 'semoule'].includes(k))), l, '', un(fr));
    if (st.pateb) for (const p of ['', ...us('q')]) for (const l of viteL(chaud).slice(0, 3)) add('qui', p, '', l, un(sa.filter(s => s === 'creme')), un(fr)); }
  for (const p of us('s')) for (const l of viteL(cruSal)) if (l.length) add('sal', p, un(fe.filter(k => !['frite', 'nouille', 'gnocchi', 'rizrond'].includes(k))), l, '', p !== 'oeuf' && /^p/.test(PRO[p][2]) ? '' : un(fr.filter(y => ['feta', 'mozza', 'comte', 'bleu'].includes(y))));
  for (const l of viteL(chaudS)) if (l.length) { if (pains.length || fe.includes('patate')) add('sou', un(pr.filter(p => p === 'lentillec')), pains.length ? un(pains) : 'patate', l, un(sa.filter(s => s === 'creme')), pains.length ? un(fr.filter(y => y !== 'feta')) : ''); for (const y of fr.filter(y => ['emmental', 'comte', 'raclette', 'parmesan', 'mozza'].includes(y)).slice(0, 2)) if (sa.includes('creme') || a('lait', 50)) for (const p of ['', ...us('g')]) add('gra', p, un(fe.filter(k => ['patate', 'pates'].includes(k))), l, un(sa.filter(s => s === 'creme')), y); }
  for (const p of us('m')) for (const s of sa.filter(s => ['tomateb', 'passata', 'laitcoco'].includes(s))) for (const l of viteL(chaud)) add('mij', p, un(chauds.filter(k => !['pates', 'nouille', 'gnocchi', 'frite'].includes(k))), l, s);
  if (pains.length) for (const y of fr) for (const p of ['', ...us('t')]) add('tar', p, un(pains), viteL(le.length ? [...vert, ...chaud.filter(l => l.length === 1)] : [[]])[0] || [], '', y);
  if (a('tortilla', 2)) for (const p of us('w')) for (const l of viteL([...chaud, ...cruSal]).slice(0, 4)) add('wra', p, '', l, un(sa.filter(s => ['yaourt', 'fromageb'].includes(s))));
  if (st.pizza) for (const l of [...vert.slice(0, 2), []]) add('piz', '', '', l);
  if (st.raviole) for (const l of viteL(chaud).slice(0, 3)) add('rav', '', '', l, un(sa.filter(s => ['creme', 'tomateb', 'passata'].includes(s))));
  return [...out].map(compose).filter(Boolean);
}
const permisK = k => ![...S.set.ex].some(x => CAT[k].f.includes(x)) && !S.set.non.split(',').map(norm).filter(Boolean).some(x => norm(CAT[k].n).includes(x));

/* ---------- Frigo ---------- */
/* Un article : n nom, k code, un unité, q quantité, r rayon, d ajouté le, x date limite, z congelé, l pris en courses le, c article de liste */
const EQ = { epinards: 'epinard', haricotvs: 'haricotv', banane: 'fruits', clementine: 'fruits', poire: 'fruits', kiwi: 'fruits', orange: 'fruits' }, ck = k => EQ[k] || k;
const ALIAS = {};
for (const l of `champi:champignon,champignon de paris|poulet:poulet,blanc de poulet,filet de poulet,escalope de poulet,haut de cuisse|dinde:dinde,escalope,filet de dinde|colin:colin,lieu,lieu noir,filet de lieu,filet de colin,merlu|cabillaud:cabillaud,filet de cabillaud|saumon:saumon,filet de saumon|boeufhache:boeuf hache,viande hachee|jambon:jambon|crevette:crevette|herbes:persil,coriandre,ciboulette|mache:mache,roquette|epinard:epinard,epinard frai|tomateb:tomate concassee,conserve de tomate,tomate en boite,tomate pelee|sardine:sardine|thon:thon|creme:creme,creme fraiche,creme liquide|rizb:riz,riz blanc,riz basmati,basmati,riz thai,riz long,riz classique|riz:riz complet,riz semi complet,riz brun|pates:pate,spaghetti,tagliatelle,penne,coquillette|paincomplet:pain|butternut:butternut,courge,potiron,potimarron|patate:patate,pomme de terre|boulgour:boulgour|petitspois:petit poi|yaourt:yaourt|saladev:salade,laitue,batavia|steak:steak,steak hache|emmental:gruyere,emmental,fromage rape|nouille:nouille|lentillev:lentille|poivron:poivron rouge,poivron vert,poivron jaune|endive:endive|noix:noix,cajou|choublanc:chou|haricotb:haricot blanc|haricotr:haricot rouge|comte:comte|feta:feta|citron:citron|oignon:oignon jaune|semoule:semoule,couscou|passata:puree de tomate,coulis de tomate|celeri:celeri|laitcoco:lait de coco|olivev:olive|choucroute:choucroute`.split('|')) { const [k, v] = l.split(':'); for (const x of v.split(',')) ALIAS[norm(x)] = k; }
const QUALIF = new Set('blanc blanche vert verte jaune rouge orange violet violette bio frai fraiche gro grosse petit petite entier entiere nouveau nouvelle surgele surgelee'.split(' '));
const simple = n => norm(n).split(' ').filter(m => !QUALIF.has(m)).join(' ');
const connu = n => CATN[norm(n)] || CAT[ALIAS[norm(n)]] || CATN[simple(n)] || CAT[ALIAS[simple(n)]];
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
  for (const o of frigo()) { if (perime(o)) continue; const s = m[ck(o.k)] ||= { q: {}, flou: false, vite: false, left: -9 }; s.left = Math.max(s.left, o.left); if (o.q == null) s.flou = true; else s.q[o.un] = (s.q[o.un] || 0) + o.q; if (vite(o)) s.vite = true; }
  return m;
}
/* Cherche un ingrédient dans un stock { code: { unité: quantité } | null si quantité inconnue }, puis ses remplaçants */
const quantites = st => { const q = {}; for (const k in st) q[k] = st[k].flou ? null : { ...st[k].q }; return q; };
function trouve(q, i, nb) {
  const k0 = ck(i.k); if (q[k0] === null) return { k: k0, un: i.u, q: 0 };
  if ((q[k0]?.[i.u] || 0) >= nb * .6 - .01) return { k: k0, un: i.u, q: Math.min(nb, q[k0][i.u]) };
  for (const s of SUB[i.k] || []) {
    const c = ck(s), un = CAT[s].u; if (q[c] === undefined) continue; if (q[c] === null) return { k: c, un, q: 0, sub: s };
    const g = i.u === 'g' || i.u === 'ml' ? nb : nb * (GR[i.k] || 100), n2 = un === 'g' || un === 'ml' ? g : Math.max(.25, Math.round(g / (GR[s] || 100) * 4) / 4);
    if ((q[c][un] || 0) >= n2 * .6 - .01) return { k: c, un, q: Math.min(n2, q[c][un]), sub: s };
  }
  return null;
}
const prend = (q, t) => { if (q[t.k]) q[t.k][t.un] = Math.max(0, (q[t.k][t.un] || 0) - t.q); };
const facultatif = i => OPT.has(i.k) || !!i.o;
/* On ne remplace pas l'aliment qui donne son nom au plat, sauf par un proche, ni plus de deux aliments */
const PROCHE = [['riz', 'rizb'], ['colin', 'cabillaud'], ['poulet', 'dinde'], ['epinard', 'epinards'], ['tomate', 'tomatec', 'tomateb', 'passata'], ['oignon', 'oignonr', 'echalote'], ['comte', 'emmental'], ['paincomplet', 'baguette', 'paindemie'], ['lentilleb', 'lentillev', 'lentilleboite'], ['boeufhache', 'steak', 'hachesurg'], ['yaourt', 'skyr', 'fromageb'], ['mache', 'saladev']];
const proche = (x, y) => PROCHE.some(g => g.includes(x) && g.includes(y));
function trouveR(q, i, nb, r, e) {
  const f = trouve(q, i, nb); if (!f?.sub || proche(i.k, f.sub)) return f;
  if (e.n >= 2 || norm(i.n).split(' ').some(m => m.length > 3 && norm(r.n).split(' ').includes(m))) return null; e.n++; return f;
}
/* Pour n portions : ce que tu as, ce que tu remplaces, ce qui manque vraiment, et les petits plus dont on peut se passer */
function dispo(rec, st = stock(), n = S.set.pers, q = quantites(st)) {
  let a = 0, t = 0, soon = 0; const manque = [], ai = [], subs = new Map(), plus = [], e = { n: 0 };
  for (const i of base(rec)) {
    const w = facultatif(i) ? .2 : i.r === 'bo' || i.r === 'po' || i.k === 'oeuf' || i.u === 'boîte' ? 3 : i.r === 'fl' && i.u === 'g' ? 2 : 1; t += w; const f = trouveR(q, i, i.q * n, rec, e);
    if (f) { a += w; ai.push(i); prend(q, f); if (f.sub) subs.set(i.k, f); if (st[f.k]?.vite) soon++; } else (facultatif(i) ? plus : manque).push(i);
  }
  return { ai, manque, plus, subs, soon, part: t ? a / t : 0 };
}
/* Déroule les prochains repas dans l'ordre, en retirant du stock ce que chacun utilise */
function simule(F, st = stock()) {
  const q = quantites(st), m = new Map(); for (const s of F) { if (!s.r || s.f || m.has(s.g) || !REC(s.r)) continue; m.set(s.g, dispo(REC(s.r), st, S.set.pers * groupe(s.g).filter(x => !x.f).length, q)); }
  return m;
}
const prochains = () => S.plan.sl.filter(futur);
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
  const pris = [], q = quantites(stock()), L = rec.ing.map(ingOf), e = { n: 0 }; if (S.set.fruits) L.push({ ...CAT.fruits, q: 1 });
  for (const i of L) {
    const f = trouveR(q, i, i.q * n, rec, e) || { k: ck(i.k), un: i.u, q: i.q * n }; let b = f.q; prend(q, f);
    for (const o of frigo().filter(o => ck(o.k) === f.k && o.un === f.un && o.q != null && !perime(o)).sort((p, q) => p.left - q.left)) {
      if (b <= .001) break; const e = S.fri[o.id], p = Math.min(b, e.q); b -= p; pris.push({ n: e.n, k: e.k, un: e.un, r: e.r, z: e.z || 0, q: p });
      e.q = Math.round((e.q - p) * 100) / 100; if (e.q <= (f.un === 'g' || f.un === 'ml' ? 9 : .15)) e.del = 1; touch(e);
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
  if (S.set.mode === 'frigo') return viderFrigo(fixe);
  const pool = [...all(), ...melange(plats(stock()).filter(r => r.id.split('~')[4] && !dispo(r).manque.length)).slice(0, 25)].filter(permis); if (!pool.length || !fixe.some(s => !s.r && !s.vide)) return fixe;
  const P = S.set.pers, vide_ = false, st = stock(), recents = new Set([...S.hist.ids, ...S.plan.sl.filter(s => !futur(s)).map(s => s.r)]);
  const w0 = {}, fraisP = {}; for (const r of pool) { const d = dispo(r, st); w0[r.id] = (r.s && r.s !== saison ? .08 : 1) * (recents.has(r.id) ? .15 : 1) * (S.fav[r.id]?.v === 1 ? 2.2 : 1) * (1 + 2 * d.part + d.soon) * (r.compo ? .3 : 1); fraisP[r.id] = frais(r).po; }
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
    const q = quantites(st), achat = new Set(), fec = {}, ty = {};
    for (const s of sl) {
      if (!s.r) continue; const r = REC(s.r); if (!r) continue; const dj = jours(today(), s.j); let m = 0; const eS = { n: 0 };
      for (const i of base(r)) {
        const f = trouveR(q, i, i.q * P, r, eS); if (f) { prend(q, f); if (st[f.k]?.vite) sc += dj <= 2 ? 2 : .5; } else if (!facultatif(i)) { m++; achat.add(ck(i.k)); if (i.r === 'po' && dj > 2) sc -= 5; }
      }
      if (vide_ && !m) sc += 5;
      if (s.g[0] === 'n' && !ty['v' + s.g]) { ty['v' + s.g] = 1; ty[r.y] = (ty[r.y] || 0) + 1; for (const i of r.ing) if (['riz', 'rizb', 'pates', 'patate', 'semoule', 'boulgour', 'quinoa', 'nouille'].includes(i.k)) fec[i.k] = (fec[i.k] || 0) + 1; }
    }
    sc -= achat.size * (vide_ ? 3.5 : .35);
    for (const k in fec) if (fec[k] > 2) sc -= 3 * (fec[k] - 2);
    for (const k in TYPES) if (ty[k] > 2) sc -= 3 * (ty[k] - 2);
    if (sc > bs) { bs = sc; best = sl; }
  }
  const neuf = {}; for (const s of best) if (s.g[0] === 'n' && !fixe.some(f => f.j === s.j && f.m === s.m && f.r)) s.g = neuf[s.g] ||= 'g' + uid();
  return best;
}
const melange = L => { for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
/* Vider le frigo : chaque jour, le meilleur plat faisable avec ce qui reste vraiment */
function viderFrigo(fixe) {
  const st = stock(), P = S.set.pers, pub = all().filter(permis), pool = [...pub, ...plats(st).filter(permis)]; if (!pool.length || !fixe.some(s => !s.r && !s.vide)) return fixe;
  const rec = new Set([...S.hist.ids, ...S.plan.sl.filter(s => !futur(s)).map(s => s.r)]), C = pool.map(x => ({ x, b: base(x), w: (S.fav[x.id]?.v === 1 ? 2 : 1) * (rec.has(x.id) ? .25 : 1) * (x.compo ? x.p : 2.2) * (x.s && x.s !== saison ? .6 : 1) }));
  const essai = (q, b, n, dj, x) => { const u = [], e = { n: 0 }; let m = 0, soon = 0, tard = 0; for (const i of b) { const f = trouveR(q, i, i.q * n, x, e); if (!f) { if (!facultatif(i)) m++; continue; } u.push(f); prend(q, f); const s = st[f.k]; if (s?.vite && dj <= 2) soon++; const c = CAT[f.k]; if (s && dj > s.left && (c?.r === 'bo' || c?.r === 'po')) tard++; } for (const f of u) if (q[f.k]) q[f.k][f.un] += f.q; return { u, m, soon, tard }; };
  let best = null, bs = -1e9, dernier = 40;
  for (let n = 0; n < 45; n++) {
    const q = quantites(st), sl = fixe.map(s => ({ ...s })), vus = {}, faits = new Set(); let sc = 0;
    for (let i = 0; i < sl.length; i++) {
      const s = sl[i], dj = jours(today(), s.j); if (s.vide || s.f) continue;
      if (s.r) { if (!faits.has(s.g) && REC(s.r)) { faits.add(s.g); if (s.g[0] !== 'n') for (const ing of base(REC(s.r))) { const f = trouve(q, ing, ing.q * P * sl.filter(x => x.g === s.g && !x.f).length); if (f) prend(q, f); } } continue; }
      const we = [0, 6].includes(day(s.j).getDay()); let top = null, tw = -1;
      const juge = c => {
        if (vus[c.x.id]) return; const e = essai(q, c.b, P, dj, c.x);
        let w = c.w * (1e-5 ** e.m) * (1 + 2 * e.soon) * (.05 ** e.tard); if (!we && c.x.t > S.set.vite) w *= .4;
        if (c.x.pr && vus['p' + c.x.pr]) w *= .3; if (c.x.tpl && vus['t' + c.x.tpl]) w *= .35 ** vus['t' + c.x.tpl]; if (vus['y' + c.x.y]) w *= .55 ** vus['y' + c.x.y]; if (c.x.fec && vus['f' + c.x.fec]) w *= .6;
        w *= (-Math.log(1 - Math.random())) ** .5; if (w > tw) { tw = w; top = { c, e }; }
      };
      for (const c of C) juge(c);
      if (top?.e.m && dernier-- > 0) { const s2 = {}; for (const k in q) s2[k] = q[k] ? { q: q[k], flou: false, vite: st[k].vite, left: st[k].left } : st[k]; for (const x of plats(s2)) if (permis(x)) juge({ x, b: base(x), w: x.p }); }
      if (!top) continue; const x = top.c.x, g = 'n' + i; s.r = x.id; s.g = g; faits.add(g); top.e.u.forEach(f => prend(q, f)); vus[x.id] = 1; for (const k of ['p' + x.pr, 't' + x.tpl, 'y' + x.y, 'f' + x.fec]) vus[k] = (vus[k] || 0) + 1;
      sc += (top.e.m ? -4 * top.e.m : 10) + 3 * top.e.soon - 8 * top.e.tard;
      if (S.set.dbl && x.g && !top.e.m) { const j = [i + 2, i + 1].find(j => sl[j] && !sl[j].r && !sl[j].vide && jours(s.j, sl[j].j) >= 1 && jours(s.j, sl[j].j) <= 2); if (j) { const e = essai(q, top.c.b, P, dj, x); if (!e.m) { sl[j].r = x.id; sl[j].g = g; e.u.forEach(f => prend(q, f)); sc += 9; } } }
    }
    const b = bilan(sl); sc -= (b.viande > 500 ? 6 : 0) + 2 * Math.max(0, b.nv - 3); sc += 2 * Math.min(2, b.poisson) + 2 * Math.min(2, b.ls);
    if (sc > bs) { bs = sc; best = sl; }
  }
  const neuf = {}; for (const s of best) if (s.g?.[0] === 'n') s.g = neuf[s.g] ||= 'g' + uid();
  return best;
}
/* refaire : false complète seulement, true recalcule les plats dont on n'a pas encore les ingrédients, 'tout' recalcule tout sauf les choix faits à la main */
function planifier(refaire, tous) {
  const etats = simule(prochains()), fr = S.set.mode === 'frigo', sl = S.plan.sl, passe = sl.filter(s => s.j < today() && s.j >= iso(day(today(), -3)));
  const fin = sl.reduce((a, s) => s.j > a ? s.j : a, ''), prolonge = !fin || jours(today(), fin) < 2 || refaire;
  const cr = creneaux().map(c => {
    const o = sl.find(s => s.j === c.j && s.m === c.m); if (!o) return c;
    const g = o.r ? groupe(o.g) : [], garde = o.vide || o.f || (o.r && REC(o.r) && permis(REC(o.r)) && (!refaire || refaire === 'jours' || g.some(x => x.k) || (o.v && !tous) || g.some(x => x.f) || (refaire !== 'tout' && (fr ? !etats.get(o.g)?.manque.length : etats.get(o.g)?.part >= .7))));
    return garde ? { ...o } : c;
  });
  const cible = prolonge ? cr : cr.filter(c => c.r || c.vide || sl.some(s => s.j === c.j && s.m === c.m));
  S.plan = touch({ ...S.plan, sl: [...passe, ...remplir(cible)] });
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
  for (const x of Object.values(S.fri)) if (!x.del && !CAT[x.k]) { const c = connu(x.n); if (!c) continue; if (c.u !== x.un) { x.q = x.q == null ? null : c.u === 'g' && x.un === 'p' && c.w ? x.q * c.w : paquet(c.k, c.u); } Object.assign(x, { k: c.k, n: c.n, un: c.u, r: c.r }); touch(x); change = true; }
  for (const x of Object.values(S.man)) if (!x.del && x.ok && x.t !== today()) { x.del = 1; touch(x); change = true; }
  if ((S.set.v || 0) < 5) { S.set = touch({ ...S.set, v: 5 }); planifier('tout', true); }
  if (canon(S.plan) !== av || change) save();
}
const minis = L => [...new Set(L.map(i => image(i.k, i.r)))].slice(0, 6).join(' ');
function drawMenu() {
  const v = $('#v-repas'), sl = S.plan.sl, idx = s => sl.indexOf(s), F = sl.filter(s => s.j >= today()), mode = S.set.mode;
  let h = `<div class="top"><h1>Repas</h1><button class="btn s" data-a="nouvelles">Nouvelles idées</button></div><div class="seg" role="group" aria-label="Comment prévoir les repas"><button data-a="mode" data-m="courses" aria-pressed="${mode === 'courses'}">🛒 Je peux acheter</button><button data-a="mode" data-m="frigo" aria-pressed="${mode === 'frigo'}">🧊 Je vide le frigo</button></div>`;
  if (!F.length) { v.innerHTML = h + `<p class="mut" style="margin-top:20px">${pret ? "Aucun repas à prévoir. Choisis tes jours dans les réglages." : 'Préparation de tes repas…'}</p>`; return; }
  const etats = simule(F);
  const prets = F.filter(s => s.r && (s.f || !etats.get(s.g)?.manque.length)).length, tot = F.filter(s => s.r).length;
  h += `<p class="phrase">${prets === tot ? 'Tu as tout pour tes prochains repas.' : prets ? mode === 'frigo' ? `Ton frigo couvre ${prets} repas sur ${tot}.` : `${prets} repas sur ${tot} prêts avec ce que tu as.` : 'Il te manque des ingrédients pour ces repas.'}${prets < tot ? ' <button class="lien" data-t="liste">Voir les courses</button>' : ''}</p>`;
  const hier = sl.filter(s => s.j < today() && s.a && s.r && !s.vu && jours(s.j, today()) <= 2).pop();
  if (hier) h += `<div class="note"><p><b>${esc(REC(hier.r)?.n)}</b> : j'ai retiré les ingrédients du frigo.</p><div class="row"><button class="btn s" data-a="vu" data-i="${idx(hier)}">C'est bon</button><button class="btn t" data-a="pasmange" data-i="${idx(hier)}">Je ne l'ai pas mangé</button></div></div>`;
  if (S.plan.maj && F.some(s => s.r && !s.f && !s.k && etats.get(s.g)?.manque.length)) h += `<div class="note"><p>Ton frigo a changé. Veux-tu revoir les repas auxquels il manque des ingrédients ?</p><div class="row"><button class="btn" data-a="adapter">Adapter</button><button class="btn s" data-a="garder">Garder mes repas</button></div></div>`;
  const ep = (s, i) => `<button class="ep" data-a="epingle" data-i="${i}" aria-pressed="${!!s.k}" aria-label="Garder ce repas">📌</button>`;
  let prem = true;
  for (const s of F) {
    const i = idx(s), r = s.r && REC(s.r), D = day(s.j), deux = F.filter(x => x.j === s.j).length > 1, qd = (s.j === today() ? (s.m === 'midi' ? 'Ce midi' : 'Ce soir') : s.j === iso(day(today(), 1)) ? 'Demain' : D.toLocaleDateString('fr-FR', { weekday: 'long' })) + (deux && s.j !== today() ? ' ' + s.m : '');
    if (!r) { h += `<div class="carte vide"><div class="qd">${qd}</div><button class="lien" data-a="remplir" data-i="${i}">Rien de prévu, ajouter un repas</button></div>`; continue; }
    const e = etats.get(s.g), g = groupe(s.g), reste = g[0] !== s && jours(g[0].j, s.j) > 0, ing = base(r);
    const etat_ = s.f ? (reste ? '<span class="tag ok">reste à réchauffer</span>' : '<span class="tag ok">cuisiné</span>') : reste ? '<span class="tag">reste du même plat</span>' : e.manque.length ? `<span class="tag ko">à acheter ${minis(e.manque)}</span>` : '<span class="tag ok">tu as tout</span>';
    if (prem && !s.f) h += `<div class="carte une"><button class="corps" data-a="repas" data-i="${i}"><span class="qd">${qd}</span><span class="gros" aria-hidden="true">${minis(ing.slice(0, 5))}</span><strong>${esc(r.n)}</strong><span class="li"><span class="mut">${reste ? '10 min' : duree(r.t)}</span>${etat_}</span></button><div class="row"><button class="btn" data-a="repas" data-i="${i}">Recette</button><button class="btn s" data-a="autre" data-i="${i}">Autre idée</button>${ep(s, i)}</div></div>`;
    else h += `<div class="carte"><button class="corps" data-a="repas" data-i="${i}">${plate(r.y)}<span><span class="qd">${qd}</span><strong>${esc(r.n)}</strong><span class="li">${reste || s.f ? '' : `<span class="mut">${duree(r.t)}</span>`}${etat_}</span></span></button>${s.f || reste ? '' : `<span class="act">${ep(s, i)}<button class="tour" data-a="autre" data-i="${i}" aria-label="Autre idée pour ${qd}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.300 6M20 5v6h-6"/></svg></button></span>`}</div>`;
    if (!s.f) prem = false;
  }
  const b = bilan(F), cib = b.n >= 5 ? 2 : 1, ex = S.set.ex, fois = n => n < cib ? `${n} sur ${cib}` : `${n} fois`, li = (c, t, val, ko) => `<li class="${ko ? 'ko' : ''}"><i class="dot" style="background:var(${c})"></i>${t}<b>${val}</b></li>`;
  h += `<button class="rep" data-a="reperes" style="width:100%;display:block;margin-top:20px"><h3>Équilibre de ces repas</h3><ul>${ex.includes('F') ? '' : li('--pm', 'Poisson', fois(b.poisson), b.poisson < cib) + li('--pg', 'Dont gras', b.gras ? 'oui' : 'non', !b.gras)}${li('--ls', 'Légumes secs', fois(b.ls), b.ls < cib)}${li('--vr', 'Viande', `${Math.round(b.viande / 10) * 10} g`, b.viande > 500)}</ul></button>`;
  v.innerHTML = h;
}

/* ---------- Frigo : dessin ---------- */
let neuf = new Set();
const alim = g => {
  const nb = g.un === 'p' && !g.flou ? Math.max(1, Math.min(4, Math.round(g.q))) : 1, niv = g.flou ? 1 : Math.min(1, g.q / paquet(g.k, g.un)), t = g.flou ? '' : qk(g.k, g.q, g.un);
  return `<button class="alim ${perime(g) ? 'mort' : vite(g) ? 'vite' : ''} ${g.ids.some(i => neuf.has(i)) ? 'neuf' : ''}" data-a="stock" data-id="${g.ids[0]}" aria-label="${esc(g.n)}${t ? ', ' + t : ''}${delai(g) ? ', ' + delai(g) : ''}"><span class="im n${nb}" aria-hidden="true">${`<i>${image(g.k, g.r)}</i>`.repeat(nb)}</span><span class="nv" aria-hidden="true"><i style="width:${Math.round(niv * 100)}%"></i></span><span class="nom">${esc(court(g.n))}</span><span class="q">${t || 'oui'}</span></button>`;
};
const qk = (k, q, u, w = 0) => u === 'p' && PAQUET.has(k) ? `${QF(q)} paquet` : k === 'mais' ? `${QF(q)} boîte` : qte(q, u, w);
const court = n => n.replace(/ (en boîte|surgelés|complètes?|ou .*|de Paris|à l'huile d'olive|au naturel|de saison|fumé|nature|légère|5 %)/g, '').replace('Blanc', 'Poulet').replace(/^Filets? de /, '').replace(/^./, c => c.toUpperCase());
function drawFrigo() {
  const G = groupes().sort((x, y) => x.left - y.left || x.n.localeCompare(y.n, 'fr')), v = $('#v-frigo'), Z = z => G.filter(g => zone(g) === z), et = (z, vide) => Z(z).length ? Z(z).map(alim).join('') : `<span class="rien">${vide}</span>`;
  const al = G.filter(g => vite(g));
  v.innerHTML = `<div class="top"><h1>Mon frigo</h1><button class="btn" data-a="choisir">+ Ajouter</button></div>
  ${G.length ? '<button class="btn s w" data-a="idees">💡 Que faire avec ce que j\'ai ?</button>' : ''}
  ${al.length ? `<p class="phrase">À utiliser vite : ${al.slice(0, 4).map(g => `${image(g.k, g.r)} ${esc(court(g.n).toLowerCase())}`).join(', ')}.</p>` : G.length ? '' : '<p class="phrase">Touche « Ajouter » et choisis en images ce que tu as. Tes repas et tes courses s\'adaptent ensuite tout seuls.</p>'}
  <div class="frigo"><div class="gel"><h2>Congélateur</h2><div class="et">${et('gel', 'Vide')}</div></div>
  <div class="int"><div class="et"><h2>Frais</h2>${et('fr', 'Œufs, yaourts, fromage…')}</div><div class="et"><h2>Viande et poisson</h2>${et('vp', 'Rien pour le moment')}</div><div class="et bac"><h2>Bac à légumes</h2>${et('bac', 'Rien pour le moment')}</div></div></div>
  <div class="placard"><h2>Placard</h2><div class="et">${et('pla', 'Pâtes, riz, conserves…')}</div></div>`;
  neuf = new Set();
}
function ficheStock(id) {
  const g = groupes().find(g => g.ids.includes(id)); if (!g) return fermer(); const pq = paquet(g.k, g.un), P = g.un === 'p' || !['g', 'ml'].includes(g.un), pas = P ? (PAQUET.has(g.k) || g.un === 'boîte' ? .5 : 1) : pq >= 400 ? 100 : 50, b = S.bas[g.k];
  sheet(`<div id="fst" data-id="${g.ids[0]}" style="text-align:center"><div class="grand" aria-hidden="true">${image(g.k, g.r)}</div><h2>${esc(g.n)}</h2>${delai(g) ? `<p class="mut">${delai(g)}</p>` : ''}
  <div class="step" style="justify-content:center;margin:18px 0"><button data-a="qmod" data-q="${Math.max(0, g.q - pas)}" aria-label="Moins">−</button><b class="f" style="font-size:26px;min-width:110px">${g.flou ? 'il y en a' : qk(g.k, g.q, g.un)}</b><button data-a="qmod" data-q="${g.q + pas}" aria-label="Plus">+</button></div>
  ${P ? '' : `<div class="chips" style="justify-content:center">${[['Plein', 1], ['La moitié', .5], ['Un fond', .2]].map(([t, f]) => `<button class="chip" data-a="qmod" data-q="${Math.round(pq * f)}" aria-pressed="${Math.abs(g.q - pq * f) < pq * .06}">${t}</button>`).join('')}</div>`}
  <button class="btn w" style="margin-top:18px" data-a="fini">C'est fini</button>${CAT[g.k] && !CAT[g.k].f.includes('P') ? `<button class="btn s w" style="margin-top:10px" data-a="avecca" data-k="${g.k}">Que faire avec ?</button>` : ''}</div>
  <button class="sw" role="switch" aria-checked="${!!b && !b.del}" data-a="toujours" style="margin-top:18px"><span>Toujours en avoir<br><span class="mut sm">Revient dans les courses dès qu'il n'y en a presque plus.</span></span><i></i></button>
  <button class="sw" role="switch" aria-checked="${!!g.z}" data-a="geler"><span>Au congélateur</span><i></i></button>
  <label class="fld"><span>Date limite sur l'emballage</span><input type="date" id="sx" value="${g.x || ''}"></label>`);
  $('#sx').onchange = e => { g.ids.forEach(i => { S.fri[i].x = e.target.value; touch(S.fri[i]); }); save(); ficheStock(id); };
}
/* Idées faisables maintenant, avec un aliment précis si demandé */
let voirK = null, nIdees = 8;
function idees(k = voirK) {
  voirK = k; semer(today() + (get('mescourses.graine') || 0) + (k || '') + groupes().map(g => g.k).sort().join()); const st = stock(), L = [...all(), ...plats(st, k)].filter(permis).filter(x => !k || base(x).some(i => ck(i.k) === ck(k))).map(x => { const d = dispo(x, st); return { x, d, sc: -d.manque.length * 4 + d.soon * 1.5 + (x.compo ? x.p : 1.6) + (S.fav[x.id]?.v === 1 ? 1 : 0) }; }).filter(o => o.d.manque.length <= 1 && o.d.ai.length).sort((a, b) => b.sc - a.sc), V = [], n = {};
  for (const o of L) { const c = o.x.compo ? o.x.tpl + o.x.pr : o.x.id, t = o.x.compo ? 't' + o.x.tpl : o.x.id; if ((n[c] || 0) >= (k ? 2 : 1) || (n[t] || 0) >= 1 + Math.floor(nIdees / 7)) continue; n[c] = (n[c] || 0) + 1; n[t] = (n[t] || 0) + 1; V.push(o); }
  alea = Math.random; const pr = V.filter(o => !o.d.manque.length), un = V.filter(o => o.d.manque.length), li = o => `<button class="meal" data-a="voir" data-r="${esc(o.x.id)}">${plate(o.x.y)}<div><b>${esc(o.x.n)}</b><span>${duree(o.x.t)}${o.d.manque.length ? `, il manque ${image(o.d.manque[0].k, o.d.manque[0].r)} ${esc(court(o.d.manque[0].n).toLowerCase())}` : o.d.subs.size ? ', avec un remplacement' : ''}</span></div></button>`;
  sheet(`<h2>${k ? `Idées avec : ${image(k, CAT[k]?.r)} ${esc(court(CAT[k]?.n || k).toLowerCase())}` : 'Que faire avec ce que tu as ?'}</h2>${pr.length ? `<h3>Rien à acheter</h3><div class="rl">${pr.slice(0, nIdees).map(li).join('')}</div>${pr.length > nIdees ? '<button class="btn t" style="padding:0" data-a="plusidees">Voir plus</button>' : ''}<button class="btn s w" style="margin-top:12px" data-a="autresidees">Autres idées</button>` : '<p class="mut" style="margin-top:12px">Aucun plat complet avec ton stock pour le moment. Ajoute par exemple un féculent, un légume et des œufs.</p>'}${un.length ? `<h3>Un seul article à acheter</h3><div class="rl">${un.slice(0, 5).map(li).join('')}</div>` : ''}`);
}
const gcour = () => { const id = $('#fst').dataset.id; return groupes().find(g => g.ids.includes(id)); };
function fixeQ(g, q) { g.ids.forEach((i, n) => { const e = S.fri[i]; if (n) e.del = 1; else { e.q = q; if (q <= 0) e.del = 1; } touch(e); }); }
/* Choix en images */
let ajout = false;
const SECT = [['fr', 'Frais'], ['fl', 'Fruits et légumes'], ['bo', 'Viande'], ['po', 'Poisson'], ['pa', 'Pain'], ['es', 'Placard salé'], ['eu', 'Placard sucré'], ['su', 'Surgelés'], ['bs', 'Boissons']];
function choisir() {
  ajout = false;
  sheet(`<h2>Qu'est-ce que tu as ?</h2><p class="mut" style="margin:6px 0 14px">Touche une image pour l'ajouter, encore pour en mettre plus.</p><form id="fch"><input type="search" id="ich2" placeholder="Chercher, ou écrire « 3 œufs »" aria-label="Chercher un aliment" autocomplete="off" enterkeyhint="done"></form><div id="lch2"></div><div class="colle"><button class="btn w" data-a="fermer">Terminé</button></div>`);
  onClose = () => { if (ajout) { S.plan = touch({ ...S.plan, maj: 1 }); save(); } };
  $('#ich2').oninput = grille; $('#fch').onsubmit = e => { e.preventDefault(); ecrit(); }; grille();
}
function grille() {
  const w = norm($('#ich2').value.replace(/^[\d.,]+\s*(kg|g|ml|cl|l)?\s*(de |d'|d’)?/i, '')), G = {}; for (const g of groupes()) if (!g.z || CAT[g.k]?.r === 'su') G[g.k] = g;
  let h = '', n = 0;
  for (const [r, t] of SECT) {
    const L = Object.values(CAT).filter(c => c.r === r && c.k !== 'fruits' && !c.f.includes('P') && (!w || norm(c.n).includes(w) || w.split(' ').every(m => norm(c.n).includes(m)) || connu(w)?.k === c.k)).sort((a, b) => a.n.localeCompare(b.n, 'fr')); if (!L.length) continue; n += L.length;
    h += `<h3>${t}</h3><div class="gr">${L.map(c => `<div class="tw"><button class="tu ${G[c.k] ? 'la' : ''}" data-a="prendre" data-k="${c.k}"><span class="e" aria-hidden="true">${image(c.k, c.r)}</span><span class="nom">${esc(court(c.n))}</span><span class="q">${G[c.k] ? G[c.k].flou ? 'oui' : qte(G[c.k].q, c.u, 0) : ''}</span></button>${G[c.k] ? `<button class="x moins" data-a="enlever" data-k="${c.k}" aria-label="En enlever">−</button>` : ''}</div>`).join('')}</div>`;
  }
  $('#lch2').innerHTML = (w && ($('#ich2').value.match(/^\d/) || !n) ? `<button class="btn s w" style="margin-top:12px" data-a="ecrit">Ajouter « ${esc($('#ich2').value.trim())} »</button>` : '') + h;
}
function ecrit() { const L = $('#ich2').value.split(/,\s+|,(?=\D)|;/).filter(x => x.trim()).map(lireStock).filter(Boolean); if (!L.length) return; for (const o of L) { if (o.q == null && !CAT[o.k]?.f.includes('P')) o.q = paquet(o.k, o.un); mettre(o); } ajout = true; $('#ich2').value = ''; save(); grille(); toast(`${L.map(o => o.n).join(', ')} : ajouté`); }

/* ---------- Courses ---------- */
const achat = (k, un, q) => { const p = PAQ[k]; if (p?.p) return Math.ceil(q / p.q - .02) * p.q; return un === 'g' || un === 'ml' ? Math.ceil(q / 10 - .001) * 10 : Math.ceil(q - .02); };
function besoins(hz = S.set.hz) {
  const m = {}, P = S.set.pers, st = stock(), add = (i, q, de) => { const key = ck(i.k) + '|' + i.u; const o = m[key] ||= { key, k: i.k, n: i.n, r: i.r, un: i.u, w: i.w, pl: i.f.includes('P') && !['lardon'].includes(i.k), q: 0, de: new Set() }; o.q += q; o.de.add(de); };
  const F = prochains(), et = simule(F, st), vus = new Set(), reste = quantites(st);
  for (const s of F) {
    if (!s.r || !REC(s.r)) continue; const loin = jours(today(), s.j) >= hz, r = REC(s.r), n = P * groupe(s.g).filter(x => !x.f).length;
    if (S.set.fruits && !loin && S.set.mode !== 'frigo') add(CAT.fruits, P, 'Un fruit par repas');
    if (vus.has(s.g) || loin) continue; vus.add(s.g); const e = et.get(s.g); if (!e) continue;
    for (const i of [...e.manque, ...(S.set.mode === 'frigo' ? [] : e.plus)]) add(i, i.q * n, r.n);
    for (const x of r.ing) { const i = ingOf(x); if (i.f.includes('P') && !st[ck(i.k)]) add(i, i.q * n, r.n); }
  }
  const L = Object.values(m).filter(o => { if (o.k !== 'fruits') return true; const s = st.fruits; if (!s) return true; if (s.flou) return false; o.q -= s.q.p || 0; return o.q > .1; });
  for (const b of Object.values(S.bas)) if (!b.del) { const s = st[ck(b.k)], pq = paquet(b.k, b.un); if (s && (s.flou || (s.q[b.un] || 0) > pq * .2)) continue; const o = L.find(o => ck(o.k) === ck(b.k)); if (o) { o.q = Math.max(o.q, pq); o.pl = false; } else L.push({ key: ck(b.k) + '|' + b.un, k: b.k, n: b.n, r: b.r, un: b.un, w: 0, pl: false, q: pq, de: new Set(['Toujours en avoir']) }); }
  for (const o of L) if (!o.pl) o.q = achat(o.k, o.un, o.q);
  return L;
}
const manuels = () => Object.entries(S.man).filter(([, x]) => !x.del).map(([id, x]) => ({ id, n: x.n, r: x.r, qt: x.q, k: connu(x.n)?.k, ok: !!x.ok }));
const tuile = (o, a, extra = '') => `<div class="tw"><button class="tu ${a === 'reposer' ? 'la' : ''}" data-a="${a}" ${extra}><span class="e" aria-hidden="true">${image(o.k, o.r)}</span><span class="nom">${esc(court(o.n))}</span><span class="q">${esc(o.t || '')}</span></button>${a === 'pris' && o.id ? `<button class="x" data-a="artdel" data-id="${o.id}" aria-label="Supprimer ${esc(o.n)}">×</button>` : ''}</div>`;
/* Magasins : chaque rayon va dans un magasin */
const OU0 = { fl: 0, po: 0 }, mags = () => S.set.mag || ['Grand Frais', 'Leclerc', ''], magOk = () => mags().map((n, i) => i).filter(i => mags()[i]), ou = r => { const o = (S.set.ou || OU0)[r] ?? 1; return mags()[o] ? o : magOk()[0] ?? 0; };
let magV = -1; try { magV = +(localStorage.getItem('mescourses.mag') ?? -1); } catch {}
function drawListe() {
  const B = besoins(), M = manuels(), noms = new Set(M.filter(x => !x.ok).map(x => ck(x.k))), A = [...B.filter(x => !x.pl && !noms.has(ck(x.k))).map(x => ({ ...x, t: qte(x.q, x.un, x.w && x.w < 400 ? x.w : 0, 1).replace('env. ', '≈ ') })), ...M.filter(x => !x.ok).map(x => ({ ...x, t: x.qt }))];
  const panier = [...frigo().filter(o => o.l === today()).map(o => ({ ...o, sid: o.id, id: 0, t: o.q == null ? '' : qte(o.q, o.un, 0) })), ...M.filter(x => x.ok && !Object.values(S.fri).some(f => f.c === x.id && !f.del)).map(x => ({ ...x, mid: x.id, id: 0, t: x.qt }))], tot = A.length + panier.length;
  $('#reste').textContent = A.length ? `${A.length} à prendre` : panier.length ? 'Tout est pris' : '';
  $('#barre').parentElement.hidden = !panier.length; $('#barre').style.width = tot ? 100 * panier.length / tot + '%' : 0;
  $('#hz').innerHTML = [[3, 'Pour 3 jours'], [7, 'Pour la semaine']].map(([n, t]) => `<button data-a="hz" data-n="${n}" aria-pressed="${S.set.hz === n}">${t}</button>`).join('');
  let h = '';
  if (!A.length) h += `<div class="note" style="margin-top:20px"><p>${panier.length ? 'Les courses sont faites. Tout est déjà dans ton frigo.' : "Rien à acheter : tu as ce qu'il faut pour tes repas."}</p></div>`;
  const MG = magOk().filter(i => A.some(x => ou(x.r) === i)); if (magV >= 0 && !magOk().includes(magV)) magV = -1;
  if (A.length && magOk().length > 1) h += `<div class="chips mags">${[-1, ...magOk()].map(i => `<button class="chip" data-a="mag" data-i="${i}" aria-pressed="${magV === i}">${i < 0 ? 'Tout' : esc(mags()[i])} ${i < 0 ? A.length : A.filter(x => ou(x.r) === i).length}</button>`).join('')}</div>`;
  if (A.length && magV >= 0 && !MG.includes(magV)) h += `<p class="mut" style="margin-top:20px">Plus rien à prendre chez ${esc(mags()[magV])}.</p>`;
  for (const m of MG) { if (magV >= 0 && m !== magV) continue; if (magV < 0 && magOk().length > 1) h += `<h2 class="mag">${esc(mags()[m])}</h2>`;
  for (const r of S.set.ray.filter(r => ou(r) === m)) { const L = A.filter(x => x.r === r).sort((a, b) => a.n.localeCompare(b.n, 'fr')); if (L.length) h += `<div class="ray" style="--rc:${RAY[r][1]}"><h2>${RAY[r][0]}<span>${L.length}</span></h2><div class="gr">${L.map(o => tuile(o, 'pris', o.id ? `data-id="${o.id}"` : `data-k="${esc(o.key)}"`)).join('')}</div></div>`; } }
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
  const w = norm(q); return [...all(), ...Object.keys(S.fav).filter(i => i.startsWith('c~') && S.fav[i].v === 1).map(REC).filter(Boolean)].filter(r => (!y || (y === 'fav' ? S.fav[r.id]?.v === 1 : r.y === y || (y === 'pg' && r.y === 'pm'))) && (!w || (norm(r.n) + ' ' + r.ing.map(i => norm(ingOf(i).n)).join(' ')).includes(w))).sort((a, b) => a.n.localeCompare(b.n, 'fr'));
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
  const r = REC(id); if (!r) return; const s = i != null ? S.plan.sl[i] : null, g = s ? groupe(s.g).filter(x => !x.f) : [1], P = S.set.pers, n = P * Math.max(1, g.length), fv = S.fav[id]?.v || 0, st = stock(), dd = s && !s.f ? simule(prochains()).get(s.g) || dispo(r, st, n) : dispo(r, st, n), tient = new Set(dd.ai.map(i => i.k)), loin = s && !s.f && jours(today(), s.j) > 2 && base(r).filter(o => (o.r === 'po' || o.r === 'bo') && !frigo().some(f => ck(f.k) === ck(o.k) && f.z));
  sheet(`<div class="gros" aria-hidden="true">${minis(base(r))}</div><h2>${esc(r.n)}</h2><p class="mut" style="margin:6px 0 14px">${TYPES[r.y][0]}, ${duree(r.t)}. Quantités pour ${P} personne${P > 1 ? 's' : ''}${g.length > 1 ? ` et ${g.length} repas` : ''}.</p>
  ${s && !s.f ? `<div class="row"><button class="btn" data-a="fait" data-i="${i}">Je l'ai cuisiné</button><button class="btn s" data-a="changer" data-i="${i}">Choisir un autre plat</button><button class="btn t" data-a="retirer" data-i="${i}">Je ne mange pas là</button></div>` : !s ? `<button class="btn" data-a="cesoir" data-r="${esc(id)}">Le prévoir au prochain repas</button>` : ''}
  ${loin?.length ? `<p class="note" style="margin-top:16px">${loin.some(o => o.r === 'po') ? "Le poisson frais se garde un à deux jours. Pour ce repas, prends-le surgelé ou congèle-le dès l'achat." : "Vérifie que la date limite de la viande va jusqu'à ce repas, ou congèle-la dès l'achat."}</p>` : ''}
  <h3>Ingrédients</h3><ul class="ing">${r.ing.map(x => { const o = ingOf(x), b = dd.subs.get(o.k), c = b && CAT[b.sub], P_ = o.f.includes('P'); return `<li><span>${image(c ? c.k : o.k, o.r)} ${esc(c ? c.n : o.n)}${c ? `<small>remplace : ${esc(court(o.n).toLowerCase())}</small>` : ''}${P_ ? '' : tient.has(o.k) ? '<small class="ok">chez toi</small>' : facultatif(o) ? '<small>facultatif</small>' : '<small class="ach">à acheter</small>'}</span><span class="mut">${esc(c ? (b.q ? qk(c.k, b.q, c.u) : '') : qk(o.k, o.q * n, o.u, o.w))}</span></li>`; }).join('')}</ul>
  <h3>Préparation</h3><ol>${r.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
  ${origine(r)}
  ${g.length > 1 ? '<p class="mut sm" style="margin-top:12px">Mets la part restante au frigo dès qu\'elle a refroidi et réchauffe-la bien.</p>' : ''}
  <div class="row" style="margin-top:22px"><button class="btn s" data-a="fav" data-r="${esc(id)}" data-v="${fv === 1 ? 0 : 1}" data-i="${i ?? ''}">${fv === 1 ? 'Retirer des favoris' : 'Mettre en favori'}</button><button class="btn t" data-a="fav" data-r="${esc(id)}" data-v="${fv === -1 ? 0 : -1}" data-i="${i ?? ''}">${fv === -1 ? 'Proposer à nouveau' : 'Ne plus proposer'}</button>${S.rec[id] ? `<button class="btn t" data-a="modrec" data-r="${esc(id)}">Modifier</button>` : ''}</div>`);
}
function alternatives(i, nb = 4) {
  const sl = S.plan.sl, s = sl[i], cur = s.r && REC(s.r), g = s.r ? groupe(s.g).filter(x => !x.f).length : 1, F = sl.filter(futur), pris = new Set(F.map(x => x.r)), autres = F.filter(x => !(s.r && x.g === s.g)), b = bilan(autres), cib = F.length >= 5 ? 2 : 1, st = stock(), fr = S.set.mode === 'frigo';
  return [...all(), ...plats(st)].filter(r => permis(r) && !pris.has(r.id) && !refus.has(r.id) && (g < 2 || r.g) && (!r.s || r.s === saison || fr)).map(r => { const q = quantites(st); for (const x of autres) if (x.j <= s.j && REC(x.r) && !x.f) for (const o of base(REC(x.r))) { const f = trouve(q, o, o.q * S.set.pers); if (f) prend(q, f); } const d = dispo(r, st, S.set.pers * g, q), poi = r.y === 'pg' || r.y === 'pm', k = fr ? .4 : 1; return [(r.y === cur?.y ? 1 : 0) + k * ((poi && b.poisson < cib ? 4 : 0) + (r.y === 'pg' && !b.gras ? 3 : 0) + (r.y === 'ls' && b.ls < cib ? 4 : 0)) - (r.y === 'vr' && b.nv >= 2 ? 6 : 0) + (S.fav[r.id]?.v === 1 ? 1.5 : 0) + Math.random() * 3 - (r.t > S.set.vite && ![0, 6].includes(day(s.j).getDay()) ? 3 : 0) + d.part * (fr ? 6 : 5) - d.manque.length * (fr ? 6 : .3) + d.soon * 1.5 + (r.compo ? (fr ? 0 : -2.5) + r.p : 1), r]; }).sort((a, b) => b[0] - a[0]).slice(0, nb).map(x => x[1]);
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
const placer = (sl, i, id, k = 0) => { const s = sl[i], g = s.r ? s.g : (s.g = 'g' + uid()); s.r = s.r || id; s.vide = 0; sl.forEach(x => { if (x.g === g && x.r && !x.f) { x.r = id; x.v = 1; x.k = k; } }); };
function poser(id) { const i = cible; majPlan(sl => placer(sl, i, id, 1)); fermer(); toast('Repas et courses mis à jour'); }
function reglages() {
  const s = S.set, J = [1, 2, 3, 4, 5, 6, 0], sw = (k, t, d) => `<button class="sw" role="switch" aria-checked="${!!s[k]}" data-a="sw" data-k="${k}"><span>${t}<br><span class="mut sm">${d}</span></span><i></i></button>`;
  const y = D.open && $('#rgl') ? D.scrollTop : 0;
  sheet(`<div id="rgl"><h2>Réglages</h2><h3>Nombre de personnes</h3><div class="step"><button data-a="pers" data-n="-1" aria-label="Une personne de moins">−</button><b class="f" style="font-size:24px">${s.pers}</b><button data-a="pers" data-n="1" aria-label="Une personne de plus">+</button></div>
  <h3>Repas à prévoir</h3><div class="grid7"><span></span>${J.map(j => `<span>${JOURS[j].slice(0, 2)}</span>`).join('')}${['midi', 'soir'].map(m => `<span>${m === 'midi' ? 'Midi' : 'Soir'}</span>` + J.map(j => `<button data-a="cren" data-m="${m}" data-j="${j}" aria-pressed="${!!s[m][j]}" aria-label="${JOURS[j]} ${m}">${s[m][j] ? '✓' : ''}</button>`).join('')).join('')}</div>
  <div style="margin-top:14px">${sw('dbl', 'Cuisiner une fois pour deux repas', 'Le reste est servi le lendemain ou le surlendemain.')}${sw('fruits', 'Ajouter des fruits à la liste', 'Un fruit par personne et par repas prévu.')}</div>
  <h3>Temps de cuisine en semaine</h3><div class="chips">${[20, 30, 45, 999].map(t => `<button class="chip" data-a="vite" data-n="${t}" aria-pressed="${s.vite === t}">${t === 999 ? 'Peu importe' : t + ' min au plus'}</button>`).join('')}</div>
  <h3>Je ne mange pas</h3><div class="chips">${Object.entries(EXCL).map(([k, n]) => `<button class="chip" data-a="ex" data-k="${k}" aria-pressed="${s.ex.includes(k)}">${n}</button>`).join('')}</div>
  <label class="fld"><span>Autres ingrédients à éviter</span><input type="text" id="inon" value="${esc(s.non)}" placeholder="Brocoli, coriandre"></label><p class="mut sm" style="margin-top:6px">En cas d'allergie, vérifie toujours les étiquettes : l'app ne connaît pas la composition des produits.</p>
  <p class="mut sm" style="margin-top:12px">Tes repas déjà prévus ne changent pas, sauf ceux que tu ne manges plus. Pour tout refaire, touche « Nouvelles idées » dans Repas.</p>
  <h3>Mes magasins</h3><p class="mut sm">Laisse un nom vide si tu n'en as pas besoin.</p>${[0, 1, 2].map(i => `<input type="text" class="imag" data-i="${i}" value="${esc(mags()[i] || '')}" placeholder="Magasin ${i + 1}" aria-label="Nom du magasin ${i + 1}" maxlength="24">`).join('')}
  <h3>Rayons</h3><p class="mut sm">Touche le nom du magasin pour en changer. Les flèches règlent l'ordre de la liste.</p>${s.ray.map((r, i) => `<div class="sw"><span>${RAY[r][0]}<br><button class="oum" data-a="oum" data-r="${r}" aria-label="${RAY[r][0]} : ${esc(mags()[ou(r)] || '')}, changer de magasin">${esc(mags()[ou(r)] || '')}</button></span><span class="step"><button data-a="ray" data-i="${i}" data-n="-1" ${i ? '' : 'disabled style="opacity:.3"'} aria-label="Monter ${RAY[r][0]}">↑</button><button data-a="ray" data-i="${i}" data-n="1" ${i < s.ray.length - 1 ? '' : 'disabled style="opacity:.3"'} aria-label="Descendre ${RAY[r][0]}">↓</button></span></div>`).join('')}
  ${Object.values(S.bas).some(b => !b.del) ? `<h3>Toujours en avoir</h3><div class="chips">${Object.values(S.bas).filter(b => !b.del).map(b => `<button class="chip" data-a="plusbas" data-k="${esc(b.k)}">${image(b.k, b.r)} ${esc(court(b.n))} ×</button>`).join('')}</div>` : ''}<h3>Compte</h3>${CLOUD ? sess ? '<button class="btn s" data-a="sortir">Se déconnecter</button>' : '<button class="btn s" data-a="entrer">Se connecter pour synchroniser</button>' : '<p class="mut">Synchronisation non configurée.</p>'}</div>`);
  D.scrollTop = y; document.querySelectorAll('.imag').forEach(el => el.onchange = () => { const m = [0, 1, 2].map(i => mags()[i] || ''); m[+el.dataset.i] = el.value.trim(); setS({ mag: m.some(Boolean) ? m : ['Leclerc', '', ''] }); }); $('#inon').onchange = e => { S.set = touch({ ...S.set, non: e.target.value }); planifier('jours'); save(); };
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
  mode: e => {
    const m = e.dataset.m, de = S.set.mode; if (de === m) return;
    avec(m === 'frigo' ? 'Repas avec ce que tu as' : 'Repas courses comprises', () => {
      const alts = { ...S.plan.alts, [de]: S.plan.sl.filter(futur) }, garde = alts[m]?.filter(s => s.j >= today()) || []; delete alts[m];
      S.set = touch({ ...S.set, mode: m }); refus = new Set(); const sl = S.plan.sl.filter(s => !futur(s)), pris = new Set(sl.map(s => s.j + s.m));
      if (garde.length) { S.plan = touch({ ...S.plan, alts, sl: [...sl, ...garde.filter(s => !pris.has(s.j + s.m)).map(s => ({ ...s, f: 0 }))].sort((x, y) => (x.j + x.m).localeCompare(y.j + y.m)) }); planifier('jours'); }
      else { S.plan = touch({ ...S.plan, alts }); planifier('tout', true); }
    });
  },
  nouvelles: () => avec('Nouvelles idées de repas', () => { refus = new Set(); S.plan = { ...S.plan, maj: 0 }; planifier('tout', true); }),
  adapter: () => avec('Repas adaptés à ton frigo', () => { S.plan = { ...S.plan, maj: 0 }; planifier(true); }),
  garder: () => { S.plan = touch({ ...S.plan, maj: 0 }); save(); },
  epingle: e => { const i = +e.dataset.i; majPlan(sl => { const g = sl[i].g, k = sl[i].k ? 0 : 1; sl.forEach(x => { if (x.g === g && x.r) x.k = k; }); }); toast(S.plan.sl[i].k ? 'Repas gardé : il ne changera pas' : 'Ce repas pourra être remplacé'); },
  autresidees: () => { put('mescourses.graine', String(+(get('mescourses.graine') || 0) + 1)); nIdees = 8; idees(); },
  autre: e => { const i = +e.dataset.i, s = S.plan.sl[i]; refus.add(s.r); let [r] = alternatives(i, 1); if (!r) { refus = new Set([s.r]); [r] = alternatives(i, 1); } if (!r) return toast('Aucune autre idée avec tes réglages'); majPlan(sl => placer(sl, i, r.id)); },
  vu: e => majPlan(sl => { sl[+e.dataset.i].vu = 1; }),
  pasmange: e => { const i = +e.dataset.i; avec('Ingrédients remis dans le frigo', () => { const sl = S.plan.sl.map(s => ({ ...s })), s = sl[i]; for (const c of s.c || []) mettre({ ...c }); sl.forEach(x => { if (x.g === s.g && x.j >= today()) x.f = 0; }); s.r = null; s.vide = 1; S.plan = touch({ ...S.plan, sl }); }); },
  repas: e => fiche(S.plan.sl[+e.dataset.i].r, +e.dataset.i), remplir: e => changer(+e.dataset.i), changer: e => changer(+e.dataset.i), poser: e => poser(e.dataset.r), voir: e => fiche(e.dataset.r),
  cesoir: e => { const i = S.plan.sl.findIndex(futur); if (i < 0) return toast('Aucun repas prévu dans les réglages'); cible = i; poser(e.dataset.r); tab = 'repas'; draw(); scrollTo(0, 0); },
  retirer: e => { const i = +e.dataset.i; fermer(); avec('Repas retiré', () => { const sl = S.plan.sl.map(s => ({ ...s })); sl[i].r = null; sl[i].vide = 1; S.plan = touch({ ...S.plan, sl }); }); },
  fait: e => { const i = +e.dataset.i; fermer(); avec('Bon appétit ! Ingrédients retirés du frigo', () => { const sl = S.plan.sl.map(s => ({ ...s })), s = sl[i], g = sl.filter(x => x.g === s.g && x.r && !x.f); s.c = consomme(REC(s.r), g.length * S.set.pers); g.forEach(x => x.f = 1); S.plan = touch({ ...S.plan, sl }); }); },
  fav: e => { const v = +e.dataset.v; S.fav[e.dataset.r] = touch({ v, u: S.fav[e.dataset.r]?.u }); if (v === -1) planifier('jours'); save(); if (v === -1) { fermer(); toast('Ce plat ne sera plus proposé'); } else fiche(e.dataset.r, e.dataset.i === '' ? undefined : +e.dataset.i); },
  filtre: e => { filt = e.dataset.f; drawRec(); }, nouvelle: () => editeur(), modrec: e => editeur(e.dataset.r),
  delrec: e => { const id = e.dataset.r; fermer(); avec('Recette supprimée', () => { S.rec[id].del = 1; touch(S.rec[id]); planifier('jours'); }); },
  idees: () => { nIdees = 8; idees(null); }, avecca: e => { nIdees = 8; idees(e.dataset.k); }, plusidees: () => { nIdees += 12; const y = D.scrollTop; idees(); D.scrollTop = y; },
  choisir, ecrit, stock: e => ficheStock(e.dataset.id),
  prendre: e => { const c = CAT[e.dataset.k]; mettre({ n: c.n, k: c.k, un: c.u, q: paquet(c.k, c.u), r: c.r }); ajout = true; save(); const y = D.scrollTop; grille(); D.scrollTop = y; },
  enlever: e => { const g = groupes().find(g => g.k === e.dataset.k); if (!g) return; fixeQ(g, g.flou ? 0 : Math.max(0, g.q - paquet(g.k, g.un))); ajout = true; save(); const y = D.scrollTop; grille(); D.scrollTop = y; },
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
  pers: e => setS({ pers: Math.min(10, Math.max(1, S.set.pers + +e.dataset.n)) }), sw: e => setS({ [e.dataset.k]: S.set[e.dataset.k] ? 0 : 1 }), vite: e => setS({ vite: +e.dataset.n }),
  cren: e => { const a = [...S.set[e.dataset.m]]; a[+e.dataset.j] ^= 1; setS({ [e.dataset.m]: a }, 'jours'); },
  ex: e => { const k = e.dataset.k; setS({ ex: S.set.ex.includes(k) ? S.set.ex.replace(k, '') : S.set.ex + k }, 'jours'); },
  mag: e => { magV = +e.dataset.i; try { localStorage.setItem('mescourses.mag', magV); } catch {} drawListe(); },
  oum: e => { const M = magOk(), r = e.dataset.r; setS({ ou: { ...(S.set.ou || OU0), [r]: M[(M.indexOf(ou(r)) + 1) % M.length] } }); },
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
window.__t = { S: () => S, bilan, besoins, all, REC, merge, lireIng, lireStock, frigo, groupes, dispo, planifier, stock, consomme, CAT, IMG, trouve, plats, compose, simule, prochains };
})();
