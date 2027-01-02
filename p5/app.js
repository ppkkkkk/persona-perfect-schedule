'use strict';
const $ = id => document.getElementById(id);
const { days, ach, req, boss, conf, twins, comp, palace, books, games, drinks, tools, demons, mood, puz, leave, cross, gain, decor, wash, mini, gear, movies, dvds, trades, jazz, jazzn, crane, stops, maps, areas } = DATA;
const G = typeof GAME === 'undefined' ? {} : GAME, KEEP = G.keep || 'p5', ARCANA = FUSION.arcana;
const byKey = Object.fromEntries(days.map(d => [d.k, d]));
const MONTHS = G.months || [['04', 'April'], ['05', 'May'], ['06', 'June'], ['07', 'July'], ['08', 'August'], ['09', 'September'], ['10', 'October'], ['11', 'November'], ['12', 'December'], ['03', 'March']];
const SHORT = Object.fromEntries(MONTHS.map(([m, n]) => [m, n.slice(0, 3)]));
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const VIEWS = ['calendar', 'confidants', 'requests', 'bosses', 'shadows', 'compendium', 'trophies', 'answers', 'town', 'rules', 'save'];
const GROUPS = G.groups || [['miss', 'Missable'], ['story', 'Story'], ['conf', 'Confidants'], ['velvet', 'Velvet Room'], ['battle', 'Battle'], ['town', 'Around Town'], ['plus', 'New Game+']];
const GRADE = { P: 'Platinum', G: 'Gold', S: 'Silver', B: 'Bronze' };
const RANKS = {
  Knowledge: ['Oblivious', 'Learned', 'Scholarly', 'Encyclopedic', 'Erudite'],
  Guts: ['Milquetoast', 'Bold', 'Staunch', 'Dauntless', 'Lionhearted'],
  Proficiency: ['Bumbling', 'Decent', 'Skilled', 'Masterful', 'Transcendent'],
  Kindness: ['Inoffensive', 'Considerate', 'Empathetic', 'Selfless', 'Angelic'],
  Charm: ['Existent', 'Head-turning', 'Suave', 'Charismatic', 'Debonair']
};
const STATS = Object.keys(RANKS);
const OFF = { '0429': 'Showa Day', '0503': 'Constitution Day', '0504': 'Greenery Day', '0505': 'Children’s Day', '0718': 'Marine Day', '0919': 'Respect for the Aged Day', '0922': 'Autumnal Equinox', '1010': 'Health and Sports Day', '1103': 'Culture Day', '1123': 'Labor Thanksgiving Day', '1223': 'The Emperor’s Birthday', ...G.off };
const WEATHER = { rain: 'Rain', storm: 'Heavy Rain', snow: 'Snow', pollen: 'Pollen Warning', flu: 'Flu Season', hot: 'Heat Wave' };

const dateOf = k => new Date(+k.slice(0, 2) < 4 ? 2017 : 2016, +k.slice(0, 2) - 1, +k.slice(2));
const gap = (a, b) => Math.round((dateOf(b) - dateOf(a)) / 864e5);
const nice = k => `${SHORT[k.slice(0, 2)]} ${+k.slice(2)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 26);
const free = k => dateOf(k).getDay() === 0 || OFF[k] || (G.breaks || [['0409', '0410'], ['0609', '0610'], ['0721', '0831'], ['0907', '0912'], ['1025', '1026'], ['1119', '1123'], ['1224', '1224'], ['0319', '0319']]).some(([a, b]) => k >= a && k <= b);

/* Extra icons on the same 24 by 24 grid as the shared set. */
Object.assign(GLYPHS, (() => {
  const L = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>`, F = d => `<path d="${d}" fill="currentColor" fill-rule="evenodd"/>`;
  return {
    Gun: F('M2 6H21V11H13.5L12.5 14H9L7 21H2.5L5 13 2 11Z'),
    Psy: L('M12 12C12 9 16 9 16 12.5 16 17 8 17 8 11.5 8 5 19 5 19.5 13'),
    Nuclear: F('M12 9.6A2.4 2.4 0 1 0 12 14.4 2.4 2.4 0 0 0 12 9.6ZM8.4 10 3 6.9A10.5 10.5 0 0 1 12 1.8V8A4 4 0 0 0 8.4 10ZM15.6 10A4 4 0 0 0 12 8V1.8A10.5 10.5 0 0 1 21 6.9ZM12 16A4 4 0 0 0 15.5 14L20.9 17.1A10.5 10.5 0 0 1 3.1 17.1L8.5 14A4 4 0 0 0 12 16Z'),
    Bless: GLYPHS.Light, Curse: GLYPHS.Dark,
    mask: F('M1 7 9 8 12 10.5 15 8 23 7 21 14.5 15.5 17 12 14 8.5 17 3 14.5ZM5 10.6 8 13.8 10 11.8ZM19 10.6 14 11.8 16 13.8Z'),
    rail: L('M8 3 4 21M16 3 20 21M7 8H17M6 13H18M5 18H19'),
    cup: L('M4 8H16V16L14 19H6L4 16ZM16 10H20V14L16 15M8 5V3M12 5V3'),
    can: L('M7 4H17V20H7ZM7 8H17M7 16H17'),
    pad: F('M6 7H18L22 18 19 19 15.5 15H8.5L5 19 2 18ZM8 9V10.5H6.5V12.5H8V14H10V12.5H11.5V10.5H10V9ZM16 10V13H18V10Z'),
    wrench: F('M20 6.5 16.8 9.7 14.3 7.2 17.5 4A6 6 0 0 0 10 11.5L2.5 19 5 21.5 12.5 14A6 6 0 0 0 20 6.5Z'),
    leaf: F('M3 21C3 11 8 3 21 3 21 14 15 19 7.5 18L5 21ZM7 15.5 15 9 8.5 17Z'),
    bag: L('M4 8H20L18.5 21H5.5ZM8.5 8V6L10 3H14L15.5 6V8'),
    gem: F('M6 3H18L23 9 12 22 1 9ZM6.5 9 12 17 17.5 9Z'),
    steam: L('M3 15H21L19 21H5ZM7 11C5.5 9 8.5 7 7 4M12 11C10.5 9 13.5 7 12 4M17 11C15.5 9 18.5 7 17 4'),
    yen: L('M5 3 12 12 19 3M12 12V21M6 13H18M6 17H18'),
    ears: L('M4 15V11A8 8 0 0 1 20 11V15M4 14H7V20H4ZM17 14H20V20H17Z'),
    skull: GLYPHS.Dark,
    bang: F('M9 2H15L13.6 15H10.4ZM10 17.5H14V21.5H10Z'),
    pin: F('M12 1.5 20 9.5 12 22.5 4 9.5ZM12 6.5 9 9.5 12 12.5 15 9.5Z'),
    chair: L('M7 3V14H17V3M7 14V21M17 14V21M7 7H17M4 12H7M17 12H20'),
    spike: F('M12 1 14 8 21 4 17 10.5 23 13 16 14.5 18 21 12.5 16 8 23 8.5 15.5 1 15 7 11 3 5 9.5 8.5Z'),
    storm: L('M4 4 8 9M11 3 15 8M18 4 21 8') + F('M13 9 7 16H11L9 22 17 13.5H13L15 9Z'),
    pollen: GLYPHS.Star, hot: GLYPHS.Fire, flu: L('M8 3H16V7H8ZM9.5 7V13L7 21H17L14.5 13V7'),
    calendar: L('M3 6H21V21H3ZM3 11H21M8 3V7M16 3V7'),
    disk: L('M4 4H17L20 7V20H4ZM8 4V9H15V4M8 20V14H16V20'),
    note: F('M9 3 20 1V15A3.6 3 0 1 1 17.5 12.2V6L11.5 7.2V18A3.6 3 0 1 1 9 15.2Z')
  };
})());
const ICON = { story: 'mask', buy: 'bag', class: 'school', exam: 'exam', book: 'book', star: 'Star', boss: 'spike', req: 'quest', palace: 'mask', mementos: 'rail', drink: 'can', tv: 'tv', talk: 'Expression', phone: 'phone', tip: 'bang', go: 'pin', game: 'pad', tool: 'wrench', food: 'food', plant: 'leaf', job: 'job', free: 'clear', velvet: 'chair', gem: 'gem', card: 'bang', bath: 'steam', yen: 'yen', cup: 'cup', fish: 'fish', ears: 'ears', film: 'movie', reaper: 'skull', key: 'Hierophant' };

