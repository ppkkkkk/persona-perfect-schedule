'use strict';
const $ = id => document.getElementById(id);
const { days, ach, req, boss, who, where, night, tv, comp, num, answer } = DATA;
const byKey = Object.fromEntries(days.map(d => [d.k, d]));
const achBy = Object.fromEntries(ach.map(a => [a.id, a]));
const reqBy = Object.fromEntries(req.map(r => [r.n, r]));
const MONTHS = [['04', 'April'], ['05', 'May'], ['06', 'June'], ['07', 'July'], ['08', 'August'], ['09', 'September'], ['10', 'October'], ['11', 'November'], ['12', 'December'], ['01', 'January'], ['03', 'March']];
const SHORT = { '01': 'Jan', '03': 'Mar', '04': 'Apr', '05': 'May', '06': 'Jun', '07': 'Jul', '08': 'Aug', '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec' };
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SLOTS = [['school', 'School'], ['day', 'Daytime'], ['eve', 'Evening'], ['dark', 'Dark Hour'], ['late', 'Late Night']];
const GOAL = [['Academics', 260], ['Charm', 80], ['Courage', 80]];
const STATUS = [
  ['学力', [20, 80, 140, 200, 260], ['Slacker', 'Average', 'Above Average', 'Smart', 'Intelligent', 'Genius']],
  ['魅力', [15, 30, 45, 65, 80], ['Plain', 'Unpolished', 'Confident', 'Smooth', 'Popular', 'Charismatic']],
  ['勇気', [15, 30, 45, 65, 80], ['Timid', 'Ordinary', 'Determined', 'Tough', 'Fearless', 'Badass']]];
days.reduce((last, d) => d.s ||= GOAL.map(([n], j) => d.st.reduce((sum, z) => sum + [...z[1].matchAll(new RegExp(`${n} \\+(\\d+)`, 'g'))].reduce((t, m) => t + +m[1], 0), last[j])), [0, 0, 0]);
const ABBR = { Hierophant: 'Hiero', Temperance: 'Temp', 'Hanged Man': 'Hanged', Priestess: 'Priest', Magician: 'Mag', Strength: 'Str', Chariot: 'Char', Hermit: 'Herm', Emperor: 'Emp', Empress: 'Empr' };
const VIEWS = ['calendar', 'achievements', 'requests', 'links', 'compendium', 'bosses', 'shadows', 'answer', 'exams', 'town', 'rules', 'save'];
const GROUPS = [['miss', 'Missable'], ['story', 'Story and Bosses'], ['link', 'Social Links'], ['comp', 'Compendium'], ['weapon', 'Weapons'], ['other', 'Requests and Extras'], ['plus', 'New Game+'], ['answer', 'The Answer']];

const dateOf = k => new Date(+k.slice(0, 2) < 4 ? 2010 : 2009, +k.slice(0, 2) - 1, +k.slice(2));
const nice = k => `${SHORT[k.slice(0, 2)]} ${+k.slice(2)}`;
const pad = n => String(n).padStart(3, '0');
const yen = n => '¥' + n.toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const EMPTY = { day: {}, step: {}, ra: {}, req: {}, boss: {}, per: {}, art: {}, ans: {} };
let S = structuredClone(EMPTY);
const clean = o => {
  const s = structuredClone(EMPTY);
  for (const g in s) for (const k in (o && typeof o[g] === 'object' && o[g]) || {}) if (o[g][k]) s[g][k] = g === 'art' ? String(o[g][k]).replace(/\D/g, '') : 1;
  const v = o && o.save, num = x => Math.max(0, Math.floor(+x) || 0);
  if (v && /^\d{4}$/.test(v.k) && Array.isArray(v.stats) && v.ranks) {
    s.save = { k: v.k, lv: num(v.lv), yen: num(v.yen), stats: [0, 1, 2].map(i => num(v.stats[i])), ranks: {} };
    for (const a in DATA.num) if (v.ranks[a]) s.save.ranks[a] = Math.min(10, num(v.ranks[a]));
  }
  return s;
};
try { S = clean(JSON.parse(localStorage.getItem('p3fes-schedule'))); } catch (e) {}
const save = () => { try { localStorage.setItem('p3fes-schedule', JSON.stringify(S)); } catch (e) {} };
const set = (group, key, on) => {
  if (on) S[group][key] = 1; else delete S[group][key];
  save();
};

const firstOpen = () => days[Math.min(days.length - 1, days.findLastIndex(d => S.day[d.k]) + 1)].k;
let withRa = false, blind = false;
try { blind = localStorage.getItem('p3fes-blind') === '1'; } catch (e) {}
const near = k => !blind || !k || dateOf(k) <= dateOf(firstOpen());
const ended = () => !blind || firstOpen() === days.at(-1).k;
function shade() {
  document.documentElement.classList.toggle('blind', blind);
  document.documentElement.classList.toggle('ended', ended());
}
const hushed = a => blind && !S.ra[a.id] && !(a.day ? near(a.day) : a.g === 'comp' || ended());
try {
  const o = localStorage.getItem('p3fes-achievements');
  withRa = o ? o === '1' : Object.keys(S.ra).length > 0;
} catch (e) {}
const steps = d => withRa ? d.st : d.st.filter(z => !z[3]);
const raOf = d => withRa && d.ra || [];
let cur = firstOpen();
let month = cur.slice(0, 2);
const filters = { ra: 'all', rq: 'all' };
let group = 'miss';

function moon(phase, lit = '#ffc64a', dark = '#03293f') {
  const r = 10, waxing = phase <= .5, f = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const rx = Math.abs(1 - 2 * f) * r, bulge = f > .5;
  const outer = waxing ? 1 : 0, inner = bulge ? outer : 1 - outer;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${dark}"/><path fill="${lit}" d="M12 2A${r} ${r} 0 0 ${outer} 12 22A${rx} ${r} 0 0 ${inner} 12 2Z"/></svg>`;
}

const linkName = l => l.r === 'ST' ? `${l.a}, Spend Time` : l.r === 'DT' ? `${l.a}, Sunday Date` : `${l.a} ${l.r}${l.also ? ' and ' + l.also : ''}`;
const cellLink = d => {
  if (d.link) {
    const a = `<span class="f">${d.link.a}</span><span class="s">${ABBR[d.link.a] || d.link.a}</span> `;
    return a + (d.link.r === 'ST' ? 'Time' : d.link.r === 'DT' ? 'Date' : `<b>${d.link.r}</b>`);
  }
  if (d.exam) return 'Exam';
  const s = steps(d).find(z => z[0] === 'day' && !['req', 'due', 'tv', 'flag'].includes(z[2]));
  if (d.k === '0304') return 'Farewells';
  if (d.k === '0305') return 'Graduation';
  if (!s) return d.full ? '' : steps(d).length < d.st.length ? 'Free' : 'Story';
  if (/^Film/.test(s[1])) return 'Film';
  if (/^Summer school/.test(s[1])) return 'Summer School';
  if (/^Sports t/.test(s[1])) return 'Sports';
  if (/Oracle/.test(s[1])) return 'Oracle';
  if (/film/.test(s[1])) return 'Film';
  if (/Naganaki|bathroom/.test(s[1])) return 'Shrine';
  return s[2] === 'story' ? 'Story' : 'Free';
};
const cellNight = d => {
  if (d.full) return [d.full, 'tar'];
  if (d.tar) return [d.tar, 'tar'];
  if (d.link && d.link.a === 'Hermit') return ['Online', ''];
  if (d.eve) return [{ Tower: 'Mutatsu', Devil: 'Tanaka' }[d.eve] || d.eve, ''];
  const e = steps(d).find(z => z[0] === 'eve' && ['walk', 'flag', 'req'].includes(z[2]));
  if (e) return [e[2] === 'walk' ? 'Koromaru' : e[2] === 'req' ? 'Dorm' : 'Talk', ''];
  return ['', ''];
};

