'use strict';
const $ = id => document.getElementById(id);
const { ra, game, req, lost, boss, vq, last, comp } = DATA;
const root = document.documentElement;
const MONTHS = [['04', 'April'], ['05', 'May'], ['06', 'June'], ['07', 'July'], ['08', 'August'], ['09', 'September'], ['10', 'October'], ['11', 'November'], ['12', 'December'], ['01', 'January'], ['03', 'March']];
const SHORT = { '01': 'Jan', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun', '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec' };
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], WK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const VIEWS = { calendar: 'Calendar', links: 'Social Links', requests: 'Requests', bosses: 'Bosses', shadows: 'Shadows', compendium: 'Personas', achievements: 'Achievements', exams: 'Exams', rules: 'Rules', save: 'Progress' };
const LEAD = { m: 'Makoto', f: 'Kotone' };
const ARCANA = ['Fool', 'Magician', 'Priestess', 'Empress', 'Emperor', 'Hierophant', 'Lovers', 'Chariot', 'Justice', 'Hermit', 'Fortune', 'Strength', 'Hanged Man', 'Death', 'Temperance', 'Devil', 'Tower', 'Star', 'Moon', 'Sun', 'Judgement'];
const STATS = [
  ['Academics', '学力', [20, 55, 100, 155, 230], ['Slacker', 'Average', 'Above Average', 'Smart', 'Intelligent', 'Genius']],
  ['Charm', '魅力', [15, 30, 45, 70, 100], { m: ['Plain', 'Unpolished', 'Confident', 'Smooth', 'Popular', 'Charismatic'], f: ['Plain', 'Ingenue', 'Unique', 'Queen Bee', 'Angelic', 'Bewitching'] }],
  ['Courage', '勇気', [15, 30, 45, 60, 80], ['Timid', 'Ordinary', 'Determined', 'Tough', 'Fearless', 'Badass']]];
const SLOT = { school: 'At School', day: 'After School', eve: 'Evening', dark: 'Dark Hour' };
const PLACE = {
  antique: 'Shinshoudo Antiques', arcade: 'Game Parade', art: 'Art Room', beach: 'Yakushima', bench: 'Naganaki Shrine', books: 'Bookworms', bridge: 'Moonlight Bridge', bunker: 'Underground Base', cafe: 'Chagall Café', cinema: 'Screen Shot',
  class: 'Classroom 2-F', class_s: 'Classroom 2-F', club: 'Club Escapade', clubd: 'Club Escapade', command: 'Command Room', commute: 'Train to School', cook: 'Cooking Room', council: 'Student Council Room', court: 'Sports Competition', courtyard: 'School Courtyard',
  desk: 'Your Room', desk_n: 'Your Room', faculty: 'Faculty Office', festival: 'Summer Festival', forest: 'Yakushima', gate_au: 'Gekkoukan High School', gate_d: 'Gekkoukan High School', gate_su: 'Gekkoukan High School', gate_wi: 'Gekkoukan High School', grad: 'Gekkoukan High School',
  hall1: 'First Floor Hallway', hall2: 'Second Floor Hallway', homeec: 'Fashion Club', hospital: 'Tatsumi Memorial Hospital', hotel: 'Shirakawa Boulevard', inn: 'Kyoto', lab: 'School Laboratory', library: 'Library', lounge: 'Dorm Lounge', mall: 'Paulownia Mall', malln: 'Paulownia Mall',
  newyear: 'Naganaki Shrine', nurse: 'Nurse’s Office', onsen: 'Kyoto', out: 'Out With Ryoji', oracle: 'Naganaki Shrine', outskirts: 'Port Island Station Outskirts', pa: 'PA Room', pier: 'Yakushima', play: 'Naganaki Shrine', police: 'Paulownia Police Station', pool: 'Sports Competition', port: 'Port Island Station',
  roof: 'School Roof', roof_d: 'School Roof', room_f: 'Your Room', room_m: 'Your Room', room_n_f: 'Your Room', room_n_m: 'Your Room', shop: 'School Shop', shrine: 'Naganaki Shrine', stationd: 'Port Island Station', strip: 'Iwatodai Strip Mall', tartarus: 'Tartarus', tennis: 'Tennis Courts',
  top: 'Tartarus, the Top', track: 'Track', train: 'Monorail', upstairs: 'Dorm, Upstairs', velvet: 'Velvet Room', volley: 'Gym', walk: 'Naganaki Shrine', xmas: 'Port Island Station', thebel: 'Thebel', arqa: 'Arqa', yabbashah: 'Yabbashah', tziah: 'Tziah', harabah: 'Harabah', adamah: 'Adamah', monad: 'Monad' };
const GROUPS = {
  ra: [['story', 'Story'], ['link', 'Social Links'], ['run', 'Tartarus Runs'], ['solo', 'Solo Fights'], ['quest', 'Vision Quest'], ['weapon', 'Weapons'], ['comp', 'Personas'], ['stat', 'Stats'], ['other', 'Everything Else']],
  game: [['story', 'Story'], ['link', 'Social Links'], ['comp', 'Personas'], ['fight', 'Battles and Requests'], ['end', 'Late Game']] };
const TRACK = { ra: { list: ra, name: 'RetroAchievements' }, game: { list: game, name: 'PC and Consoles' } };
const achBy = Object.fromEntries([...ra, ...game].map(x => [x.id, x]));
const reqBy = Object.fromEntries(req.map(q => [q.n, q]));
const allBosses = [...boss].sort((a, b) => (+a.k.m.slice(0, 2) + 9) % 12 - (+b.k.m.slice(0, 2) + 9) % 12 || a.k.m.localeCompare(b.k.m));

const dateOf = k => new Date(+k.slice(0, 2) < 4 ? 2010 : 2009, +k.slice(0, 2) - 1, +k.slice(2));
const nice = k => `${SHORT[k.slice(0, 2)]} ${+k.slice(2)}`;
const num = n => '#' + String(n).padStart(3, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 40);
const type = n => `<i class="ty" style="--i:url(ui/${n.toLowerCase()}.png)"></i>`;
const pct = (a, b) => b ? a / b * 100 : 0;

const RUN = { day: {}, step: {}, req: {}, lost: {}, boss: {}, love: {} }, SHARED = { per: {}, ra: {}, game: {}, art: {} };
const fresh = () => ({ m: structuredClone(RUN), f: structuredClone(RUN), ...structuredClone(SHARED) });
const clean = o => {
  const s = fresh(), take = (to, from) => { for (const g in to) for (const k in (from && typeof from[g] === 'object' && from[g]) || {}) if (from[g][k]) to[g][k] = g === 'art' ? String(from[g][k]).replace(/\D/g, '') : 1; };
  take(s.m, o.m); take(s.f, o.f);
  const rest = { per: s.per, ra: s.ra, game: s.game, art: s.art };
  take(rest, o);
  return s;
};
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let S = fresh();
try { S = clean(JSON.parse(read('p3p-schedule')) || {}); } catch (e) {}
const save = () => write('p3p-schedule', JSON.stringify(S));
let side = root.dataset.side === 'f' ? 'f' : 'm';
const my = g => g in RUN ? S[side][g] : S[g];
const set = (g, key, on) => { if (on) my(g)[key] = 1; else delete my(g)[key]; save(); };