/* Cut-out lettering: every letter gets its own face, size and tilt, always the same for the same word. */
function cut(text, cls = '') {
  let boxed = 0;
  const FACES = cls === 'plain' ? 'abdab' : 'abcda', most = cls === 'plain' ? 3 : 4;
  let h = [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const roll = n => { h = (h * 1103515245 + 12345) >>> 0; return (h >>> 12) % n; };
  let last = '';
  const word = w => `<span>${[...w].map((c, i) => {
    let f = FACES[roll(5)];
    if (f === last) f = FACES[(FACES.indexOf(f) + 1) % most];
    last = f;
    const plain = cls === 'plain', up = i === 0 || roll(5) < 3 && !plain, box = i && roll(plain ? 9 : 6) === 0 && (!plain || !boxed++) ? ' x' : '';
    return `<i class="${f}${box}" style="--r:${plain ? roll(7) - 3 : roll(13) - 6}deg;--z:${(plain ? i === 0 ? 112 : 97 + roll(9) : i === 0 ? 118 : 86 + roll(26)) / 100}">${up ? c.toUpperCase() : c.toLowerCase()}</i>`;
  }).join('')}</span>`;
  return `<span class="cut ${cls}" aria-hidden="true">${esc(text).split(' ').map(word).join(' ')}</span><span class="sr">${esc(text)}</span>`;
}

const EMPTY = { day: {}, step: {}, req: {}, boss: {}, per: {}, ra: {}, love: {}, item: {} };
let S = structuredClone(EMPTY);
const clean = o => {
  const s = structuredClone(EMPTY);
  for (const g in s) for (const k in (o && typeof o[g] === 'object' && o[g]) || {}) if (o[g][k]) s[g][k] = 1;
  return s;
};
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
try { S = clean(JSON.parse(read(KEEP + '-schedule'))); } catch (e) {}
const save = () => write(KEEP + '-schedule', JSON.stringify(S));
const set = (g, key, on) => { if (on) S[g][key] = 1; else delete S[g][key]; save(); };

const firstOpen = () => days[Math.min(days.length - 1, days.findLastIndex(d => S.day[d.k]) + 1)].k;
let cur = firstOpen(), month = cur.slice(0, 2), view = 'calendar', filter = 'all', spoil = read(KEEP + '-spoilers') === '1';
let group = 'miss', raFilter = 'all', withRa = read(KEEP + '-trophies') !== '0', blind = read(KEEP + '-blind') === '1';
const near = k => !blind || !k || dateOf(k) <= dateOf(firstOpen());
const ended = () => !blind || firstOpen() === days.at(-1).k;
const hushed = x => blind && !S.ra[x.id] && !(x.k ? near(x.k) : x.g === 'battle' || ended());
const raOf = k => withRa ? ach.filter(x => x.k === k) : [];
const achBy = Object.fromEntries(ach.map(x => [x.id, x]));
const icon = x => { const i = ach.indexOf(x); return `<span class="tro g${x.gr} ${S.ra[x.id] ? 'on' : ''}" style="--x:${i % 7};--y:${Math.floor(i / 7)}"></span>`; };
const shown = new Set();
const newReq = d => d.st.filter(z => z.k === 'req' && z.q).map(z => req.find(r => r.t === z.q)).filter(Boolean);
const runOf = k => req.filter(r => r.d === k);

const nameOf = a => a === 'Strength' ? 'Twins' : conf[a].n;
const past = (a, b) => dateOf(a) > dateOf(b), rung = r => r > 10 ? '★' : r;
const PLAIN = { palace: 'Palace', mementos: 'Mementos', exam: 'Exam', job: 'Work', game: 'Game', tool: 'Tools', bath: 'Bath', cup: 'Coffee', food: 'Food', film: 'Movie', fish: 'Fishing', book: 'Read', star: 'Fortune', plant: 'Plant', free: 'Free', drink: 'Drink', go: 'Outing', velvet: 'Velvet', phone: 'Phone', buy: 'Shop', tv: 'TV', talk: 'Talk', reaper: 'Reaper', card: 'Card' };
const WEIGHT = ['mementos', 'palace', 'exam'], REST = ['job', 'game', 'bath', 'cup', 'food', 'film', 'fish', 'tool', 'book', 'go', 'free', 'drink', 'star', 'plant', 'buy', 'talk', 'phone', 'tv'];
function cell(d, s) {
  const st = d.st.filter(z => z.s === s), c = st.find(z => z.k === 'conf' && z.a !== 'Strength'), big = WEIGHT.map(k => st.find(z => z.k === k && !/^Exam results/.test(z.t))).find(Boolean);
  if (s === 'd' && boss.some(b => b.k === d.k)) return ['raid', d.k === (G.finale || '1224') ? 'Finale' : 'Boss', 'spike', ''];
  if (big) return [big.k === 'exam' ? 'exam' : 'raid', PLAIN[big.k], ICON[big.k], ''];
  if (c) return ['conf', nameOf(c.a), c.a, rung(c.r) || ''];
  const a = st.find(z => z.k === 'auto') || st.find(z => z.k === 'conf');
  if (a) return ['auto', nameOf(a.a), a.a, rung(a.r) || ''];
  const r = REST.map(k => st.findLast(z => z.k === k)).find(Boolean);
  return r ? ['rest', PLAIN[r.k], ICON[r.k], ''] : st.length ? ['tale', '', '', ''] : ['', '', '', ''];
}
const big = d => (d.st.find(z => z.s === 'd' && z.k === 'conf' && z.a !== 'Strength') || d.st.find(z => z.s === 'd' && z.k === 'auto') || d.st.find(z => z.s === 'd' && z.k === 'conf')).a;
function shade() {
  document.documentElement.classList.toggle('blind', blind);
  document.documentElement.classList.toggle('ended', ended());
}

function drawGrid() {
  shade();
  const list = days.filter(d => d.k.startsWith(month)), i = MONTHS.findIndex(m => m[0] === month);
  $('mname').innerHTML = cut(MONTHS[i][1]);
  $('mprev').disabled = !i; $('mnext').disabled = i === MONTHS.length - 1;
  $('months').innerHTML = MONTHS.map(([m, n]) => {
    const all = days.filter(d => d.k.startsWith(m)), done = all.filter(d => S.day[d.k]).length;
    return `<button data-m="${m}" aria-pressed="${m === month}" aria-label="${n}, ${done} of ${all.length} days done" style="--w:${done / all.length * 100}%">${SHORT[m]}</button>`;
  }).join('');
  const lead = dateOf(list[0].k).getDay();
  $('grid').style.setProperty('--rows', Math.ceil((lead + list.length) / 7));
  $('grid').innerHTML = '<span></span>'.repeat(lead) + list.map((d, n) => {
    const w = dateOf(d.k).getDay(), red = w === 0 || OFF[d.k], tone = red ? 'sun' : w === 6 ? 'sat' : '';
    if (!near(d.k)) return `<button class="day shut ${tone}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${WEEK[w]} ${nice(d.k)}, locked"><b class="n">${+d.k.slice(2)}</b>${LOCK}</button>`;
    const [kd, nd, id, rd] = cell(d, 'd'), [ke, ne, ie, re] = cell(d, 'e'), ra = raOf(d.k), hard = ra.some(x => x.g === 'miss'), q = newReq(d).length, due = palace.find(p => p.due === d.k);
    const label = `${WEEK[w]} ${nice(d.k)}, ${nd}${rd ? ' ' + rd : ''}${ne ? ', evening ' + ne + (re ? ' ' + re : '') : ''}${q ? ', new request' : ''}${due ? ', Palace deadline' : ''}${ra.length ? ', trophy' : ''}${S.day[d.k] ? ', done' : ''}`;
    return `<button class="day ${kd} ${tone} ${S.day[d.k] ? 'past' : ''}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${esc(label)}">
      <span class="top"><b class="n">${+d.k.slice(2)}</b><span class="mk">${q ? glyph('quest') : ''}${due ? glyph('bang', 'due') : ''}${ra.length ? `<i class="cupm ${hard ? 'hard' : ''} ${ra.every(x => S.ra[x.id]) ? 'got' : ''}"></i>` : ''}</span>${/conf|auto/.test(kd) ? head(big(d)) : id ? glyph(id, 'does') : ''}</span>
      ${nd ? `<span class="l ${nd.length > (rd === 10 ? 5 : rd ? 6 : 7) ? (nd.length > 7 ? 'lg xl' : 'lg') : ''}"><b>${nd}</b>${rd ? `<em>${rd}</em>` : ''}</span>` : ''}${ne ? `<span class="e ${ne.length > (re === 10 ? 5 : re ? 6 : 7) ? (ne.length > 7 ? 'lg xl' : 'lg') : ''}"><b>${ne}</b>${re ? `<em>${re}</em>` : ''}</span>` : ''}</button>`;
  }).join('');
}

const box = (g, key, inner, cls = '') => `<label class="step ${cls}"><input type="checkbox" data-g="${g}" data-key="${key}" ${S[g][key] ? 'checked' : ''}><span>${inner}</span></label>`;
const card = a => { const i = ARCANA.indexOf(a); return `<i class="tarot" style="--x:${i % 7};--y:${Math.floor(i / 7)}" aria-hidden="true"></i>`; };
const OWN = new Set(G.own), pic = f => `${G.art && !OWN.has(f) ? G.art : 'ui/'}${f}.webp`;
const WHO = { Fool: 'igor', Magician: 'morgana', Priestess: 'makoto', Empress: 'haru', Emperor: 'yusuke', Hierophant: 'sojiro', Lovers: 'ann', Chariot: 'ryuji', Justice: 'akechi', Hermit: 'futaba', Fortune: 'chihaya', Strength: 'twins', 'Hanged Man': 'iwai', Death: 'takemi', Temperance: 'kawakami', Devil: 'ohya', Tower: 'shinya', Star: 'hifumi', Moon: 'mishima', Sun: 'yoshida', Judgement: 'sae', ...G.who };
const WEAR = { ryuji: '1234', ann: '1234', yusuke: '1234', makoto: '1234', haru: '1234', hifumi: '1244', mishima: '1244', futaba: '3434', akechi: '1233', ...G.wear };
const MOOD = [1, 0, 4, 2, 1, 3, 0, 2, 4, 3, 1];
function bust(z, k) {
  const mine = G.bust && G.bust(z, k);
  if (mine) return mine;
  const w = WHO[z.a], warm = k >= '0601' && k < '1001', n = free(k) ? warm ? 2 : 3 : warm ? 0 : 1;
  if (z.a === 'Fool') return `b-igor-${z.r > 5 ? 1 : 0}`;
  return `b-${WEAR[w] ? w + WEAR[w][n] : z.a === 'Strength' ? 'caroline' : z.a === 'Temperance' && z.how ? 'kawakamiM' : w}-${MOOD[z.r % 11 || 0]}`;
}
const figure = (z, k) => { const f = bust(z, k); return `<span class="art ${f[0] === 'c' ? 'ink' : ''}"><img src="${pic(f)}" alt="" loading="lazy"></span>`; };
const head = a => { const i = ARCANA.indexOf(a); return `<i class="head2" style="--x:${i % 7};--y:${Math.floor(i / 7)}"></i>`; };
const stars = r => `<i class="stars" style="--n:${Math.min(r, 10)}" aria-hidden="true"></i>`;
const dating = a => !!S.love[a];
const notes = n => `<em aria-label="${n} ${n === 1 ? 'note' : 'notes'}">${glyph('note').repeat(n)}</em>`;
const gains = g => g ? Object.entries(g).map(([a, n]) => `${a} +${n}`).join(' and ') : '';
const GAIN = ['Knowledge', 'Charm', 'Proficiency', 'Guts', 'Kindness'];
const gainText = t => esc(t).replace(/(Knowledge|Charm|Proficiency|Guts|Kindness) \+\d+/g, (m, w) => `<span class="gain"><i class="sg" style="--i:${GAIN.indexOf(w)}"></i>${m}</span>`);
const HOW = { call: 'Call the payphone downstairs', phone: 'Answer the message on your phone' };
function choices(z) {
  const rows = (z.ans || []).map(x => {
    if (!x) return '<li class="any">Any answer</li>';
    if (x.rom) return `<li class="fork"><b>Friends or More?</b><div role="radiogroup" aria-label="Friends or more">${[[false, 'Stay Friends', conf[z.a].fr || 'Any other answer'], [true, 'Start Dating', x.rom]].map(([on, t, say]) => `<button role="radio" aria-checked="${dating(z.a) === on}" data-love="${z.a}" data-on="${on ? 1 : ''}"><i></i><span><small>${t}</small>${esc(say)}</span>${on ? glyph('Lovers') : ''}</button>`).join('')}</div></li>`;
    if (x.d && (x.d === 1) !== dating(z.a)) return '';
    return `<li${x.ph ? ' class="byphone"' : ''}>${x.ph ? glyph('phone') : ''}${esc(x.t)}${x.p ? notes(x.p) : ''}${x.w ? `<small>For ${x.w.join(' and ')}</small>` : ''}</li>`;
  });
  return rows.length ? `<ol class="say">${rows.join('')}</ol>` : '';
}
function linkHtml(d, z, i) {
  const c = conf[z.a], id = `${d.k}-${slug(z.a)}${z.r || 'x' + i}`;
  const top = `<div class="pose">${figure(z, d.k)}${card(z.a)}<div><p class="nm"><b>${esc(c.n)}</b></p><p class="ar">${z.a}${z.r ? stars(z.r) : ''}</p><p class="rk">${z.r > 10 ? '<b class="hang">Awakening</b>' : z.r ? `Rank<b>${z.r}</b>${z.r === 10 ? '<em>Max</em>' : ''}` : '<b class="hang">Hang Out</b>'}</p></div></div>`;
  if (z.k === 'auto') return `<div class="co self">${top}<div class="note"><p>Happens by itself.</p></div></div>`;
  const show = z.a === 'Strength' ? twins.find(t => t[0] === z.r) : null;
  const at = z.at === 'x' ? '' : show ? 'Any Velvet Room door' : z.how ? HOW[z.how] : z.movie ? 'Out together' : z.at ? (z.at === 'your room' ? 'Your room' : z.at) : c.at.split('. ')[0];
  const line = [z.r || z.no ? '' : 'No rank today, but it brings the next one closer', z.gift ? `Give the ${z.gift}` : '', gains(z.g)].filter(Boolean).join('. ');
  return `<div class="co"><label class="tick"><input type="checkbox" data-g="step" data-key="${id}" ${S.step[id] ? 'checked' : ''} aria-label="${esc(c.n)}${z.r ? ', rank ' + z.r : ''} done"></label>${top}
    <div class="note">${at || line ? `<p>${at ? esc(at) + '.' : ''}${line ? ` ${gainText(line)}.` : ''}</p>` : ''}${z.t ? `<p>${esc(z.t)}</p>` : ''}</div>${choices(z)}
    <div class="more">${show ? `<button class="mini" data-fuse="${esc(show[1])}">Fuse ${esc(show[1])}</button>` : ''}${z.r > 1 && z.r < 10 && !show && !['Moon', 'Sun', 'Strength'].includes(z.a) ? `<button class="mini" data-arcana="${z.a}">Bring ${/^E/.test(z.a) ? 'an' : 'a'} ${z.a} Persona</button>` : ''}</div></div>`;
}
function stepHtml(d, z, i) {
  if (z.k === 'conf' || z.k === 'auto') return linkHtml(d, z, i);
  const id = `${d.k}-${slug(z.t)}`;
  return box('step', id, `${glyph(ICON[z.k] || 'mask')}<span>${esc(z.t)}${z.n ? `<small>${gainText(z.n)}${/[.!”]$/.test(z.n) ? '' : '.'}</small>` : ''}</span>`, `k-${z.k}`);
}

const EL = x => `<span>${elementIcon(x)}${x}</span>`;
const hits = (name, list, cls) => list.length ? `<p class="hits ${cls}"><b>${name}</b>${list.map(EL).join('')}</p>` : '';
const bossKey = b => 'b' + (b.k || 'x') + slug(b.n);
const seen = b => spoil || !b.k || shown.has(bossKey(b)) || shown.has('d' + b.k);
const bossTag = b => `<p class="tag"><span>${esc(b.at)}</span>${b.lv ? `<span>Level ${b.lv}</span>` : ''}${b.hp ? `<span>${esc(b.hp)}</span>` : ''}</p>`;
const team = p => {
  const at = n => p.indexOf(n), l = ['Ryuji', 'Morgana', 'Ann', 'Yusuke', 'Makoto', 'Haru', 'Akechi', 'Kasumi'].filter(n => at(n) >= 0).sort((x, y) => at(x) - at(y));
  return `<div class="team"><b>Bring</b>${l.map((n, i) => `${i && / or /.test(p.slice(at(l[i - 1]), at(n))) ? '<i>or</i>' : ''}<span class="t-${n.toLowerCase()}"><img src="${G.faces && G.faces[n] || `${G.art || 'ui/'}h-${n.toLowerCase()}.svg`}" alt="" loading="lazy"><em>${n}</em></span>`).join('') || `<span class="any">${esc(p[0].toUpperCase() + p.slice(1))}</span>`}</div>`;
};
const bossInfo = b => `${hits('Weak To', b.w, 'weak')}${hits('Avoid', b.x, 'bad')}${team(b.p)}${b.u.length ? `<div class="use"><b>Equip</b><ul>${b.u.map(([n, why]) => `<li><button class="mini" data-fuse="${esc(n)}">${esc(n)}</button><span>${esc(why[0].toUpperCase() + why.slice(1))}.</span></li>`).join('')}</ul></div>` : ''}<ol class="plan">${b.t.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
const miniInfo = m => `${hits('Weak To', m.w, 'weak')}${hits('Avoid', m.x, 'bad')}${m.p ? team(m.p) : ''}<p>${esc(m.t)}</p>`;
const spoilSwitch = () => `<button class="switch" data-spoil role="switch" aria-checked="${spoil}"><i></i>Boss Spoilers</button>`;
const badge = x => `<div class="badge ${S.ra[x.id] ? 'got' : ''}">${icon(x)}<div><h4>${esc(x.n)}</h4><p><b>${esc(x.d)}</b></p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}${box('ra', x.id, 'Earned')}</div></div>`;

const TILES = { Knowledge: ['Kno', '-wle', 'dge'], Guts: ['-Gu', 'ts'], Proficiency: ['Pro', '-ficie', 'ncy'], Kindness: ['Kin', '-dness'], Charm: ['-Cha', 'rm'] };
const SPOT = { Knowledge: [50, 13], Guts: [84, 35.5], Proficiency: [74, 82], Kindness: [25, 82], Charm: [16, 35.5] };
const EMBLEM = { Knowledge: [226, -14, 104, 82], Guts: [330, 62, 82, 106], Proficiency: [268, 272, 116, 117], Kindness: [14, 270, 112, 117], Charm: [-6, 70, 128, 89] };
const emblem = (n, c) => { const [x, y, w, h] = EMBLEM[n]; return `<use href="${G.art || 'ui/'}stats.svg#${n.toLowerCase()}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`; };
function sign(s, was) {
  const C = [200, 196], at = (i, r) => { const t = (i * 72 - 88) * Math.PI / 180; return [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t)]; };
  const pts = l => l.map(p => p.map(n => n.toFixed(1)).join()).join(' ');
  const star = R => pts(STATS.flatMap((_, i) => [at(i, R), at(i + .5, R * .46)]));
  const step = [0, 38, 57, 76, 95, 114], deg = i => { const r = s[i * 2]; return step[r] + (r < 5 ? 19 * s[i * 2 + 1] / 100 : 0); };
  const tip = i => at(i, deg(i)), dip = i => at(i + .5, (deg(i) + deg((i + 1) % 5)) * .232);
  const facets = (k, a, b) => STATS.map((_, i) => { const z = p => p.map((n, j) => C[j] + (n - C[j]) * k), t = z(tip(i)); return `<polygon points="${pts([C, t, z(dip(i))])}" fill="${a}"/><polygon points="${pts([C, t, z(dip((i + 4) % 5))])}" fill="${b}"/>`; }).join('');
  return `<div class="sig" role="img" aria-label="${STATS.map((n, i) => `${n} rank ${s[i * 2]}, ${RANKS[n][s[i * 2] - 1]}`).join('. ')}">
    <svg viewBox="-6 -22 412 404" aria-hidden="true"><defs><clipPath id="body"><polygon points="${star(199)}"/></clipPath></defs>
      <polygon points="${star(216)}" fill="#8f000b" transform="rotate(14 200 196)"/>
      ${STATS.map(n => emblem(n, '#000')).join('')}
      <polygon points="${star(214)}" fill="#fff"/><polygon points="${star(205)}" fill="#000"/><g clip-path="url(#body)">${STATS.map(n => emblem(n, '#3a3a3a')).join('')}</g>
      ${[124, 105, 86, 67].map(r => `<polygon points="${star(r)}" fill="#4a4a4a"/><polygon points="${star(r - 4)}" fill="#000"/>`).join('')}
      <polygon points="${star(48)}" fill="#000"/>${facets(1, '#f7b21b', '#e08e0b')}${facets(.55, '#ffd52e', '#f7b21b')}
      ${step.slice(1).flatMap(r => STATS.map((_, i) => { const [x, y] = at(i, r - 4); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.6" fill="${r <= deg(i) ? '#7a4a00' : '#9a9a9a'}"/>`; })).join('')}</svg>
    ${STATS.map((n, i) => { const r = s[i * 2], up = was && r > was[i * 2]; return `<div class="sl ${up ? 'up' : ''}" style="left:${SPOT[n][0]}%;top:${SPOT[n][1]}%" aria-hidden="true"><p>${TILES[n].map(t => t[0] === '-' ? `<b class="k">${t.slice(1)}</b>` : `<b>${t}</b>`).join('')}<i class="${r === 5 ? 'mx' : ''}">${r === 5 ? 'MAX' : r}</i></p><span>${RANKS[n][r - 1]}</span></div>`; }).join('')}
  </div>`;
}

function drawHud() {
  const d = byKey[cur], w = dateOf(cur).getDay(), tone = w === 0 || OFF[cur] ? 'sun' : w === 6 ? 'sat' : '', x = d.x || ['', ''];
  const p = near(cur) && palace.find(p => !past(p.o, cur) && !past(cur, p.due)), left = p && gap(cur, p.due), then = p && (past(cur, p.win) ? 'The treasure is already yours.' : cur === p.win ? 'Today is the day.' : past(cur, p.card) ? `The treasure is next, on ${nice(p.win)}.` : cur === p.card ? 'Send the calling card today.' : `The calling card goes out on ${nice(p.card)}.`);
  $('date').innerHTML = `<p class="dt"><b class="m">${+cur.slice(0, 2)}</b><i></i><b class="d">${+cur.slice(2)}</b></p><p class="wd ${tone}">${cut(WEEK[w], 'plain')}</p><p class="sky">${glyph(x[0] || x[1] || 'clear')}<span>${x[0] || x[1] ? x[0] === x[1] || !x[1] ? WEATHER[x[0]] : x[0] ? `${WEATHER[x[0]]}, then ${WEATHER[x[1]].toLowerCase()}` : `${WEATHER[x[1]]} in the evening` : 'Clear'}${OFF[cur] ? `. ${OFF[cur]}` : ''}</span></p>`;
  $('until').hidden = !p;
  if (p) $('until').innerHTML = `<p class="u1"><span>Days until<br><b>${{ '0502': 'Expulsion', '0709': 'Reported to Police', '0203': 'the End' }[p.due] || 'the Deadline'}</b></span><em>${left}</em></p><p class="u2">${esc(p.t)}</p><p class="u3">${then}</p>`;
}

const slotName = (s, k) => s === 'e' ? 'Evening' : free(k) ? 'Daytime' : 'After School';
function drawPanel(focus) {
  const d = byKey[cur], i = days.indexOf(d), prev = days[i - 1];
  drawHud();
  $('pprev').disabled = !i; $('pnext').disabled = i === days.length - 1 || !near(days[i + 1].k);
  $('pdone').setAttribute('aria-pressed', !!S.day[cur]);
  $('pdone').textContent = S.day[cur] ? 'Day Done' : blind && cur === firstOpen() ? 'Open Next Day' : 'Finish This Day';
  $('pdone').hidden = !near(cur);
  if (!near(cur)) $('panel').innerHTML = `<div class="slab wait"><img src="${pic('think')}" alt="" width="182" height="290"><img src="${pic('time')}" alt="Take your time" width="295" height="62">${closedDay(nice(firstOpen()))}</div>`;
  else {
    const foes = boss.filter(b => b.k === cur), open = spoil || shown.has('d' + cur), runs = runOf(cur), ra = raOf(cur), misses = ra.filter(x => x.g === 'miss'), rest = ra.filter(x => x.g !== 'miss');
    const part = s => {
      const all = d.st.filter(z => z.s === s), early = s === 'd' ? all.filter(z => z.k === 'class' || z.k === 'exam' && /^Answer/.test(z.t)) : [], late = all.filter(z => !early.includes(z));
      return [[early, 'At School'], [late, slotName(s, cur)]].filter(x => x[0].length).map(([l, n]) => `<section class="slab at-${s}"><h2>${n}</h2><div>${l.map((z, j) => stepHtml(d, z, j)).join('')}</div></section>`).join('');
    };
    const subs = mini.flatMap(p => p.l).filter(m => m.k === cur);
    const bosses = foes.length || subs.length ? `<section class="slab foes"><h2>${foes.length + subs.length > 1 ? 'Bosses' : 'Boss'}</h2><div>${open ? `${subs.map(m => `<div class="foe"><h3>${esc(m.n)}</h3>${miniInfo(m)}</div>`).join('')}${foes.map(b => `<div class="foe"><h3>${esc(b.n)}</h3>${bossTag(b)}${bossInfo(b)}</div>`).join('')}` : `<button class="reveal" data-show="d${cur}">Show Boss Spoilers</button>`}${spoilSwitch()}</div></section>` : '';
    $('panel').innerHTML = `
      ${misses.length ? `<div class="heed"><h2>Do Not Miss</h2>${misses.map(badge).join('')}</div>` : ''}
      ${part('d')}${atlas().slab()}${bosses}
      ${runs.length ? `<section class="slab"><h2>Requests Today</h2><div>${runs.map(r => box('req', slug(r.t), `${glyph('quest')}<span>${esc(r.t)}<small>${esc(r.at)}.${r.lv ? ` Level ${r.lv}.` : ''}${r.w.length ? ` Weak to ${r.w.join(' and ')}.` : ' No weakness.'}</small></span>`)).join('')}</div></section>` : ''}
      ${part('e')}
      ${rest.length ? `<section class="slab"><h2>Trophies Today</h2><div>${rest.map(badge).join('')}</div></section>` : ''}
      <section class="stat"><h2>Your Stats by Tonight</h2>${sign(d.s, prev && prev.s)}</section>`;
  }
  if (focus && innerWidth <= 1100) $('hud').scrollIntoView({ block: 'start' });
}
const still = matchMedia('(prefers-reduced-motion:reduce)');
function snap() {
  if (still.matches) return;
  for (const [el, c] of [[$('date'), 'slam'], [$('until'), 'drop'], [$('panel'), 'deal']]) { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }
}
function go(k, focus = true) {
  if (!byKey[k]) return;
  const turned = k !== cur;
  cur = k; month = k.slice(0, 2);
  if (location.hash !== '#calendar' && location.hash !== '') location.hash = 'calendar';
  drawGrid(); drawPanel(focus);
  if (turned) snap();
}
const move = n => { const d = days[days.indexOf(byKey[cur]) + n]; if (d && near(d.k)) go(d.k); };
function finish() {
  const on = !S.day[cur];
  set('day', cur, on);
  if (on && days.indexOf(byKey[cur]) < days.length - 1) move(1); else { drawGrid(); drawPanel(); }
}

function drawConf() {
  let late = 0;
  $('clist').innerHTML = ARCANA.map(a => {
    const c = conf[a], at = c.r, keys = Object.keys(at).map(Number), start = keys.map(r => at[r]).sort((x, y) => dateOf(x) - dateOf(y))[0];
    if (!near(start)) { late++; return ''; }
    const got = Math.max(0, ...keys.filter(r => S.day[at[r]])), when = c.d ? `${/^(Any|After|Most)/.test(c.d) ? c.d : 'Usually ' + c.d.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (?=(Mon|Tue|Wed|Thu|Fri|Sat|Sun))/g, '$1, ')}${c.sl === 'eve' ? ', evenings' : ''}` : '';
    return `<li id="c-${slug(a)}" class="${got >= 10 ? 'max' : ''}"><span class="art"><img src="${pic(`c-${WHO[a]}`)}" alt="" loading="lazy"></span>
      <div class="in"><h2>${G.tags && G.tags[a] ? cut(G.tags[a]) : `<img src="${pic(`n-${WHO[a]}`)}" alt="${esc(c.n)}" loading="lazy">`}</h2><p class="ar">${a}${stars(got)}</p>
      <p>${esc(c.at)}.${when ? ` ${esc(when)}.` : ''}</p>${c.need.length ? `<p class="need">${c.need.map(esc).join('. ')}.</p>` : ''}<p class="perk">${c.perk.map(esc).join('. ')}.</p></div>
      <div class="side">${card(a)}${c.fr ? `<button class="switch heart" data-love="${a}" role="switch" aria-checked="${dating(a)}" aria-label="Dating ${esc(c.n)}"><i></i>Dating</button>` : ''}</div>
      <div class="ranks">${keys.map(r => near(at[r]) ? `<button data-go="${at[r]}" class="${S.day[at[r]] ? 'got' : ''}" aria-label="${a} ${r > 10 ? 'awakening' : 'rank ' + r}, ${nice(at[r])}"><b>${r === 10 ? 'Max' : rung(r)}</b>${nice(at[r])}</button>` : `<span>${LOCK}</span>`).join('')}</div></li>`;
  }).join('');
  $('faces').innerHTML = ARCANA.filter(a => $('c-' + slug(a))).map(a => `<button data-to="c-${slug(a)}" title="${a}, ${esc(conf[a].n)}" aria-label="${esc(conf[a].n)}">${head(a)}</button>`).join('');
  $('clater').innerHTML = laterLine(late, 'Confidants open');
  $('twins').innerHTML = twins.filter(([r]) => near(conf.Strength.r[r])).map(([r, n, s, lv, t]) => `<li><b class="no">${r}</b><div><h3>${esc(n)} with ${esc(s)}</h3><p>${esc(t)}</p></div><p><button data-go="${conf.Strength.r[r]}">${nice(conf.Strength.r[r])}</button> <button data-fuse="${esc(n)}">Fuse</button></p></li>`).join('');
}

function drawReq() {
  const q = $('rqq').value.trim().toLowerCase(), known = req.filter(r => near(r.o)), done = r => !!S.req[slug(r.t)];
  $('rqcount').textContent = `${req.filter(done).length} of ${req.length} finished.`;
  $('rqlater').innerHTML = laterLine(req.length - known.length, 'requests open');
  const list = known.filter(r => (filter === 'all' || filter === 'done' && done(r) || filter === 'open' && !done(r) || filter === 'miss' && r.miss) && `${r.t} ${r.at} ${r.h}`.toLowerCase().includes(q));
  $('rqlist').innerHTML = list.map(r => `<li class="${done(r) ? 'got' : ''}"><label class="tick"><input type="checkbox" data-g="req" data-key="${slug(r.t)}" ${done(r) ? 'checked' : ''} aria-label="Finished ${esc(r.t)}"></label><b class="no" title="Difficulty">${r.rank || ''}</b><div><h3>${esc(r.t)}</h3>
    <p>${esc(r.h)}</p><p class="tag"><span>${esc(r.at)}</span>${r.lv ? `<span>Level ${r.lv}</span><span>${r.hp.toLocaleString('en-US')} HP</span>` : ''}${r.miss ? '<span class="hot">Missable</span>' : ''}${r.yen ? `<span class="cash">Pulinpa for Money, ${['', 'Rarely Works', 'Often Works', 'Always Works'][r.yen]}</span>` : ''}</p>
    ${hits('Weak To', r.w, 'weak')}${r.w2 ? hits('Partner Weak To', r.w2, 'weak') : ''}${hits('Avoid', r.x, 'bad')}<p class="how">${esc(r.tip)}</p>${r.gift.length ? `<p>Reward: ${r.gift.map(esc).join(', ')}.</p>` : ''}
    <p class="go"><button data-go="${r.o}">Opens ${nice(r.o)}</button>${r.d !== r.o ? `<button data-go="${r.d}">Do It on ${nice(r.d)}</button>` : ''}</p></div></li>`).join('');
  $('rqnone').hidden = list.length > 0 || !known.length;
}

function drawBosses() {
  $('bcount').textContent = `${boss.filter(b => S.boss[slug(b.n)]).length} of ${boss.length} beaten.`;
  document.querySelector('#v-bosses .spoilbar [data-spoil]').setAttribute('aria-checked', spoil);
  const known = boss.filter(b => b.k ? near(b.k) : ended());
  $('blater').innerHTML = laterLine(boss.length - known.length, 'bosses appear');
  $('atlasrow').innerHTML = atlas().row();
  $('atlasrow').hidden = !$('atlasrow').innerHTML;
  $('blist').innerHTML = known.map(b => `<div class="slab ${S.boss[slug(b.n)] ? 'got' : ''}"><h2>${seen(b) ? esc(b.n) : 'Story Boss'}</h2><div>${bossTag(b)}<p class="go">${b.k ? `<button data-go="${b.k}">${nice(b.k)}</button>` : ''}<label class="tick"><input type="checkbox" data-g="boss" data-key="${slug(b.n)}" ${S.boss[slug(b.n)] ? 'checked' : ''}><span>Beaten</span></label></p>${seen(b) ? bossInfo(b) : `<button class="reveal" data-show="${bossKey(b)}">Show Boss Spoilers</button>`}</div></div>`).join('');
  const groups = mini.map(p => ({ at: p.at, l: p.l.filter(m => near(m.k)) })).filter(p => p.l.length);
  $('minis').hidden = !groups.length;
  $('mlist').innerHTML = spoil ? groups.map(p => `<div class="slab mini5"><h2>${esc(p.at)}</h2><div>${p.l.map(m => `<div class="foe"><h3>${esc(m.n)}<button data-go="${m.k}">${nice(m.k)}</button></h3>${miniInfo(m)}</div>`).join('')}</div></div>`).join('') : '<button class="reveal" data-spoil>Show Boss Spoilers</button>';
  if ($('depths')) {
    $('depths').hidden = !near('1224');
  
  $('puz').innerHTML = puz.map(([n, t]) => `<li><b>${n}</b><span>${t.split(', then ').map(p => `<span class="dpad" aria-label="${p}">${[...p].map(c => `<i class="${c}">${{ U: '▲', D: '▼', L: '◀', R: '▶' }[c]}</i>`).join('')}</span>`).join('<em>then</em>')}</span></li>`).join('');
  }
}

const inBook = ps => ps.filter(p => S.per[slug(p[0])]).length;
function drawBook() {
  const all = comp.flatMap(c => c[1]);
  $('pcount').textContent = `${inBook(all)} of ${all.length} registered.`;
  const known = p => { const m = p[2].match(/^(.+) rank 10$/); return !m || !conf[m[1]] || near(conf[m[1]].r[10]); };
  $('book').innerHTML = comp.map(([a, list]) => [a, list.filter(known)]).map(([a, ps]) => `<div class="${inBook(ps) === ps.length ? 'all' : ''}"><h2>${card(a)}${a}<span>${inBook(ps)}/${ps.length}</span></h2>${ps.map(([n, lv, note]) => `<label><input type="checkbox" data-g="per" data-key="${slug(n)}" ${S.per[slug(n)] ? 'checked' : ''}><span><b>${esc(n)}</b>${note ? `<small>${esc(note)}</small>` : ''}</span><em>${lv}</em><button data-fuse="${esc(n)}" aria-label="Fuse ${esc(n)}">Fuse</button></label>`).join('')}</div>`).join('');
}

function drawTrophies() {
  const got = ach.filter(x => S.ra[x.id]), at = x => x.k ? days.indexOf(byKey[x.k]) : 999, of = g => ach.filter(x => x.g === g).sort((x, y) => at(x) - at(y));
  $('racount').textContent = `${got.length} of ${ach.length} earned.`;
  $('grades').innerHTML = Object.entries(GRADE).map(([g, n]) => `<li class="g${g}"><i></i>${n}<b>${got.filter(x => x.gr === g).length}/${ach.filter(x => x.gr === g).length}</b></li>`).join('');
  $('wall').innerHTML = GROUPS.flatMap(([g]) => of(g)).map(x => hushed(x) ? `<span class="hid">${LOCK}</span>` : `<a href="#trophies" data-jump="${x.id}" aria-label="${esc(x.n)}">${icon(x)}</a>`).join('');
  $('groups').innerHTML = GROUPS.map(([g, n]) => `<button data-group="${g}" aria-pressed="${g === group}">${n} <small>${of(g).filter(x => S.ra[x.id]).length}/${of(g).length}</small></button>`).join('');
  const quiet = of(group).filter(hushed).length, list = of(group).filter(x => !hushed(x) && (raFilter === 'all' || (raFilter === 'done') === !!S.ra[x.id]));
  $('ralater').innerHTML = laterLine(quiet, 'trophies show up');
  $('ralist').innerHTML = list.map(x => `<li id="r${x.id}" class="${S.ra[x.id] ? 'got' : ''}">${icon(x)}<div><h3>${esc(x.n)}</h3><p><b>${esc(x.d)}</b></p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}<p class="go"><span>${GRADE[x.gr]}</span>${x.k ? `<button data-go="${x.k}">${nice(x.k)}</button>` : ''}</p></div><label class="tick"><input type="checkbox" data-g="ra" data-key="${x.id}" aria-label="Earned ${esc(x.n)}" ${S.ra[x.id] ? 'checked' : ''}></label></li>`).join('');
  $('ranone').hidden = list.length > 0 || quiet > 0;
}

const TERMS = [['May Midterms', '0511', '0513'], ['July Finals', '0713', '0715'], ['October Midterms', '1017', '1019'], ['December Finals', '1220', '1222']];
function drawAnswers() {
  const here = days.filter(d => near(d.k)), line = (d, z) => `<li><button data-go="${d.k}">${nice(d.k)}</button><span>${esc(z.t.replace(/^Answer |^TV quiz: /, ''))}</span></li>`, pick = f => here.flatMap(d => d.st.filter(z => f(z, d)).map(z => line(d, z))).join('');
  $('exlater').innerHTML = blind && !ended() ? `<p class="later">${LOCK}Later answers open with their days.</p>` : '';
  $('terms').innerHTML = TERMS.filter(t => near(t[1])).map(([n, a, b]) => `<section class="slab"><h2>${n}</h2><div><ul class="quiz">${pick((z, d) => z.k === 'exam' && d.k >= a && d.k <= b)}</ul></div></section>`).join('');
  $('quiz').innerHTML = pick(z => z.k === 'class' && !/chalk/i.test(z.t));
  $('crossd').innerHTML = MONTHS.map(([m]) => [m, cross[0].filter(k => k.startsWith(m) && near(k))]).filter(x => x[1].length).map(([, l]) => l.map(k => `<button data-go="${k}">${nice(k)}</button>`).join('')).join('');
  $('crossw').innerHTML = cross[1].map(w => `<li><span>${esc(w)}</span></li>`).join('');
  $('gain').innerHTML = STATS.map(n => `<li><h3>${n}</h3>${gain[n].map(t => `<p>${esc(t)}.</p>`).join('')}</li>`).join('');
  $('tvq').innerHTML = pick(z => z.k === 'tv' && /quiz/i.test(z.t));
}

const PLACES = [...new Set(SHADOWS.map(x => x.g))], FIRST = G.first || { 'Kamoshida’s Palace': '0418', 'Madarame’s Palace': '0518', 'Kaneshiro’s Palace': '0621', 'Futaba’s Palace': '0726', 'Okumura’s Palace': '0919', 'Sae’s Palace': '1029', 'Shido’s Palace': '1124', 'Depths of Mementos': '1224', Qimranut: '0507', Aiyatsbus: '0711', Chemdah: '0711', Kaitul: '0711', Akzeriyyuth: '0906', Adyeshach: '1113', Sheriruth: '1203' };
const shades = shadowList({ list: SHADOWS, tabs: $('shtabs'), input: $('shq'), hits, may: g => near(FIRST[g]) });

const SHOPS = [['Untouchable', 'iwai', /Untouchable/, 'Iwai’s airsoft shop on Central Street. Buys your treasure and sells every weapon.'], ['Takemi’s Clinic', 'takemi', /Takemi’s clinic|from Takemi/, 'In the backstreets of Yongen-Jaya. SP Adhesive 3 opens at rank 5 and costs half from rank 7.'], ['Second-Hand Shop', 'recycle', /[Ss]econd-hand shop/, 'In Yongen-Jaya. Tool materials, a console and the odd game.'], ['Flower Shops', 'flower', /^(?!Take).*flower shop/, 'One in Shibuya’s Underground Mall, one in Shinjuku. Feed your room plant for Kindness.'], ['Bookstores', 'book', /bookstore/, 'Shibuya, Shinjuku and Jinbocho all stock different books.'], ['Akihabara Shops', 'retro', /Akihabara (machine|retro)/, 'Open from September. Machine parts for tools and the last video games.'], ['Shady Commodities', 'shady', /Shady Commodities/, 'Online, once you repair the old laptop.']];
const readOn = b => days.findLast(d => d.st.some(z => z.k === 'book' && /^Read/.test(z.t) && (z.t.includes(b.n) || z.n && z.n.includes(b.n))))?.k || b.k;
const drawTokyo = stops && tokyoMaps({ stops, maps, areas, path: a => `ui/map-${a}.svg`, size: [1700, 1096] });
function drawTown() {
  if (G.town) return G.town();
  const known = days.filter(d => near(d.k));
  drawTokyo();
  $('movies').innerHTML = movies.map(([n, st, at, when, k]) => `<tr><td>${box('item', 'm' + slug(n), esc(n))}</td><td>${st}</td><td>${at}</td><td>${when}</td><td>${k && near(k) ? `<button data-go="${k}">${nice(k)}</button>` : ''}</td></tr>`).join('');
  $('shops').innerHTML = SHOPS.map(([n, c, re, t]) => { const l = known.flatMap(d => d.st.filter(z => (z.k === 'buy' || z.k === 'talk') && re.test(z.t)).map(z => [d.k, z.t])); return `<section class="shop ${c}">${/iwai|takemi/.test(c) ? `<h2>${n}</h2><img class="keeper" src="ui/shop-${c}.webp" alt="" loading="lazy">` : `<h2><img src="ui/s-${c}.webp" alt="${n}" loading="lazy"></h2>`}<p>${t}</p><ul>${l.map(([k, x]) => `<li><button data-go="${k}">${nice(k)}</button><span>${esc(x)}</span></li>`).join('') || '<li>Nothing to buy yet.</li>'}</ul></section>`; }).join('');
  $('books').innerHTML = books.filter(b => near(b.k)).map(b => `<tr><td>${box('item', 'b' + slug(b.n), esc(b.n))}</td><td>${esc(b.r)}</td><td>${esc(b.at)}</td><td>${nice(b.k)}</td><td>${b.p}</td><td><button data-go="${readOn(b)}">${nice(readOn(b))}</button></td></tr>`).join('');
  $('bookn').textContent = `${books.filter(b => S.item['b' + slug(b.n)]).length} of ${books.length} read.`;
  $('drinks').innerHTML = drinks.map(([at, l]) => `<li><h3>${esc(at)}</h3>${l.map(n => box('item', 'd' + slug(n), esc(n))).join('')}</li>`).join('');
  const cans = drinks.flatMap(d => d[1]);
  $('drinkn').textContent = `${cans.filter(n => S.item['d' + slug(n)]).length} of ${cans.length} bought.`;
  $('games').innerHTML = games.map(([n, c, st, at]) => `<li><h3>${esc(n)}</h3><p>${esc(at)}. Raises ${st}.</p><div class="stg">${Array.from({ length: c }, (_, i) => box('item', `g${slug(n)}${i}`, `Stage ${i + 1}`)).join('')}</div></li>`).join('');
  $('tools').innerHTML = tools.map(([n, m]) => `<li>${box('item', 't' + slug(n), `<span>${esc(n)}<small>${esc(m)}</small></span>`)}</li>`).join('');
  $('decor').innerHTML = decor.map(([n, who, at, x]) => `<li>${box('item', 'r' + slug(n), `<span>${esc(n)}<small>${who}, ${at}${x ? `. ${x}` : ''}</small></span>`)}</li>`).join('');
  $('gear').innerHTML = gear.map(([who, w, wf, g, gf]) => `<tr><th>${who}</th>${[[w, wf], [g, gf]].map(([n, f]) => `<td>${esc(n)}${/shop/.test(f) ? `<small>${esc(f[0].toUpperCase() + f.slice(1))}</small>` : `<button class="mini" data-fuse="${esc(f)}">${esc(f)}</button>`}</td>`).join('')}</tr>`).join('');
  $('wash').innerHTML = wash.map(([n, at, ...r]) => `<tr><th>${esc(n)}<small>${esc(at)}</small></th>${r.map(x => { const m = x.match(/(.+) (\d+)$/); return `<td>${esc(m[1])}<b>${m[2]}</b></td>`; }).join('')}</tr>`).join('');
  $('bye').hidden = !near('0319');
  $('leave').innerHTML = leave.map(([n, at]) => `<li>${box('item', 'l' + slug(n), `<span>${esc(n)}<small>${esc(at)}</small></span>`)}</li>`).join('');
}
const bare = n => {
  const x = SHADOWS.find(z => z.p === n).x, rest = ['Phys', 'Gun', 'Fire', 'Ice', 'Elec', 'Wind', 'Psy', 'Nuclear', 'Bless', 'Curse'].filter(e => !x.includes(e));
  return '<p>No weakness.</p>' + (rest.length > 4 ? hits('Avoid', x, 'bad') : hits('Hit With', rest, 'weak'));
};
$('demons').innerHTML = demons.map(([n, lv, w, at]) => `<li><h3>${esc(n)}</h3><p class="tag"><span>Level ${lv}</span></p>${w ? hits('Weak To', w.split(', '), 'weak') : bare(n)}<p>${esc(at)}.</p></li>`).join('');
$('mood').innerHTML = mood.map(([m, y, n]) => `<tr><th>${m}</th><td>${y}</td><td>${n}</td></tr>`).join('');

const DRAW = { calendar: () => { drawGrid(); drawPanel(); }, confidants: drawConf, requests: drawReq, bosses: drawBosses, shadows: shades.draw, compendium: drawBook, trophies: drawTrophies, answers: drawAnswers, town: drawTown, rules: () => {}, save: () => {} };
const redraw = () => view === 'calendar' ? drawPanel() : DRAW[view]();
function route() {
  const h = location.hash.slice(1), v = view = VIEWS.includes(h) && (withRa || h !== 'trophies') ? h : 'calendar', nav = v === 'shadows' ? 'bosses' : v;
  if (h && h !== v) history.replaceState(null, '', '#' + v);
  hideTip();
  for (const x of VIEWS) $('v-' + x).hidden = x !== v;
  for (const a of document.querySelectorAll('#nav a')) a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  for (const a of document.querySelectorAll('.duo a')) a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const tab = document.querySelector('#nav [aria-current]');
  tab.parentNode.scrollLeft = tab.offsetLeft - 60;
  document.body.dataset.view = v;
  if (v !== 'calendar') from = null;
  showBack();
  DRAW[v]();
}

let tipFor = '', touched = false;
function hideTip() { tipFor = ''; $('tip').hidden = true; }
function placeTip(tile, html) {
  const t = $('tip');
  t.innerHTML = html; t.hidden = false;
  const r = tile.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = `${Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  t.style.top = `${r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0 ? r.top - 8 - h : r.bottom + 8}px`;
}
const tipItem = (n, t) => `<li><b>${esc(n)}</b>${t ? `<small>${esc(t)}</small>` : ''}</li>`;
function showDay(c) {
  const d = byKey[c.dataset.k], q = newReq(d), ra = raOf(d.k), due = palace.find(p => p.due === d.k);
  const doing = s => d.st.filter(z => z.s === s && (z.k === 'conf' || z.k === 'auto')).map(z => tipItem(`${conf[z.a].n}${z.r ? z.r > 10 ? ', awakening' : `, rank ${z.r === 10 ? 'max' : z.r}` : ''}`, '')).join('');
  const a = doing('d'), b = doing('e');
  if (!a && !b && !q.length && !ra.length && !due) return hideTip();
  placeTip(c, `${a ? `<h3>${slotName('d', d.k)}</h3><ul>${a}</ul>` : ''}${b ? `<h3>Evening</h3><ul>${b}</ul>` : ''}${due ? `<h3>Palace Deadline</h3><ul>${tipItem(due.t, 'Already done by then.')}</ul>` : ''}${q.length ? `<h3>New Requests</h3><ul>${q.map(r => tipItem(r.t, r.at)).join('')}</ul>` : ''}${ra.length ? `<h3>Trophies</h3><ul>${ra.map(x => tipItem(x.n, x.d)).join('')}</ul>` : ''}`);
}
function showTip(a) {
  const x = achBy[a.dataset.jump];
  placeTip(a, `<h3>${esc(x.n)}</h3><p>${esc(x.d)}</p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}<p class="tag">${[GRADE[x.gr], x.k && nice(x.k), x.g === 'miss' && 'Missable', S.ra[x.id] && 'Earned'].filter(Boolean).map(t => `<span>${t}</span>`).join('')}</p>`);
  tipFor = x.id;
}
document.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; if (!e.target.closest('#wall a')) hideTip(); });
for (const [id, sel, f] of [['wall', 'a', showTip], ['grid', '.day:not(.shut)', showDay]]) {
  $(id).addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const a = e.target.closest(sel); a ? f(a) : hideTip(); });
  $(id).addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') hideTip(); });
  $(id).addEventListener('focusin', e => { const a = e.target.closest(sel); if (a && a.matches(':focus-visible')) f(a); });
  $(id).addEventListener('focusout', hideTip);
}
addEventListener('scroll', hideTip, { passive: true });

