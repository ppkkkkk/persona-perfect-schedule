'use strict';
const P3Save = (() => {
  const PERSONAS = 'Orpheus|Susano-o|Flauros|Loki|Nekomata|Pyro Jack|Jack Frost|Scathach|Rangda|Nata Taishi|Cu Chulainn|Ose|Kusi Mitama|Apsaras|Laksmi|Parvati|Kikuri-Hime|Sati|Sarasvati|Unicorn|Cybele|Skadi|Hariti|Kali|Ganga|Taraka|Lamia|Odin|King Frost|Okuninushi|Kingu|Raja Naga|Forneus|Kohryu|Mithra|Daisoujou|Ananta|Omoikane|Principality|Raphael|Titania|Oberon|Narcissus|Queen Mab|Leanan Sidhe|Pixie|Uriel|Surt|Throne|Ares|Titan|Chimera|Ara Mitama|Valkyrie|Melchizedek|Dominion|Siegfried|Virtue|Power|Archangel|Angel|Alilat|Arahabaki|Nebiros|Decarabia|Kurama Tengu|Yomotsu Shikome|Naga|Norn|Atropos|Orobas|Lachesis|Saki Mitama|Eligor|Clotho|Fortuna|Thor|Bishamonten|Take-Mikazuchi|Jikokuten|Hanuman|Koumokuten|Zouchouten|Attis|Vasuki|Orthrus|Take-Minakata|Ubelluris|Inugami|Thanatos|Alice|Seth|Mot|Samael|Vetala|Loa|Pale Rider|Michael|Byakko|Suzaku|Seiryu|Nigi Mitama|Genbu|Beelzebub|Mother Harlot|Abaddon|Lilith|Incubus|Succubus|Lilim|Chi You|Shiva|Masakado|Seiten Taisei|Yamatano-Orochi|Oumitsunu|Helel|Sandalphon|Black Frost|Garuda|Kaiwan|Ganesha|Nandi|Chernobog|Dionysus|Narasimha|Girimehkala|Gurr|Legion|Berith|Saturnus|Vishnu|Barong|Jatayu|Horus|Quetzalcoatl|Yatagarasu|Messiah|Asura|Metatron|Satan|Gabriel|Hokuto Seikun|Trumpeter|Anubis|Slime|Hua Po|High Pixie|Yaksini|Shiisaa|Thoth|Alp|Mothman|Kumbhanda|Empusa|Rakshasa|Hecatoncheires|Hell Biker|Ghoul|Yurlungur|Pazuzu|Mara|Kartikeya|Baal Zebul|Suparna|Lucifer|Nidhoggr|Atavaka|Orpheus Telos'.split('|');
  const LINKS = 'Fool,Magician,,,Emperor,Hierophant,Lovers,Priestess,Empress,Aeon,Strength,Justice,Chariot,Chariot,Chariot,,Hermit,Fortune,Fortune,Fortune,,Hanged Man,Death,Temperance,Devil,Tower,Star,Moon,Sun,Judgement'.split(',');
  const pad = n => String(n).padStart(2, '0');

  function blocks(d, v) {
    const out = {};
    for (let o = 56; o + 8 <= d.length;) {
      const id = v.getUint32(o, true), length = v.getUint32(o + 4, true);
      if (length > d.length - o - 8) break;
      out[id] ??= o + 8;
      o += 8 + length;
    }
    return out;
  }

  return {
    read({ data: d, title }) {
      if (d.length < 30000 || d.length > 60000) return null;
      const v = new DataView(d.buffer, d.byteOffset), b = blocks(d, v), days = v.getUint16(4, true);
      if (b[1] !== 64 || !b[2] || !b[3] || !b[15] || !b[16] || !b[18]) return null;
      const date = new Date(2009, 3, 5 + days), ranks = {}, per = new Set();
      LINKS.forEach((a, i) => { const r = d[b[3] + 2 + i]; if (a && r > 0 && r <= 10) ranks[a] = Math.max(ranks[a] || 0, r); });
      for (let i = 1; i <= PERSONAS.length; i++) if (d[b[16] + i * 52]) per.add(PERSONAS[i - 1]);
      return {
        answer: /ANSWER/i.test(title) || days > 335,
        k: pad(date.getMonth() + 1) + pad(date.getDate()),
        lv: v.getUint16(b[2] + 6, true),
        yen: v.getUint32(b[18], true),
        stats: [0, 1, 2].map(i => v.getUint16(b[2] + 60 + i * 2, true)),
        ranks, per: [...per]
      };
    }
  };
})();