let days, byKey;
function useSide() { days = DATA.days[side]; byKey = Object.fromEntries(days.map(d => [d.k, d])); root.dataset.side = side; }
useSide();
const firstOpen = () => days[Math.min(days.length - 1, days.findLastIndex(d => S[side].day[d.k]) + 1)].k;
let cur = firstOpen(), month = cur.slice(0, 2), view = 'calendar', rqFilter = 'all', spoil = read('p3p-spoilers') === '1';
let kind = read('p3p-list') === 'game' ? 'game' : 'ra', track = (read('p3p-achievements') === null ? Object.keys(S.ra).length > 0 : read('p3p-achievements') === '1') ? kind : '';
let group = 'story', raFilter = 'all';
const shown = new Set();
let blind = read('p3p-blind') === '1';
const open = k => !blind || order(k) <= order(firstOpen());
const LATE = { weapon: '0116', quest: '0129', r024: '0131', r129: '0129' };
const hushed = x => blind && !got(x) && (x.o && x.o !== side || !open(dayOf(x) || LATE[x.id] || LATE[x.g] || '0406'));
const more = (n, what) => n ? `<p class="later">${lock}${n} more ${what} as you finish days.</p>` : '';
const lock = '<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h2v12H4V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>';
let opened = false;
const list = () => track ? TRACK[track].list : [];
const got = x => !!(x.id[0] === 'r' ? S.ra : S.game)[x.id];
const raOf = k => list().filter(x => x.k[side] === k);
const tipOf = x => typeof x.tip === 'string' ? x.tip : x.tip?.[side] || '';
const icon = x => x.id[0] === 'r' ? `<img src="https://media.retroachievements.org/Badge/${S.art[x.id] || x.ico}${got(x) ? '' : '_lock'}.png" alt="" width="64" height="64" loading="lazy">`
  : x.ico ? `<img class="${got(x) ? '' : 'dim'}" src="https://shared.akamai.steamstatic.com/community_assets/images/apps/1809700/${x.ico}.jpg" alt="" width="64" height="64" loading="lazy">` : `<i class="cup ${got(x) ? '' : 'dim'}">${tarot(byArcana(x))}</i>`;
const byArcana = x => ARCANA.find(a => x.d.includes(a)) || 'Fool';

const tarot = a => `<i class="tarot" style="--n:${a === 'Aeon' ? 0 : ARCANA.indexOf(a) + 1}"></i>`;
const who = a => DATA.who[side][a], alone = a => DATA.who.m[a] !== DATA.who.f[a];
const GIRLS = ['Priestess', 'Empress', 'Lovers', 'Justice', 'Strength'], BOYS = ['Star', 'Moon', 'Fortune'];
const couple = a => side === 'f' && !!S.f.love[a];
const loveSwitch = a => `<button class="heart" data-love="${a}" aria-pressed="${couple(a)}">${glyph('Lovers')}${couple(a) ? `Dating ${who(a)}` : `Date ${who(a)}`}</button>`;
const NAMES = Object.keys(CAST).map(k => [k, new RegExp(`\\b${k}\\b`, 'i')]);
const wear = (key, d, place) => {
  const o = CAST[key], off = dateOf(d.k).getDay() === 0 || d.hol, warm = d.k >= '0601' && d.k < '1001', mild = d.k >= '0429' && d.k < '1001';
  const order = [place === 'inn' && 'y', (place === 'track' || place === 'tennis' || place === 'volley') && 't', off && (mild ? 'cs' : 'cw'), off && 'c', warm ? 's' : 'w', 'x'];
  return order.find(x => x && o[x]);
};
const stand = (key, d, place, cls = '') => { const x = wear(key, d, place), [w, h, hx, top] = CAST[key][x]; return `<img class="${cls}" src="../shared/cast3/${key}-${x}.webp" alt="" width="${w}" height="${h}" style="--h:${(h / 614).toFixed(3)};--x:${hx};--t:${top}" loading="lazy">`; };
const keysOf = name => { const l = NAMES.filter(([, r]) => r.test(name)).map(([k]) => k); return l[0] === 'bunkichi' ? l.reverse() : l; };
function castOf(d, place, st) {
  if (place === 'velvet') return [side === 'm' ? 'elizabeth' : 'theodore'];
  const text = st.filter(z => /^@(link|also|eve)$/.test(z[1]) || ['flag', 'film', 'walk', 'warn', 'story', 'do'].includes(z[2])).map(z => z[1][0] === '@' ? who(d[z[1].slice(1)].a) : / calls?\b/.test(z[1]) ? '' : z[1]).join(' ');
  return keysOf(text).sort((a, b) => text.toLowerCase().indexOf(a) - text.toLowerCase().indexOf(b)).slice(0, 3);
}
const rankName = r => r === 'ST' ? 'Spend Time' : r === 'DT' ? 'Date' : r === 10 ? 'Max' : `Rank ${r}`;
const short = r => r === 'ST' || r === 'DT' ? '' : r === 10 ? 'Max' : r;
const linksOf = d => [d.link, d.also, d.eve].filter(Boolean);
const ICON = { study: 'study', book: 'book', class: 'school', exam: 'exam', walk: 'Strength', stat: 'Star', film: 'tv', luck: 'shrine', tv: 'tv', save: 'book', free: 'clear', do: 'quest', prep: 'Moon' };

function cellDay(d) {
  if (d.exam) return ['plain', 'Exam', 'exam', ''];
  const l = d.link?.auto && d.also ? d.also : d.link || d.also;
  if (l) return ['link', l.a, l.a, short(l.r)];
  if (d.da) return ['plain', d.da, d.c || (d.da === 'Film' ? 'tv' : 'Star'), ''];
  const z = d.st.filter(x => x[0] === 'day');
  if (z.some(x => x[2] === 'walk')) return ['plain', 'Koromaru', 'Strength', ''];
  if (z.some(x => x[2] === 'film')) return ['plain', 'Film', d.c || 'tv', ''];
  if (z.some(x => x[2] === 'free')) return ['plain', 'Free', 'clear', ''];
  return z.length ? ['plain', 'Story', 'book', ''] : d.st.some(x => x[0] === 'school') ? ['plain', 'School', 'school', ''] : ['', '', '', ''];
}
function cellNight(d) {
  if (d.full) return ['full', d.k === '0131' ? 'Finale' : 'Full Moon', 'Moon', ''];
  if (d.tar) return ['tar', d.tar, 'dungeon', ''];
  if (d.eve) return ['link', d.eve.a, d.eve.a, short(d.eve.r)];
  if (d.ev) return ['plain', d.ev, { Koromaru: 'Strength', Coffee: 'food', Study: 'study', Quiz: 'study' }[d.ev] || 'Star', ''];
  if (d.st.some(z => z[0] === 'dark')) return ['tar', 'Dark Hour', 'Moon', ''];
  return d.st.some(z => z[0] === 'eve' && z[2] === 'free') ? ['plain', 'Free', 'clear', ''] : ['', '', '', ''];
}
const ABBR = { Hierophant: 'Hiero.', Temperance: 'Temp.', 'Hanged Man': 'Hang.', Priestess: 'Priest.', Magician: 'Magic.', 'Print Club': 'Print', 'Horror House': 'Horror', Koromaru: 'Koro.', Yabbashah: 'Yabb.', 'Full Moon': 'Moon' };
const line = ([kind, name, ic, r], c) => name ? `<span class="${c} ${kind} ${name.length + String(r).length > 10 ? 'long' : ''}">${glyph(ic)}<span class="${ABBR[name] ? 'whole' : ''}">${name}</span>${ABBR[name] ? `<span class="cut">${ABBR[name]}</span>` : ''}${r ? `<b class="${r === 'Max' ? 'mx' : ''}">${r}</b>` : ''}</span>` : '';

