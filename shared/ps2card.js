'use strict';
const PS2 = (() => {
  const text = b => new TextDecoder('latin1').decode(b).split('\0')[0];
  const title = b => b && b.length >= 260 ? new TextDecoder('shift_jis').decode(b.slice(192, 260)).split('\0')[0].normalize('NFKC').trim() : '';

  function card(raw) {
    const h = new DataView(raw.buffer, raw.byteOffset);
    const page = h.getUint16(40, true), perCluster = h.getUint16(42, true), clusters = h.getUint32(48, true), first = h.getUint32(52, true), root = h.getUint32(60, true);
    const pages = clusters * perCluster, step = Math.floor(raw.length / pages), size = page * perCluster, n = size / 4;
    if (step < page) throw Error('That memory card file is cut short.');
    const cluster = i => {
      const out = new Uint8Array(size);
      for (let p = 0; p < perCluster; p++) { const at = (i * perCluster + p) * step; out.set(raw.subarray(at, at + page), p * page); }
      return out;
    };
    const word = (i, w) => { const c = cluster(i); return new DataView(c.buffer).getUint32(w * 4, true); };
    const next = i => { const b = Math.floor(i / n); return word(word(h.getUint32(80 + Math.floor(b / n) * 4, true), b % n), i % n); };
    const read = (at, length) => {
      const out = new Uint8Array(length);
      for (let done = 0; done < length;) {
        out.set(cluster(first + at).subarray(0, Math.min(size, length - done)), done);
        done += size;
        const f = next(at);
        if (done >= length || !(f & 0x80000000) || f === 0xffffffff) break;
        at = f & 0x7fffffff;
      }
      return out;
    };
    const list = (at, count) => {
      const d = read(at, count * 512), v = new DataView(d.buffer), out = [];
      for (let i = 0; i < count; i++) {
        const o = i * 512, mode = v.getUint16(o, true), name = text(d.subarray(o + 64, o + 96));
        if (mode & 0x8000 && name !== '.' && name !== '..') out.push({ name, dir: !!(mode & 0x20), length: v.getUint32(o + 4, true), at: v.getUint32(o + 16, true) });
      }
      return out;
    };
    return list(root, word(first + root, 1)).filter(d => d.dir).map(d => {
      const files = list(d.at, d.length), get = f => f && read(f.at, f.length);
      return { name: d.name, title: title(get(files.find(f => f.name === 'icon.sys'))), data: get(files.find(f => f.name === d.name)) };
    }).filter(s => s.data);
  }

  function psu(raw) {
    const v = new DataView(raw.buffer, raw.byteOffset), name = text(raw.subarray(64, 96)), files = {};
    for (let o = 512; o + 512 <= raw.length;) {
      const mode = v.getUint16(o, true), length = v.getUint32(o + 4, true);
      if (!(mode & 0x8000)) break;
      if (mode & 0x10) { files[text(raw.subarray(o + 64, o + 96))] = raw.slice(o + 512, o + 512 + length); o += 512 + Math.ceil(length / 1024) * 1024; } else o += 512;
    }
    return files[name] ? [{ name, title: title(files['icon.sys']), data: files[name] }] : [];
  }

  return {
    saves(buffer, filename) {
      const raw = new Uint8Array(buffer);
      if (text(raw.subarray(0, 27)) === 'Sony PS2 Memory Card Format') return card(raw);
      if (/\.psu$/i.test(filename)) return psu(raw);
      return [{ name: filename, title: '', data: raw }];
    }
  };
})();
