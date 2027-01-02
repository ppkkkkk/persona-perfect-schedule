'use strict';
(() => {
  const book = FusionBook(FUSION), P = book.personas;
  const STATS = ['St', 'Ma', 'En', 'Ag', 'Lu'];
  const SPREAD = { 2: 'Normal Spread', 3: 'Triangle Spread', 4: 'Cross Spread', 5: 'Pentagon Spread', 6: 'Hexagon Spread' };
  const spread = book.spread || (n => SPREAD[n]);
  const notes = Object.fromEntries(comp.flatMap(([, ps]) => ps.map(p => [p[0], p[2]])));
  const has = n => !!S.per[slug(n)];
  const extra = book.dlc && $('fdlc'), off = n => !!P[n].dlc && !(extra && extra.checked), lot = () => book.names.filter(n => !off(n));
  const shut = n => off(n) || $('flock').checked && !!notes[n] && !has(n) && !(tab === 'recipes' && n === name);
  const level = () => Math.min(99, Math.max(1, +$('flv').value || 99));
  const allowed = n => (!$('fmine').checked || has(n)) && P[n].lv <= level() && !shut(n);
  const pool = () => book.names.filter(allowed);
  const sum = parts => parts.reduce((t, n) => t + P[n].lv, 0);
  let tab = 'recipes', name = '', trail = [], find = '', arcana = '', picks = book.trio ? ['', '', ''] : ['', ''], shown = 40, trios = null;

  const row = n => `<button data-fopen="${esc(n)}"><i>${P[n].a}</i><span>${esc(n)}</span><span class="${has(n) ? 'reg' : 'no'}"${has(n) ? ' title="Registered"' : ''}></span><em>${P[n].lv}</em></button>`;
  const part = n => `<button data-fopen="${esc(n)}" class="${has(n) ? 'has' : ''}">${esc(n)}<small>${P[n].a} ${P[n].lv}</small></button>`;
  const recipe = parts => `<div class="fr ${parts.length % 3 ? '' : 'three'}">${parts.map(part).join('')}</div>`;

  book.lock(shut);

  function listHtml() {
    const q = find.trim().toLowerCase(), list = lot().filter(n => (!arcana || P[n].a === arcana) && n.toLowerCase().includes(q) && P[n].lv <= level() && (!$('fmine').checked || has(n)));
    return `<div class="fl">${list.map(row).join('') || '<p>No Personas match. Raise the level or clear Only Registered.</p>'}</div>`;
  }
  function cardHtml() {
    const p = P[name], fixed = book.special[name], pairs = fixed ? [] : book.pairsFor(name, pool()).sort((x, y) => sum(x) - sum(y));
    const list = trios || [];
    return `<div class="fcard"><button class="fact" data-fback>Back</button>
      <h3>${esc(name)}<small>${p.a}, Level ${p.lv}${has(name) ? ', Registered' : ''}</small></h3>
      ${p.dlc ? '<p><b>DLC Persona.</b>' + (p.tr ? ' Its trait stays with it and cannot be passed on.' : '') + '</p>' : ''}${notes[name] ? `<p><b>${esc(notes[name])}.</b></p>` : ''}
      <div class="fst">${STATS.map((s, i) => `<span>${s}<b>${p.st[i]}</b></span>`).join('')}</div>
      <p>${Object.entries(p.rs).map(([k, v]) => `<b>${k}:</b> ${v.map(x => (book.icon ? book.icon(x) : '') + x).join(', ')}`).join('. ') || 'No resistances or weaknesses'}.</p>
      ${p.tr ? `<h4>Trait</h4><p class="ftr"><b>${esc(p.tr)}</b>${book.traits?.[p.tr] ? ` ${esc(book.traits[p.tr])}` : ''}</p>` : ''}
      <h4>Skills</h4><div class="fsk">${p.sk.map(([s, l]) => `<span>${book.skill ? book.skill(s) : ''}${esc(s)}${l ? `<small>Lv ${l}</small>` : ''}</span>`).join('')}</div>${p.ec ? `
      <h4>Electric Chair</h4><p>${esc(p.ec)}.</p>` : ''}
      <h4>How to Fuse</h4>
      ${fixed ? `<p><b>${spread(fixed.length)}</b></p>${recipe(fixed)}` : book.caught?.(name) ? '<p>Never comes out of a fusion. Catch it, and use it to move another Persona up or down inside its own Arcana.</p>' : `${book.extra[name] ? `<p><b>${SPREAD[book.extra[name].length]}</b></p>${recipe(book.extra[name])}` : ''}
        ${pairs.length ? `<p>${pairs.length} ${pairs.length === 1 ? 'pair' : 'pairs'}, lowest levels first. Marked names are registered.</p>${pairs.slice(0, shown).map(recipe).join('')}` : '<p>No pair works with these settings.</p>'}
        ${pairs.length > shown ? '<button class="fact" data-fmore>Show More</button>' : ''}
        ${!book.trio ? '' : `<h4>Triangle Spread</h4>${trios ? (list.length ? `<p>${list.length} ${list.length === 1 ? 'way' : 'ways'}, lowest levels first. Levels you have gained can change a result, so check your trio under Combine.</p>${list.slice(0, 60).map(recipe).join('')}` : '<p>No trio works with these settings.</p>') : '<button class="fact" data-ftrio>Show Triangle Spreads</button>'}`}`}
    </div>`;
  }
  function combineHtml() {
    const chosen = picks.filter(n => P[n]), three = chosen.length === 3;
    let out = '';
    if (chosen.length > 1) {
      const same = new Set(chosen).size < chosen.length, make = top => same ? '' : three ? book.trio(...chosen, top) : book.pair(...chosen);
      const high = [...chosen].sort((x, y) => P[y].lv - P[x].lv)[0], r = make();
      const turns = three && !same ? chosen.map(n => [n, make(n)]).filter(([n, v]) => v !== r && n !== high) : [];
      book.lock(off);
      const later = make();
      book.lock(shut);
      out = `<div class="fout">${r ? `<b>${esc(r)}</b>${P[r].a}, Level ${P[r].lv}${notes[r] ? `. ${esc(notes[r])}` : ''}<br><button data-fopen="${esc(r)}">Open ${esc(r)}</button>` : '<b>No Result</b>These Personas cannot be fused together.'}</div>
        ${later && later !== r ? `<p>Once you unlock ${esc(later)}, this makes ${esc(later)} instead. ${esc(notes[later] || '')}${notes[later] ? '.' : ''}</p>` : ''}
        ${turns.map(([n, v]) => `<p>If ${esc(n)} has the highest level of the three right now, you get ${v ? `<b>${esc(v)}</b>` : 'nothing'} instead.</p>`).join('')}`;
    } else if (chosen.length) {
      const all = pool().filter(n => n !== chosen[0]).map(n => [n, book.pair(chosen[0], n)]).filter(x => x[1]).sort((x, y) => P[x[1]].lv - P[y[1]].lv);
      out = `<h4>What ${esc(chosen[0])} Makes</h4><p>With each Persona on the left, you get the one on the right.</p>${all.map(x => recipe(x)).join('') || '<p>Nothing with these settings.</p>'}`;
    }
    return `<div class="fcard"><p>${book.trio ? 'Pick two Personas, or three for a Triangle Spread.' : 'Pick two Personas.'}</p>${picks.map((v, i) => `<p><input type="text" list="fnames" data-fpick="${i}" value="${esc(v)}" placeholder="${['First Persona', 'Second Persona', 'Third Persona (Optional)'][i]}" aria-label="${['First Persona', 'Second Persona', 'Third Persona, optional'][i]}"></p>`).join('')}<div id="fres">${out}</div><datalist id="fnames">${lot().map(n => `<option value="${esc(n)}">`).join('')}</datalist></div>`;
  }
  function draw(top) {
    for (const t of document.querySelectorAll('[data-ftab]')) t.setAttribute('aria-selected', t.dataset.ftab === tab);
    $('fbox').innerHTML = tab === 'combine' ? combineHtml() : name ? cardHtml() : `<div class="ffind"><input type="text" id="ffind" value="${esc(find)}" placeholder="Search Personas" aria-label="Search Personas"><select id="farc" aria-label="Arcana"><option value="">All Arcana</option>${(book.races || book.arcana).filter(a => lot().some(n => P[n].a === a)).map(a => `<option ${a === arcana ? 'selected' : ''}>${a}</option>`).join('')}</select></div><div id="flist">${listHtml()}</div>`;
    if (top) $('fbox').scrollTop = 0;
  }
  function open(to) {
    if (S.save && !$('flv').dataset.set) $('flv').value = S.save.lv;
    if (!$('flv').value) $('flv').value = 99;
    if (to?.name) { tab = 'recipes'; if (name) trail.push(name); name = to.name; shown = 40; trios = null; }
    if (to?.arcana) { tab = 'recipes'; name = ''; trail = []; find = ''; arcana = to.arcana; }
    $('fusion').hidden = false;
    $('fuse').setAttribute('aria-expanded', true);
    draw(!!to);
  }
  function close() { $('fusion').hidden = true; $('fuse').setAttribute('aria-expanded', false); $('fuse').focus({ preventScroll: true }); }

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'fuse') $('fusion').hidden ? open() : close();
    else if (b.id === 'fclose') close();
    else if (b.dataset.fuse) { e.preventDefault(); trail = []; name = ''; open({ name: b.dataset.fuse }); }
    else if (b.dataset.arcana) open({ arcana: b.dataset.arcana });
    else if (b.dataset.ftab) { tab = b.dataset.ftab; draw(true); }
    else if (b.dataset.fopen) open({ name: b.dataset.fopen });
    else if ('fback' in b.dataset) { name = trail.pop() || ''; shown = 40; trios = null; draw(true); }
    else if ('fmore' in b.dataset) { shown += 100; draw(); }
    else if ('ftrio' in b.dataset) {
      b.textContent = 'Working It Out';
      b.disabled = true;
      setTimeout(() => { trios = book.triosFor(name, pool()).sort((x, y) => sum(x) - sum(y)); draw(); }, 30);
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('fusion').hidden) close(); });
  $('fbox').addEventListener('input', e => {
    if (e.target.id === 'ffind') { find = e.target.value; $('flist').innerHTML = listHtml(); }
    else if (e.target.id === 'farc') { arcana = e.target.value; $('flist').innerHTML = listHtml(); }
    else if (e.target.dataset.fpick) {
      const i = +e.target.dataset.fpick, v = e.target.value.trim().toLowerCase();
      picks[i] = lot().find(n => n.toLowerCase() === v) || '';
      const t = document.createElement('div');
      t.innerHTML = combineHtml();
      $('fres').innerHTML = t.querySelector('#fres').innerHTML;
    }
  });
  if (extra) {
    try { extra.checked = localStorage.getItem('fusion-dlc') === '1'; } catch {}
    extra.addEventListener('change', () => {
      try { localStorage.setItem('fusion-dlc', extra.checked ? 1 : 0); } catch {}
      if (name && off(name)) { name = ''; trail = []; }
      trail = trail.filter(n => !off(n));
      picks = picks.map(n => P[n] && !off(n) ? n : '');
      if (!extra.checked && arcana === 'World') arcana = '';
      trios = null;
      draw();
    });
  }
  for (const id of ['fmine', 'flock']) $(id).addEventListener('change', () => { trios = null; draw(); });
  $('flv').addEventListener('input', () => { $('flv').dataset.set = 1; trios = null; draw(); });
})();