function drawGrid() {
  const all = days.filter(d => d.k.startsWith(month)), i = MONTHS.findIndex(m => m[0] === month);
  $('mname').textContent = MONTHS[i][1];
  $('mprev').disabled = !i; $('mnext').disabled = i === MONTHS.length - 1;
  $('months').innerHTML = MONTHS.map(([m, n]) => {
    const of = days.filter(d => d.k.startsWith(m)), done = of.filter(d => S[side].day[d.k]).length;
    return `<button data-m="${m}" aria-pressed="${m === month}" aria-label="${n}, ${done} of ${of.length} days done" style="--w:${pct(done, of.length)}%">${SHORT[m]}</button>`;
  }).join('');
  let at = null;
  $('grid').innerHTML = all.map(d => {
    const w = dateOf(d.k).getDay(), day = +d.k.slice(2), gap = at === null ? w : (day - at - 1) % 7;
    at = day;
    if (!open(d.k)) return '<span></span>'.repeat(gap) + `<button class="day shut ${w === 0 ? 'off' : w === 6 ? 'sat' : ''}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${WEEK[w]} ${nice(d.k)}, locked"><span class="t"><b>${day}</b></span>${lock}</button>`;
    const a = cellDay(d), n = cellNight(d), found = raOf(d.k), off = w === 0 || d.hol && d.hol !== 'Summer Break';
    const label = [`${WEEK[w]} ${nice(d.k)}`, a[1] && `${a[1]} ${a[3]}`.trim(), n[1] && `evening ${n[1]} ${n[3]}`.trim(), d.open && 'new requests', d.due && 'requests expire', d.gone && 'last day for missing people', found.length && 'achievement'].filter(Boolean).join(', ');
    return '<span></span>'.repeat(gap) + `<button class="day ${off ? 'off' : w === 6 ? 'sat' : ''} ${d.full ? 'moon' : ''} ${S[side].day[d.k] ? 'past' : ''}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${esc(label)}">
      <span class="t"><b>${day}</b>${d.open ? `<em class="new">${d.open.length}</em>` : ''}${d.due || d.gone ? '<em class="due">Due</em>' : ''}${found.length ? `<span class="pin ${found.every(got) ? 'got' : ''}">${icon(found.find(x => !got(x)) || found[0])}${found.length > 1 ? `<i>${found.length}</i>` : ''}</span>` : ''}</span>
      ${line(a, 'l')}${line(n, 'e')}
    </button>`;
  }).join('');
}

const box = (g, key, inner, cls = '') => `<label class="step ${cls}"><input type="checkbox" data-g="${g}" data-key="${esc(key)}" ${my(g)[key] ? 'checked' : ''}><span>${inner}</span></label>`;
const chip = a => `${tarot(a)}<span class="arc">${a}</span>`;
function linkHtml(d, slot, l) {
  const id = `${d.k}-${slot}-${slug(l.a)}${l.r}`, name = who(l.a), ans = l.love && couple(l.a) ? l.love : l.ans;
  return `<div class="scene-link"><p class="tag">${name}</p>
    ${box('step', id, `${chip(l.a)}<b>${rankName(l.r)}</b>${l.i ? `<small>${esc(l.i)}.</small>` : ''}`, 'lk')}
    ${ans.length ? `<div class="choice"><ol>${said(ans)}</ol>${me(d)}</div>` : l.r === 'ST' ? '<p class="hint">No rank today. It brings the next one closer.</p>' : l.r === 'DT' ? '<p class="hint">Accept the call. It brings the next rank closer.</p>' : ''}
    ${l.love ? `<div class="fork">${loveSwitch(l.a)}<small>${couple(l.a) ? 'These answers lead to a couple.' : 'These answers keep you friends.'}${l.a === 'Star' ? ' It takes the answers of June 26, July 10 and October 26.' : ''}</small></div>` : ''}
    ${l.p ? `<button class="mini" data-arcana="${l.a}">Carry a Persona of the ${l.a} Arcana</button>` : ''}</div>`;
}
const me = d => `<i class="me" aria-hidden="true"><img src="ui/${side}-${outfit(d, side)}.webp" alt="" width="${side === 'm' ? 606 : 540}" height="900"></i>`;
const said = l => l.reduce((o, a) => { const e = o.at(-1); if (e && e[0] === a) e[1]++; else o.push([a, 1]); return o; }, []).map(([a, n]) => `<li>${/^Any/.test(a) ? esc(a) : `“${esc(a)}”`}${n > 1 ? ` ×${n}` : ''}</li>`).join('');
const deal = q => `${esc(q.h)}${/[.!?”]$/.test(q.h) ? '' : '.'}`;
function stepHtml(d, z) {
  const [slot, t, kind, , fork, way] = z;
  if (fork && !!way !== couple(fork)) return '';
  if (t === '@link' || t === '@also' || t === '@eve') return linkHtml(d, slot, d[t.slice(1)]);
  if (kind === 'req' && t[0] === '@') { const q = reqBy[+t.slice(4)]; return box('req', q.n, `<b>${num(q.n)}</b> ${esc(q.t)}<small>${deal(q)} You get ${esc(q.w)}.</small>`, 'rq'); }
  if (kind === 'lost' && t[0] === '@') { const p = lost[+t.slice(5)]; return box('lost', t.slice(5), `<b>Rescue ${esc(p.n)}</b><small>Floor ${p.f}. You get ${esc(p.w)}.</small>`, 'rq'); }
  if (kind === 'note') return `<p class="note">${esc(t)}</p>`;
  if (kind === 'free') return `<p class="note free">${esc(t)}</p>`;
  const id = `${d.k}-${slot}-${slug(t)}`;
  if (kind === 'class' && /“/.test(t)) { const [, a, b] = /“(.+)”\s*(.*)/.exec(t); return box('step', id, `Answer the question in class${b ? `<small>${b}</small>` : ''}`) + `<div class="choice"><ol><li>“${esc(a)}”</li></ol>${me(d)}</div>`; }
  if (kind === 'exam' && /“/.test(t)) return box('step', id, 'Exam answer') + `<div class="choice"><ol><li>“${esc(/“(.+)”/.exec(t)[1])}”</li></ol>${me(d)}</div>`;
  return box('step', id, esc(t), kind) + (fork ? `<div class="fork">${loveSwitch(fork)}<small>${couple(fork) ? 'These answers lead to a couple.' : 'These answers keep you friends.'}</small></div>` : '');
}

const FACES = ['Yukari', 'Junpei', 'Akihiko', 'Mitsuru', 'Aigis', 'Koromaru', 'Ken', 'Shinjiro'];
const head = n => `<span><i><img src="ui/h-${n.toLowerCase()}.webp" alt="" width="136" height="136"></i>${n}</span>`;
function bring(text) {
  const names = FACES.filter(n => new RegExp(`\\b${n}\\b`).test(text)).sort((a, b) => text.indexOf(a) - text.indexOf(b));
  const plain = names.reduce((t, n) => t.replace(n, ''), text).replace(/[,\s]|\band\b|\bor\b/g, '') === '' && names.length < 4;
  const out = /except/.test(text);
  return `<div class="party"><b>${out ? 'Leave Behind' : 'Bring'}</b>${out ? '' : head(LEAD[side])}${names.map(head).join('')}${plain ? '' : `<em>${esc(text[0].toUpperCase() + text.slice(1))}</em>`}</div>`;
}
const hits = (name, l, cls) => l.length ? `<p class="hits ${cls}"><b>${name}</b>${l.map(x => `<span>${type(x)}${x}</span>`).join('')}</p>` : '';
const reveal = key => `<button class="reveal" data-show="${key}">Show Boss Spoilers</button>`;
const spoilSwitch = () => `<button class="switch" data-spoil role="switch" aria-checked="${spoil}"><i></i>Boss Spoilers</button>`;
const seen = b => spoil || shown.has(slug(b.n));
const bossInfo = b => `${hits('Weak To', b.w, 'weak')}${hits('Avoid', b.x, 'bad')}${bring(b.p)}<p>${esc(b.t)}</p>
  ${b.form ? `<table class="forms"><thead><tr><th>Form</th><th>Avoid</th></tr></thead><tbody>${b.form.map(([n, x]) => `<tr><td>${glyph(n)}${n}</td><td>${x.split(', ').map(y => `<span>${type(y)}${y}</span>`).join('')}</td></tr>`).join('')}</tbody></table>` : ''}`;
