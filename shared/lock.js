'use strict';
const LOCK = '<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h2v12H4V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>';
const laterLine = (n, what) => n ? `<p class="later">${LOCK}${n} more ${what} as you finish days.</p>` : '';
const closedDay = day => `<div class="closed">${LOCK}<h2>Locked</h2><p>Finish ${day} to open the next day.</p><button id="myday">Go to My Day</button><p>Already playing further on? Open the calendar up to here.</p><button id="here">I’m on This Day</button></div>`;
if (innerWidth < 900) document.querySelectorAll('.legend').forEach(d => { d.open = false; });
