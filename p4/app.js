'use strict';
const $ = id => document.getElementById(id);
const { ach, days, quest, boss, who, where, links, marg, ranks, tv, comp, last = {} } = DATA;
const byKey = Object.fromEntries(days.map(d => [d.k, d]));
const qBy = Object.fromEntries(quest.map(q => [q.n, q]));
const { MONTHS, FREE, GROUPS, ARCANA, TERMS } = GAME, KEEP = GAME.id;
const SHORT = { '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun', '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec' };
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], WK = ['Su', 'M', 'Tu', 'W', 'Th', 'F', 'Sa'];
const STATS = Object.keys(ranks);
const VIEWS = ['calendar', 'links', 'quests', 'bosses', 'shadows', 'compendium', 'achievements', 'exams', 'town', 'rules', 'save'];
const achBy = Object.fromEntries(ach.map(x => [x.id, x]));
const WEATHER = { clear: 'Clear', cloudy: 'Cloudy', rain: 'Rain', fog: 'Fog', snow: 'Snow' };

const dateOf = k => new Date(+k.slice(0, 2) < 4 ? 2012 : 2011, +k.slice(0, 2) - 1, +k.slice(2));
const nice = k => `${SHORT[k.slice(0, 2)]} ${+k.slice(2)}`;
const num = n => '#' + String(n).padStart(GAME.digits, '0');
const yen = n => '¥' + n.toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 26);
const noSchool = k => { const d = dateOf(k); return d.getDay() === 0 || FREE[+k] || (GAME.breaks.some(([a, b]) => d >= dateOf(a) && d <= dateOf(b))); };
const slotName = (s, k) => s === 'eve' ? 'Evening' : s === 'school' ? (noSchool(k) ? 'Morning' : 'At School') : noSchool(k) ? 'Daytime' : 'After School';
const UI = new URL('ui/', location.href.split('#')[0]).href;
const mask = (n, c = '') => `<i class="ty ${c}" style="--i:url(${UI}${n}.png)"></i>`;
const type = n => mask(n.toLowerCase());
const bring = partyOf(['Yosuke', 'Chie', 'Yukiko', 'Kanji', 'Naoto', 'Teddie']);
const sky = w => w === 'fog' ? glyph('fog', 'ty') : mask(w);