const bossCard = (b, when) => `<div class="foe ${my('boss')[slug(b.n)] ? 'got' : ''}"><div class="fh"><h4>${esc(b.n)}</h4><span>${b.f ? `${b.f}F` : byKey[b.k[side]].full ? 'Full Moon' : 'Story'}</span></div>
  <p class="act">${when ? `<button data-go="${b.k[side]}">${nice(b.k[side])}</button>` : ''}<label><input type="checkbox" data-g="boss" data-key="${slug(b.n)}" ${my('boss')[slug(b.n)] ? 'checked' : ''}>Beaten</label></p>
  ${seen(b) ? bossInfo(b) : reveal(slug(b.n))}</div>`;

function moon(d) {
  const p = d.m, r = 20, k = Math.cos(p * 2 * Math.PI) * r, right = p < .5;
  return `<svg class="phase" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M24 4A20 20 0 0 ${right ? 1 : 0} 24 44A${Math.abs(k).toFixed(1)} 20 0 0 ${(k > 0) === right ? 0 : 1} 24 4Z"/></svg>`;
}
const slotName = (s, d) => {
  const w = dateOf(d.k).getDay(), off = w === 0 || d.hol;
  return s === 'day' && off ? 'Daytime' : s === 'school' && off ? 'Morning' : SLOT[s];
};
function scenes(d) {
  const out = [];
  for (const z of d.st) {
    const end = out.at(-1);
    if (end && end[0] === z[0] && end[1] === z[3]) end[2].push(z); else out.push([z[0], z[3], [z]]);
  }
  const foes = allBosses.filter(b => b.k[side] === d.k);
  let put = false;
  return out.map(([slot, place, st]) => {
    const fights = st.filter(z => z[2] === 'boss'), keep = st.filter(z => z[2] !== 'boss' || !foes.length);
    const cards = fights.length && !put && foes.length ? (put = true, foes) : [];
    const first = fights.filter(z => /^(Full Moon|Boss)/.test(z[1]) && foes.length);
    const cast = castOf(d, place, st);
    return `<section class="scene at-${slot} ${cast.length ? `cast n${cast.length}` : ''}" style="--bg:url(bg/${place}.webp)">${cast.length ? `<div class="stand" aria-hidden="true">${cast.map(k => stand(k, d, place)).join('')}</div>` : ''}<h3><span>${slotName(slot, d)}</span>${PLACE[place]}</h3>
      <div class="say">${first.map(z => `<p class="note">${esc(z[1])}</p>`).join('')}${keep.map(z => stepHtml(d, z)).join('')}
      ${cards.length ? `<div class="foes"><div class="fbarr"><h4>${cards.length > 1 ? 'Bosses' : 'Boss'}</h4>${spoilSwitch()}</div>${cards.map(b => bossCard(b)).join('')}</div>` : ''}</div></section>`;
  }).join('');
}
const dead = d => [...(d.due || []).filter(n => !my('req')[n]).map(n => `${num(n)} ${reqBy[n].t}`), ...(d.gone || []).filter(n => !my('lost')[n]).map(n => `Rescue ${lost[n].n}`)];

