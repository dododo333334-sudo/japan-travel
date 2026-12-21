// Proposed japan-travel check: schema/consistency of window.TRIP in data.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.resolve(process.argv[2] || '.');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), ctx);
const T = ctx.window.TRIP, errs = [], err = m => errs.push(m);
const dayIds = T.days.map(d => d.id);
const sum = (T.daySummary || []).map(d => d.id);
if (sum.join() !== dayIds.join()) err(`daySummary ids [${sum}] != days ids [${dayIds}]`);
const itemIds = new Set();
const checkId = (id, where) => {
  if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) err(`${where}: stable id required`);
  else if (itemIds.has(id)) err(`${where}: duplicate id ${id}`);
  itemIds.add(id);
};
T.checklist.forEach((item, i) => checkId(item.id, `checklist[${i}]`));
T.packing.forEach(group => group.items.forEach((item, i) => checkId(item.id, `${group.group}[${i}]`)));
Object.values(T.souvenirs).forEach(group => group.rows.forEach((item, i) => checkId(item.id, `${group.title}[${i}]`)));
T.days.forEach(d => d.items.forEach((it, i) => {
  checkId(it.id, `${d.id}.items[${i}]`);
  if (it.at !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(it.at || '')) err(`${d.id}.items[${i}] '${it.title}': at must be HH:MM or "" (got ${JSON.stringify(it.at)})`);
  const urls = [it.maps, ...((it.links || []).map(l => l.href))].filter(Boolean);
  urls.forEach(u => { try { new URL(u); } catch { err(`${d.id}.items[${i}]: bad url ${u}`); } });
}));
const seen = new Set();
(T.transit || []).forEach(t => {
  if (!/^[a-z0-9-]+$/.test(t.id || '')) err(`transit id '${t.id}' must be lowercase-hyphen (used in URL hash)`);
  if (seen.has(t.id)) err(`duplicate transit id ${t.id}`); seen.add(t.id);
  const day = T.days.find(d => d.id === t.day);
  if (!day) err(`transit ${t.id}: unknown day ${t.day}`);
  else if (!Number.isInteger(t.after) || t.after < -1 || t.after >= day.items.length) err(`transit ${t.id}: after=${t.after} outside ${day.id}.items (0..${day.items.length - 1}, or -1)`);
  ['board', 'alight', 'exit', 'note'].forEach(k => {
    if (Object.prototype.hasOwnProperty.call(t, k)) err(`transit ${t.id}: unused field ${k} must be removed`);
  });
  if (t.steps != null && !Array.isArray(t.steps)) { err(`transit ${t.id}: steps must be an array`); return; }
  (t.steps || []).forEach((step, i) => {
    const where = `transit ${t.id}: steps[${i}]`;
    if (typeof step === 'string') {
      if (!step.trim()) err(`${where} is empty`);
      return;
    }
    if (!step || typeof step !== 'object' || Array.isArray(step)) {
      err(`${where} must be a string or {text, img, alt}`);
      return;
    }
    if (typeof step.text !== 'string' || !step.text.trim()) err(`${where} needs text`);
    if (step.alt != null && typeof step.alt !== 'string') err(`${where} alt must be a string`);
    if (step.img == null || step.img === '') return;
    if (typeof step.img !== 'string') { err(`${where} img must be a string`); return; }
    const img = step.img.trim();
    if (!img || img.startsWith('/') || img.includes('\\') || img.split('/').includes('..') || /^[a-z][a-z0-9+.-]*:/i.test(img)) {
      err(`${where} img must be a relative path inside the repo (got ${JSON.stringify(step.img)})`);
      return;
    }
    const root = path.resolve(dir);
    const fp = path.resolve(root, img);
    if (fp !== root && !fp.startsWith(root + path.sep)) {
      err(`${where} img escapes the repo: ${step.img}`);
      return;
    }
    if (!fs.existsSync(fp) || !fs.statSync(fp).isFile()) err(`${where} image not found: ${step.img}`);
  });
});
console.log(errs.join('\n') || 'ok'); process.exit(errs.length ? 1 : 0);