function drawGrid() {
  shade();
  const list = days.filter(d => d.k.slice(0, 2) === month);
  document.body.dataset.side = MONTHS.find(m => m[0] === month)[1];
  $('mname').innerHTML = `${MONTHS.find(m => m[0] === month)[1]}<small>${+month < 4 ? 2010 : 2009}</small>`;
  $('months').innerHTML = MONTHS.map(([m, n]) => {
    const all = days.filter(d => d.k.startsWith(m)), done = all.filter(d => S.day[d.k]).length;
    return `<button data-m="${m}" aria-pressed="${m === month}" aria-label="${n}, ${done} of ${all.length} days done" style="--w:${done / all.length * 100}%">${SHORT[m]}</button>`;
  }).join('');
  const lead = dateOf(list[0].k).getDay();
  $('grid').innerHTML = '<span></span>'.repeat(lead) + list.map(d => {
    if (!near(d.k)) {
      const w = dateOf(d.k).getDay();
      return `<button class="day shut ${w === 0 ? 'sun' : ''}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${WEEK[w]} ${nice(d.k)}, locked"><span class="t"><span class="n">${+d.k.slice(2)}</span></span>${LOCK}</button>`;
    }
    const w = dateOf(d.k).getDay(), [n, nc] = cellNight(d);
    const cls = ['day', w === 0 && 'sun', d.hol && 'hol', 'full' in d && 'full', d.due && 'due', d.open && 'opens', S.day[d.k] && 'past'].filter(Boolean).join(' ');
    const label = `${WEEK[w]} ${nice(d.k)}${d.link ? ', ' + linkName(d.link) : ''}${n ? ', ' + n : ''}${raOf(d).length ? ', achievement' : ''}${d.open ? ', new requests' : ''}${d.due ? ', requests expire' : ''}`;
    return `<button class="${cls}" data-k="${d.k}" aria-pressed="${d.k === cur}" aria-label="${esc(label)}">
      <span class="t"><span class="n">${+d.k.slice(2)}</span>${moon(d.m)}</span>
      <span class="l">${cellLink(d)}</span>
      <span class="e ${nc}">${esc(n)}</span>
      ${raOf(d).length ? `<span class="b">${d.ra.some(i => achBy[i].g !== 'miss') ? '<i></i>' : ''}${d.ra.filter(i => achBy[i].g === 'miss').slice(0, 2).map(i => `<span class="${S.ra[i] ? 'got' : ''}">${icon(achBy[i])}</span>`).join('')}</span>` : ''}
    </button>`;
  }).join('');
}

const ART = 'https://media.retroachievements.org/Badge/';
const colour = new Set(ach.filter(a => !a.grey).map(a => String(a.ico))), grey = new Set(ach.filter(a => a.grey).map(a => String(a.ico)));
function icon(a) {
  const id = String(S.art[a.id] || a.ico), on = S.ra[a.id];
  if (colour.has(id)) return `<img src="icons/${id}.png" alt="" width="64" height="64">`;
  const own = grey.has(id) ? `icons/${id}.png` : `icons/${a.ico}.png`;
  return `<img class="own" src="${on ? `${ART}${id}.png` : grey.has(id) ? own : `${ART}${id}_lock.png`}" data-own="${own}" alt="" width="64" height="64">`;
}
const type = n => `<i class="ty" style="--i:url(ui/${n.toLowerCase()}.png)"></i>`;
const bring = partyOf(['Yukari', 'Junpei', 'Akihiko', 'Mitsuru', 'Aigis', 'Koromaru', 'Ken', 'Shinjiro', 'Metis']);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 26);
const box = (g, key, on, inner, cls = '') => `<label class="step ${cls}"><input type="checkbox" data-g="${g}" data-key="${key}" ${on ? 'checked' : ''}><span>${inner}</span></label>`;
const badge = (a) => `<div class="badge ${S.ra[a.id] ? 'got' : ''}">${icon(a)}<div><h3>${esc(a.n)}</h3><p><b>${esc(a.d)}</b> ${a.p} points.</p>${a.tip ? `<p>${esc(a.tip)}</p>` : ''}${box('ra', a.id, S.ra[a.id], 'Unlocked')}</div></div>`;

const afterOf = r => r.a.length ? `After handing in ${r.a.map(n => '#' + pad(n)).join(' and ')}` : '';
function reqLine(n, open) {
  const r = reqBy[n], extra = open ? [r.due && `Due ${nice(r.due)}`, afterOf(r)].filter(Boolean).join('. ') : '';
  return `<li><b>#${pad(n)}</b><span>${esc(r.t)}${extra ? `<small>${extra}</small>` : ''}</span></li>`;
}

const FACES = Object.keys(CAST);
function figure(name, d) {
  const keys = FACES.filter(k => new RegExp(`\\b${k}\\b`, 'i').test(name));
  if (!keys.length) return '';
  if (keys[0] === 'bunkichi') keys.reverse();
  const k = d.k, off = dateOf(k).getDay() === 0 || d.hol, warm = k >= '0601' && k < '1001';
  return `<i class="fig n${keys.length}" aria-hidden="true">${keys.map(key => {
    const o = CAST[key], x = [off && (k >= '0429' && k < '1001' ? 'cs' : 'cw'), off && 'c', warm ? 's' : 'w', 'x'].find(n => n && o[n]), [w, h, hx, top] = o[x];
    return `<img src="../shared/cast3/${key}-${x}.webp" alt="" width="${w}" height="${h}" style="--x:${hx};--t:${top}" >`;
  }).join('')}</i>`;
}
const ICON = { class: 'school', exam: 'exam', call: 'phone', tv: 'tv', req: 'quest', walk: 'ride', free: 'clear', prep: 'job', due: 'quest', story: 'book', flag: 'Expression', night: 'Moon', tar: 'dungeon', boss: 'Strike' };
const RAISES = { Academics: 'Knowledge', Charm: 'Understanding', Courage: 'Courage' };
function wording(t, kind) {
  const ask = /^(\w+) (question|exam): (.+?)\.(?: (Charm \+2)\.)?$/.exec(t);
  if (ask) return [`Answer “${ask[3]}”`, ask[2] === 'exam' ? `${ask[1]} exam.` : `${ask[4]}. ${ask[1]}.`];
  if (kind === 'walk') { const more = t.split('. ').slice(1).join('. '); return ['Walk Koromaru', more]; }
  if (kind === 'night' || kind === 'free' && t.startsWith('Free evening')) { const i = t.indexOf('. '); return [t.slice(0, i), kind === 'night' ? 'Rank up, or spend time together if there is nothing new yet.' : t.slice(i + 2)]; }
  const gain = /^(.*?)\. ((?:Academics|Charm|Courage) \+\d.*)$/.exec(t);
  return gain ? [gain[1], gain[2]] : [t, ''];
}
function iconOf(t, kind) {
  if (/^Study/.test(t)) return 'study';
  if (/^Sleep/.test(t)) return 'Moon';
  if (/^Film festival|film/.test(t)) return 'movie';
  if (/shrine/i.test(t) && kind === 'do') return 'shrine';
  if (kind === 'night') return /Tower/.test(t) ? 'Tower' : 'Devil';
  if (/^Free evening/.test(t)) return 'dungeon';
  const stat = /(Academics|Charm|Courage) \+\d/.exec(t);
  if (stat && kind !== 'class') return RAISES[stat[1]];
  return ICON[kind] || 'quest';
}
function stepHtml(d, z) {
  const [, t, kind] = z;
  if (kind === 'note') return `<p class="note">${esc(t)}</p>`;
  const id = `${d.k}-${slug(t)}`;
  if (t === '@link') {
    const l = d.link;
    const fig = figure(who[l.a], d);
    return `<div class="lk ${fig ? 'has' : ''} ${fig.includes('fig n2') ? 'pair' : ''}">${fig}${box('step', id, S.step[id], `<b>${glyph(l.a)}${linkName(l)}</b><span class="where">${who[l.a]}. ${where[l.a]}.</span>`)}
      ${l.p ? `<span class="need">Carry ${/^E/.test(l.a) ? 'an' : 'a'} ${l.a} Persona. <button data-arcana="${l.a}">Find One</button></span>` : ''}
      ${l.init ? `<span class="need">${esc(l.init)}.</span>` : ''}
      ${l.ans.length ? `<ol>${l.ans.map(a => `<li>${esc(a)}</li>`).join('')}</ol>` : ''}</div>`;
  }
  if (t.startsWith('@req')) {
    const r = reqBy[+t.slice(4)];
    return box('req', r.n, S.req[r.n], `${glyph('quest')}<b>#${pad(r.n)} ${esc(r.t)}</b><span class="sub">${esc(r.h)}${r.due ? ` Due ${nice(r.due)}.` : ''}</span>`);
  }
  const fig = kind === 'night' || kind === 'flag' && !(z[0] === 'day' && d.link) && !(z[0] === 'eve' && d.st.some(x => x[2] === 'night')) ? figure(t.replace(/\(.*?\)/g, '').split('.')[0], d) : '';
  const [main, sub] = wording(t, kind), body = `${glyph(iconOf(t, kind))}${esc(main)}${sub ? `<span class="sub">${esc(sub)}</span>` : ''}`;
  return fig ? `<div class="talk">${fig}${box('step', id, S.step[id], body, kind)}</div>` : box('step', id, S.step[id], body, kind);
}