function setBlind(on) {
  blind = on; write(KEEP + '-blind', on ? '1' : '0'); shade();
  $('blind').setAttribute('aria-checked', on);
  if (on && !near(cur)) { cur = firstOpen(); month = cur.slice(0, 2); }
  DRAW[view]();
}
function showRa(on) {
  withRa = on;
  document.documentElement.classList.toggle('no-ra', !on);
  $('raswitch').setAttribute('aria-checked', on);
}
const NAMES = { ...Object.fromEntries([...document.querySelectorAll('#nav a')].map(a => [a.hash.slice(1), a.textContent.trim()])), shadows: 'Shadows' };
let from = null;
function showBack() { $('back').hidden = !from; if (from) $('back').textContent = `Back to ${NAMES[from[0]]}`; }
const pressed = () => { for (const t of document.querySelectorAll('[data-tools]')) for (const b of t.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.f === (t.dataset.tools === 'ra' ? raFilter : filter)); };
document.addEventListener('click', e => {
  const link = e.target.closest('[data-jump]');
  if (link) {
    e.preventDefault();
    if (touched && tipFor !== link.dataset.jump) return showTip(link);
    hideTip(); group = achBy[link.dataset.jump].g; raFilter = 'all'; pressed(); drawTrophies();
    $('r' + link.dataset.jump).scrollIntoView({ block: 'center' });
    return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.k) { hideTip(); go(b.dataset.k); }
  else if (b.dataset.go) {
    if (view !== 'calendar') from = [view, scrollY];
    go(b.dataset.go); showBack(); scrollTo(0, 0);
  }
  else if (b.id === 'back') { const [v, y] = from; from = null; location.hash = v; setTimeout(() => scrollTo(0, y), 80); }
  else if (b.dataset.to) $(b.dataset.to).scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
  else if (b.dataset.love) { const { love: a, on } = b.dataset; set('love', a, on === undefined ? !dating(a) : !!on); redraw(); document.querySelector(`#v-${view} [data-love="${a}"]${on === undefined ? '' : `[data-on="${on}"]`}`)?.focus({ preventScroll: true }); }
  else if (b.dataset.m) { month = b.dataset.m; drawGrid(); }
  else if (b.dataset.show) {
    shown.add(b.dataset.show);
    const all = () => [...document.querySelectorAll(`#v-${view} .slab`)], at = all().indexOf(b.closest('.slab'));
    redraw();
    const now = all()[at]; now.tabIndex = -1; now.focus({ preventScroll: true });
  }
  else if ('spoil' in b.dataset) {
    spoil = !spoil; shown.clear(); write(KEEP + '-spoilers', spoil ? '1' : '0');
    const top = b.getBoundingClientRect().top;
    redraw();
    const again = document.querySelector(`#v-${view} [data-spoil]`);
    again.focus({ preventScroll: true }); scrollBy(0, again.getBoundingClientRect().top - top);
  }
  else if (b.dataset.f) { if (b.closest('[data-tools=ra]')) { raFilter = b.dataset.f; pressed(); drawTrophies(); } else { filter = b.dataset.f; pressed(); drawReq(); } }
  else if (b.dataset.group) { group = b.dataset.group; drawTrophies(); }
  else if (b.id === 'blind') setBlind(!blind);
  else if (b.id === 'myday' || b.id === 'resume') go(firstOpen());
  else if (b.id === 'here') {
    const upto = days.slice(0, days.indexOf(byKey[cur])).filter(d => !S.day[d.k]);
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Mark ${upto.length} ${upto.length === 1 ? 'Day' : 'Days'} as Done`; return; }
    for (const d of upto) S.day[d.k] = 1;
    save(); go(cur);
  }
  else if (b.id === 'raswitch') {
    showRa(!withRa); write(KEEP + '-trophies', withRa ? '1' : '0');
    if (!withRa && view === 'trophies') location.hash = 'calendar'; else if (view === 'calendar') DRAW.calendar();
  }
  else if (b.id === 'pprev') move(-1);
  else if (b.id === 'pnext') move(1);
  else if (b.id === 'pdone') finish();
  else if (b.id === 'mprev' || b.id === 'mnext') {
    const m = MONTHS[MONTHS.findIndex(x => x[0] === month) + (b.id === 'mnext' ? 1 : -1)];
    if (m) { month = m[0]; drawGrid(); }
  } else if (b.id === 'copy') {
    $('code').value = JSON.stringify(S);
    const byHand = () => { $('code').select(); $('codemsg').textContent = 'Copy the code from the box.'; };
    navigator.clipboard ? navigator.clipboard.writeText($('code').value).then(() => { $('codemsg').textContent = 'Progress copied.'; }, byHand) : byHand();
  } else if (b.id === 'load') {
    try {
      const o = JSON.parse($('code').value);
      if (!o || typeof o.day !== 'object') throw 0;
      S = clean(o); save(); cur = firstOpen(); month = cur.slice(0, 2);
      $('codemsg').textContent = `Progress loaded. Your next day is ${nice(cur)}.`;
    } catch (err) { $('codemsg').textContent = 'That code is not valid. Paste the whole thing.'; }
  }
});
document.addEventListener('change', e => {
  const { g, key } = e.target.dataset;
  if (!g) return;
  set(g, key, e.target.checked);
  if (g === 'step') return;
  if (g === 'ra' && view === 'calendar') drawGrid();
  redraw();
  document.querySelector(`#v-${view} [data-g="${g}"][data-key="${key}"]`)?.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideTip();
  if (view !== 'calendar' || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !$('fusion').hidden) return;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
$('rqq').addEventListener('input', drawReq);
const MENU = { calendar: 'calendar', confidants: 'Lovers', requests: 'quest', bosses: 'spike', compendium: 'mask', trophies: 'Star', answers: 'school', town: 'bag', rules: 'book', save: 'disk' };
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = glyph(MENU[el.dataset.icon]);
for (const el of document.querySelectorAll('[data-cut]')) el.innerHTML = cut(el.textContent, el.dataset.cut);
const frame = document.querySelector('.cal');
new ResizeObserver(() => frame.style.setProperty('--calh', frame.offsetHeight + 'px')).observe(frame);
$('key').innerHTML = [
  ['<span class="l"><b>Ann</b><em>6</em></span>', 'Daytime, and the Rank You Reach'],
  ['<span class="e"><b>Yoshida</b><em>3</em></span>', 'Evening, and the Rank You Reach'],
  ['<span class="l"><b>Ann</b></span>', 'No Number: No Rank Yet, but Closer to It'],
  [`<i class="sq raid">${glyph('mask')}</i>`, 'Palace, Mementos or Boss'],
  [`<i class="sq exam">${glyph('exam')}</i>`, 'Exam'],
  [glyph('quest'), 'New Request'],
  [glyph('bang', 'due'), 'Palace Deadline'],
  ['<i class="cupm hard"></i>', 'Missable Trophy', 'ra-only'],
  ['<i class="cupm"></i>', 'Other Trophy', 'ra-only'],
  ['<b class="d sun">12</b>', 'Sunday or Holiday'],
  ['<b class="d sat">18</b>', 'Saturday'],
  ['<i class="sq done"></i>', 'Finished Day'],
  [`<i class="sq locked">${LOCK}</i>`, 'Opens When You Finish the Day Before', 'when-blind']
].map(([x, t, c = '']) => `<li class="${c}"><span class="eg">${x}</span>${t}</li>`).join('');

addEventListener('hashchange', route);
pressed();
shade();
$('blind').setAttribute('aria-checked', blind);
showRa(withRa);
route();