const EMPTY = { day: {}, step: {}, quest: {}, boss: {}, per: {}, ra: {}, art: {}, love: {} };
let S = structuredClone(EMPTY);
const clean = o => {
  const s = structuredClone(EMPTY);
  for (const g in s) for (const k in (o && typeof o[g] === 'object' && o[g]) || {}) if (o[g][k]) s[g][k] = g === 'art' ? String(o[g][k]).replace(/\D/g, '') : 1;
  return s;
};
const read = (k, f) => { try { return localStorage.getItem(k); } catch (e) { return f; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
try { S = clean(JSON.parse(read(KEEP + '-schedule'))); } catch (e) {}
const save = () => write(KEEP + '-schedule', JSON.stringify(S));
const set = (g, key, on) => { if (on) S[g][key] = 1; else delete S[g][key]; save(); };

const firstOpen = () => days[Math.min(days.length - 1, days.findLastIndex(d => S.day[d.k]) + 1)].k;
let cur = firstOpen(), month = cur.slice(0, 2), view = 'calendar', filter = 'all', spoil = read(KEEP + '-spoilers') === '1';
let group = 'miss', raFilter = 'all', withRa = read(KEEP + '-achievements') ? read(KEEP + '-achievements') === '1' : Object.keys(S.ra).length > 0;
let blind = read(KEEP + '-blind') === '1';
const near = k => !blind || !k || dateOf(k) <= dateOf(firstOpen());
const ended = () => !blind || firstOpen() === days.at(-1).k;
function shade() {
  document.documentElement.classList.toggle('blind', blind);
  document.documentElement.classList.toggle('ended', ended());
}
const hushed = x => blind && !S.ra[x.id] && !(x.k ? near(x.k) : x.g === 'comp' || ended());
const raOf = k => withRa ? ach.filter(x => x.k === k) : [];
const ART = 'https://media.retroachievements.org/Badge/';
const icon = x => GAME.steam ? `<img class="${S.ra[x.id] ? '' : 'dim'}" src="${GAME.steam}${x.ico}.jpg" alt="" width="64" height="64" loading="lazy">` : `<img src="${ART}${S.art[x.id] || x.ico}${S.ra[x.id] ? '' : '_lock'}.png" alt="" width="64" height="64" loading="lazy">`;
const shown = new Set();

const ABBR = { Hierophant: 'Hiero.', Temperance: 'Temper.', 'Hanged Man': 'Hanged', Judgement: 'Judge.' };
const linkOf = (d, slot) => d.st.filter(z => z[0] === slot && z[2] === 'link').map(z => z[3]);
const timed = l => l.m !== 'auto' && l.m !== 'margaret', soft = l => l.r === 'ST' || l.r === 'U';
const main = d => linkOf(d, 'day').find(timed) || linkOf(d, 'school').find(timed);
const PLAIN = { study: 'Study', book: 'Read', fish: 'Fish', cook: 'Cook', job: 'Work', food: 'Aiya', model: 'Model Kit', shrine: 'Shrine', phone: 'Outing', free: 'Free', movie: 'Movie', ride: 'Scooter', garden: 'Garden' };
const ICON = { study: 'study', book: 'book', fish: 'fish', cook: 'cook', job: 'job', food: 'food', model: 'model', shrine: 'shrine', phone: 'phone', free: 'clear', dungeon: 'tv', exam: 'exam', fridge: 'fridge', tv: 'tv', class: 'school', 'exam-result': 'exam', talk: 'Expression', ending: 'Star', story: 'book', quest: 'quest', take: 'quest', errand: 'quest', buy: 'book', movie: 'movie', ride: 'ride', garden: 'garden' };
const busy = (d, slot) => d.st.findLast(z => z[0] === slot && ['study', 'fish', 'cook', 'food', 'model', 'shrine', 'free', 'book', 'job', 'phone', 'movie', 'ride', 'garden'].includes(z[2]) && !(GAME.idle || /^(Buy|Take the|Sell|Turn down|Finish books)/).test(z[1]));
function cellDay(d) {
  const l = main(d);
  if (d.st.some(z => z[2] === 'dungeon')) return ['dungeon', 'TV World', 'tv', ''];
  if (d.st.some(z => z[2] === 'exam')) return ['plain', 'Exam', 'exam', ''];
  if (l) return ['link', ABBR[l.a] || l.a, l.a, soft(l) ? '' : l.r === 10 ? 'Max' : l.r];
  if (d.k === '0320') return ['dungeon', 'Finale', 'tv', ''];
  const b = busy(d, 'day');
  if (b) return ['plain', b[2] === 'phone' && /Turn down/.test(b[1]) ? 'Story' : PLAIN[b[2]], ICON[b[2]], ''];
  const a = linkOf(d, 'day').at(-1) || linkOf(d, 'school')[0];
  return a ? ['auto', ABBR[a.a] || a.a, a.a, a.r === 10 ? 'Max' : a.r] : ['story', d.st.some(z => z[0] !== 'eve') ? 'Story' : '', '', ''];
}
function cellNight(d) {
  const l = linkOf(d, 'eve').find(timed);
  if (l) return [ABBR[l.a] || l.a, l.a, soft(l) ? '' : l.r === 10 ? 'Max' : l.r];
  const b = busy(d, 'eve');
  return b ? [PLAIN[b[2]], ICON[b[2]], ''] : d.st.some(z => z[2] === 'ending' && z[0] === 'eve') ? ['Choice', 'Star', ''] : ['', '', ''];
}

function drawGrid() {
  shade();
  const list = days.filter(d => d.k.startsWith(month)), i = MONTHS.findIndex(m => m[0] === month);
  $('mname').textContent = MONTHS[i][1];
  $('mprev').disabled = !i; $('mnext').disabled = i === MONTHS.length - 1;
  $('months').innerHTML = MONTHS.map(([m, n]) => {
    const all = days.filter(d => d.k.startsWith(m)), done = all.filter(d => S.day[d.k]).length;
    return `<button data-m="${m}" aria-pressed="${m === month}" aria-label="${n}, ${done} of ${all.length} days done" style="--w:${done / all.length * 100}%">${SHORT[m]}</button>`;
  }).join('');
  const lead = dateOf(list[0].k).getDay();
  $('grid').innerHTML = '<span></span>'.repeat(lead) + list.map(d => {
    if (!near(d.k)) {
      const w = dateOf(d.k).getDay();
      return `<button class="day shut ${w === 0 ? 'sun' : w === 6 ? 'sat' : ''}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${WEEK[w]} ${nice(d.k)}, locked"><span class="t"><b>${+d.k.slice(2)}</b></span>${LOCK}</button>`;
    }
    const w = dateOf(d.k).getDay(), [kind, name, ic, r] = cellDay(d), [en, ei, er] = cellNight(d);
    const got = d.st.filter(z => z[2] === 'take').length;
    const cls = ['day', kind, w === 0 && 'sun', w === 6 && 'sat', d.hol && 'sun', d.dead && 'dead', S.day[d.k] && 'past'].filter(Boolean).join(' ');
    const label = `${WEEK[w]} ${nice(d.k)}, ${name}${r ? ' ' + r : ''}${en ? ', evening ' + en + (er ? ' ' + er : '') : ''}${got ? ', new quests' : ''}${d.dead ? ', last day for ' + d.dead[0] : ''}${raOf(d.k).length ? ', achievement' : ''}`;
    const ra = raOf(d.k), hard = ra.filter(x => x.g === 'miss');
    return `<button class="${cls}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${esc(label)}">
      <span class="t"><b>${+d.k.slice(2)}</b>${got ? `<em>${got}</em>` : ''}<span class="sky">${sky(d.w.at(-1) === 'clear' && d.w[0] === 'rain' ? 'rain' : d.w.includes('rain') ? 'rain' : d.w[0])}</span></span>
      ${name ? `<span class="l">${glyph(ic)}<span>${name}</span>${r ? `<b>${r}</b>` : ''}</span>` : ''}
      ${en ? `<span class="e">${glyph(ei)}<span>${en}</span>${er ? `<b>${er}</b>` : ''}</span>` : ''}
      ${d.dead ? '<span class="fogged">Last Day</span>' : ''}
      ${ra.length ? `<span class="pin ${hard.length ? 'hard' : ''} ${ra.every(x => S.ra[x.id]) ? 'got' : ''}">${icon(hard[0] || ra[0])}</span>` : ''}
    </button>`;
  }).join('');
}

const box = (g, key, on, inner, cls = '') => `<label class="step ${cls}"><input type="checkbox" data-g="${g}" data-key="${key}" ${on ? 'checked' : ''}><span>${inner}</span></label>`;
const tarot = a => `<i class="tarot" style="--n:${ARCANA.indexOf(a)}"></i>`;
const chip = a => `${tarot(a)}<span class="arc">${a}</span>`;
const DATES = [...new Set(days.flatMap(d => d.st.filter(z => z[2] === 'link' && (z[3].love || z[3].alt)).map(z => z[3].a)))];
const dating = a => !!S.love[a];
const heart = a => `<button class="heart" data-love="${a}" aria-pressed="${dating(a)}">${glyph('Lovers')}${dating(a) ? 'Dating' : 'Date'} ${GAME.listings ? who[a].split(' ')[0] : who[a]}</button>`;
const rankName = r => r === 'ST' ? 'Spend Time' : r === 'U' ? 'Last Step' : r === 10 ? 'Max' : `Rank ${r}`;
function facesOf(text) {
  const t = text.replace(/“[^”]*”/g, '').replace(/Nanako Dojima/g, 'Nanako').replace(/\bthe fox\b/g, 'Fox');
  return Object.keys(CAST).map(k => [k, t.search(new RegExp(`\\b${k[0].toUpperCase()}${k.slice(1)}\\b(?!’s)`))]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]).slice(0, 2).map(x => x[0]);
}
function figure(name, k) {
  const sign = { 'Investigation Team': ['tvset', 280, 300], 'Seekers of Truth': ['glasses', 320, 190] }[name];
  if (sign) return `<i class="fig set ${sign[0]}" aria-hidden="true"><img src="ui/${sign[0]}.svg" alt="" width="${sign[1]}" height="${sign[2]}"></i>`;
  const keys = facesOf(name), off = noSchool(k), warm = k >= '0601' && k < '1001', cold = GAME.cold && k >= '12' || k < '03';
  return keys.length ? `<i class="fig n${keys.length}" aria-hidden="true">${keys.map(key => {
    const o = CAST[key], x = [cold && (off ? 'ci' : 'i'), cold && 'i', off && (warm ? 'cs' : 'cw'), off && 'c', warm ? 's' : 'w', 'x'].find(n => n && o[n]), [w, h, hx, own] = o[x];
    return `<img src="${GAME.cast && !own ? GAME.cast : 'cast/'}${key}-${x}.webp" alt="" width="${w}" height="${h}" style="--x:${hx};--p:${(hx / w * 100).toFixed(1)}%">`;
  }).join('')}</i>` : '';
}
const channel = (a, right) => `<p class="ch"><i>${ARCANA.indexOf(a)}</i><small>ch</small>${a}<b>${right}</b></p>`;
function linkHtml(d, l) {
  const id = `${d.k}-${slug(l.a)}${l.r}`, own = l.r !== 1 && l.r !== 10 && l.r !== 'U' && !l.m && !(GAME.free4all || []).includes(l.a), ans = l.alt && dating(l.a) ? l.alt : l.ans;
  const fig = figure(who[l.a], d.k), has = fig ? 'has' : '';
  if (l.m === 'auto') return `<div class="selfup ${has}">${fig}${chip(l.a)}<b>${rankName(l.r)}</b><span>${who[l.a]}. Happens by itself.</span></div>`;
  if (l.m === 'margaret') {
    const m = marg[l.r];
    return `<div class="lk ${has}">${fig}${box('step', id, S.step[id], `${chip(l.a)}<b>${rankName(l.r)}</b><small>Show Margaret ${m[0]} with ${m[1]}. ${m[2]}</small>`)}<button class="mini" data-fuse="${esc(m[0])}">Fuse ${esc(m[0])}</button></div>`;
  }
  const need = l.need ? l.need.reduce((o, x, i) => i % 2 ? o : [...o, `${l.need[i]} ${ranks[l.need[i]][l.need[i + 1] - 1]} (${l.need[i + 1]})`], []).join(' and ') : '';
  return `<div class="lk ${has}">${fig}${box('step', id, S.step[id], `${chip(l.a)}<b>${rankName(l.r)}</b><small>${who[l.a]}. ${l.m === 'fox' ? 'Report the finished wish at the shrine' : l.at || where[l.a]}.${l.sk ? ` ${l.r === 'U' ? 'You get' : 'New skill:'} ${esc(l.sk)}.` : ''}</small>`)}
    ${need ? `<p class="need">Needs ${need}.</p>` : ''}
    ${ans && ans.length ? ans.length === 1 ? `<p class="ans">${esc(ans[0])}</p>` : `<ol class="ans">${ans.map(a => `<li>${esc(a)}</li>`).join('')}</ol>` : l.r === 'ST' ? '<p class="ans">No rank today. It brings the next one closer.</p>' : ''}
    ${l.love ? `<div class="love"><p>${dating(l.a) ? `<b>To be a couple, answer ${esc(l.love)}${/[.”]$/.test(l.love) ? '' : '.'}</b>` : `To stay friends, do not answer ${esc(l.love)}${/[.”]$/.test(l.love) ? '' : '.'}`}</p>${heart(l.a)}</div>` : ''}
    ${l.alt ? `<div class="love"><p>${dating(l.a) ? '<b>These answers make you a couple.</b>' : 'These answers keep you friends.'}</p>${heart(l.a)}</div>` : ''}
    ${own ? `<button class="mini" data-arcana="${l.a}">Carry a Persona of the ${l.a} Arcana</button>` : ''}</div>`;
}
function stepHtml(d, z) {
  const [, t, kind] = z;
  if (kind === 'link') return linkHtml(d, z[3]);
  if (kind === 'note') return `<p class="note">${esc(t)}</p>`;
  if (kind === 'take') { const q = qBy[+t.slice(1)]; return box('step', `${d.k}-t${q.n}`, S.step[`${d.k}-t${q.n}`], `${glyph('quest')}Take ${num(q.n)} ${esc(q.t)}<small>${esc(q.w)}. ${esc(q.h)}</small>`, 'ic'); }
  if (kind === 'quest') { const q = qBy[+t.slice(1)]; return box('quest', q.n, S.quest[q.n], `${glyph('quest')}Hand in ${num(q.n)} ${esc(q.t)}<small>${esc(q.w)}. You get ${/^Hermit/.test(q.r) ? 'closer to the fox' : esc(q.r)}.</small>`, 'ic'); }
  const id = `${d.k}-${slug(t)}`;
  if (kind === 'class') return box('step', id, S.step[id], `${glyph('school')}Answer “${esc(t)}”<small>${z[3] ? `Raises ${z[3]}.` : ''}</small>`, 'ic');
  if (kind === 'exam') return `<ol class="ans exam">${t.split(' | ').map(a => { const [x, n] = a.split(/(?=, the first option$)/); return `<li>“${esc(x)}”${n || ''}</li>`; }).join('')}</ol>`;
  if (kind === 'ending' && !spoil && !shown.has('end' + d.k)) return '';
  const line = box('step', id, S.step[id], `${kind === 'dungeon' ? glyph('tv') : ICON[kind] ? glyph(ICON[kind]) : ''}${esc(t)}`, `ic k-${kind}`), talk = (kind === 'talk' || kind === 'phone') && !d.st.some(x => x[0] === z[0] && x[2] === 'link') && d.st.find(x => x[0] === z[0] && ['talk', 'phone'].includes(x[2]) && facesOf(x[1]).length) === z;
  return talk ? `<div class="lk has">${figure(t, d.k)}${line}</div>` : line;
}

const badge = x => `<div class="badge ${S.ra[x.id] ? 'got' : ''}">${icon(x)}<div><h4>${esc(x.n)}</h4><p><b>${esc(x.d)}</b>${x.p ? ` ${x.p} points.` : ''}</p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}${box('ra', x.id, S.ra[x.id], 'Unlocked')}</div></div>`;
const reveal = key => `<button class="reveal" data-show="${key}">Show Boss Spoilers</button>`;
const spoilSwitch = () => `<button class="switch" data-spoil role="switch" aria-checked="${spoil}"><i></i>Boss Spoilers</button>`;
const bossKey = b => 'b' + b.k + slug(b.n);
const seen = b => spoil || shown.has(bossKey(b));
const hits = (name, list, cls) => list.length ? `<p class="hits ${cls}"><b>${name}</b>${list.map(x => `<span>${type(x)}${x}</span>`).join('')}</p>` : '';
const bossInfo = b => `${hits('Weak To', b.w, 'weak')}${hits('Avoid', b.x, 'bad')}${bring(b.p)}<p>${esc(b.t)}</p>`;
const bossName = b => b.h && !seen(b) ? 'Story Boss' : esc(b.n);
const bossTag = b => `${esc(b.g)}${b.lv ? `<span>Level ${b.lv}</span>` : ''}${b.hp ? `<span>${b.hp.toLocaleString('en-US')} HP</span>` : ''}`;
const bossCard = b => `<div class="foe"><h4>${bossName(b)}</h4><p class="tag">${bossTag(b)}</p>${seen(b) ? bossInfo(b) : reveal(bossKey(b))}</div>`;

function pentagon(s) {
  const R = 74, at = (i, r) => { const t = (i * 72 - 90) * Math.PI / 180; return [150 + r * Math.cos(t), 128 + r * Math.sin(t)]; };
  const order = ['Courage', 'Diligence', 'Understanding', 'Expression', 'Knowledge'], v = order.map(n => s[STATS.indexOf(n)]);
  const poly = f => order.map((_, i) => at(i, f(i)).map(n => n.toFixed(1)).join()).join(' ');
  return `<svg class="penta" viewBox="0 0 300 262" role="img" aria-label="${order.map((n, i) => `${n} ${v[i]}, ${ranks[n][v[i] - 1]}`).join('. ')}">
    <polygon points="${poly(() => 104)}" fill="none" stroke="#ff9d00" stroke-width="4"/>
    ${order.map((_, i) => { const [x, y] = at(i, 92); return `<circle cx="${x}" cy="${y}" r="35" fill="#ff9d00"/>`; }).join('')}
    <polygon points="${poly(() => R)}" fill="#ffef3a"/><polygon points="${poly(i => R * v[i] / 5)}" fill="#ff9d00"/>
    <polygon points="${poly(() => R)}" fill="none" stroke="#1a1a1a" stroke-width="3"/>
    ${order.map((_, i) => { const [x, y] = at(i, R); return `<path d="M150 128L${x} ${y}" stroke="#1a1a1a" stroke-width="1.5"/>${[1, 2, 3, 4, 5].map(n => { const [a, b] = at(i, R * n / 5); return `<circle cx="${a}" cy="${b}" r="${n === v[i] ? 4.6 : 2.2}" fill="#1a1a1a"/>`; }).join('')}`; }).join('')}
    ${order.map((n, i) => { const [x, y] = at(i, 98); return `<text x="${x}" y="${y - 1}" class="pn">${n}</text><text x="${x}" y="${y + 14}" class="pr">${ranks[n][v[i] - 1]}</text>`; }).join('')}
  </svg>`;
}

const places = d => { const t = d.st.filter(z => z[2] === 'dungeon').map(z => z[1]).join(' '); return PLACES.filter(g => t.includes(g)); };
function drawPanel(focus) {
  const d = byKey[cur], i = days.indexOf(d), foes = boss.filter(b => b.k === cur), end = d.st.some(z => z[2] === 'ending');
  const slots = ['school', 'day', 'eve'].map(s => [s, d.st.filter(z => z[0] === s)]).filter(x => x[1].length);
  const prev = days[i - 1];
  if (!near(cur)) {
    $('panel').innerHTML = `<div class="phead"><p class="date"><b>${cur.slice(0, 2)}/${cur.slice(2)}</b> ${WK[dateOf(cur).getDay()]}</p><p class="when">${WEEK[dateOf(cur).getDay()]}</p></div>${closedDay(nice(firstOpen()))}`;
    $('panel').scrollTop = 0;
    if (focus && innerWidth <= 1100) $('panel').scrollIntoView({ block: 'start' });
    return;
  }
  const misses = raOf(cur).filter(x => x.g === 'miss');
  $('panel').innerHTML = `
    <div class="phead"><p class="date"><b>${cur.slice(0, 2)}/${cur.slice(2)}</b> ${WK[dateOf(cur).getDay()]}</p>
      <p class="when">${d.hol || WEEK[dateOf(cur).getDay()]}<small>${d.w.map(w => WEATHER[w]).join(', then ')}</small></p>
      <div class="dial">${sky(d.w[0])}</div></div>
    <div class="pnav"><button id="pprev" ${i ? '' : 'disabled'}>Previous</button><button id="pdone" aria-pressed="${!!S.day[cur]}">${S.day[cur] ? 'Day Done' : blind && cur === firstOpen() ? 'Open Next Day' : 'Finish This Day'}</button><button id="pnext" ${i < days.length - 1 && near(days[i + 1].k) ? '' : 'disabled'}>Next</button></div>${forecast(i)}
    ${d.dead ? `<p class="alarm">${glyph('fog')}<span><b>Last day for ${d.dead[0]}.</b> The fog comes tomorrow. It has been open since ${nice(d.dead[1])}.</span></p>` : ''}
    ${misses.length ? `<div class="heed">${GAME.listings ? '<img class="check" src="ui/check.webp" alt="" width="488" height="98">' : ''}${misses.map(badge).join('')}</div>` : ''}
    ${foes.length ? `<div class="tvbox"><div class="tvhead"><h3>${foes.length > 1 ? 'Bosses' : 'Boss'}</h3>${spoilSwitch()}</div>${foes.map(bossCard).join('')}</div>` : ''}
    ${places(d).map(g => `<button class="mini wide" data-shadows="${g}">Shadows in ${g}</button>`).join('')}
    ${slots.map(([s, z]) => `<section class="say at-${s}"><h3>${slotName(s, cur)}</h3><div>${z.map(x => stepHtml(d, x)).join('') || ''}${s === 'eve' && end && d.st.some(x => x[2] === 'ending' && x[0] === 'eve') || s === 'day' && d.st.some(x => x[2] === 'ending' && x[0] === 'day') ? spoil || shown.has('end' + d.k) ? '' : `<button class="reveal" data-show="end${d.k}">Show the Way to the True Ending</button>` : ''}</div></section>`).join('')}
    ${raOf(cur).some(x => x.g !== 'miss') ? `<section class="say at-ra"><h3>Achievements Today</h3><div>${raOf(cur).filter(x => x.g !== 'miss').map(x => `<label class="step got-${!!S.ra[x.id]}"><input type="checkbox" data-g="ra" data-key="${x.id}" ${S.ra[x.id] ? 'checked' : ''}><span>${esc(x.n)}<small>${esc(x.d)}${x.tip ? ' ' + esc(x.tip) : ''}</small></span>${icon(x)}</label>`).join('')}</div></section>` : ''}
    <section class="stat"><h3>Your Stats by Tonight</h3>${pentagon(d.s)}${prev && d.s.some((v, j) => v > prev.s[j]) ? `<p class="up">${STATS.filter((_, j) => d.s[j] > prev.s[j]).map(n => `${n} is now ${ranks[n][d.s[STATS.indexOf(n)] - 1]}`).join('. ')}.</p>` : ''}</section>`;
  $('panel').scrollTop = 0;
  if (focus && innerWidth <= 1100) $('panel').scrollIntoView({ block: 'start' });
}

function go(k, focus = true) {
  if (!byKey[k]) return;
  cur = k; month = k.slice(0, 2);
  if (location.hash !== '#calendar' && location.hash !== '') location.hash = 'calendar';
  drawGrid(); drawPanel(focus);
}
function forecast(i) {
  if (!GAME.listings) return '';
  const out = [['Tomorrow', 1], ['2 Days', 2]].map(([n, off]) => [n, days[i + off], off]).filter(([, d, off]) => d && Math.round((dateOf(d.k) - dateOf(cur)) / 864e5) === off);
  return out.length ? `<div class="wx"><b>Weather Report</b>${out.map(([n, d]) => `<span>${n}<em>${[...new Set(d.w)].map(w => `<i class="w-${w}" title="${w[0].toUpperCase()}${w.slice(1)}">${sky(w)}</i>`).join('')}</em></span>`).join('')}</div>` : '';
}
const move = n => { const d = days[days.indexOf(byKey[cur]) + n]; if (d) go(d.k); };
function finish() {
  const on = !S.day[cur];
  set('day', cur, on);
  if (on && days.indexOf(byKey[cur]) < days.length - 1) move(1); else { drawGrid(); drawPanel(); }
}

function drawLinks() {
    let late = 0;
  $('slinks').innerHTML = ARCANA.map(a => {
    if (!near(Object.values(links[a]).sort((x, y) => dateOf(x) - dateOf(y))[0])) { late++; return ''; }
    const at = links[a], keys = Object.keys(at).map(Number), got = keys.filter(r => S.day[at[r]]).length ? Math.max(...keys.filter(r => S.day[at[r]])) : 0;
    if (GAME.listings) return `<li class="prog p${ARCANA.indexOf(a) % 6}">${channel(a, got === 10 ? `${glyph('max')}Max` : `Rank ${got}`)}${tarot(a)}${figure(who[a], cur)}
      <div class="nm"><h3>${who[a]}</h3><p>${where[a]}.</p>${DATES.includes(a) ? heart(a) : ''}${last[a] && near(last[a]) ? `<button class="final" data-go="${last[a]}">Last Step ${nice(last[a])}</button>` : ''}</div>
      <div class="slots">${Array.from({ length: 10 }, (_, i) => i + 1).map(r => at[r] && !near(at[r]) ? `<span>${LOCK}</span>` : at[r] ? `<button data-go="${at[r]}" class="${S.day[at[r]] ? 'got' : ''}" aria-label="${a} ${r === 10 ? 'max' : 'rank ' + r}, ${nice(at[r])}"><b>${r}</b>${nice(at[r])}</button>` : '').join('')}</div></li>`;
    return `<li class="${got === 10 ? 'max' : ''}">${tarot(a)}<span class="pic">${figure(who[a], cur)}</span><div class="sl"><p class="rk">${got === 10 ? '<b>Max</b>' : `Rank <b>${got}</b>`}</p><span class="ar">${a}</span></div>
      <div class="nm"><h3>${who[a]}</h3><p>${where[a]}.</p>${DATES.includes(a) ? heart(a) : ''}${last[a] && near(last[a]) ? `<button class="final" data-go="${last[a]}">Last Step ${nice(last[a])}</button>` : ''}</div>
      <div class="pill">${Array.from({ length: 10 }, (_, i) => i + 1).map(r => at[r] && !near(at[r]) ? `<span class="skip"><i></i>${LOCK}</span>` : at[r] ? `<button data-go="${at[r]}" class="${S.day[at[r]] ? 'got' : ''}" aria-label="${a} ${r === 10 ? 'max' : 'rank ' + r}, ${nice(at[r])}"><i></i><span>${nice(at[r])}</span></button>` : '<span class="skip"><i></i></span>').join('')}</div></li>`;
  }).join('');
  $('lklater').innerHTML = laterLine(late, 'Social Links open');
  $('marg').innerHTML = Object.entries(marg).filter(([r]) => near(links.Empress[r])).map(([r, m]) => `<li><span class="card">${r === '10' ? 'Max' : r}</span><div><h4>${esc(m[0])} with ${esc(m[1])}</h4><p>${esc(m[2])}</p></div><button data-go="${links.Empress[r]}">${nice(links.Empress[r])}</button><button data-fuse="${esc(m[0])}">Fuse</button></li>`).join('');
}

function drawQuests() {
  const q = $('qq').value.trim().toLowerCase();
  $('qcount').textContent = `${quest.filter(x => S.quest[x.n]).length} of ${quest.length} handed in.`;
  const known = quest.filter(x => near(x.o || x.k));
  $('qlater').innerHTML = laterLine(quest.length - known.length, 'quests open');
  const list = known.filter(x => (filter === 'all' || filter === 'done' && S.quest[x.n] || filter === 'open' && !S.quest[x.n] || filter === 'fox' && x.w === 'Fox') && `${num(x.n)} ${x.t} ${x.w} ${x.h}`.toLowerCase().includes(q));
  $('qlist').innerHTML = list.map(x => `<li class="${S.quest[x.n] ? 'got' : ''}"><input type="checkbox" data-g="quest" data-key="${x.n}" aria-label="Handed in ${num(x.n)}" ${S.quest[x.n] ? 'checked' : ''}><span class="no">${String(x.n).padStart(GAME.digits, '0')}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.h)}</p><p class="meta"><span>${esc(x.w)}</span><span>Reward: ${/^Hermit/.test(x.r) ? `Hermit ${x.r === 'Hermit Max' ? 'toward max' : 'rank ' + x.r.split(' ')[1]}` : esc(x.r)}</span></p><p>${x.k ? `<button data-go="${x.k}">Take on ${nice(x.k)}</button>` : `<button data-go="${x.o}">Opens ${nice(x.o)}</button>`}${x.d ? `<button data-go="${x.d}">Hand In on ${nice(x.d)}</button>` : ''}</p></div></li>`).join('');
  $('qnone').hidden = list.length > 0 || !known.length;
}

function drawBosses() {
  $('bcount').textContent = `${boss.filter(b => S.boss[slug(b.n)]).length} of ${boss.length} beaten.`;
  document.querySelector('.bar [data-spoil]').setAttribute('aria-checked', spoil);
  $('blater').innerHTML = laterLine(boss.filter(b => !near(b.k)).length, 'bosses appear');
  $('blist').innerHTML = boss.filter(b => near(b.k)).map(b => `<div class="tvbox ${S.boss[slug(b.n)] ? 'got' : ''}"><h4>${bossName(b)}</h4><p class="tag">${bossTag(b)}</p>
    <p class="act"><button data-go="${b.k}">${nice(b.k)}</button><label><input type="checkbox" data-g="boss" data-key="${slug(b.n)}" ${S.boss[slug(b.n)] ? 'checked' : ''}>Beaten</label></p>
    ${seen(b) ? bossInfo(b) : reveal(bossKey(b))}</div>`).join('');
}

const inBook = ps => ps.filter(p => S.per[slug(p[0])]).length;
function drawBook() {
  const known = p => { const at = p[2].match(/^Needs the (.+) link/); return !at || near(links[at[1]]?.[10]); };
  const all = comp.flatMap(c => c[1]);
  $('pcount').textContent = `${inBook(all)} of ${all.length} registered.`;
  $('book').innerHTML = comp.map(([a, list]) => [a, list.filter(known)]).map(([a, ps]) => `<div class="${inBook(ps) === ps.length ? 'all' : ''}"><h3>${tarot(a)}${a}<span>${inBook(ps)}/${ps.length}</span></h3>${ps.map(([n, lv, note]) => `<label><input type="checkbox" data-g="per" data-key="${slug(n)}" ${S.per[slug(n)] ? 'checked' : ''}><span><b>${esc(n)}</b>${note ? `<small>${esc(note)}</small>` : ''}</span><em>${lv}</em><button data-fuse="${esc(n)}" aria-label="Fuse ${esc(n)}">Fuse</button></label>`).join('')}</div>`).join('');
}

function drawExams() {
  const ex = d => d.st.filter(z => z[2] === 'exam');
  const here = days.filter(d => near(d.k)), of = m => here.filter(d => ex(d).length && (m === '1' ? d.k >= '1128' && d.k <= '1202' : d.k.startsWith(m)));
  $('exlater').innerHTML = blind ? `<p class="later">${LOCK}Later answers open with their days.</p>` : '';
  $('terms').innerHTML = TERMS.filter(t => of(t[1]).length).map(([n, m, res, goal]) => `<div class="say"><h3>${n}</h3><div><p>${goal} Results on ${nice(res)}.</p><dl>${of(m).map(d => `<dt><button data-go="${d.k}">${nice(d.k)}</button></dt><dd>${ex(d).flatMap(z => z[1].split(' | ')).map(a => `<span>${esc(a)}</span>`).join('')}</dd>`).join('')}</dl></div></div>`).join('');
  $('quiz').innerHTML = here.flatMap(d => d.st.filter(z => z[2] === 'class').map(z => `<li><button data-go="${d.k}">${nice(d.k)}</button><span>${esc(z[1])}<small>${z[3]}</small></span></li>`)).join('');
}

const PLACES = [...new Set(SHADOWS.map(x => x.g))];
const shades = shadowList({ list: SHADOWS, tabs: $('shtabs'), input: $('shq'), hits, may: g => !blind || near(days.find(d => places(d).includes(g))?.k || days.at(-1).k) });

function drawAch() {
  const got = ach.filter(x => S.ra[x.id]), at = x => x.k ? days.indexOf(byKey[x.k]) : 999;
  const of = g => ach.filter(x => x.g === g).sort((x, y) => at(x) - at(y));
  const sum = l => l.reduce((n, x) => n + (x.p || 0), 0).toLocaleString('en-US');
  $('racount').textContent = `${got.length} of ${ach.length} unlocked${GAME.steam ? '' : `, ${sum(got)} of ${sum(ach)} points`}.`;
  $('wall').innerHTML = GROUPS.flatMap(([g]) => of(g)).map(x => hushed(x) ? `<span class="hid">${LOCK}</span>` : `<a href="#achievements" data-jump="${x.id}" class="${x.g === 'miss' ? 'miss' : ''}" aria-label="${esc(x.n)}">${icon(x)}</a>`).join('');
  $('groups').innerHTML = GROUPS.map(([g, n]) => `<button data-group="${g}" aria-pressed="${g === group}">${n} <small>${of(g).filter(x => S.ra[x.id]).length}/${of(g).length}</small></button>`).join('');
  const quiet = of(group).filter(hushed).length;
  $('ralater').innerHTML = laterLine(quiet, 'achievements show up');
  const list = of(group).filter(x => !hushed(x) && (raFilter === 'all' || (raFilter === 'done') === !!S.ra[x.id]));
  $('ralist').innerHTML = list.map(x => `<li id="r${x.id}" class="${S.ra[x.id] ? 'got' : ''}">${icon(x)}<div><h3>${esc(x.n)}</h3><p><b>${esc(x.d)}</b></p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}<p>${x.k ? `<button data-go="${x.k}">${nice(x.k)}</button> ` : ''}${x.p ? `${x.p} points` : ''}${x.ng ? ', new game only' : ''}</p></div><input type="checkbox" data-g="ra" data-key="${x.id}" aria-label="Unlocked ${esc(x.n)}" ${S.ra[x.id] ? 'checked' : ''}></li>`).join('');
  $('ranone').hidden = list.length > 0 || quiet > 0;
}

const DRAW = { calendar: () => { drawGrid(); drawPanel(); }, links: drawLinks, quests: drawQuests, bosses: drawBosses, shadows: shades.draw, compendium: drawBook, achievements: drawAch, exams: drawExams, town: () => GAME.town({ nice, yen, near, ended, blind, tv, month: MONTHS.findIndex(m => firstOpen().startsWith(m[0])), MONTHS, esc }), rules: () => {}, save: () => {} };
function redraw() { const y = $('panel').scrollTop; if (view === 'calendar') { drawPanel(); $('panel').scrollTop = y; } else DRAW[view](); }
function route() {
  const h = location.hash.slice(1), v = view = VIEWS.includes(h) && (withRa || h !== 'achievements') ? h : 'calendar', nav = v === 'shadows' ? 'bosses' : v;
  if (h && h !== v) history.replaceState(null, '', '#' + v);
  $('tip').hidden = true;
  for (const x of VIEWS) $('v-' + x).hidden = x !== v;
  for (const a of document.querySelectorAll('.ver a')) a.hash = v;
  for (const a of document.querySelectorAll('header nav a')) a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  for (const a of document.querySelectorAll('.duo a')) a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const tab = document.querySelector('header nav [aria-current]');
  tab.parentNode.scrollLeft = tab.offsetLeft - 60;
  document.body.className = v === 'compendium' ? 'velvet' : v === 'calendar' ? 'today' : '';
  DRAW[v]();
}

const marked = e => { const c = e.target.closest('.day'); return c && near(c.dataset.k) && (byKey[c.dataset.k].st.some(z => z[2] === 'take') || raOf(c.dataset.k).length) ? c : null; };
function showDay(cell) {
  const k = cell.dataset.k, got = byKey[k].st.filter(z => z[2] === 'take').map(z => qBy[+z[1].slice(1)]), ra = raOf(k);
  $('tip').innerHTML = `${got.length ? `<h3>New Quests</h3><ul>${got.map(q => `<li><b>${num(q.n)}</b><span>${esc(q.t)}<small>${esc(q.w)}</small></span></li>`).join('')}</ul>` : ''}${ra.length ? `<h3>Achievements</h3><ul>${ra.map(x => `<li><span>${esc(x.n)}<small>${esc(x.d)}</small></span></li>`).join('')}</ul>` : ''}`;
  placeTip(cell);
}
let tipFor = '', touched = false;
function hideTip() { tipFor = ''; $('tip').hidden = true; }
function showTip(tile) {
  const x = achBy[tile.dataset.jump];
  tipFor = x.id;
  $('tip').innerHTML = `<h3>${esc(x.n)}</h3><p><b>${esc(x.d)}</b></p>${x.tip ? `<p>${esc(x.tip)}</p>` : ''}<p class="foot">${[x.k && nice(x.k), x.p && `${x.p} points`, x.g === 'miss' && 'Missable', x.ng && 'New Game Only', S.ra[x.id] && 'Unlocked'].filter(Boolean).map(t => `<span>${t}</span>`).join('')}</p>`;
  placeTip(tile);
}
function placeTip(tile) {
  const t = $('tip');
  t.hidden = false;
  const r = tile.getBoundingClientRect(), w = t.offsetWidth, hh = t.offsetHeight;
  t.style.left = `${Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
  t.style.top = `${r.bottom + 8 + hh > innerHeight && r.top - 8 - hh > 0 ? r.top - 8 - hh : r.bottom + 8}px`;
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

function setBlind(on) {
  blind = on; write(KEEP + '-blind', on ? '1' : '0'); shade();
  $('blind').setAttribute('aria-checked', on);
  if (on && !near(cur)) { cur = firstOpen(); month = cur.slice(0, 2); }
  DRAW[view]();
}
shade();
$('blind').setAttribute('aria-checked', blind);
let whenRaOn = () => {};
function showRa(on) {
  withRa = on;
  document.documentElement.classList.toggle('no-ra', !on);
  $('raswitch').setAttribute('aria-checked', on);
}
document.addEventListener('click', e => {
  const link = e.target.closest('[data-jump]');
  if (link) {
    e.preventDefault();
    if (touched && tipFor !== link.dataset.jump) return showTip(link);
    hideTip(); group = achBy[link.dataset.jump].g; raFilter = 'all'; pressed(); drawAch();
    $('r' + link.dataset.jump).scrollIntoView({ block: 'center' });
    return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.k) { hideTip(); go(b.dataset.k); }
  else if (b.dataset.go) go(b.dataset.go);
  else if (b.dataset.love) {
    set('love', b.dataset.love, !dating(b.dataset.love)); redraw();
    document.querySelector(`#v-${view} [data-love="${b.dataset.love}"]`)?.focus({ preventScroll: true });
  }
  else if (b.dataset.m) { month = b.dataset.m; drawGrid(); }
  else if (b.dataset.show) {
    shown.add(b.dataset.show);
    const near = b.closest('.foe,.tvbox,.say'), all = [...document.querySelectorAll('.foe,.tvbox,.say')], at = all.indexOf(near);
    redraw();
    const now = document.querySelectorAll('.foe,.tvbox,.say')[at];
    now.tabIndex = -1; now.focus({ preventScroll: true });
  }
  else if ('spoil' in b.dataset) {
    spoil = !spoil; shown.clear(); write(KEEP + '-spoilers', spoil ? '1' : '0');
    const top = b.getBoundingClientRect().top;
    redraw();
    const again = document.querySelector(`#v-${view} [data-spoil]`);
    again.focus({ preventScroll: true });
    if (view !== 'calendar') scrollBy(0, again.getBoundingClientRect().top - top);
  }
  else if (b.dataset.f) { if (b.closest('[data-tools=ra]')) { raFilter = b.dataset.f; pressed(); drawAch(); } else { filter = b.dataset.f; pressed(); drawQuests(); } }
  else if (b.dataset.group) { group = b.dataset.group; drawAch(); }
  else if (b.dataset.shadows) { shades.pick(b.dataset.shadows); location.hash = 'shadows'; scrollTo(0, 0); }
  else if (b.id === 'blind') setBlind(!blind);
  else if (b.id === 'myday') go(firstOpen());
  else if (b.id === 'here') {
    const upto = days.slice(0, days.indexOf(byKey[cur])).filter(d => !S.day[d.k]);
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Mark ${upto.length} ${upto.length === 1 ? 'Day' : 'Days'} as Done`; return; }
    for (const d of upto) S.day[d.k] = 1;
    save(); go(cur);
  }
  else if (b.id === 'raswitch') {
    showRa(!withRa); write(KEEP + '-achievements', withRa ? '1' : '0');
    if (!withRa && view === 'achievements') location.hash = 'calendar'; else if (view === 'calendar') DRAW.calendar();
    if (withRa) whenRaOn();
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
  if (g === 'ra' && view === 'calendar') { drawGrid(); redraw(); }
  const again = { ra: ['achievements', drawAch], quest: ['quests', drawQuests], boss: ['bosses', drawBosses], per: ['compendium', drawBook] }[g];
  if (again && view === again[0]) { again[1](); document.querySelector(`#v-${view} [data-g="${g}"][data-key="${key}"]`)?.focus({ preventScroll: true }); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideTip();
  if (view !== 'calendar' || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !$('fusion').hidden) return;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
const pressed = () => { for (const t of document.querySelectorAll('[data-tools]')) for (const b of t.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.f === (t.dataset.tools === 'ra' ? raFilter : filter)); };
$('qq').addEventListener('input', drawQuests);
$('key').innerHTML = [
  ['<span class="link"><span class="l"><span>Chariot</span><b>4</b></span></span>', 'Social Link, and the Rank You Reach'],
  ['<span class="auto"><span class="l"><span>Fool</span><b>4</b></span></span>', 'Ranks Up by Itself'],
  ['<span class="e"><span>Hermit</span><b>2</b></span>', 'Anything Dark Is for the Evening'],
  [`<span class="link"><span class="l">${glyph('Sun')}<span>Sun</span></span></span>`, 'No Number: No Rank Yet, but Closer to It'],
  [`<span class="dungeon"><span class="l">${glyph('tv')}<span>TV World</span></span></span>`, 'A Day Inside the TV'],
  ['<span class="fogged">Last Day</span>', 'Last Day to Clear the Dungeon Before the Fog'],
  ['<em>2</em>', 'How Many New Quests You Can Take'],
  ...[...new Set(days.flatMap(d => d.w))].sort((a, b) => Object.keys(WEATHER).indexOf(a) - Object.keys(WEATHER).indexOf(b)).map(w => [`<span class="sky">${sky(w)}</span>`, WEATHER[w]]),
  ['<i class="dot hard"></i>', 'Missable Achievement', 'ra-only'],
  ['<i class="dot"></i>', 'Other Achievement', 'ra-only'],
  ['<b class="d sun">12</b>', 'Sunday or Holiday'],
  ['<b class="d sat">18</b>', 'Saturday'],
  ['<i class="sq done"></i>', 'Finished Day'],
  [`<i class="sq locked">${LOCK}</i>`, 'Opens When You Finish the Day Before', 'when-blind']
].map(([x, t, c = '']) => `<li class="${c}"><span class="eg">${x}</span>${t}</li>`).join('');
const same = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const dayIn = text => {
  const m = text.match(/\b(\d{1,2})\/(\d{1,2})\b/), w = text.match(/\b(jan|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})\b/i);
  const mm = m ? m[1].padStart(2, '0') : w && Object.keys(SHORT).find(k => SHORT[k].toLowerCase() === w[1].toLowerCase());
  const k = mm && mm + (m || w)[2].padStart(2, '0');
  return byKey[k] ? k : '';
};
function startSync() {
  const form = $('rasync');
  let timer = 0, turn = 0, busy = false;
  const say = (t, bad) => { $('ramsg').textContent = t; $('ramsg').classList.toggle('bad', !!bad); };
  const show = () => {
    const a = RA.account;
    $('raform').hidden = !!a; $('raon').hidden = !a;
    if (a) $('raname').textContent = a.user;
  };
  function take(list) {
    let fresh = 0, on = 0, hard = 0;
    for (const u of list) {
      const a = ach.find(x => same(x.n) === same(u.title));
      if (!a) continue;
      if (/^\d+$/.test(u.badge)) { if (u.badge === String(a.ico)) delete S.art[a.id]; else S.art[a.id] = u.badge; }
      if (!u.on) continue;
      on++; if (u.hard) hard++;
      if (!S.ra[a.id]) { S.ra[a.id] = 1; fresh++; }
    }
    save();
    return { fresh, on, hard };
  }
  async function sync(who = RA.account, quiet) {
    if (busy || !who) return;
    const mine = ++turn;
    busy = true;
    if (!quiet) say('Checking RetroAchievements.');
    try {
      const list = await RA.unlocks(GAME.ra, who);
      if (mine !== turn) return;
      if (who !== RA.account) { RA.connect(who.user, who.key); $('rakey').value = ''; }
      const { fresh, on, hard } = take(list);
      show();
      DRAW[view]();
      say(`${on} unlocked on RetroAchievements, ${hard} in hardcore. ${fresh ? `${fresh} new here.` : 'Nothing new.'}`);
      const text = await RA.playing(GAME.ra).catch(() => '');
      if (mine !== turn) return;
      const k = dayIn(text);
      $('ranow').hidden = !text;
      $('ranow').innerHTML = text ? `${esc(text)}${k ? ` <button type="button" data-go="${k}">Open ${nice(k)}</button>` : ''}` : '';
      if (k && $('ralive').checked && k !== cur) { cur = k; month = k.slice(0, 2); if (view === 'calendar') DRAW.calendar(); }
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
    if (e.target.checked) { sync(); timer = setInterval(() => { if (!document.hidden && withRa) sync(RA.account, true); }, 60000); }
  });
  form.hidden = false;
  show();
  whenRaOn = () => { if (RA.account) sync(RA.account, true); };
  if (withRa) whenRaOn();
}

addEventListener('hashchange', route);
pressed();
showRa(withRa);
route();
if (GAME.ra) startSync();