let spoil = false;
try { spoil = localStorage.getItem('p3fes-spoilers') === '1'; } catch (e) {}
const spoilSwitch = () => `<button class="switch" data-spoil role="switch" aria-checked="${spoil}"><i></i>Boss Spoilers</button>`;
const hits = (name, list, cls) => list ? `<p class="hits"><b>${name}</b>${list.map(x => `<i class="${cls}">${type(x)}${x}</i>`).join('')}</p>` : '';
const shown = new Set();
const open = key => spoil || shown.has(key);
const reveal = key => `<button class="reveal" data-show="${key}">Show Boss Spoilers</button>`;
const bossKey = b => 'b' + b[0] + slug(b[1]);
const bossInfo = b => `${b.w || b.x ? hits('Weak To', b.w, 'weak') + hits('Avoid', b.x, 'bad') : b.f ? '' : '<p>No weakness.</p>'}
  ${bring(b.p)}<p>${esc(b.t)}</p>
  ${b.f ? `<table><thead><tr><th>Form</th><th>Avoid</th></tr></thead><tbody>${b.f.map(([form, x]) => `<tr><td>${form}</td><td>${/^(Slash|Strike|Pierce|Fire|Ice|Elec|Wind|Light|Dark)$/.test(x) ? `<i class="bad">${type(x)}${x}</i>` : x}</td></tr>`).join('')}</tbody></table>` : ''}`;
const bossGoal = b => !withRa ? '' : ach.filter(a => a.g === 'miss' && a.day === b[0] && new RegExp('^Defeat (the )?([\\w ]+ and )?' + b[1].split(/,| and /)[0] + 's?\\b').test(a.d) || a.d.includes('defeat Strength and Fortune') && /Strength|Fortune/.test(b[1])).map(a => `<p class="goal"><b>For ${esc(a.n)}:</b> ${esc(a.d)}</p>`).join('');
const bossTag = b => `<p class="tag">Level ${b[3].lv}<span>${b[3].hp}</span></p>`;
const bossCard = b => `<div class="foe"><h4>${esc(b[1])}${b[2] ? `<small>${b[2]}</small>` : ''}</h4>${bossTag(b)}${bossGoal(b)}${open(bossKey(b)) ? bossInfo(b[3]) : reveal(bossKey(b))}</div>`;
function bossSlot(d) {
  const next = days[days.indexOf(d) + 1], eve = d.st.some(z => z[2] === 'prep');
  const list = boss.filter(b => b[0] === d.k || eve && next && b[0] === next.k);
  return list.length ? `<div class="foes"><div class="fhead"><h3>${eve ? 'Tomorrow’s Bosses' : 'Bosses'}</h3>${spoilSwitch()}</div>${list.map(bossCard).join('')}</div>` : '';
}
function drawBosses() {
  const n = boss.filter(b => S.boss[slug(b[1])]).length;
  $('bscount').textContent = withRa ? `${n} of ${boss.length} analyzed. Let the analysis finish on each one before you win.` : `${boss.length} bosses, in the order of the calendar.`;
  document.querySelector('.bossbar [data-spoil]').setAttribute('aria-checked', spoil);
  const next = blind ? climbs.findLast(c => near(c[0])) : climbs.find(c => !S.day[c[0]]);
  $('bslater').innerHTML = laterLine(boss.filter(b => !near(b[0])).length, 'bosses appear');
  $('bosstower').innerHTML = `<h3>Tartarus</h3>${!next ? blind ? '<p>It opens later.</p>' : '<p>Every climb is done.</p>' : `<p>${blind ? 'Latest' : 'Next'} climb: <button data-go="${next[0]}">${nice(next[0])}</button> ${next[1]}F to ${next[2]}F.</p>`}${blind && !next ? '' : tower(next, !blind || ended())}`;
  $('bosslist').innerHTML = MONTHS.map(([m, name]) => {
    const list = boss.filter(b => b[0].startsWith(m) && near(b[0]));
    return list.length ? `<h3>${name}</h3><div class="bossgrid">${list.map(b => `<div ${b[2] ? `data-in="${blockAt(parseInt(b[2]))}"` : ''} class="foes ${withRa && S.boss[slug(b[1])] ? 'got' : ''}"><h4>${esc(b[1])}<small>${b[2] || (b[0] === '1122' ? '' : byKey[b[0]].full ? 'Full Moon' : '')}</small></h4>
      <p class="when"><button data-go="${b[0]}">${nice(b[0])}</button>${withRa ? `<label><input type="checkbox" data-g="boss" data-key="${slug(b[1])}" ${S.boss[slug(b[1])] ? 'checked' : ''}>Analyzed</label>` : ''}</p>
      ${bossTag(b)}${bossGoal(b)}${open(bossKey(b)) ? bossInfo(b[3]) : reveal(bossKey(b))}</div>`).join('')}</div>` : '';
  }).join('');
}

const BLOCKS = [['Thebel', 2, 16, 0, 94], ['Arqa', 17, 64, 57, 97], ['Yabbashah', 65, 114, 130, 91], ['Tziah', 115, 164, 203, 94], ['Harabah', 165, 214, 256, 99], ['Adamah', 215, 264, 327, 98]];
const LABEL = [0, 63, 128, 193, 258, 325];
const climbs = days.map(d => { const m = d.st.map(z => /^Tartarus: \w+, (\d+)F to (\d+)F/.exec(z[1])).find(Boolean); return m ? [d.k, +m[1], +m[2]] : d.k === '0131' ? [d.k, 255, 264] : null; }).filter(Boolean);
const climbOf = k => climbs.find(c => c[0] === k);
const blockAt = f => BLOCKS.findIndex(b => f <= b[2]);
function tower(c, whole) {
  const now = c ? blockAt(c[1]) : 6, top = BLOCKS[whole ? 5 : Math.min(5, now + 1)];
  return `<div class="tower ${whole ? 'whole' : ''}" style="--h:${top[3] + top[4]}">${BLOCKS.map(([name, lo, hi, y, h], i) => {
    if (!whole && i > now + 1) return '';
    const cls = i < now ? 'lit' : i === now ? 'now' : 'dim', known = whole || i <= now;
    const count = boss.filter(b => b[2] && blockAt(parseInt(b[2])) === i).length;
    const at = LABEL[i], label = known ? `<b>${name}</b><span>${i === now && !whole ? `${c[1]}F to ${c[2]}F` : `${lo}F to ${hi}F`}</span>${whole ? `<small>${count} bosses</small>` : ''}` : '';
    return `<img class="blk ${cls}" src="ui/block${i + 1}.png" alt="" width="184" height="${h}" style="--y:${y}">${label ? (whole ? `<button data-block="${i}" class="lab ${cls}" style="--y:${at}">${label}</button>` : `<p class="lab ${cls}" style="--y:${at}">${label}</p>`) : ''}`;
  }).join('')}${c ? `<img class="arrow" src="ui/arrow.png" alt="" width="46" height="39" style="--y:${LABEL[now] + 26}">` : ''}</div>`;
}