function drawPanel(focus) {
  const d = byKey[cur], i = days.indexOf(d), wd = dateOf(cur).getDay(), found = raOf(cur), late = dead(d);
  if (!open(cur)) {
    $('panel').innerHTML = `<div class="clock"><p class="date"><b>${+cur.slice(0, 2)}/${+cur.slice(2)}</b> ${WK[wd]}</p></div>
      <div class="closed">${lock}<h2>Locked</h2><p>Finish ${nice(firstOpen())} to open the next day.</p>
      <button id="myday">Go to My Day</button><p>Already playing further on? Open the calendar up to here.</p><button id="here">I’m on This Day</button></div>`;
    $('panel').scrollTop = 0;
    if (focus && innerWidth <= 1250) $('panel').scrollIntoView({ block: 'start' });
    return;
  }
  const slot = d.st[0][0];
  $('panel').innerHTML = `
    <div class="clock">${d.full ? `<img src="ui/moon-${side}.webp" alt="" width="900" height="900">` : moon(d)}
      <p class="date"><b>${+cur.slice(0, 2)}/${+cur.slice(2)}</b> ${WK[wd]}</p>
      <p class="when">${d.hol || slotName(slot, d)}</p>
      <p class="next">${d.full ? (cur === '0131' ? 'The Final Night' : 'Full Moon tonight') : d.fm > 0 ? `Full Moon in ${d.fm} ${d.fm === 1 ? 'day' : 'days'}` : 'The story is over'}</p></div>
    <div class="pnav"><button id="pprev" ${i ? '' : 'disabled'}>Previous</button><button id="pdone" aria-pressed="${!!my('day')[cur]}">${my('day')[cur] ? 'Day Done' : blind && cur === firstOpen() ? 'Finish and Open Next' : 'Finish This Day'}</button><button id="pnext" ${i < days.length - 1 && open(days[i + 1].k) ? '' : 'disabled'}>Next</button></div>
    ${late.length ? `<div class="alarm"><h3>Last Day For</h3><ul>${late.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
    ${scenes(d)}
    ${d.open ? `<section class="extra"><h3>New Requests</h3><ul>${d.open.map(n => { const q = reqBy[n]; return `<li><b>${num(n)}</b><span>${esc(q.t)}<small>${q.due ? `Until ${nice(q.due)}` : 'No deadline'}. ${q.k[side] === cur ? 'You hand it in today.' : `You hand it in on ${nice(q.k[side])}.`}</small></span></li>`; }).join('')}</ul></section>` : ''}
    ${d.lost ? `<section class="extra"><h3>Missing in Tartarus</h3><ul>${d.lost.map(n => { const p = lost[n]; return `<li><b>${p.f}F</b><span>${esc(p.n)}<small>Until ${nice(p.due)}. You reach them on ${nice(p.k[side])}.</small></span></li>`; }).join('')}</ul></section>` : ''}
    ${found.length ? `<section class="extra feats"><h3>${found.length > 1 ? 'Achievements' : 'Achievement'}</h3>${found.map(x => `<label class="${got(x) ? 'got' : ''}">${icon(x)}<span><b>${esc(x.n)}</b><small>${esc(x.d)}${tipOf(x) ? ` ${esc(tipOf(x))}` : ''}</small></span><input type="checkbox" data-g="${x.id[0] === 'r' ? 'ra' : 'game'}" data-key="${x.id}" ${got(x) ? 'checked' : ''}></label>`).join('')}</section>` : ''}`;
  $('panel').scrollTop = 0;
  if (focus && innerWidth <= 1250) $('panel').scrollIntoView({ block: 'start' });
}

function outfit(d, lead) {
  const off = dateOf(d.k).getDay() === 0 || d.hol, warm = d.k >= '0601' && d.k < '1001';
  if (d.st.some(z => z[3] === 'inn' || z[3] === 'onsen')) return 'yukata';
  if (d.k === '0101') return lead === 'f' ? 'kimono' : 'cold';
  return off ? (d.k >= '0429' && d.k < '1001' ? 'warm' : 'cold') : warm ? 'summer' : 'winter';
}
function dress(d) {
  for (const b of document.querySelectorAll('[data-lead]')) {
    const src = `ui/${b.dataset.lead}-${outfit(d, b.dataset.lead)}.webp`;
    if (b.dataset.src === src) continue;
    b.dataset.src = src;
    const img = new Image();
    img.onload = () => { if (b.dataset.src !== src) return; b.querySelector('img').src = src; b.querySelector('i').style.setProperty('--s', `url(${new URL(src, location.href).href.split('#')[0]})`); };
    img.src = src;
  }
}
function drawBanner() {
  const at = open(cur) ? cur : firstOpen(), d = byKey[at];
  dress(d);
  $('banner').innerHTML = `<p class="huge">${VIEWS[view]}</p><div class="stats"><p class="by">${view === 'calendar' && at === cur ? 'By tonight' : `By ${nice(at)}`}</p>${STATS.map(([n, jp, cap, names], j) => {
    const v = d.s[j], r = cap.filter(c => v >= c).length, set = Array.isArray(names) ? names : names[side];
    return `<div><i lang="ja">${jp}</i><b>${n}</b><span class="bar">${cap.map((c, x) => `<s style="--w:${Math.max(0, Math.min(1, (v - (cap[x - 1] || 0)) / (c - (cap[x - 1] || 0)))) * 100}%"></s>`).join('')}</span><em>${set[r]}</em></div>`;
  }).join('')}</div>`;
}
function drawLeads() { for (const b of document.querySelectorAll('[data-lead]')) { const on = b.dataset.lead === side; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; } }

function pickSide(to) {
  if (to === side) return;
  const go = () => { side = to; useSide(); write('p3p-side', side); shown.clear(); drawLeads(); route(); };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return go();
  root.classList.add('wipe');
  document.startViewTransition(go).finished.finally(() => root.classList.remove('wipe'));
}

function go(k, focus = true) {
  if (!byKey[k]) return;
  cur = k; month = k.slice(0, 2);
  if (view !== 'calendar') { opened = true; location.hash = 'calendar'; }
  drawGrid(); drawPanel(focus); drawBanner();
}
const move = n => { const d = days[days.indexOf(byKey[cur]) + n]; if (d) go(d.k); };
function finish() {
  const on = !my('day')[cur];
  set('day', cur, on);
  if (on && days.indexOf(byKey[cur]) < days.length - 1) move(1); else { drawGrid(); drawPanel(); }
}

function drawLinks() {
  let late = 0;
  $('linklist').innerHTML = Object.keys(DATA.who[side]).sort((a, b) => (ARCANA.indexOf(a) + 30) % 30 - (ARCANA.indexOf(b) + 30) % 30 || 0).sort((a, b) => (a === 'Aeon') - (b === 'Aeon')).map(a => {
    const at = {};
    for (const d of days) for (const l of linksOf(d)) if (l.a === a && typeof l.r === 'number') at[l.r] = d.k;
    if (!open(at[1])) { late++; return ''; }
    const done = Math.max(0, ...Object.keys(at).filter(r => my('day')[at[r]]).map(Number));
    const faces = keysOf(who(a)), today = byKey[cur];
    return `<article class="${done === 10 ? 'max' : ''}"><div class="frame n${faces.length}">${faces.map(k => stand(k, today, '')).join('')}${tarot(a)}</div><div class="lh"><p>${a}</p><h2>${who(a)}</h2>${alone(a) ? `<span>Only with ${LEAD[side]}</span>` : ''}<p class="rk">${done === 10 ? 'Max' : `Rank ${done}`}</p></div>
      <p class="lw">${DATA.where[side][a]}.${side === 'm' && !blind && GIRLS.includes(a) ? ` <span class="mark">${glyph('Lovers')}Becomes your girlfriend</span>` : ''}</p>${side === 'f' && BOYS.includes(a) ? loveSwitch(a) : ''}
      <div class="ranks">${Array.from({ length: 10 }, (_, i) => i + 1).map(r => at[r] && !open(at[r]) ? `<span><b>${r === 10 ? 'Max' : r}</b>${lock}</span>` : at[r] ? `<button data-go="${at[r]}" class="${my('day')[at[r]] ? 'got' : ''}" aria-label="${a} ${r === 10 ? 'max' : `rank ${r}`}, ${nice(at[r])}"><b>${r === 10 ? 'Max' : r}</b>${nice(at[r])}</button>` : `<span><b>${r}</b>Story</span>`).join('')}</div></article>`;
  }).join('') + (blind ? more(late, 'Social Links open') : '<p class="lead">Fool, Death and Judgement rise by themselves as the story goes on.</p>');
}

function drawRequests() {
  const q = $('rqq').value.trim().toLowerCase(), mine = my('req');
  $('rqcount').textContent = `${req.filter(x => mine[x.n]).length} of ${req.length} handed in.`;
  const known = req.filter(x => open(x.o[side])), near = lost.filter(p => open(p.o));
  const found = known.filter(x => (rqFilter === 'all' || rqFilter === 'done' && mine[x.n] || rqFilter === 'open' && !mine[x.n] || rqFilter === 'due' && x.due) && `${num(x.n)} ${x.t} ${x.h} ${x.w}`.toLowerCase().includes(q));
  $('rqlist').innerHTML = found.map(x => `<li class="${mine[x.n] ? 'got' : ''}"><input type="checkbox" data-g="req" data-key="${x.n}" aria-label="Handed in ${num(x.n)}" ${mine[x.n] ? 'checked' : ''}><b class="no">${String(x.n).padStart(3, '0')}</b><div><h3>${esc(x.t)}</h3><p>${deal(x)}</p><p class="meta"><span>You get ${esc(x.w)}</span><span>Opens ${nice(x.o[side])}${x.a.length ? `, after ${x.a.map(num).join(' and ')}` : ''}</span>${x.due ? `<span class="late">Until ${nice(x.due)}</span>` : '<span>No deadline</span>'}</p></div><button data-go="${x.k[side]}">${nice(x.k[side])}</button></li>`).join('');
  $('rqlater').innerHTML = more(req.length - known.length, 'requests open') ; $('lostlater').innerHTML = more(lost.length - near.length, 'people go missing');
  $('rqnone').hidden = found.length > 0 || !known.length;
  $('lostlist').innerHTML = lost.map((p, i) => !near.includes(p) ? '' : `<li class="${my('lost')[i] ? 'got' : ''}"><input type="checkbox" data-g="lost" data-key="${i}" aria-label="Rescued ${esc(p.n)}" ${my('lost')[i] ? 'checked' : ''}><b class="no">${p.f}F</b><div><h3>${esc(p.n)}</h3><p class="meta"><span>You get ${esc(p.w)}</span><span>Missing from ${nice(p.o)}</span><span class="late">Until ${nice(p.due)}</span></p></div><button data-go="${p.k[side]}">${nice(p.k[side])}</button></li>`).join('');
  $('tv').tBodies[0].innerHTML = DATA.tv[side].filter(t => open(t[0])).map(([k, t, p, buy]) => `<tr class="${buy ? 'buy' : ''}"><td>${byKey[k] ? `<button data-go="${k}">${nice(k)}</button>` : nice(k)}</td><td>${esc(t)}</td><td>¥${p.toLocaleString('en-US')}</td></tr>`).join('');
}

const extraBoss = ([n, p, t, w], cls = '') => { const b = { n: `${cls}${n}`, w: [], x: [], p, t }, key = slug(b.n); return `<div class="foe ${my('boss')[key] ? 'got' : ''}"><div class="fh"><h4>${esc(n)}</h4>${w ? `<span>${esc(w)}</span>` : ''}</div><p class="act"><label><input type="checkbox" data-g="boss" data-key="${key}" ${my('boss')[key] ? 'checked' : ''}>Beaten</label></p>${spoil || shown.has(key) ? bossInfo(b) : reveal(key)}</div>`; };
function drawBosses() {
  const tally = Object.keys(my('boss')).length, total = boss.length + vq.length + last.length;
  $('bscount').textContent = `${tally} of ${total} beaten.`;
  document.querySelector('.spoilbar [data-spoil]').setAttribute('aria-checked', spoil);
  $('bosslist').innerHTML = MONTHS.map(([m, n]) => { const l = allBosses.filter(b => b.k[side].startsWith(m) && open(b.k[side])); return l.length ? `<h2>${n}</h2><div class="foegrid">${l.map(b => bossCard(b, true)).join('')}</div>` : ''; }).join('')
    + (!open('0101') ? more(allBosses.filter(b => !open(b.k[side])).length + vq.length + last.length, 'bosses appear') : more(allBosses.filter(b => !open(b.k[side])).length, 'bosses appear') + `<h2>Vision Quest</h2><p class="lead">Thirteen doors in the Velvet Room bring the Full Moon bosses back, stronger. This calendar takes them in January.</p><div class="foegrid">${vq.map(x => extraBoss(x, 'quest ')).join('')}</div>
    <h2>The Hardest Fights</h2><div class="foegrid">${last.map(x => extraBoss(x)).join('')}</div>`);
}

const inBook = ps => ps.filter(p => S.per[slug(p[0])]).length;
function drawBook() {
  const all = comp.flatMap(c => c[1]);
  $('pcount').textContent = `${inBook(all)} of ${all.length} registered.`;
  $('book').innerHTML = comp.map(([a, ps]) => `<div class="${inBook(ps) === ps.length ? 'all' : ''}"><h2>${tarot(a)}<span>${a}</span><small>${inBook(ps)}/${ps.length}</small></h2>${ps.map(([n, lv, note]) => `<label><input type="checkbox" data-g="per" data-key="${slug(n)}" ${S.per[slug(n)] ? 'checked' : ''}><span><b>${esc(n)}</b>${note ? `<small>${esc(note)}</small>` : ''}</span><em>${lv}</em><button data-fuse="${esc(n)}" aria-label="Fuse ${esc(n)}">Fuse</button></label>`).join('')}</div>`).join('');
}

function drawExams() {
  const T = [['May Midterms', '05', 55, 'This route has about 40 by then, so first place in May waits for a second run, where your stats carry over.'], ['July Finals', '07', 100, ''], ['October Midterms', '10', 155, ''], ['December Finals', '12', 230, 'That is the maximum.']];
  const ex = d => d.st.filter(z => z[2] === 'exam');
  const now = days.filter(d => open(d.k));
  $('terms').innerHTML = T.filter(([, m]) => now.some(d => d.k.startsWith(m) && ex(d).length)).map(([n, m, need, more]) => `<div class="say"><h2>${n}</h2><p>You need ${need} Academics. ${more}</p><dl>${now.filter(d => d.k.startsWith(m) && ex(d).length).map(d => `<dt><button data-go="${d.k}">${nice(d.k)}</button></dt><dd>${ex(d).map(z => { const a = /“.+”/.exec(z[1]); return a ? esc(a[0]) : 'Nothing to answer'; }).join('')}</dd>`).join('')}</dl></div>`).join('') + (blind ? '<p class="later">' + lock + 'Later answers open with their days.</p>' : '');
  $('quiz').innerHTML = now.flatMap(d => d.st.filter(z => z[2] === 'class' && /“/.test(z[1])).map(z => `<li><button data-go="${d.k}">${nice(d.k)}</button><span>${esc(/“.+”/.exec(z[1])[0])}${/Charm/.test(z[1]) ? '<small>Charm +2</small>' : ''}</span></li>`)).join('');
  const G = [['Academics', [['Quiz Game at Game Parade', '+4, ¥3,000', 'Evening'], ['Film at Screen Shot', '+4, ¥1,500', 'Daytime'], ['Summer school', '+3', 'Daytime in August'], ['Study in your room', '+2', 'Evening'], ['Stay awake in class', '+2', 'When a teacher asks']]],
    ['Charm', [['Print Club at Game Parade', '+4, ¥1,500', 'Evening'], ['Pheromone Coffee at Chagall Café', '+2, ¥500', 'Evening'], ['Right answer in class', '+2', 'At school']]],
    ['Courage', [['Horror House at Game Parade', '+4, ¥3,000', 'Evening'], ['The nurse’s medicine', '+2', 'After a night in Tartarus']]]];
  $('gain').innerHTML = G.map(([n, l]) => `<div class="say"><h3>${n}</h3><ul>${l.map(([a, b, c]) => `<li><span>${a}<small>${c}</small></span><b>${b}</b></li>`).join('')}</ul></div>`).join('');
}

const FIRST = { Monad: '0115' };
const shades = shadowList({ list: SHADOWS, tabs: $('shtabs'), input: $('shq'), hits, may: g => !blind || open(FIRST[g] || days.find(d => d.tar === g)?.k || '0129') });
const dayOf = x => x.k[side] || '';
const order = k => k ? (+k.slice(0, 2) + 9) % 12 * 100 + +k.slice(2) : 9999;
function drawAch() {
  const all = list(), done = all.filter(got), of = g => all.filter(x => x.g === g).sort((a, b) => order(dayOf(a) || a.k.m || a.k.f) - order(dayOf(b) || b.k.m || b.k.f));
  if (!GROUPS[track].some(g => g[0] === group)) group = 'story';
  $('racount').textContent = track === 'ra' ? `${done.length} of ${all.length} unlocked, ${done.reduce((n, x) => n + x.p, 0).toLocaleString('en-US')} of ${all.reduce((n, x) => n + x.p, 0).toLocaleString('en-US')} points.` : `${done.length} of ${all.length} unlocked.`;
  $('rasync').hidden = track !== 'ra'; $('gamenote').hidden = track !== 'game';
  $('wall').innerHTML = GROUPS[track].flatMap(([g]) => of(g)).map(x => hushed(x) ? `<span class="hid">${lock}</span>` : `<a href="#achievements" data-jump="${x.id}" aria-label="${esc(x.n)}">${icon(x)}</a>`).join('');
  $('groups').innerHTML = GROUPS[track].map(([g, n]) => `<button data-group="${g}" aria-pressed="${g === group}">${n} <small>${of(g).filter(got).length}/${of(g).length}</small></button>`).join('');
  const quiet = of(group).filter(hushed).length;
  const found = of(group).filter(x => !hushed(x) && (raFilter === 'all' || (raFilter === 'done') === got(x))), other = side === 'm' ? 'f' : 'm';
  $('ralist').innerHTML = found.map(x => `<li id="a${x.id}" class="${got(x) ? 'got' : ''}">${icon(x)}<div><h3>${esc(x.n)}</h3><p>${esc(x.d)}</p>${tipOf(x) ? `<p class="tipp">${esc(tipOf(x))}</p>` : ''}<p class="meta">${x.p ? `<span>${x.p} points</span>` : ''}${x.t ? `<span class="tier ${x.t.toLowerCase()}">${x.t}</span>` : ''}${x.o ? `<span>Only with ${LEAD[x.o]}</span>` : ''}</p></div>${dayOf(x) ? `<button data-go="${dayOf(x)}">${nice(dayOf(x))}</button>` : x.o && x.o !== side && x.k[other] ? `<button data-go="${x.k[other]}" data-to="${other}">${nice(x.k[other])}, ${LEAD[other]}</button>` : ''}<input type="checkbox" data-g="${track}" data-key="${x.id}" aria-label="Unlocked ${esc(x.n)}" ${got(x) ? 'checked' : ''}></li>`).join('');
  $('ralater').innerHTML = more(quiet, 'achievements show up');
  $('ranone').hidden = found.length > 0 || quiet > 0;
}

function drawSave() {
  const n = Object.keys(S[side].day).length;
  $('resetnote').textContent = `This clears ${LEAD[side]}’s ${n} finished ${n === 1 ? 'day' : 'days'} with their steps, requests and bosses. Achievements and registered Personas stay, and so does ${LEAD[side === 'm' ? 'f' : 'm']}’s run.`;
  $('reset').textContent = `Clear ${LEAD[side]}’s Run`;
}

const DRAW = { calendar: () => { drawGrid(); drawPanel(); }, links: drawLinks, requests: drawRequests, bosses: drawBosses, shadows: shades.draw, compendium: drawBook, achievements: drawAch, exams: drawExams, rules: () => {}, save: drawSave };
function redraw() { const y = $('panel').scrollTop; if (view === 'calendar') { drawPanel(); $('panel').scrollTop = y; } else DRAW[view](); }
function route() {
  const h = location.hash.slice(1), v = view = VIEWS[h] && (track || h !== 'achievements') ? h : 'calendar', nav = v === 'shadows' ? 'bosses' : v;
  if (h && h !== v) history.replaceState(null, '', '#' + v);
  hideTip();
  for (const x in VIEWS) $('v-' + x).hidden = x !== v;
  for (const a of document.querySelectorAll('header nav a')) a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  for (const a of document.querySelectorAll('.duo a')) a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const tab = document.querySelector('header nav [aria-current]');
  tab.parentNode.scrollLeft = tab.offsetLeft - 60;
  root.dataset.view = v;
  drawBanner();
  DRAW[v]();
}

let tipFor = '', touched = false;
function hideTip() { tipFor = ''; $('tip').hidden = true; }
function placeTip(tile) {
  const t = $('tip');
  t.hidden = false;
  const r = tile.getBoundingClientRect(), w = t.offsetWidth, hh = t.offsetHeight;
  t.style.left = `${Math.max(8, Math.min(root.clientWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  t.style.top = `${r.bottom + 8 + hh > innerHeight && r.top - 8 - hh > 0 ? r.top - 8 - hh : r.bottom + 8}px`;
}
function showTip(tile) {
  const x = achBy[tile.dataset.jump];
  tipFor = x.id;
  $('tip').innerHTML = `<h3>${esc(x.n)}</h3><p>${esc(x.d)}</p>${tipOf(x) ? `<p>${esc(tipOf(x))}</p>` : ''}<p class="meta">${[dayOf(x) && nice(dayOf(x)), x.p && `${x.p} points`, x.t, x.o && `Only with ${LEAD[x.o]}`, got(x) && 'Unlocked'].filter(Boolean).map(t => `<span>${t}</span>`).join('')}</p>`;
  placeTip(tile);
}
const marked = e => { const c = e.target.closest('.day'), d = c && byKey[c.dataset.k]; return d && open(d.k) && (d.open || d.lost || dead(d).length || raOf(d.k).length) ? c : null; };
function showDay(cell) {
  const d = byKey[cell.dataset.k], late = dead(d), found = raOf(d.k);
  const part = (h, l) => l.length ? `<h3>${h}</h3><ul>${l.join('')}</ul>` : '';
  $('tip').innerHTML = part('New Requests', (d.open || []).map(n => `<li><b>${num(n)}</b><span>${esc(reqBy[n].t)}</span></li>`)) + part('Missing in Tartarus', (d.lost || []).map(n => `<li><b>${lost[n].f}F</b><span>${esc(lost[n].n)}</span></li>`)) + part('Last Day For', late.map(t => `<li><span>${esc(t)}</span></li>`)) + part('Achievements', found.map(x => `<li>${icon(x)}<span>${esc(x.n)}<small>${esc(x.d)}</small></span></li>`));
  placeTip(cell);
}
document.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; if (!e.target.closest('#wall a')) hideTip(); });
$('wall').addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a && e.pointerType !== 'touch') showTip(a); });
$('wall').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') hideTip(); });
$('wall').addEventListener('focusin', e => { const a = e.target.closest('a'); if (a && a.matches(':focus-visible')) showTip(a); });
$('wall').addEventListener('focusout', hideTip);
$('grid').addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const c = marked(e); c ? showDay(c) : hideTip(); });
$('grid').addEventListener('pointerleave', hideTip);
$('grid').addEventListener('focusin', e => { const c = marked(e); if (c && c.matches(':focus-visible')) showDay(c); });
$('grid').addEventListener('focusout', hideTip);
addEventListener('scroll', hideTip, { passive: true });

