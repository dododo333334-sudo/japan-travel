// Proposed japan-travel check: schema/consistency of window.TRIP in data.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.resolve(process.argv[2] || '.');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), ctx);
const T = ctx.window.TRIP, errs = [], err = m => errs.push(m);
const dayIds = T.days.map(d => d.id);
const sum = (T.daySummary || []).map(d => d.id);
if (sum.join() !== dayIds.join()) err(`daySummary ids [${sum}] != days ids [${dayIds}]`);
T.days.forEach(d => d.items.forEach((it, i) => {
  if (it.at !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(it.at || '')) err(`${d.id}.items[${i}] '${it.title}': at must be HH:MM or "" (got ${JSON.stringify(it.at)})`);
  const urls = [it.maps, ...((it.links || []).map(l => l.href))].filter(Boolean);
  urls.forEach(u => { try { new URL(u); } catch { err(`${d.id}.items[${i}]: bad url ${u}`); } });
}));
const seen = new Set();
(T.transit || []).forEach(t => {
  if (!/^[a-z0-9-]+$/.test(t.id || '')) err(`transit id '${t.id}' must be lowercase-hyphen (used in URL hash)`);
  if (seen.has(t.id)) err(`duplicate transit id ${t.id}`); seen.add(t.id);
  const day = T.days.find(d => d.id === t.day);
  if (!day) { err(`transit ${t.id}: unknown day ${t.day}`); return; }
  if (!Number.isInteger(t.after) || t.after < -1 || t.after >= day.items.length) err(`transit ${t.id}: after=${t.after} outside ${day.id}.items (0..${day.items.length - 1}, or -1)`);
});
console.log(errs.join('\n') || 'ok'); process.exit(errs.length ? 1 : 0);