function drawStatus() {
  const k = near(cur) ? cur : firstOpen(), i = days.indexOf(byKey[k]), was = days[i - 1]?.s || [0, 0, 0];
  $('status').innerHTML = `<h3>Status<small>${k === cur ? 'By Tonight' : `By ${nice(k)}`}</small></h3>${STATUS.map(([jp, cap, names], j) => {
    const v = days[i].s[j], r = cap.filter(c => v >= c).length, up = v - was[j];
    return `<div><i lang="ja" aria-hidden="true">${jp}</i><p><b>${GOAL[j][0]}${up && was[j] < cap[4] ? `<em>+${up}</em>` : ''}</b><span class="cells" aria-hidden="true">${names.map((_, x) => `<s${x === r ? ' class="on"' : ''}></s>`).join('')}</span><strong>${names[r]}</strong><small>${r < 5 ? `${cap[r] - v} more for ${names[r + 1]}` : 'Max'}</small></p></div>`;
  }).join('')}`;
}

function drawPanel(focus) {
  drawStatus();
  const d = byKey[cur], i = days.indexOf(d), full = 'full' in d;
  const slots = SLOTS.map(([s, n]) => [s, n, steps(d).filter(z => z[0] === s)]).filter(x => x[2].length);
  const plain = raOf(d).map(id => achBy[id]).filter(a => a.g !== 'miss');
  if (!near(cur)) {
    $('panel').className = 'panel';
    $('panel').innerHTML = `<div class="phead"><h2>${+cur.slice(0, 2)}/${+cur.slice(2)}</h2><p><b>${WEEK[dateOf(cur).getDay()]}</b></p></div>${closedDay(nice(firstOpen()))}`;
    $('panel').scrollTop = 0;
    if (focus && innerWidth <= 1060) $('panel').scrollIntoView({ block: 'start' });
    return;
  }
  $('panel').className = 'panel' + (full ? ' isfull' : '');
  $('panel').innerHTML = `
    <div class="phead"><h2>${+cur.slice(0, 2)}/${+cur.slice(2)}</h2><p><b>${WEEK[dateOf(cur).getDay()]}</b>${full ? 'Full Moon' : +cur.slice(0, 2) === 3 ? 'Epilogue' : `Full Moon in ${d.fm} ${d.fm === 1 ? 'Day' : 'Days'}`}${d.hol ? `<br>${d.hol}` : ''}</p>${moon(d.m, '#ffc64a', full ? '#00291e' : '#0d4766')}</div>
    <div class="pnav"><button id="pprev" ${i ? '' : 'disabled'}>Previous</button><button id="pdone" aria-pressed="${!!S.day[cur]}">${S.day[cur] ? 'Day Done' : blind && cur === firstOpen() ? 'Open Next Day' : 'Finish This Day'}</button><button id="pnext" ${i < days.length - 1 && near(days[i + 1].k) ? '' : 'disabled'}>Next</button></div>
    ${raOf(d).filter(id => achBy[id].g === 'miss').map(id => badge(achBy[id])).join('')}
    ${bossSlot(d)}
    ${d.open ? `<div class="new"><h3>New Requests</h3><p>Take them from Elizabeth in the Velvet Room.</p><ul>${d.open.map(n => reqLine(n, true)).join('')}</ul></div>` : ''}
    ${slots.map(([s, n, z]) => `<div class="slot ${s}"><h3>${n}</h3>${s === 'dark' && climbOf(d.k) ? `${tower(climbOf(d.k))}<button class="look" data-shadows="${BLOCKS[blockAt(climbOf(d.k)[1])][0]}">Shadows in ${BLOCKS[blockAt(climbOf(d.k)[1])][0]}</button>` : ''}${z.map(x => stepHtml(d, x)).join('')}</div>`).join('')}
        ${i === days.length - 1 ? '<div class="more"><h3>The Answer</h3><p>The story goes on for Aigis on March 31.</p><button data-view="answer">Open The Answer</button></div>' : ''}
    ${plain.length ? `<div class="more"><h3>Achievements Today</h3>${plain.map(a => `<label class="${S.ra[a.id] ? 'got' : ''}">${icon(a)}<span><b>${esc(a.n)}</b><small>${esc(a.d)}${a.tip ? ' ' + esc(a.tip) : ''}</small></span><input type="checkbox" data-g="ra" data-key="${a.id}" ${S.ra[a.id] ? 'checked' : ''}></label>`).join('')}</div>` : ''}`;
  $('panel').scrollTop = 0;
  if (focus && innerWidth <= 1060) $('panel').scrollIntoView({ block: 'start' });
}

function go(k, focus = true) {
  if (!byKey[k]) return;
  cur = k; month = k.slice(0, 2);
  if (location.hash !== '#calendar' && location.hash !== '') location.hash = 'calendar';
  drawGrid(); drawPanel(focus);
}
const move = n => { const d = days[days.indexOf(byKey[cur]) + n]; if (d) go(d.k); };
function finish() {
  const on = !S.day[cur];
  set('day', cur, on);
  if (on && days.indexOf(byKey[cur]) < days.length - 1) move(1); else { drawGrid(); drawPanel(); }
}

function drawAch() {
  const got = ach.filter(a => S.ra[a.id]);
  $('racount').textContent = `${got.length} of ${ach.length} unlocked, ${got.reduce((s, a) => s + a.p, 0)} of ${ach.reduce((s, a) => s + a.p, 0)} points.`;
  const rank = a => a.day ? days.indexOf(byKey[a.day]) : 999;
  const of = g => ach.filter(a => a.g === g).sort((a, b) => rank(a) - rank(b));
  $('wall').innerHTML = GROUPS.flatMap(([g]) => of(g)).map(a => hushed(a) ? `<span class="hid">${LOCK}</span>` : `<a href="#achievements" data-jump="${a.id}" class="${a.g === 'miss' ? 'miss' : ''} ${S.ra[a.id] ? 'got' : ''}" aria-label="${esc(a.n)}">${icon(a)}</a>`).join('');
  $('groups').innerHTML = GROUPS.filter(([g]) => g !== 'answer' || ended()).map(([g, n]) => `<button data-group="${g}" aria-pressed="${g === group}">${n}<small>${of(g).filter(a => S.ra[a.id]).length}/${of(g).length}</small></button>`).join('');
  const quiet = of(group).filter(hushed).length;
  $('ralater').innerHTML = laterLine(quiet, 'achievements show up');
  const list = of(group).filter(a => !hushed(a) && (filters.ra === 'all' || (filters.ra === 'done') === !!S.ra[a.id]));
  $('ralist').innerHTML = list.map(a => `
    <li id="a${a.id}" class="${S.ra[a.id] ? 'got' : ''}">${icon(a)}
    <div><h3>${esc(a.n)}</h3><p><b>${esc(a.d)}</b></p>${a.tip ? `<p>${esc(a.tip)}</p>` : ''}<p>${a.day ? `<button data-go="${a.day}">${nice(a.day)}</button> ` : a.g === 'comp' ? '<button data-view="compendium">Compendium</button> ' : ''}${a.p} points${a.ng ? ', new game only' : ''}</p></div>
    <input type="checkbox" data-g="ra" data-key="${a.id}" aria-label="Unlocked ${esc(a.n)}" ${S.ra[a.id] ? 'checked' : ''}></li>`).join('');
  $('ranone').hidden = list.length > 0 || quiet > 0;
}

function drawReq() {
  const n = req.filter(r => S.req[r.n]).length, q = $('rqq').value.trim().toLowerCase(), f = filters.rq;
  $('rqcount').textContent = `${n} of 98 handed in.${ended() ? ' Number 55 needs New Game+.' : ''}`;
  const known = req.filter(r => near(r.o));
  $('rqlater').innerHTML = laterLine(req.length - known.length, 'requests open');
  const list = known.filter(r => (f === 'all' || (f === 'done' && S.req[r.n]) || (f === 'open' && !S.req[r.n]) || (f === 'due' && r.due)) && `${pad(r.n)} ${r.t} ${r.h}`.toLowerCase().includes(q));
  $('rqlist').innerHTML = list.map(r => `<li class="${S.req[r.n] ? 'got' : ''}"><input type="checkbox" data-g="req" data-key="${r.n}" aria-label="Handed in number ${r.n}" ${S.req[r.n] ? 'checked' : ''}><span class="no">${pad(r.n)}</span><div><b>${esc(r.t)}</b><p>${esc(r.h)}</p><p><button data-go="${r.k}">Do on ${nice(r.k)}</button><button class="from" data-go="${r.o}" title="${afterOf(r)}">Opens ${nice(r.o)}</button>${r.due ? `<span class="due">Due ${nice(r.due)}</span>` : ''}</p></div></li>`).join('');
  $('rqnone').hidden = list.length > 0 || !known.length;
}

