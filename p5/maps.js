const ATLAS = {"castle":["Castle",[["Castle Gate",[["151-1-0",236,242]]],["Dungeon",[["152-1-0",499,270],["152-2-0",290,526]]],["Old Castle 1F",[["151-2-0",513,493]]],["Old Castle 2F",[["151-4-0",808,527]]],["Old Castle 3F",[["151-5-0",553,530],["151-5-1",607,530]]],["Hidden Room",[["151-13-0",81,208]]],["Roof",[["151-6-2",556,244]]],["Tower, Lower Level",[["151-7-0",278,302]]],["Tower, Middle Level",[["151-9-0",286,160]]],["Tower, Upper Level",[["151-10-0",284,288]]],["Throne Room",[["151-11-0",290,282],["151-11-1",292,444]]]]],"museum":["Museum",[["Museum 1F",[["153-2-0",425,555]]],["Museum 2F",[["153-3-0",708,583]]],["Central Garden",[["153-5-0",283,480]]],["Treasure Hall Lounge",[["153-6-0",608,570]]],["Treasure Hall Gallery",[["153-7-1",533,292]]],["Main Treasure Hall",[["153-9-0",327,319],["153-9-1",390,384],["153-9-2",390,384]]]]],"bank":["Bank",[["Front Hall",[["154-2-0",514,484],["154-2-1",514,483]]],["Banker Passageway",[["154-3-1",533,464],["154-3-2",511,509]]],["Laundering Office",[["154-11-0",228,405],["154-11-1",229,411]]],["Underground Vault",[["154-5-0",840,900]]],["Vault 1F",[["154-7-0",242,265],["154-7-1",286,557]]],["Vault 2F",[["154-8-0",481,276],["154-8-1",481,276]]],["Vault 3F",[["154-9-0",282,821],["154-9-1",282,822]]]]],"pyramid":["Pyramid",[["Desert Town",[["155-13-0",370,300]]],["Great Corridor",[["155-2-1",156,900]]],["Underground Cavern",[["155-5-0",102,114],["155-5-1",183,150],["155-5-2",217,200],["155-5-3",274,275]]],["Underground Passage",[["155-11-0",285,279],["155-11-1",284,280],["155-11-2",285,279]]],["Chamber of Sarcophagi",[["155-8-0",134,138],["155-8-1",206,184],["155-8-2",141,227],["155-8-3",189,206]]],["Chamber of Rejection",[["155-7-0",525,782],["155-7-1",525,784]]],["Chamber of Guilt",[["155-3-0",334,533],["155-3-1",334,533]]],["Chamber of Sanctuary",[["155-4-0",689,550],["155-4-1",689,706]]],["Chamber of Emptiness",[["155-9-0",277,436]]]]],"spaceport":["Spaceport",[["Facility Passageway",[["156-3-0",616,377],["156-3-1",614,514]]],["Barracks",[["156-13-0",806,807]]],["Facility Surroundings",[["156-4-0",557,601]]],["Export Line",[["156-7-0",292,828]]],["Production Line",[["156-8-0",550,297]]],["Disposal Line",[["156-9-0",677,526]]],["Transfer Line",[["156-5-0",520,427],["156-6-0",573,538]]]]],"casino":["Casino",[["Main Floor",[["157-3-0",283,537],["157-3-1",277,537]]],["Staff Passageway",[["157-5-0",556,553],["157-5-1",561,557]]],["Dice Game",[["157-7-0",297,273]]],["Dice Game, Staff Passageway",[["157-8-0",553,548],["157-8-1",553,548]]],["Slot Room",[["157-9-0",565,255],["157-9-1",565,275]]],["High Limit Lobby",[["157-11-0",281,275]]],["House of Darkness",[["157-12-0",826,282]]]]],"cruiser":["Cruiser",[["Entrance to Central Hall",[["159-3-0",850,683],["159-3-1",850,683]]],["Mid Starboard Hallway",[["159-20-0",649,804]]],["Pool Deck",[["159-10-0",521,293]]],["Upper Starboard Hallway",[["159-25-0",900,544]]],["Entertainment Hall",[["159-7-0",255,387],["159-7-1",255,387]]],["Lower Port Hallway",[["159-30-0",772,782]]],["Side Deck",[["159-11-2",196,47]]],["Mid Port Hallway",[["159-35-0",357,852]]],["Engine Room",[["159-13-0",250,548]]]]],"mementos":["Mementos",[["Entrance",[["190-1-0",105,100]]],["Platforms",[["190-2-0",59,217],["190-3-0",59,217],["190-51-0",34,209],["190-61-0",58,377]]]]],"depths":["Depths of Mementos",[["Depths of Mementos",[["161-2-1",554,552],["161-2-2",554,552],["161-3-0",524,538],["161-4-1",534,558],["161-4-2",534,558],["161-5-0",293,859],["161-6-0",391,455],["161-6-1",520,559],["161-8-0",288,583],["161-9-0",292,430],["161-10-0",257,842]]],["Qliphoth World",[["160-2-0",232,382],["160-3-0",293,566],["160-4-0",225,557],["160-4-2",271,544],["160-5-0",156,272],["160-10-0",412,322]]]]]};
const ATLASDAYS = {"p5r":{"0412":["castle",1,1],"0415":["castle",0,3],"0420":["castle",2,10],"0422":["castle",8,10],"0516":["museum",0,0],"0518":["museum",0,2],"0519":["museum",2,3],"0520":["museum",3,5],"0523":["museum",5,5],"0620":["bank",0,0],"0623":["bank",0,6],"0725":["pyramid",0,1],"0726":["pyramid",1,8],"0915":["spaceport",0,0],"0923":["spaceport",0,6],"1029":["casino",0,1],"1031":["casino",1,4],"1101":["casino",5,6],"1124":["cruiser",0,0],"1203":["cruiser",0,8],"1224":["depths",0,1]},"p5":{"0411":["castle",0,1],"0412":["castle",1,1],"0415":["castle",0,3],"0420":["castle",2,4],"0422":["castle",4,10],"0516":["museum",0,0],"0518":["museum",0,2],"0519":["museum",2,3],"0520":["museum",3,3],"0521":["museum",4,5],"0620":["bank",0,0],"0621":["bank",0,2],"0623":["bank",3,6],"0725":["pyramid",0,1],"0802":["pyramid",0,6],"0807":["pyramid",7,8],"0915":["spaceport",0,0],"1004":["spaceport",0,3],"1007":["spaceport",4,6],"1029":["casino",0,1],"1102":["casino",1,4],"1103":["casino",5,6],"1124":["cruiser",0,0],"1130":["cruiser",0,4],"1201":["cruiser",5,8],"1224":["depths",0,1]}};
let drawn;
const atlas = () => drawn || (drawn = makeAtlas());
function makeAtlas() {
  const base = (G.art || 'ui/').replace(/ui\/$/, 'maps/'), plan = ATLASDAYS[G.art ? 'p5r' : 'p5'];
  const first = { ...Object.fromEntries(Object.entries(plan).reverse().map(([k, [p]]) => [p, k])), mementos: '0507' };
  /* Mementos: areas and rest areas of every path, and where the requests are. */
  const PATHS = [['Qimranut', 2, []], ['Aiyatsbus', 7, [4]], ['Chemdah', 8, [5]], ['Kaitul', 10, [6]], ['Akzeriyyuth', 12, [4, 8]], ['Adyeshach', 13, [5, 9]], ['Sheriruth', 14, [6, 10]], ['Iweleth', 1, []], ['Da’at', 16, [5, 11]]];
  const TRY = { '0906': [['Akzeriyyuth', 5, 'Winners Don’t Use Cheats, first meeting']] };
  const stop = r => { const m = r.at.match(/^(.+) (\d+)$/); return m && PATHS.some(p => p[0] === m[1]) ? [[m[1], +m[2], r.t]] : []; };
  const tracks = (list, hits) => `<ul class="tracks">${list.map(([n, c, rest]) => `<li><b>${n}</b><ol style="--n:${c}">${Array.from({ length: c }, (_, i) => { const a = i + 1, h = hits.filter(x => x[0] === n && x[1] === a), r = rest.includes(a); return `<li class="${h.length ? 'hit' : r ? 'rest' : ''}"${h.length || r ? ` title="${esc(h.length ? h.map(x => x[2]).join(', ') : 'Rest Area')}"` : ''}>${a}</li>`; }).join('')}</ol></li>`).join('')}</ul><p class="trackey"><span><i class="hit"></i>Request Target</span><span><i class="rest"></i>Rest Area</span></p>`;
  const runs = () => [...req.filter(r => r.d === cur).flatMap(stop), ...(TRY[cur] || [])];
  function metro() {
    const l = runs(), at = PATHS.map(p => l.some(x => x[0] === p[0]));
    if (!l.length) return '';
    return `<section class="slab maps"><h2>Mementos Map</h2><div>${tracks(PATHS.slice(at.indexOf(true), at.lastIndexOf(true) + 1).filter(p => p[0] !== 'Iweleth'), l)}<p class="go"><button data-atlas="mementos">Every Path and Room</button></p></div></section>`;
  }
  const whole = () => tracks(PATHS.filter(([n]) => n === 'Iweleth' ? near('1224') : req.some(r => r.at.startsWith(n + ' ') && near(r.o))), req.filter(r => near(r.o) && !S.req[slug(r.t)]).flatMap(stop));
  const sheets = (p, from = 0, to = 99) => (p === 'mementos' ? [{ t: 'Every Path', f: ['paths'], n: '', html: 1 }] : []).concat(ATLAS[p][1].slice(from, to + 1).flatMap(([t, fs]) => fs.map((f, i) => ({ t, f, n: fs.length > 1 ? `Part ${i + 1} of ${fs.length}` : '' }))));
  const img = s => s.html ? whole() : `<img src="${base}${s.f[0]}.webp" width="${s.f[1]}" height="${s.f[2]}" alt="Map of ${esc(s.t)}">`;
  const note = (p, s) => p === 'mementos' ? s.html ? 'Rest areas work like safe rooms. Red stops are requests you have not finished.' : 'Light stairs lead up and dark ones down. Every other floor changes each time, so only these rooms have a map.' : G.art && p !== 'depths' ? 'Drawn for the original game. Royal adds a few rooms, mostly around the Will Seeds.' : '';
  let at = 0, open = null, big = 0;
  const today = () => plan[cur] && sheets(...plan[cur]);
  function inner() {
    const l = today(), s = l[at];
    return `<div class="mapbar"><button data-map="-1" aria-label="Previous map" ${at ? '' : 'disabled'}>◀</button><p><b>${esc(s.t)}</b>${s.n ? `<small>${s.n}</small>` : ''}</p><button data-map="1" aria-label="Next map" ${at < l.length - 1 ? '' : 'disabled'}>▶</button></div><button class="mapview" data-atlas="${plan[cur][0]}" aria-label="Open ${esc(s.t)} at full size">${img(s)}</button>${l.length > 1 ? `<p class="mapn">${at + 1} of ${l.length}</p>` : ''}`;
  }
  function slab() {
    if (!plan[cur]) return metro();
    at = 0;
    return `<section class="slab maps"><h2>${ATLAS[plan[cur][0]][0]} Maps</h2><div id="daymap">${inner()}</div></section>`;
  }
  const box = document.createElement('dialog');
  box.id = 'atlas';
  document.body.append(box);
  function draw() {
    const l = sheets(open), s = l[big], e = note(open, s);
    box.innerHTML = `<div class="atop"><h2>${ATLAS[open][0]}</h2><button data-shut>Close</button></div><nav>${l.map((x, i) => x.t === l[i - 1]?.t ? '' : `<button data-sheet="${i}" aria-pressed="${x.t === s.t}">${esc(x.t)}</button>`).join('')}</nav><div class="abig">${img(s)}</div><div class="afoot"><button data-big="-1" aria-label="Previous map" ${big ? '' : 'disabled'}>◀</button><p><b>${esc(s.t)}</b>${s.n ? ` <small>${s.n}</small>` : ''}</p><button data-big="1" aria-label="Next map" ${big < l.length - 1 ? '' : 'disabled'}>▶</button>${e ? `<small class="anote">${e}</small>` : ''}</div>`;
  }
  function show(p, f) { open = p; big = Math.max(0, sheets(p).findIndex(s => s.f[0] === f)); draw(); if (!box.open) box.showModal(); }
  function row() {
    const l = Object.keys(ATLAS).filter(p => near(first[p]));
    return l.length ? `<b>Maps</b>${l.map(p => `<button data-atlas="${p}">${ATLAS[p][0]}</button>`).join('')}` : '';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (e.target === box) return box.close();
    if (!b) return;
    if (b.dataset.map) { at += +b.dataset.map; $('daymap').innerHTML = inner(); }
    else if (b.dataset.atlas) show(b.dataset.atlas, b.classList.contains('mapview') ? today()[at].f[0] : '');
    else if (b.dataset.sheet) { big = +b.dataset.sheet; draw(); }
    else if (b.dataset.big) { big += +b.dataset.big; draw(); }
    else if ('shut' in b.dataset) box.close();
  });
  box.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!d) return;
    e.stopPropagation();
    if (sheets(open)[big + d]) { big += d; draw(); }
  });
  return { slab, row };
}
