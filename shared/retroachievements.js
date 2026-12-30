'use strict';
const RA = (() => {
  const STORE = 'persona-retroachievements';
  const SITE = 'https://retroachievements.org/API/';
  let account = null;
  try { account = JSON.parse(localStorage.getItem(STORE)); } catch (e) {}
  const keep = () => { try { account ? localStorage.setItem(STORE, JSON.stringify(account)) : localStorage.removeItem(STORE); } catch (e) {} };

  async function ask(method, args, who) {
    let r;
    try {
      r = await fetch(`${SITE}API_${method}.php?${new URLSearchParams({ ...args, u: who.user, y: who.key })}`, { credentials: 'omit', referrerPolicy: 'no-referrer' });
    } catch (e) { throw Error('RetroAchievements could not be reached. Check your connection and try again.'); }
    if (r.status === 401 || r.status === 403) throw Error('RetroAchievements did not accept that key. Copy it again from your settings.');
    if (r.status === 422) throw Error('That username is not valid.');
    if (r.status === 429) throw Error('Too many checks in a row. Wait a minute and try again.');
    if (!r.ok) throw Error('RetroAchievements is not answering right now. Try again later.');
    try { return await r.json(); } catch (e) { throw Error('RetroAchievements sent something unreadable. Try again later.'); }
  }

  return {
    get account() { return account; },
    connect(user, key) { account = { user, key }; keep(); },
    forget() { account = null; keep(); },
    async unlocks(game, who = account) {
      const d = await ask('GetGameInfoAndUserProgress', { g: game }, who);
      if (!d || !d.Achievements) throw Error('No player with that username.');
      return Object.values(d.Achievements).map(a => ({ title: a.Title, badge: String(a.BadgeName), on: !!(a.DateEarned || a.DateEarnedHardcore), hard: !!a.DateEarnedHardcore }));
    },
    async playing(game, who = account) {
      const d = await ask('GetUserSummary', { g: 0, a: 0 }, who);
      return d && +d.LastGameID === game ? d.RichPresenceMsg || '' : '';
    }
  };
})();