function linkDays() {
  const at = {};
  for (const d of days) if (d.link) {
    const put = (a, r) => ((at[a] ||= {})[r] = d.k);
    if (/^\d+$/.test(d.link.r)) put(d.link.a, d.link.r);
    if (d.link.also) put(...d.link.also.split(' '));
  }
  return at;
}
const late = (a, r, k) => !!S.save && dateOf(k) < dateOf(S.save.k) && (S.save.ranks[a] || 0) < r;
const reached = (a, r, k) => S.save && dateOf(k) <= dateOf(S.save.k) ? (S.save.ranks[a] || 0) >= r : !!S.day[k] || !!S.save && (S.save.ranks[a] || 0) >= r;
function drawLinks() {
  const at = linkDays();
  const behind = Object.keys(at).some(a => Object.keys(at[a]).some(r => late(a, +r, at[a][r])));
  $('lknote').textContent = behind ? 'Red ranks should be higher by now, going by your save.' : '';
  const ranks = Array.from({ length: 10 }, (_, i) => i + 1), met = Object.keys(at).filter(a => near(at[a][1]));
  $('lklater').innerHTML = laterLine(Object.keys(at).length - met.length, 'Social Links open');
  $('ranks').innerHTML = `<thead><tr><th class="name"></th>${ranks.map(r => `<th>${r === 10 ? 'Max' : r}</th>`).join('')}</tr></thead><tbody>${met.map(a => `<tr><th class="name arc">${glyph(a)}${a}<small>${who[a]}</small>${figure(who[a], byKey[cur])}</th>${ranks.map(r => {
    const k = at[a][r];
    if (!near(k)) return `<td class="shut">${LOCK}</td>`;
    return `<td><button data-go="${k}" class="${late(a, r, k) ? 'late' : reached(a, r, k) ? 'got' : r === 10 ? 'max' : ''}" aria-label="${a} rank ${r}, ${nice(k)}">${nice(k)}</button></td>`;
  }).join('')}</tr>`).join('')}</tbody>`;
  $('eves').innerHTML = ['Tower', 'Devil'].map(a => `<div><h4>${glyph(a)}${a}: ${who[a]}</h4><p>${where[a]}.</p><ul>${night.filter(n => n.a === a).map(n => `<li><b>${n.r}</b><span>${n.init ? esc(n.init) : n.ans.length ? n.ans.map(esc).join('<br>') : 'Any answer'}</span></li>`).join('')}</ul></div>`).join('');
}

const inBook = ps => ps.filter(p => S.per[slug(p[0])]).length;
function drawBook() {
  const all = comp.flatMap(c => c[1]);
  $('pcount').textContent = `${inBook(all)} of ${all.length} registered.`;
  $('book').innerHTML = comp.map(([a, ps]) => `<div class="${inBook(ps) === ps.length ? 'all' : ''}"><h3 class="arc"><i>${num[a]}</i>${glyph(a)}${a}<span>${inBook(ps)}/${ps.length}</span></h3>${ps.map(([n, lv, note]) => `<label><input type="checkbox" data-g="per" data-key="${slug(n)}" ${S.per[slug(n)] ? 'checked' : ''}><span><b>${esc(n)}</b>${note ? `<small>${esc(note)}</small>` : ''}</span><em>${lv}</em><button data-fuse="${esc(n)}" aria-label="Fuse ${esc(n)}">Fuse</button></label>`).join('')}</div>`).join('');
}
function register(key) {
  const mark = (name, on) => set('ra', ach.find(a => a.n === name).id, on);
  const [a, ps] = comp.find(c => c[1].some(p => slug(p[0]) === key));
  mark(`The ${a} Arcana`, inBook(ps) === ps.length);
  mark('The Sea of Souls', comp.every(c => inBook(c[1]) === c[1].length));
}

const longDay = k => `${WEEK[dateOf(k).getDay()]}, ${MONTHS.find(m => m[0] === k.slice(0, 2))?.[1] || 'February'} ${+k.slice(2)}`;
const placeOf = k => (days.find(d => dateOf(d.k) >= dateOf(k)) || days.at(-1)).k;
let found = [];
function saveCard(v, i) {
  const at = linkDays(), before = days.filter(d => dateOf(d.k) < dateOf(v.k)).at(-1), plan = before?.s;
  const rows = [...new Set([...Object.keys(at), ...Object.keys(v.ranks)])].map(a => {
    const want = Math.max(0, ...Object.keys(at[a] || {}).filter(r => dateOf(at[a][r]) < dateOf(v.k)).map(Number));
    return [a, v.ranks[a] || 0, want];
  }).filter(r => r[1] || r[2]);
  return `<div class="save"><h4>${longDay(v.k)}</h4>
    <p>Level ${v.lv}, ${yen(v.yen)}${v.per ? `, ${v.per.length} Personas registered` : ''}</p>
    <div class="two"><table><thead><tr><th>Stat</th><th>Yours</th><th>Schedule</th></tr></thead><tbody>${GOAL.map(([n], j) => `<tr class="${plan && v.stats[j] < plan[j] ? 'late' : ''}"><td>${n}</td><td>${v.stats[j]}</td><td>${plan ? plan[j] : ''}</td></tr>`).join('')}</tbody></table>
    <table><thead><tr><th>Social Link</th><th>Yours</th><th>Schedule</th></tr></thead><tbody>${rows.map(([a, r, w]) => `<tr class="${r < w ? 'late' : ''}"><td>${a}</td><td>${r === 10 ? 'Max' : r || 'Not Started'}</td><td>${w === 10 ? 'Max' : w || ''}</td></tr>`).join('')}</tbody></table></div>
    ${i === undefined ? '' : `<button data-use="${i}">Use This Save</button>`}</div>`;
}
function drawSave() {
  $('cards').innerHTML = found.length ? found.map(saveCard).join('') : S.save ? `<p><b>Save in Use</b></p>${saveCard(S.save)}` : '';
}
async function openCard(file) {
  found = [];
  try {
    if (file.size > 70e6) throw Error('That file is too big for a memory card.');
    const all = PS2.saves(await file.arrayBuffer(), file.name).map(P3Save.read).filter(Boolean);
    found = all.filter(v => !v.answer);
    if (!found.length) throw Error(all.length ? 'Saves from The Answer cannot be read yet, but you can tick its steps in The Answer tab.' : 'No Persona 3 FES save was found in that file.');
    $('cardmsg').textContent = found.length === 1 ? 'Found one save.' : `Found ${found.length} saves. Pick the one you are playing.`;
  } catch (e) { $('cardmsg').textContent = e instanceof RangeError ? 'That file could not be read. Choose a PS2 memory card.' : e.message; }
  drawSave();
}
function useSave(v) {
  S.save = { k: v.k, lv: v.lv, yen: v.yen, stats: v.stats, ranks: v.ranks };
  S.day = {};
  for (const d of days) if (dateOf(d.k) < dateOf(v.k)) S.day[d.k] = 1;
  const names = comp.flatMap(c => c[1]).map(p => p[0]);
  for (const n of v.per) if (names.includes(n)) S.per[slug(n)] = 1;
  save();
  found = [];
  $('cardmsg').textContent = '';
  go(placeOf(v.k));
}