let whenRaOn = () => {};
function pickTrack(on, to = kind) {
  kind = to; track = on ? to : '';
  root.classList.toggle('no-ra', !on);
  root.dataset.track = track;
  $('raswitch').setAttribute('aria-checked', !!on);
  for (const r of document.querySelectorAll('[name=track]')) r.checked = r.value === kind;
}
function setTrack(on, to) {
  pickTrack(on, to); write('p3p-achievements', on ? '1' : '0'); write('p3p-list', kind);
  if (!track && view === 'achievements') location.hash = 'calendar'; else if (view === 'calendar' || view === 'achievements') DRAW[view]();
  if (track === 'ra') whenRaOn();
}
function setBlind(on) {
  blind = on; write('p3p-blind', on ? '1' : '0');
  root.classList.toggle('blind', on);
  $('blind').setAttribute('aria-checked', on);
  if (on && !open(cur)) { cur = firstOpen(); month = cur.slice(0, 2); }
  drawBanner(); DRAW[view]();
}
root.classList.toggle('blind', blind);
$('blind').setAttribute('aria-checked', blind);
const pressed = () => { for (const t of document.querySelectorAll('[data-tools]')) for (const b of t.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.f === (t.dataset.tools === 'ra' ? raFilter : rqFilter)); };

document.addEventListener('click', e => {
  const jump = e.target.closest('[data-jump]');
  if (jump) {
    e.preventDefault();
    if (touched && tipFor !== jump.dataset.jump) return showTip(jump);
    hideTip(); group = achBy[jump.dataset.jump].g; raFilter = 'all'; pressed(); drawAch();
    $('a' + jump.dataset.jump).scrollIntoView({ block: 'center' });
    return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.lead) pickSide(b.dataset.lead);
  else if (b.dataset.k) { hideTip(); go(b.dataset.k); }
  else if (b.dataset.go) { if (b.dataset.to) { side = b.dataset.to; useSide(); write('p3p-side', side); drawLeads(); } go(b.dataset.go); }
  else if (b.dataset.love) {
    set('love', b.dataset.love, !couple(b.dataset.love)); redraw();
    document.querySelector(`#v-${view} [data-love="${b.dataset.love}"]`)?.focus({ preventScroll: true });
  }
  else if (b.dataset.m) { month = b.dataset.m; drawGrid(); }
  else if (b.dataset.show) {
    shown.add(b.dataset.show);
    const at = [...document.querySelectorAll('.foe')].indexOf(b.closest('.foe'));
    redraw();
    const now = document.querySelectorAll('.foe')[at];
    now.tabIndex = -1; now.focus({ preventScroll: true });
  }
  else if ('spoil' in b.dataset) {
    spoil = !spoil; shown.clear(); write('p3p-spoilers', spoil ? '1' : '0');
    const top = b.getBoundingClientRect().top;
    redraw();
    const again = document.querySelector(`#v-${view} [data-spoil]`);
    again.focus({ preventScroll: true });
    if (view !== 'calendar') scrollBy(0, again.getBoundingClientRect().top - top);
  }
  else if (b.dataset.f) { if (b.closest('[data-tools=ra]')) { raFilter = b.dataset.f; pressed(); drawAch(); } else { rqFilter = b.dataset.f; pressed(); drawRequests(); } }
  else if (b.dataset.group) { group = b.dataset.group; drawAch(); }
  else if (b.id === 'raswitch') setTrack(!track);
  else if (b.id === 'blind') setBlind(!blind);
  else if (b.id === 'myday') go(firstOpen());
  else if (b.id === 'here') {
    const upto = days.slice(0, days.indexOf(byKey[cur])).filter(d => !my('day')[d.k]);
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Mark ${upto.length} ${upto.length === 1 ? 'Day' : 'Days'} as Done`; return; }
    for (const d of upto) my('day')[d.k] = 1;
    save(); go(cur);
  }
  else if (b.id === 'pprev') move(-1);
  else if (b.id === 'pnext') move(1);
  else if (b.id === 'pdone') finish();
  else if (b.id === 'resume') go(firstOpen());
  else if (b.id === 'mprev' || b.id === 'mnext') {
    const m = MONTHS[MONTHS.findIndex(x => x[0] === month) + (b.id === 'mnext' ? 1 : -1)];
    if (m) { month = m[0]; drawGrid(); }
  } else if (b.id === 'copy') {
    $('code').value = JSON.stringify(S);
    navigator.clipboard?.writeText($('code').value).then(() => { $('codemsg').textContent = 'Progress copied.'; }, () => { $('code').select(); $('codemsg').textContent = 'Copy the code from the box.'; });
  } else if (b.id === 'load') {
    try {
      const o = JSON.parse($('code').value);
      if (!o || typeof o.m?.day !== 'object' || typeof o.f?.day !== 'object') throw 0;
      S = clean(o); save(); cur = firstOpen(); month = cur.slice(0, 2); drawBanner(); drawSave();
      $('codemsg').textContent = `Progress loaded. ${LEAD[side]}’s next day is ${nice(cur)}.`;
    } catch (err) { $('codemsg').textContent = 'That code is not valid. Paste the whole thing.'; }
  } else if (b.id === 'reset') {
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Clear It for Good'; $('resetmsg').textContent = 'Copy your progress first if you may want it back. Choose the button again to clear.'; return; }
    delete b.dataset.sure;
    S[side] = structuredClone(RUN); save(); cur = firstOpen(); month = cur.slice(0, 2); drawBanner(); drawSave();
    $('resetmsg').textContent = `${LEAD[side]}’s run is clear.`;
  }
});
document.addEventListener('change', e => {
  if (e.target.name === 'track') return setTrack(true, e.target.value);
  const { g, key } = e.target.dataset;
  if (!g) return;
  set(g, key, e.target.checked);
  if (view === 'calendar') { if (g === 'ra' || g === 'game') drawGrid(); if (g !== 'step') redraw(); }
  const again = { ra: 'achievements', game: 'achievements', req: 'requests', lost: 'requests', boss: 'bosses', per: 'compendium' }[g];
  if (again === view) DRAW[view]();
  document.querySelector(`#v-${view} [data-g="${g}"][data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideTip();
  const lead = e.target.closest('[data-lead]');
  if (lead) {
    if (/^Arrow/.test(e.key)) { e.preventDefault(); const to = side === 'm' ? 'f' : 'm'; pickSide(to); document.querySelector(`[data-lead=${to}]`).focus(); }
    return;
  }
  if (view !== 'calendar' || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !$('fusion').hidden) return;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
$('rqq').addEventListener('input', drawRequests);

const same = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const dayIn = text => {
  const m = text.match(/\b(\d{1,2})\/(\d{1,2})\b/), w = text.match(/\b(jan|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})\b/i);
  const mm = m ? m[1].padStart(2, '0') : w && Object.keys(SHORT).find(k => SHORT[k].toLowerCase() === w[1].toLowerCase());
  const k = mm && mm + (m || w)[2].padStart(2, '0');
  return byKey[k] ? k : '';
};
function startSync() {
  const GAME = 3164, form = $('rasync');
  let timer = 0, turn = 0, busy = false;
  const say = (t, bad) => { $('ramsg').textContent = t; $('ramsg').classList.toggle('bad', !!bad); };
  const show = () => {
    const a = RA.account;
    $('raform').hidden = !!a; $('raon').hidden = !a;
    if (a) $('raname').textContent = a.user;
  };
  function take(from) {
    let fresh = 0, on = 0, hard = 0;
    for (const u of from) {
      const a = ra.find(x => same(x.n) === same(u.title)) || ra.find(x => String(x.ico) === u.badge);
      if (!a) continue;
      if (/^\d+$/.test(u.badge)) { if (u.badge === String(a.ico)) delete S.art[a.id]; else S.art[a.id] = u.badge; }
      if (!u.on) continue;
      on++; if (u.hard) hard++;
      if (!S.ra[a.id]) { S.ra[a.id] = 1; fresh++; }
    }
    save();
    return { fresh, on, hard };
  }
  async function sync(account = RA.account, quiet) {
    if (busy || !account) return;
    const mine = ++turn;
    busy = true;
    if (!quiet) say('Checking RetroAchievements.');
    try {
      const from = await RA.unlocks(GAME, account);
      if (mine !== turn) return;
      if (account !== RA.account) { RA.connect(account.user, account.key); $('rakey').value = ''; }
      const { fresh, on, hard } = take(from);
      show();
      DRAW[view]();
      say(`${on} unlocked on RetroAchievements, ${hard} in hardcore. ${fresh ? `${fresh} new here.` : 'Nothing new.'}`);
      const text = await RA.playing(GAME).catch(() => '');
      if (mine !== turn) return;
      const k = dayIn(text);
      $('ranow').hidden = !text;
      $('ranow').innerHTML = text ? `${esc(text)}${k ? ` <button type="button" data-go="${k}">Open ${nice(k)}</button>` : ''}` : '';
      if (k && $('ralive').checked && k !== cur) { cur = k; month = k.slice(0, 2); drawBanner(); if (view === 'calendar') DRAW.calendar(); }
    } catch (e) { if (mine === turn) say(e.message, true); }
    finally { if (mine === turn) busy = false; }
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const user = $('rauser').value.trim(), key = $('rakey').value.trim();
    if (!user || !key) return say('Fill in both your username and your key.', true);
    sync({ user, key });
  });
  $('rago').addEventListener('click', () => sync());
  $('raoff').addEventListener('click', () => {
    turn++; busy = false; RA.forget(); $('ralive').checked = false; clearInterval(timer); $('ranow').hidden = true; show(); say('Disconnected. Your ticks stay.');
  });
  $('ralive').addEventListener('change', e => {
    clearInterval(timer);
    if (e.target.checked) { sync(); timer = setInterval(() => { if (!document.hidden && track === 'ra') sync(RA.account, true); }, 60000); }
  });
  show();
  whenRaOn = () => { if (RA.account) sync(RA.account, true); };
  if (track === 'ra') whenRaOn();
}

if (location.search) { write('p3p-side', side); history.replaceState(null, '', location.pathname + location.hash); }
addEventListener('hashchange', () => { route(); if (opened && innerWidth <= 1250) $('panel').scrollIntoView({ block: 'start' }); else scrollTo(0, 0); opened = false; });
pressed(); pickTrack(!!track); drawLeads(); route();
startSync();