function stopHtml(door, x, i) {
  const key = slug(door + (x.f || i)), a = withRa && x.a && achBy[x.a], see = !x.p || open(key), hide = x.s && !see;
  return `<li class="stop ${S.ans[key] ? 'got' : ''}"><span class="fno">${x.f}</span><div>
    ${box('ans', key, S.ans[key], hide ? 'Story Boss' : esc(x.n))}
    ${see ? `<p>${esc(x.t)}</p>` : ''}
    ${see && x.p ? `${x.lv ? `<p><b>Around Level</b> ${x.lv}</p>` : ''}${bring(x.p)}` : !see && x.lv ? `<p><b>Around Level</b> ${x.lv}</p>` : ''}
    ${see && x.e ? `<table class="ene"><thead><tr><th>Shadow</th><th>HP</th><th>Weak To</th><th>Avoid</th></tr></thead><tbody>${x.e.map(e => `<tr><th>${esc(e.n)}${e.q > 1 ? ` ×${e.q}` : ''}</th><td>${e.hp.toLocaleString('en-US')}</td><td>${(e.w || []).map(w => `<i class="weak">${type(w)}${w}</i>`).join('') || 'Nothing'}</td><td>${(e.x || []).map(w => `<i class="bad">${type(w)}${w}</i>`).join('') || 'Nothing'}</td></tr>`).join('')}</tbody></table>` : ''}
    ${x.g && !hide ? `<p><b>Reward:</b> ${esc(x.g)}.</p>` : ''}
    ${see ? '' : reveal(key)}
    ${a && !hide ? `<label class="anach ${S.ra[a.id] ? 'got' : ''}">${icon(a)}<span><b>${esc(a.n)}</b><small>${a.p} points</small></span><input type="checkbox" data-g="ra" data-key="${a.id}" aria-label="Unlocked ${esc(a.n)}" ${S.ra[a.id] ? 'checked' : ''}></label>` : ''}
  </div></li>`;
}
function drawAnswer() {
  const all = answer.flatMap(([d, , st]) => st.map((x, i) => slug(d + (x.f || i))));
  const got = ach.filter(a => a.g === 'answer' && S.ra[a.id]).length;
  $('ancount').textContent = `${all.filter(k => S.ans[k]).length} of ${all.length} steps done${withRa ? `, ${got} of 24 achievements` : ''}.`;
  document.querySelector('#v-answer .anbar [data-spoil]').setAttribute('aria-checked', spoil);
  $('doors').innerHTML = answer.map(([d, sub, st, prep]) => {
    const n = st.filter((x, i) => S.ans[slug(d + (x.f || i))]).length;
    return `<section class="door ${n === st.length ? 'all' : ''}"><h3>${d}<small>${sub}</small><em>${n}/${st.length}</em></h3><div class="prep"><h4>Before You Go</h4><ul>${prep.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><ul>${st.map((x, i) => stopHtml(d, x, i)).join('')}</ul></section>`;
  }).join('');
}

function redraw() { const pane = $('panel').scrollTop; if (view === 'calendar') { drawPanel(); $('panel').scrollTop = pane; } else DRAW[view](); }

function drawExams() {
  const T = [['May', '05', '0525', '80 Academics (rank 3) by May 17.'], ['July', '07', '0724', '155 Academics by July 13.'], ['October', '10', '1019', 'Max Academics by October 12.'], ['December', '12', '1221', 'Max Academics.']];
  const here = days.filter(d => near(d.k));
  $('exlater').innerHTML = blind ? `<p class="later">${LOCK}Later answers open with their days.</p>` : '';
  $('terms').innerHTML = T.filter(([, m]) => here.some(d => d.exam && d.k.startsWith(m))).map(([n, m, res, goal]) => `<div><h3>${n}</h3><p class="goal">${goal} Results on ${nice(res)}.</p><dl>${here.filter(d => d.exam && d.k.startsWith(m)).flatMap(d => d.st.filter(z => z[2] === 'exam' && / exam: /.test(z[1])).map(z => {
    const [s, a] = z[1].split(' exam: ');
    return `<dt>${nice(d.k)}, ${s}</dt><dd>${esc(a.replace(/\.$/, ''))}</dd>`;
  })).join('')}</dl></div>`).join('');
  $('quiz').innerHTML = here.flatMap(d => d.st.filter(z => / question: /.test(z[1])).map(z => {
    const [s, a] = z[1].split(' question: ');
    return `<li><button data-go="${d.k}">${nice(d.k)}</button><span>${esc(a.replace(/\. Charm \+2\.$/, ''))}<small>${s}</small></span></li>`;
  })).join('');
}

const GAIN = [
  ['Academics', [['Offer ¥100 at the shrine while Great', 4], ['Quiz Game at Game Panic, ¥3,000', 4], ['Study in your room during the day', 4], ['Offer ¥100 at the shrine while Good', 3], ['Prodigy Platter at Wakatsu, closed on Tuesday', 3], ['Summer school', 3], ['Study in your room at night', 2], ['Study in the library', 2], ['Stay awake in class', 2]]],
  ['Charm', [['Print Club at Game Panic, ¥1,500', 4], ['First place in an exam', 4], ['Pheromone Coffee at Chagall Café, ¥500', 2], ['Tuna at Hagakure', 2], ['Right answer in class', 2]]],
  ['Courage', [['Horror House at Game Panic, ¥3,000', 4], ['Karaoke at Mandragora, ¥800', 2], ['Mystery Burger at Wild-Duck Burger', 2], ['Odd medicine in the infirmary while Tired or Sick', 2]]]];
const TOWNWEEK = [['Sun', ['Karaoke'], '25% off at Be Blue V'], ['Mon', ['Print Club', 'Karaoke'], '25% off at the police station'], ['Tue', ['Horror House', 'Karaoke']], ['Wed', ['Quiz Game', 'Karaoke']], ['Thu', ['Print Club', 'Karaoke']], ['Fri', ['Horror House', 'Jack Frost Dolls in the crane game']], ['Sat', ['Quiz Game', 'Jack Frost Dolls in the crane game', 'Every item at the school store'], '25% off at the pharmacy']];
const SHOPS = [
  ['Paulownia Mall', [
    ['Police Station', '0422', 'Weapons and armor. Better stock as you level up. Closed in the evening.'],
    ['Aohige Pharmacy', '0422', 'Medicine ¥300, Revival Bead ¥1,200. Medical Powder ¥1,500 and Me Patra Gem ¥900 from level 14.'],
    ['Be Blue V', '0422', 'Bands that add 1 to a stat, ¥1,000. Bracers that boost one element, ¥7,000 from level 12 and ¥36,000 for the strong ones from level 26. Closed in the evening.'],
    ['Shinshoudo Antiques', '0609', 'Takes gems instead of money, and fuses Nihil weapons with Personas. A weapon takes two days.'],
    ['Game Panic', '0422', 'One game a day, each for a different stat. The crane game outside costs ¥200 and no time.'],
    ['Club Escapade', '0606', 'Evenings only, from Courage rank 2. Mutatsu sits here from Thursday to Sunday.']]],
  ['Iwatodai Station', [
    ['Octopia', '0422', 'Weird Takoyaki, ¥400. Maiko wants one.'],
    ['Hagakure, Wakatsu and Wild-Duck Burger', '0422', 'One dish each that raises a stat. Eating uses up the afternoon.'],
    ['Vending Machines', '0422', 'Every drink is ¥120.']]],
  ['Port Island Station', [
    ['Rafflesia', '0422', 'Flowers and vases for dates, ¥2,000 to ¥5,000.'],
    ['Screen Shot', '0422', 'One film for ¥1,500. In August a different festival film every day.']]],
  ['School and Dorm', [
    ['School Store', '0422', 'Bread and sandwiches from ¥80. The Book Cover is ¥5,000.'],
    ['Dorm Vending Machine', '0422', 'Mad Bull, SoBay and Cielo Mist, ¥120 each. Three SoBay are worth an Amrita Water at the fox shrine.']]]];
const GIRLS = [['Yuko', 'Strength'], ['Chihiro', 'Justice'], ['Fuuka', 'Priestess'], ['Yukari', 'Lovers'], ['Mitsuru', 'Empress']];
const GIFTS = [
  ['Brand Bag', 'Tanaka, Oct 25 or Dec 6', '¥10,000 or ¥20,000', 33332, '1025'], ['Brand Watch', 'Tanaka, Sep 6 or Oct 25', '¥10,000', 33232, '0906'], ['Brand Purse', 'Tanaka, Jun 14 or Jul 26', '¥5,980 or ¥7,980', 32232, '0614'],
  ['Teddy Bear', 'Shinshoudo Antiques', '2 Amethyst', 22222, '0609'], ['Perfume', 'Tanaka, Jun 7 or Jun 14', '¥3,980 or ¥5,980', 2032, '0607'], ['Glass Vase', 'Rafflesia', '¥5,000', 2320, '0422'], ['Japanese Doll', 'Shinshoudo Antiques', '2 Onyx', 2203, '0609'],
  ['Mini Cactus', 'Rafflesia', '¥4,000', 22200, '0422'], ['Kaleidoscope', 'Shinshoudo Antiques', '2 Aquamarine', 2202, '0609'], ['Book Cover', 'School store', '¥5,000', 2202, '0422'], ['Rose Bouquet', 'Rafflesia', '¥2,000', 2020, '0422'],
  ['Jack Frost Doll', 'Crane game, Fri and Sat', '¥200 a try', 2020, '0422'], ['Red Pine Bonsai', 'Rafflesia', '¥3,000', 202, '0422'], ['Ganesha Bank', 'Crane game', '¥200 a try', 2200, '0422'], ['Goggle-eyed Idol', 'Shinshoudo Antiques', '2 Turquoise', 3, '0609'], ['Lucky Charm', 'Fortunes at Naganaki Shrine', 'With a fortune', 2, '0422']];
const TRADES = [
  ['Snuff Soul', 'A little SP', '2 Emerald'], ['Chewing Soul', 'More SP', '3 Emerald'], ['Precious Egg', 'All SP, one ally', '2 Ruby, 1 Pearl'], ['Bead', 'All HP, one ally', '1 Opal, 1 Garnet'], ['Bead Chain', 'All HP, everyone', '2 Opal'], ['Balm of Life', 'Revives with full HP', '1 Pearl, 1 Garnet'],
  ['Homunculus', 'Takes an instant kill for you', '1 Diamond, 1 Sapphire'], ['Magic Mirror', 'Reflects magic once, everyone', '1 Sapphire, 1 Topaz'], ['Attack Mirror', 'Reflects physical once, everyone', '1 Diamond, 1 Opal'], ['Megido Gem', 'Almighty damage to all foes', '2 Garnet'], ['Traesto Gem', 'Leaves Tartarus', '2 Topaz'],
  ['Kings, one per suit', 'Persona stat +4 and Luck +2', '2 Onyx, and 1 Amethyst, Turquoise, Garnet or Aquamarine']];
const FOX = [['5 Rancid Gravy', '1 Soma'], ['2 Lucky Charm', '5 Pearl'], ['2 Agilao Gem', '1 Bead Chain'], ['3 SoBay', '1 Amrita Water'], ['20 Medicine', '10 Snuff Soul']];
const grid = (head, rows) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
function drawTown() {
  $('weekly').innerHTML = TOWNWEEK.map(([d, l, off]) => `<li><h4>${d}</h4>${off ? `<b>${off}</b>` : ''}${l.map(x => `<span>${x}</span>`).join('')}</li>`).join('');
  $('gain').innerHTML = GAIN.map(([n, l]) => `<div><h4>${n}</h4><ul>${l.map(([t, v]) => `<li><b>+${v}</b><span>${t}</span></li>`).join('')}</ul></div>`).join('');
  $('shops').innerHTML = SHOPS.map(([n, l]) => `<div><h4>${n}</h4><dl>${l.filter(x => near(x[1])).map(([t, k, x]) => `<dt>${t}${k > '0422' ? `<small>From ${nice(k)}</small>` : ''}</dt><dd>${x}</dd>`).join('')}</dl></div>`).join('');
  $('shopwrap').hidden = !near('0422');
  $('tvwrap').hidden = !near(tv[0][0]);
  const met = GIRLS.map(([n, a], i) => [n, i, days.find(d => d.link && d.link.a === a).k]).filter(([, , k]) => near(k));
  $('gifts').innerHTML = grid(['Gift', 'Where', 'Price', ...met.map(g => g[0])], GIFTS.filter(g => near(g[4])).map(([n, w, p, v]) => [`<b>${n}</b><small>${w}. ${p}.</small>`, w, p, ...met.map(([, i]) => { const x = String(v).padStart(5, '0')[i]; return x > 0 ? `<i class="like${x}">${x}</i>` : ''; })]));
  $('antiques').innerHTML = near('0609') ? `<h3>Gem Trades</h3><p class="lead">The trades worth your gems at Shinshoudo Antiques.</p><div class="ledger">${grid(['Trade', 'What It Does', 'Gems'], TRADES.map(([n, x, g]) => [`<b>${n}</b>`, x, g]))}</div>` : '';
  $('fox').innerHTML = grid(['You Give', 'You Get'], FOX.map(([a, b]) => [a, `<b>${b}</b>`]));
  $('tv').tBodies[0].innerHTML = tv.filter(t => near(t[0])).map(([k, t, p, buy, off]) => `<tr class="${buy ? 'buy' : off ? 'off' : ''}"><td>${nice(k)}</td><td>${esc(t)}${off ? ' (you are out that day)' : ''}</td><td>${yen(p)}</td></tr>`).join('');
}

const shades = shadowList({ list: SHADOWS, tabs: $('shtabs'), input: $('shq'), hits: (n, l, c) => hits(n, l, c), may: g => { const i = BLOCKS.findIndex(b => b[0] === g), c = climbs.find(x => blockAt(x[1]) === i); return near(c ? c[0] : days.at(-1).k); } });
const DRAW = { calendar: () => { drawGrid(); drawPanel(); }, achievements: drawAch, requests: drawReq, links: drawLinks, compendium: drawBook, bosses: drawBosses, shadows: shades.draw, answer: drawAnswer, exams: drawExams, town: drawTown, rules: () => {}, save: drawSave };
let view = 'calendar', whenRaOn = () => {};
function setBlind(on) {
  blind = on; try { localStorage.setItem('p3fes-blind', on ? '1' : '0'); } catch (e) {}
  shade();
  $('blind').setAttribute('aria-checked', on);
  if (on && !near(cur)) { cur = firstOpen(); month = cur.slice(0, 2); }
  DRAW[view]();
}
$('klock').innerHTML = LOCK; $('kmoon').innerHTML = moon(.35);
shade();
$('blind').setAttribute('aria-checked', blind);
function showRa(on) {
  withRa = on;
  document.documentElement.classList.toggle('no-ra', !on);
  $('raswitch').setAttribute('aria-checked', on);
}
function route() {
  hideTip();
  const h = location.hash.slice(1);
  const v = view = VIEWS.includes(h) && (withRa || h !== 'achievements') && (h !== 'answer' || ended()) ? h : 'calendar';
  if (h && h !== v) history.replaceState(null, '', '#' + v);
  for (const x of VIEWS) $('v-' + x).hidden = x !== v;
  for (const a of document.querySelectorAll('header nav a')) a.getAttribute('href') === '#' + (v === 'shadows' ? 'bosses' : v) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  for (const a of document.querySelectorAll('.duo a')) a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const tab = document.querySelector('header nav [aria-current]');
  tab.parentNode.scrollLeft = tab.offsetLeft - 60;
  document.body.className = v === 'links' || v === 'compendium' ? 'velvet' : '';
  document.body.dataset.side = v === 'calendar' ? MONTHS.find(m => m[0] === month)[1] : v === 'answer' ? 'March 31' : '';
  DRAW[v]();
}
const pressed = () => {
  for (const t of document.querySelectorAll('[data-tools]')) for (const b of t.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.f === filters[t.dataset.tools]);
};

let tipFor = '', touched = false;
function hideTip() { tipFor = ''; $('tip').hidden = true; }
function showTip(tile) {
  const a = achBy[tile.dataset.jump], t = $('tip');
  tipFor = tile.dataset.jump;
  t.innerHTML = `<h3>${esc(a.n)}</h3><p><b>${esc(a.d)}</b></p>${a.tip ? `<p>${esc(a.tip)}</p>` : ''}<p class="foot">${[a.day && nice(a.day), `${a.p} points`, a.g === 'miss' && 'Missable', a.ng && 'New Game Only', S.ra[a.id] && 'Unlocked'].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>`;
  placeTip(tile);
}
function showDay(cell) {
  const d = byKey[cell.dataset.k], t = $('tip');
  tipFor = cell.dataset.k;
  t.innerHTML = `${d.open ? `<h3 class="open">New Requests</h3><ul>${d.open.map(n => reqLine(n, true)).join('')}</ul>` : ''}${d.due ? `<h3 class="last">Last Day to Hand In</h3><ul>${d.due.map(n => reqLine(n)).join('')}</ul>` : ''}`;
  placeTip(cell);
}
function placeTip(tile) {
  const t = $('tip');
  t.hidden = false;
  const r = tile.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight, room = document.documentElement.clientWidth;
  t.style.left = `${Math.max(8, Math.min(room - w - 8, r.left + r.width / 2 - w / 2))}px`;
  t.style.top = `${r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0 ? r.top - 8 - h : r.bottom + 8}px`;
}
document.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; if (!e.target.closest('#wall a')) hideTip(); });
$('wall').addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a && e.pointerType !== 'touch') showTip(a); });
$('wall').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') hideTip(); });
const marked = e => { const c = e.target.closest('.day'); return c && near(c.dataset.k) && (byKey[c.dataset.k].open || byKey[c.dataset.k].due) ? c : null; };
$('grid').addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const c = marked(e); c ? showDay(c) : hideTip(); });
$('grid').addEventListener('pointerleave', hideTip);
$('grid').addEventListener('focusin', e => { const c = marked(e); if (c && c.matches(':focus-visible')) showDay(c); });
$('grid').addEventListener('focusout', hideTip);
$('wall').addEventListener('focusin', e => { const a = e.target.closest('a'); if (a && a.matches(':focus-visible')) showTip(a); });
$('wall').addEventListener('focusout', hideTip);
addEventListener('scroll', hideTip, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(); });

document.addEventListener('click', e => {
  const b = e.target.closest('button,a');
  if (!b) return;
  if (b.dataset.k) { hideTip(); go(b.dataset.k); }
  else if (b.dataset.go) go(b.dataset.go);
  else if (b.dataset.shadows) { shades.pick(b.dataset.shadows); location.hash = 'shadows'; scrollTo(0, 0); }
  else if (b.dataset.block) {
    const list = document.querySelectorAll(`[data-in="${b.dataset.block}"]`);
    document.querySelectorAll('[data-in]').forEach(x => x.classList.toggle('found', x.dataset.in === b.dataset.block));
    list[0].scrollIntoView({ block: 'start' });
  }
  else if (b.dataset.m) { month = b.dataset.m; drawGrid(); }
  else if (b.dataset.jump) {
    e.preventDefault();
    if (touched && tipFor !== b.dataset.jump) return showTip(b);
    hideTip(); filters.ra = 'all'; group = achBy[b.dataset.jump].g; pressed(); drawAch(); $('a' + b.dataset.jump).scrollIntoView({ block: 'center' }); }
  else if (b.dataset.show) { shown.add(b.dataset.show); const near = b.closest('.foe,.foes,.stop'), all = [...document.querySelectorAll('.foe,.foes,.stop')], at = all.indexOf(near); redraw(); const now = document.querySelectorAll('.foe,.foes,.stop')[at]; now.tabIndex = -1; now.focus({ preventScroll: true }); }
  else if ('spoil' in b.dataset) {
    spoil = !spoil;
    try { localStorage.setItem('p3fes-spoilers', spoil ? '1' : '0'); } catch (e2) {}
    const top = b.getBoundingClientRect().top;
    shown.clear();
    redraw();
    const again = document.querySelector(`#v-${view} [data-spoil]`);
    again.focus({ preventScroll: true });
    if (view !== 'calendar') scrollBy(0, again.getBoundingClientRect().top - top);
  }
  else if (b.dataset.group) { group = b.dataset.group; drawAch(); }
  else if (b.dataset.use) useSave(found[b.dataset.use]);
  else if (b.id === 'pick') $('cardfile').click();
  else if (b.dataset.view) location.hash = b.dataset.view;
  else if (b.dataset.f) { filters[b.closest('[data-tools]').dataset.tools] = b.dataset.f; pressed(); drawAch(); drawReq(); }
  else if (b.id === 'pprev') move(-1);
  else if (b.id === 'pnext') move(1);
  else if (b.id === 'pdone') finish();
  else if (b.id === 'resume') go(firstOpen());
  else if (b.id === 'blind') setBlind(!blind);
  else if (b.id === 'myday') go(firstOpen());
  else if (b.id === 'here') {
    const upto = days.slice(0, days.indexOf(byKey[cur])).filter(d => !S.day[d.k]);
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Mark ${upto.length} ${upto.length === 1 ? 'Day' : 'Days'} as Done`; return; }
    for (const d of upto) S.day[d.k] = 1;
    save(); go(cur);
  }
  else if (b.id === 'raswitch') {
    showRa(!withRa);
    try { localStorage.setItem('p3fes-achievements', withRa ? '1' : '0'); } catch (e2) {}
    drawGrid(); drawPanel();
    if (withRa) whenRaOn();
  }
  else if (b.id === 'mprev' || b.id === 'mnext') {
    const i = MONTHS.findIndex(m => m[0] === month) + (b.id === 'mnext' ? 1 : -1);
    if (MONTHS[i]) { month = MONTHS[i][0]; drawGrid(); }
  } else if (b.id === 'copy') {
    $('code').value = JSON.stringify(S);
    navigator.clipboard?.writeText($('code').value).then(() => { $('codemsg').textContent = 'Progress copied.'; }, () => { $('code').select(); $('codemsg').textContent = 'Copy the code from the box.'; });
  } else if (b.id === 'load') {
    try {
      const o = JSON.parse($('code').value);
      if (!o || typeof o.day !== 'object') throw 0;
      S = clean(o);
      save();
      cur = firstOpen(); month = cur.slice(0, 2);
      $('codemsg').textContent = `Progress loaded. Your next day is ${nice(cur)}.`;
    } catch (err) { $('codemsg').textContent = 'That code is not valid. Paste the whole thing.'; }
  }
});
document.addEventListener('change', e => {
  const { g, key } = e.target.dataset;
  if (!g) return;
  set(g, key, e.target.checked);
  if (!$('v-calendar').hidden) { if (g === 'ra') { drawGrid(); const row = e.target.closest('.badge,.more label'); row.classList.toggle('got', e.target.checked); row.querySelector('img').outerHTML = icon(achBy[key]); } }
  else if (view === 'answer') { drawAnswer(); document.querySelector(`#doors [data-key="${key}"]`).focus({ preventScroll: true }); }
  else if (g === 'boss') { drawBosses(); document.querySelector(`#bosslist [data-key="${key}"]`).focus({ preventScroll: true }); }
  else if (g === 'ra') drawAch();
  else if (g === 'req') drawReq();
  else if (g === 'per') { register(key); drawBook(); document.querySelector(`[data-key="${key}"]`).focus(); }
});
document.addEventListener('keydown', e => {
  if ($('v-calendar').hidden || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') move(-1);
  if (e.key === 'ArrowRight') move(1);
});
document.addEventListener('error', e => {
  const i = e.target;
  if (i.dataset && i.dataset.own && i.getAttribute('src') !== i.dataset.own) i.src = i.dataset.own;
}, true);

const same = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const dayIn = text => {
  const m = text.match(/\b(\d{1,2})\/(\d{1,2})\b/), w = text.match(/\b(jan|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2})\b/i);
  const mm = m ? m[1].padStart(2, '0') : w && Object.keys(SHORT).find(k => SHORT[k].toLowerCase() === w[1].toLowerCase());
  const k = mm && mm + (m || w)[2].padStart(2, '0');
  return byKey[k] ? k : '';
};
function startSync() {
  const GAME = 2657, form = $('rasync');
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
      const book = comp.find(([n]) => a.n === `The ${n} Arcana`);
      for (const [n] of book ? book[1] : a.n === 'The Sea of Souls' ? comp.flatMap(x => x[1]) : []) S.per[slug(n)] = 1;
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
      const list = await RA.unlocks(GAME, who);
      if (mine !== turn) return;
      if (who !== RA.account) { RA.connect(who.user, who.key); $('rakey').value = ''; }
      const { fresh, on, hard } = take(list);
      show();
      DRAW[view]();
      say(`${on} unlocked on RetroAchievements, ${hard} in hardcore. ${fresh ? `${fresh} new here.` : 'Nothing new.'}`);
      const text = await RA.playing(GAME).catch(() => '');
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

$('cardfile').addEventListener('change', e => { const f = e.target.files[0]; if (f) openCard(f); e.target.value = ''; });
$('rqq').addEventListener('input', drawReq);
addEventListener('hashchange', route);
pressed();
showRa(withRa);
route();
if (typeof RA !== 'undefined') startSync();
