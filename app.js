(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) => String(v ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  const trip = window.TRIP;
  if (!trip) return;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TYPE_LABEL = { spot: "景點", food: "餐廳", hotel: "住宿", transport: "交通", shop: "購物", note: "事項" };

  const icons = {
    spot: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 2v8.5a2.5 2.5 0 0 1-2 2.45V22h2V13h2v9h2V3a1 1 0 0 0-1-1H8zm10 2c-1.7 2.3-2 4.4-2 7v11h2V11h2V4h-2z"/></svg>',
    hotel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 11V9a5 5 0 0 1 10 0v2h6v9h-2v-3H4v3H2V8h2v3zm2-2a3 3 0 0 1 6 0v2H6V9z"/></svg>',
    transport: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8 2 4 3 4 7.5V16a2 2 0 0 0 2 2l-1 1v1h2.5L9 18h6l1.5 2H19v-1l-1-1a2 2 0 0 0 2-2V7.5C20 3 16 2 12 2zM7.5 15A1.5 1.5 0 1 1 9 13.5 1.5 1.5 0 0 1 7.5 15zm9 0A1.5 1.5 0 1 1 18 13.5 1.5 1.5 0 0 1 16.5 15zM6 10V7h12v3z"/></svg>',
    bus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h14a2 2 0 0 1 2 2v11H3V5a2 2 0 0 1 2-2zm1 3h12v6H6V6zM6 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
    metro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c4.4 0 8 1.2 8 6v8a3 3 0 0 1-3 3l1.2 1.5V22h-2.6L14 19h-4l-1.6 3H6v-1.5L7.2 19A3 3 0 0 1 4 16V8c0-4.8 3.6-6 8-6zM7.5 16.5A1.5 1.5 0 1 0 7.5 13a1.5 1.5 0 0 0 0 3.5zm9 0A1.5 1.5 0 1 0 16.5 13a1.5 1.5 0 0 0 0 3.5zM6 8h12v5H6V8z"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.4 6.4 10.8 11l4.6 4.6L14 17l-6-6 6-6z"/></svg>',
    shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 7V6a5 5 0 0 1 10 0v1h2l1 14H4L5 7h2zm2 0h6V6a3 3 0 0 0-6 0v1z"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v15H6zM14 3.5V8h4.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
    plane: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9L2 14v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 10V6H2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4h20v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-6 5H8v-2h8v2zm0-4H8V9h8v2z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V7H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 6h-2.18c.11-.31.18-.65.18-1A3 3 0 0 0 15 2c-1.54 0-2.5 1.16-3 2.11C11.5 3.16 10.54 2 9 2a3 3 0 0 0-3 3c0 .35.07.69.18 1H4v15h16V6zM15 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM8 5c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm4 15H6v-6h6v6zm8 0h-6v-6h6v6z"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17 6V5a5 5 0 0 0-10 0v1H4v15h16V6h-3zM9 5a3 3 0 0 1 6 0v1H9V5zm8 8h-2v-2H9v2H7V8h10v5z"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 5.1 9 3 3 5.1v15.8L9 18.9l6 2.1 6-2.1V3.1L15 5.1zM9 5.2l6 2.1v11.5l-6-2.1V5.2z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>'
  };

  const HERO_SVG = `
  <svg class="hero-art" viewBox="0 0 400 210" role="img" aria-label="北阿爾卑斯山、河童橋、紅葉與合掌屋的手繪插畫">
    <rect width="400" height="210" fill="#E2F0F7"/>
    <clipPath id="hero-clip"><rect width="400" height="210"/></clipPath>
    <g clip-path="url(#hero-clip)" fill="none" stroke="#3E3A39" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="332" cy="46" r="22" fill="#F6D27A" stroke="#3E3A39"/>
      <path d="M332 16v8M332 68v8M306 46h-8M366 46h-8M313 27l-5-5M351 65l5 5M351 27l5-5M313 65l-5 5"/>
      <path d="M58 44q8 10 16 0" />
      <path d="M86 56q6 8 12 0" />
      <path d="M3 138 L78 78 L118 116 L168 64 L228 118 L292 58 L348 102 L397 84 V208 H3Z" fill="#D7EAF4"/>
      <path d="M3 158 L96 100 L148 142 L210 92 L286 148 L352 102 L397 128 V208 H3Z" fill="#B9DAA5"/>
      <path d="M168 64 L156 78 L180 78 Z" fill="#FFFCF6"/>
      <path d="M292 58 L278 74 L306 74 Z" fill="#FFFCF6"/>
      <path d="M210 92 L198 108 L222 108 Z" fill="#FFFCF6"/>
      <path d="M3 172 C80 160 140 184 206 168 C276 152 332 180 397 166 V208 H3Z" fill="#A8D3E6"/>
      <path d="M3 192 C70 184 150 200 210 190 C290 176 340 198 397 188 V208 H3Z" fill="#B9DAA5" opacity="0.85"/>
      <path d="M54 186 L54 128" stroke-width="3.5"/>
      <circle cx="42" cy="118" r="16" fill="#F2A497"/>
      <circle cx="66" cy="110" r="18" fill="#C8604D"/>
      <circle cx="58" cy="126" r="13" fill="#F6D27A"/>
      <circle cx="74" cy="126" r="10" fill="#B9DAA5"/>
      <circle cx="40" cy="132" r="9" fill="#C8604D"/>
      <path d="M128 176 Q200 124 272 176" fill="#E8C9A0" stroke-width="2.5"/>
      <path d="M136 168 Q200 126 264 168" fill="none" stroke-width="3"/>
      <line x1="152" y1="156" x2="152" y2="174"/>
      <line x1="176" y1="144" x2="176" y2="166"/>
      <line x1="200" y1="138" x2="200" y2="164"/>
      <line x1="224" y1="144" x2="224" y2="166"/>
      <line x1="248" y1="156" x2="248" y2="174"/>
      <path d="M304 176 L336 112 L368 176 Z" fill="#E2B86A"/>
      <rect x="316" y="148" width="40" height="30" fill="#FFFCF6"/>
      <path d="M304 150 L336 114 L368 150 Z" fill="#E2B86A"/>
      <rect x="330" y="158" width="12" height="20" fill="#A8D3E6"/>
      <line x1="336" y1="114" x2="336" y2="148"/>
    </g>
  </svg>`;

  /* ---------- helpers ---------- */
  const flagsHtml = (flags = []) => (flags.length
    ? `<div class="chip-row">${flags.map((f) => `<span class="flag">${esc(f)}</span>`).join("")}</div>` : "");

  const mapsBtn = (href, label = "導航") => href
    ? `<a class="btn btn-maps" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icons.pin}<span>${esc(label)}</span></a>` : "";
  const linksHtml = (links = []) => links.map((l) =>
    `<a class="btn btn-ghost" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("");
  const actionsHtml = (maps, links = [], mapsLabel) => {
    const inner = `${mapsBtn(maps, mapsLabel || "導航")}${linksHtml(links)}`;
    return inner.trim() ? `<div class="actions">${inner}</div>` : "";
  };

  const factsHtml = (item) => {
    const lines = [];
    if (item.hours) lines.push(item.hours);
    for (const m of item.meta || []) lines.push(m);
    for (const b of item.body || []) lines.push(b);
    return lines.length ? `<div class="facts">${lines.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : "";
  };

  const placeHtml = (place) => `
    <div class="subplace">
      <div class="t-title" style="margin-bottom:6px">${esc(place.title)}</div>
      ${place.hours ? `<div class="facts"><p>${esc(place.hours)}</p></div>` : ""}
      ${actionsHtml(place.maps, place.links)}
    </div>`;

  const backupHtml = (backup) => {
    if (!backup) return "";
    return `
      <details class="backup">
        <summary class="backup-toggle"><span>備案：${esc(backup.title)}</span>${icons.chev}</summary>
        <div class="backup-body">
          <p>${esc(backup.detail || "")}</p>
          ${actionsHtml(backup.maps, [], backup.mapsLabel)}
        </div>
      </details>`;
  };

  /* ---------- timeline ---------- */
  const itemHtml = (item, i) => {
    const type = item.type || "note";
    const typeLabel = TYPE_LABEL[type] || "";
    const label = item.time && item.time !== typeLabel ? item.time : "";
    const at = (item.at || "").trim();
    const ov = isTime(state.times[item.id]) ? state.times[item.id] : "";
    const shown = ov || at;
    return `
      <article class="t-item" data-type="${esc(type)}" style="--i:${i}">
        <div class="t-clock">
          <button type="button" class="clock-btn${ov ? " edited" : ""}" data-edit-time aria-expanded="false"
            aria-label="編輯時間：${esc(item.title)}，${esc(shown || "未設定")}">${esc(shown || "--:--")}</button>
        </div>
        <div class="t-rail"><span class="t-dot">${icons[type] || icons.note}</span></div>
        <div class="t-card">
          <div class="t-time-row">
            <span class="type-tag">${esc(typeLabel)}</span>
          </div>
          <h3 class="t-title">${esc(item.title)}</h3>
          ${label ? `<p class="t-time">${esc(label)}</p>` : ""}
          ${flagsHtml(item.flags)}
          ${factsHtml(item)}
          ${item.places ? `<div class="subplaces">${item.places.map(placeHtml).join("")}</div>` : ""}
          <div class="time-editor" hidden>
            <label for="time-${esc(item.id)}">時間</label>
            <input id="time-${esc(item.id)}" data-time="${esc(item.id)}" data-default="${esc(at)}"
              type="text" inputmode="numeric" maxlength="5" value="${esc(shown)}" placeholder="--:--"
              aria-describedby="time-error-${esc(item.id)}">
            <p id="time-error-${esc(item.id)}" class="field-error" aria-live="polite" hidden></p>
          </div>
          <button type="button" class="t-reset btn" data-time-reset ${ov ? "" : "hidden"}>恢復預設</button>
          ${actionsHtml(item.maps, item.links)}
          ${backupHtml(item.backup)}
        </div>
      </article>`;
  };

  const transitKind = (t) => {
    const s = `${t.mode || ""}${t.line || ""}`;
    if (/巴士|公車/.test(s)) return "bus";
    if (/地鐵|地下鐵/.test(s)) return "metro";
    return "train";
  };
  const transitIcon = (kind) => icons[kind] || icons.transport;

  const transitBtnHtml = (t, i) => {
    const kind = transitKind(t);
    const title = `${t.from} → ${t.to}`;
    return `
      <div class="t-transit" data-kind="${esc(kind)}" style="--i:${i}">
        <div class="t-clock" aria-hidden="true"></div>
        <div class="t-rail"><span class="t-dot">${transitIcon(kind)}</span></div>
        <div class="t-transit-main">
          <button type="button" class="transit-btn" data-kind="${esc(kind)}" data-transit="${esc(t.id)}" aria-label="搭車方式：${esc(title)}">
            <span class="tb-label">${esc(title)}</span>
          </button>
        </div>
      </div>`;
  };
  const timelineHtml = (day, segs) => {
    const out = [];
    let i = 0;
    const pushSegs = (arr) => (arr || []).forEach((t) => { out.push(transitBtnHtml(t, i++)); });
    pushSegs(segs["-1"]);
    day.items.forEach((item, idx) => {
      out.push(itemHtml(item, i++));
      pushSegs(segs[String(idx)]);
    });
    return out.join("");
  };
  const fieldHtml = (label, inner) => `<section class="t-field"><h3>${esc(label)}</h3>${inner}</section>`;
  const stepModel = (s) => {
    if (s && typeof s === "object") {
      const text = String(s.text ?? "").trim();
      const img = String(s.img ?? "").trim();
      const alt = String(s.alt ?? "").trim() || text;
      return { text, img, alt };
    }
    const text = String(s ?? "").trim();
    return { text, img: "", alt: text };
  };
  const stepItemHtml = (s) => {
    const photo = s.img
      ? `<button type="button" class="step-photo" data-zoom="${esc(s.img)}" data-zoom-alt="${esc(s.alt)}"><img src="${esc(s.img)}" alt="${esc(s.alt)}" decoding="async" loading="lazy"></button>`
      : "";
    return `<li>${esc(s.text)}${photo}</li>`;
  };
  const transitPageHtml = (t) => {
    const title = `${t.from} → ${t.to}`;
    const route = [t.mode, t.line].filter((value) => value?.trim());
    const routeChips = route.length
      ? `<div class="chip-row">${route.map((part) => `<span class="flag">${esc(part)}</span>`).join("")}</div>`
      : '<p class="pending">待補</p>';
    const steps = (t.steps || []).map(stepModel).filter((s) => s.text || s.img);
    const stepsInner = steps.length
      ? `<ol class="step-list${steps.some((step) => step.img) ? " with-photos" : ""}">${steps.map(stepItemHtml).join("")}</ol>`
      : `<p class="pending">待補</p>`;
    return `
      <header class="transit-head">
        <button type="button" class="transit-back icon-btn" data-transit-close aria-label="返回行程">
          ${icons.back}
        </button>
        <div>
          <h2 id="transit-heading">${esc(title)}</h2>
          <p class="transit-kicker">#transit/${esc(t.id)}</p>
        </div>
      </header>
      <div class="transit-body">
        ${fieldHtml("交通工具／路線", routeChips)}
        ${(t.links || []).length ? fieldHtml("購票", `<div class="actions">${linksHtml(t.links)}</div>`) : ""}
        ${fieldHtml("步驟", stepsInner)}
      </div>`;
  };

  /* ---------- trip storage ---------- */
  const KEY = `japan-travel:${trip.id}:v4`;
  const LEDGER_RATE_DEFAULT = 0.21;
  const hasLedger = Boolean($("#ledger-root"));
  let entryCounter = 0;
  const nextEntryId = (entries) => {
    const unique = globalThis.crypto?.randomUUID?.();
    if (unique) return unique;
    let id;
    do { id = `entry-${++entryCounter}`; } while (entries.some((entry) => entry.id === id));
    return id;
  };
  const storageNotice = document.createElement("aside");
  storageNotice.className = "storage-notice";
  storageNotice.hidden = true;
  storageNotice.innerHTML = '<span role="status">這次變更無法儲存在此瀏覽器</span><button type="button" class="icon-btn" aria-label="關閉儲存提醒">×</button>';
  $("#main").before(storageNotice);
  $("button", storageNotice).onclick = () => { storageNotice.hidden = true; };
  const readStorage = (key) => {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  };
  const saveState = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { storageNotice.hidden = false; }
  };
  const isTime = (value) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value || "");
  const migrateState = () => {
    const old = readStorage("japan-travel-v3") || {};
    const oldChecklist = readStorage("japan-travel-checklist-v1") || [];
    const times = {};
    const checks = {};
    for (const day of trip.days) {
      day.items.forEach((item, index) => {
        const entry = old.timeOverrides?.[`${day.id}:${index}`];
        if (entry?.title === item.title && isTime(entry.at)) times[item.id] = entry.at;
      });
    }
    trip.checklist.forEach(({ id, text }, index) => {
      if (old.checklist?.[text] || (!old.checklist && oldChecklist[index])) checks[id] = true;
    });
    trip.packing.flatMap((group) => group.items).forEach(({ id, text }) => {
      if (old.packing?.[text]) checks[id] = true;
    });
    Object.values(trip.souvenirs).flatMap((block) => block.rows).forEach(({ id, cells }) => {
      if (old.souvenirs?.[cells[0]]) checks[id] = true;
    });
    const legacyLedger = hasLedger ? old.ledger : null;
    const rate = legacyLedger?.rate > 0 ? legacyLedger.rate : LEDGER_RATE_DEFAULT;
    const entries = Array.isArray(legacyLedger?.entries)
      ? legacyLedger.entries.map((entry, index) => ({ ...entry, id: `legacy-${index + 1}` }))
      : [];
    return { times, checks, ledger: { rate, entries } };
  };
  const stored = readStorage(KEY);
  const state = stored?.times && stored?.checks && Array.isArray(stored?.ledger?.entries)
    ? stored : migrateState();
  if (state !== stored) saveState();

  /* "11:30", "1130" or "9:30" -> "HH:MM". */
  const normalizeTime = (raw) => {
    const text = raw.trim();
    if (!/^\d{3,4}$|^\d{1,2}:\d{2}$/.test(text)) return "";
    const digits = text.replace(":", "").padStart(4, "0");
    const value = `${digits.slice(0, 2)}:${digits.slice(2)}`;
    return isTime(value) ? value : "";
  };

  /* ---------- check lists ---------- */
  const CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7" pathLength="1"/></svg>';
  const rowHtml = (id, main, sub = "") => `
    <li>
      <button type="button" class="check-row" role="checkbox" data-id="${esc(id)}" aria-checked="${Boolean(state.checks[id])}">
        <span class="box">${CHECK_SVG}</span>
        <span class="check-body"><span class="check-text">${esc(main)}</span>${sub}</span>
      </button>
    </li>`;
  const listCard = (list, title, rows, extra = "") => `
    <section class="card list-card" data-list-card="${list}">
      <div class="list-head">
        ${title ? `<h3>${esc(title)}</h3>` : "<span></span>"}
        <span class="prog" aria-live="polite"><span class="prog-fill"></span><span class="prog-text">0/0</span></span>
      </div>
      <ul class="check-list">${rows}</ul>
      ${extra}
    </section>`;

  const updateProg = (card, animate = false) => {
    const overall = card.dataset.listCard === "all";
    const boxes = $$('[role="checkbox"]', overall ? $("#prep") : card);
    const n = boxes.filter((b) => b.getAttribute("aria-checked") === "true").length;
    const total = boxes.length;
    if (overall) {
      $("progress", card).max = total || 1;
      $("progress", card).value = n;
      $(".prog-text", card).textContent = `${n} / ${total}`;
      return;
    }
    const prog = $(".prog", card);
    const text = $(".prog-text", prog);
    const done = total > 0 && n === total;
    prog.style.setProperty("--p", total ? (n / total) * 100 : 0);
    const next = done ? "完成 ✓" : `${n}/${total}`;
    if (text.textContent !== next) {
      text.textContent = next;
      if (animate && !reduced()) {
        prog.classList.remove("tick"); void prog.offsetWidth; prog.classList.add("tick");
      }
    }
    prog.classList.toggle("done", done);
  };

  const COLORS = ["#F6D27A", "#F2A497", "#A8D3E6", "#B9DAA5"];
  const burst = (box) => {
    if (reduced()) return;
    for (let i = 0; i < 9; i += 1) {
      const s = document.createElement("span");
      s.className = "spark";
      const a = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
      const d = 20 + Math.random() * 14;
      s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
      s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
      s.style.background = COLORS[i % COLORS.length];
      s.addEventListener("animationend", () => s.remove());
      box.appendChild(s);
    }
  };

  /* ---------- flights section ---------- */

  const passHtml = (p) => `
    <article class="pass">
      <div class="pass-head"><span>${esc(p.headLeft)}</span><span>${esc(p.headRight)}</span></div>
      <div class="pass-body">
        <div class="pass-times">
          <div class="pass-time${p.dep.startsWith("登機") ? " boarding" : ""}">${esc(p.dep)}</div>
          <div class="pass-mid"><div class="pass-dots"></div><div class="pass-dur">${esc(p.duration)}</div></div>
          <div class="pass-time to">${esc(p.arr)}</div>
        </div>
        <div class="pass-air"><span>${esc(p.from)}</span><span>${esc(p.to)}</span></div>
      </div>
      <div class="pass-foot">
        ${flagsHtml(p.flags)}
        ${p.lines.map((l) => `<p>${esc(l)}</p>`).join("")}
      </div>
    </article>`;

  const daysUntil = () => {
    const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const today = new Date(`${ymd}T00:00:00+08:00`);
    const dest = new Date(`${trip.startDate}T00:00:00+08:00`);
    return Math.round((dest - today) / 86400000);
  };
  const countdownHtml = (n) => {
    if (n > 0) {
      const digits = String(n).split("").map((d, i) => `<span class="dg" style="--i:${i}">${d}</span>`).join("");
      return `<span class="cd-label">出發倒數</span><span class="cd-num" aria-hidden="true">${digits}</span><span class="cd-unit">天</span>`;
    }
    return `<span class="cd-label">${n === 0 ? "今天出發" : trip.completedLabel}</span>`;
  };
  const renderCountdown = () => {
    const el = $("#countdown");
    if (!el) return;
    const n = daysUntil();
    if (el.dataset.n === String(n)) return;
    el.dataset.n = String(n);
    el.setAttribute("aria-label", n > 0 ? `出發倒數 ${n} 天` : (n === 0 ? "今天出發" : trip.completedLabel));
    el.innerHTML = countdownHtml(n);
  };

  const renderFlights = (root, trip) => {
    root.innerHTML = `
      <div class="cover">
        ${HERO_SVG}
        <h1 class="cover-title">${esc(trip.title)}<span class="cover-nights"><b>6</b> 天 <b>5</b> 夜</span></h1>
        <p class="cover-dates">${esc(trip.dateRange)}</p>
      </div>
      <div class="section-head"><span class="ico" aria-hidden="true">${icons.plane}</span><h2>航班</h2></div>
      <div class="passes" data-stagger>${trip.passCards.map(passHtml).join("")}</div>
      <div class="section-head"><span class="ico yellow" aria-hidden="true">${icons.ticket}</span><h2>交通票券</h2></div>
      <div class="grid grid-2" data-stagger>
        ${trip.tickets.map((t) => `
          <article class="card ticket-card">
            <div class="ticket-title">${esc(t.title)}</div>
            <p style="margin:0">${esc(t.detail)}</p>
            ${t.use ? `<p class="ticket-use">${esc(t.use)}</p>` : ""}
          </article>`).join("")}
      </div>
      <div class="section-head"><span class="ico coral" aria-hidden="true">${icons.bed}</span><h2>住宿</h2></div>
      <div class="grid grid-3" data-stagger>
        ${trip.stays.map((s) => `
          <article class="card stay-card">
            <div class="stay-days">${esc(s.days)} · ${esc(s.nights)}</div>
            <div class="stay-name">${esc(s.name)}</div>
            ${flagsHtml(s.flags)}
            <ul class="meta-list">${s.address ? `<li>${esc(s.address)}</li>` : ""}<li>${esc(s.access)}</li></ul>
            ${s.note ? `<p class="stay-note">${esc(s.note)}</p>` : ""}
            ${(s.backups || []).map((b) => `
            <details class="backup">
              <summary class="backup-toggle"><span>備案：${esc(b.title)}</span>${icons.chev}</summary>
              <div class="backup-body">
                <p>${esc(b.detail || "")}</p>
                ${b.booking ? `<div class="actions"><a class="btn btn-ghost" href="${esc(b.booking)}" target="_blank" rel="noopener noreferrer">Booking.com</a></div>` : ""}
              </div>
            </details>`).join("")}
            <div class="actions">${mapsBtn(s.maps)}${linksHtml(s.links || [])}</div>
          </article>`).join("")}
      </div>`;
    renderCountdown();
  };

  /* ---------- itinerary section ---------- */
  const renderOverview = (root, trip) => {
    root.innerHTML = `
      <div class="ov-grid" data-stagger role="tablist" aria-label="每日行程">
        ${trip.daySummary.map((d, i) => `
          <button class="ov-card" type="button" role="tab" id="tab-${d.id}" tabindex="${i === 0 ? 0 : -1}" data-go="${esc(d.id)}" aria-controls="day-${esc(d.id)}" aria-selected="${i === 0 ? "true" : "false"}">
            <span class="ov-day">D${i + 1} <time>${esc(d.label.split("（")[0])}</time></span>
            <span class="ov-place">${esc(d.place)}</span>
          </button>`).join("")}
      </div>`;
  };

  const transitIndex = (trip) => {
    const byDay = {};
    (trip.transit || []).forEach((seg) => {
      const bucket = (byDay[seg.day] ||= {});
      const key = String(seg.after);
      (bucket[key] ||= []).push(seg);
    });
    return byDay;
  };
  const renderDays = (root, trip) => {
    const byDay = transitIndex(trip);
    root.innerHTML = `
      ${trip.days.map((day, i) => `
        <div class="day-block" role="tabpanel" aria-labelledby="tab-${day.id}" id="day-${esc(day.id)}" ${i === 0 ? "" : "hidden"}>
          <div class="day-head">
            <h2>${esc(day.label)}</h2>
            <div class="day-meta"><p>${esc(day.title)}</p>
            ${day.weather ? `<p class="day-weather">天氣：${esc(day.weather)}</p>` : ""}</div>
          </div>
          <div class="timeline">${timelineHtml(day, byDay[day.id] || {})}</div>
        </div>`).join("")}
      <p class="weather-note">${esc(trip.weatherNote)}</p>
      <p class="weather-note">時間軸左邊的時間點一下可以直接改，改過的會存在這支手機裡，網頁更新也不會不見。</p>`;
  };

  /* ---------- prep section ---------- */
  const renderPrep = (root, trip) => {
    const checklistRows = trip.checklist.map(({ id, text }) => rowHtml(id, text)).join("");
    const packingCards = trip.packing.map((g) =>
      listCard("packing", g.group, g.items.map(({ id, text }) => rowHtml(id, text)).join(""))).join("");
    const souvCard = (block) => {
      const cols = block.columns;
      const rows = block.rows.map(({ id, cells: row }) => {
        const sub = `<span class="minis">${row.slice(1).map((cell, i) =>
          `<span class="mini"><i>${esc(cols[i + 1] || "")}</i>${esc(cell)}</span>`).join("")}</span>`;
        return rowHtml(id, row[0], sub);
      }).join("");
      const extra = `${(block.notes || []).map((n) => `<p class="warn-note">${esc(n)}</p>`).join("")}${block.source
        ? `<p class="source">${esc(block.source.label)}：<a href="${esc(block.source.href)}" target="_blank" rel="noopener noreferrer">${esc(block.source.href)}</a></p>` : ""}`;
      return listCard("souvenirs", block.title, rows, extra);
    };
    root.innerHTML = `
      <div class="card prep-progress" data-list-card="all">
        <strong>準備進度</strong>
        <span class="prog-text" aria-live="polite"></span>
        <progress aria-label="準備進度"></progress>
      </div>
      <div class="section-head"><span class="ico green" aria-hidden="true">${icons.list}</span><h2>出發前再確認</h2></div>
      <div data-stagger>${listCard("checklist", "", checklistRows)}</div>
      <div class="section-head"><span class="ico" aria-hidden="true">${icons.bag}</span><h2>行李整理</h2></div>
      <div class="grid grid-2" data-stagger>${packingCards}</div>
      <div class="section-head"><span class="ico coral" aria-hidden="true">${icons.gift}</span><h2>伴手禮</h2></div>
      <div class="grid grid-2" data-stagger>${Object.values(trip.souvenirs).map(souvCard).join("")}</div>
      <p class="end-mark" aria-hidden="true">おつかれさま</p>`;
  };

  /* ---------- ledger section ---------- */
  const LEDGER_CATS = ["交通", "住宿", "餐飲", "門票", "購物", "其他"];
  const fmtJPY = (n) => `¥${Math.round(n).toLocaleString("ja-JP")}`;
  const fmtTWD = (n) => `NT$${Math.round(n).toLocaleString("zh-TW")}`;
  const ledgerDefaultDate = () => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    return iso >= trip.startDate && iso <= trip.endDate ? iso : trip.startDate;
  };
  const renderLedger = (root, { rateOnly = false } = {}) => {
    const ledger = state.ledger;
    const entries = [...ledger.entries].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    const rate = ledger.rate;
    const total = entries.reduce((sum, e) => sum + e.jpy, 0);
    const adam = entries.filter((e) => e.payer === "Adam").reduce((sum, e) => sum + e.jpy, 0);
    const gf = total - adam;
    const diff = adam - total / 2;
    let settle;
    if (!entries.length) settle = "還沒有記帳，先加一筆吧。";
    else if (Math.abs(diff) < 1) settle = "兩人剛好平分，不用再算了。";
    else if (diff > 0) settle = `女友再給 Adam ${fmtJPY(diff)}（約 ${fmtTWD(diff * rate)}）就平分了。`;
    else settle = `Adam 再給女友 ${fmtJPY(-diff)}（約 ${fmtTWD(-diff * rate)}）就平分了。`;
    const catLine = LEDGER_CATS.map((c) => {
      const sum = entries.filter((e) => e.cat === c).reduce((s, e) => s + e.jpy, 0);
      return sum ? `${c} ${fmtJPY(sum)}` : "";
    }).filter(Boolean).join(" · ");
    $("[data-ledger-summary]", root).innerHTML = `
      <div class="ledger-stats">
        <div class="ledger-stat"><div class="stat-label">總花費</div><div class="stat-jpy">${fmtJPY(total)}</div><div class="stat-twd">約 ${fmtTWD(total * rate)}</div></div>
        <div class="ledger-stat"><div class="stat-label">Adam 付了</div><div class="stat-jpy">${fmtJPY(adam)}</div><div class="stat-twd">約 ${fmtTWD(adam * rate)}</div></div>
        <div class="ledger-stat"><div class="stat-label">女友付了</div><div class="stat-jpy">${fmtJPY(gf)}</div><div class="stat-twd">約 ${fmtTWD(gf * rate)}</div></div>
      </div>
      <div class="card ledger-settle">${esc(settle)}${catLine ? `<div class="ledger-cats">${esc(catLine)}</div>` : ""}</div>
    `;
    if (rateOnly) {
      $$(".ledger-row .twd", root).forEach((label, index) => {
        label.textContent = `約 ${fmtTWD(entries[index].jpy * rate)}`;
      });
      return;
    }
    const rows = entries.map((e) => `
      <li class="ledger-row">
        <span class="ledger-date">${esc(e.date.slice(5).replace("-", "/"))}</span>
        <span class="ledger-item"><span class="name">${esc(e.item)}</span><br><span class="cat">${esc(e.cat)}</span></span>
        <span class="payer ${e.payer === "Adam" ? "payer-adam" : "payer-gf"}">${e.payer === "Adam" ? "Adam 付" : "女友付"}</span>
        <span class="ledger-amt"><span class="jpy">${fmtJPY(e.jpy)}</span><br><span class="twd">約 ${fmtTWD(e.jpy * rate)}</span></span>
        <button type="button" class="ledger-del icon-btn" data-ledger-del="${esc(e.id)}" aria-label="刪除 ${esc(e.item)}">×</button>
      </li>`).join("");
    $("[data-ledger-rows]", root).innerHTML = entries.length
      ? `<ul class="ledger-list">${rows}</ul>`
      : '<p class="ledger-empty">還沒有任何花費紀錄。</p>';
  };

  const initLedger = (root) => {
    const ledger = state.ledger;
    root.innerHTML = `
      <div class="section-head"><span class="ico" aria-hidden="true">${icons.wallet}</span><h2>旅費記帳</h2></div>
      <div data-ledger-summary></div>
      <div class="card ledger-form-card">
        <form class="ledger-form" id="ledger-form" novalidate>
          <div class="row-2">
            <div><label for="lg-date">日期</label><input id="lg-date" type="date" min="${trip.startDate}" max="${trip.endDate}" value="${ledgerDefaultDate()}" required></div>
            <div><label for="lg-amt">金額（日圓）</label><input id="lg-amt" type="number" inputmode="numeric" min="1" step="1" placeholder="例如 1200" required></div>
          </div>
          <div><label for="lg-item">項目</label><input id="lg-item" type="text" placeholder="例如 晚餐、車票、伴手禮" maxlength="40" required></div>
          <div class="row-2">
            <div><label for="lg-cat">分類</label><select id="lg-cat">${LEDGER_CATS.map((c) => `<option>${c}</option>`).join("")}</select></div>
            <div><label for="lg-payer">誰付的</label><select id="lg-payer"><option>Adam</option><option>女友</option></select></div>
          </div>
          <button class="btn ledger-add" type="submit">＋ 記一筆</button>
        </form>
      </div>
      <label class="ledger-rate">匯率：1 日圓 ＝ <input id="lg-rate" type="number" inputmode="decimal" min="0.01" step="0.01" value="${ledger.rate}"> 台幣</label>
      <div data-ledger-rows></div>
      <p class="source">記帳只存在這支手機的瀏覽器裡，換裝置或清除瀏覽資料會不見；匯率可以自己改，台幣金額是換算參考。</p>
      <p class="end-mark" aria-hidden="true">おつかれさま</p>`;
    const form = $("#ledger-form", root);
    const date = $("#lg-date", form);
    const amount = $("#lg-amt", form);
    const item = $("#lg-item", form);
    const cat = $("#lg-cat", form);
    const payer = $("#lg-payer", form);
    const errors = new Map([
      [date, () => date.validity.valid ? "" : "請選擇旅程六天內的日期"],
      [amount, () => amount.validity.valid ? "" : "請輸入大於 0 的整數日圓"],
      [item, () => item.value.trim() ? "" : "請輸入項目名稱"]
    ]);
    const showError = (field, message) => {
      const error = $(`#${field.id}-error`, form);
      error.hidden = !message;
      error.textContent = message;
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    };
    errors.forEach((errorFor, field) => {
      const error = document.createElement("p");
      error.id = `${field.id}-error`;
      error.className = "field-error";
      error.hidden = true;
      error.setAttribute("aria-live", "polite");
      field.after(error);
      field.setAttribute("aria-describedby", error.id);
      field.addEventListener("input", () => {
        if (field.hasAttribute("aria-invalid")) showError(field, errorFor());
      });
    });
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      let firstInvalid;
      errors.forEach((errorFor, field) => {
        const error = errorFor();
        showError(field, error);
        if (error && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }
      ledger.entries.push({
        id: nextEntryId(ledger.entries), date: date.value, item: item.value.trim(),
        jpy: Number(amount.value), cat: cat.value, payer: payer.value
      });
      saveState();
      form.reset();
      renderLedger(root);
    });
    $("#lg-rate", root).addEventListener("change", (ev) => {
      const value = Number(ev.target.value);
      if (value > 0 && Number.isFinite(value)) {
        ledger.rate = value;
        saveState();
        renderLedger(root, { rateOnly: true });
      } else {
        ev.target.value = ledger.rate;
      }
    });
    const toasts = document.createElement("div");
    toasts.className = "ledger-toasts";
    root.append(toasts);
    root.addEventListener("click", (ev) => {
      const button = ev.target.closest("[data-ledger-del]");
      if (!button) return;
      const index = ledger.entries.findIndex((entry) => entry.id === button.dataset.ledgerDel);
      if (index < 0) return;
      const buttons = $$("[data-ledger-del]", root);
      const neighbor = (buttons[buttons.indexOf(button) + 1] || buttons[buttons.indexOf(button) - 1])?.dataset.ledgerDel;
      const [entry] = ledger.entries.splice(index, 1);
      saveState();
      renderLedger(root);
      const focusRow = (id) => {
        const target = $$("[data-ledger-del]", root).find((btn) => btn.dataset.ledgerDel === id);
        (target || $(".ledger-add", root)).focus({ preventScroll: true });
      };
      focusRow(neighbor);
      const toast = document.createElement("div");
      toast.className = "ledger-toast";
      toast.innerHTML = '<span role="status"></span><button class="btn" type="button">復原</button>';
      toasts.prepend(toast);
      $("span", toast).textContent = `已刪除 ${entry.item}`;
      const timer = setTimeout(() => {
        if (toast.contains(document.activeElement)) focusRow(neighbor);
        toast.remove();
      }, 5000);
      $("button", toast).onclick = () => {
        clearTimeout(timer);
        ledger.entries.splice(index, 0, entry);
        saveState();
        renderLedger(root);
        toast.remove();
        focusRow(entry.id);
      };
    });
    renderLedger(root);
  };

  /* ---------- sections: one visible at a time, swipe to switch ---------- */
  const SECS = ["flights", "itinerary", "prep", ...(hasLedger ? ["ledger"] : [])];
  let activeSec = "flights";
  let ledgerFocus = null;

  const setActive = (id) => {
    activeSec = id;
    const track = $(".nav-track");
    track.dataset.active = id;
    const buttons = $$("button[data-sec]", track);
    buttons.forEach((button) => {
      if (button.dataset.sec === id) {
        button.setAttribute("aria-current", "page");
        $("#section-name").textContent = button.textContent;
      } else {
        button.removeAttribute("aria-current");
      }
    });
  };
  /* dx < 0 means the user swiped left (moving forward): slide in from the right. */
  const showSection = (id, dx = 0, keepHash = false) => {
    const next = SECS.includes(id) ? id : "flights";
    SECS.forEach((s) => { $("#" + s).hidden = s !== next; });
    setActive(next);
    const el = $("#" + next);
    if (dx && !reduced()) {
      el.classList.remove("slide-from-right", "slide-from-left");
      void el.offsetWidth;
      el.classList.add(dx < 0 ? "slide-from-right" : "slide-from-left");
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    if (next === "itinerary") showDay($(".ov-card[aria-selected=true]").dataset.go);
    if (next === "ledger" && ledgerFocus && ledgerFocus.isConnected) {
      ledgerFocus.focus({ preventScroll: true });
    }
    if (!keepHash && history.replaceState) history.replaceState(null, "", `#${next}`);
    return next;
  };

  /* ---------- days ---------- */
  const showDay = (id, { bump = false } = {}) => {
    const blocks = $$(".day-block");
    const next = blocks.some((b) => b.id === `day-${id}`) ? id : "d1";
    blocks.forEach((b) => { b.hidden = b.id !== `day-${next}`; });
    $$(".ov-card").forEach((c) => {
      const on = c.dataset.go === next;
      c.setAttribute("aria-selected", String(on));
      c.tabIndex = on ? 0 : -1;
      if (on) {
        const strip = c.parentElement;
        const left = c.offsetLeft - (strip.clientWidth - c.offsetWidth) / 2;
        strip.scrollTo({ left, behavior: bump && !reduced() ? "smooth" : "instant" });
      }
      if (on && bump && !reduced()) {
        c.classList.remove("bump");
        void c.offsetWidth;
        c.classList.add("bump");
      }
    });
    return next;
  };
  const goDay = (id, { force = false, bump = true, keepScroll = false } = {}) => {
    const fromOther = activeSec !== "itinerary";
    if (fromOther) showSection("itinerary", 0, true);
    const next = showDay(id, { bump });
    if (!keepScroll && (force || fromOther)) window.scrollTo({ top: 0, behavior: "instant" });
    if (history.replaceState) history.replaceState(null, "", `#${next}`);
  };

  /* ---------- transit overlay ---------- */
  const overlay = document.createElement("div");
  overlay.id = "transit-overlay";
  overlay.className = "transit-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `<div class="transit-backdrop" data-transit-close></div><div class="transit-sheet" role="dialog" aria-modal="true" aria-labelledby="transit-heading"></div>`;
  document.body.appendChild(overlay);
  const sheet = overlay.querySelector(".transit-sheet");
  let transitOpen = null;
  let transitFocus = null;
  let transitReturnY = null;

  const zoom = document.createElement("div");
  zoom.className = "zoom-overlay";
  zoom.hidden = true;
  zoom.setAttribute("role", "dialog");
  zoom.setAttribute("aria-modal", "true");
  zoom.setAttribute("aria-label", "交通步驟大圖");
  zoom.innerHTML = `<button type="button" class="zoom-backdrop" tabindex="-1" data-zoom-close aria-label="關閉大圖"></button><figure class="zoom-frame"><img class="zoom-img" alt="" data-zoom-close><button type="button" class="zoom-x" data-zoom-close>關閉</button></figure>`;
  document.body.appendChild(zoom);
  const zoomImg = zoom.querySelector(".zoom-img");
  let zoomOpen = false;
  let zoomFocus = null;

  const hideZoom = () => {
    if (!zoomOpen) return;
    zoom.hidden = true;
    zoomOpen = false;
    overlay.inert = false;
    zoomImg.removeAttribute("src");
    const backTo = zoomFocus;
    zoomFocus = null;
    if (backTo && typeof backTo.focus === "function") {
      try { backTo.focus({ preventScroll: true }); } catch { /* ignore */ }
    }
  };
  const showZoom = (src, alt, from) => {
    zoomFocus = from || document.activeElement;
    zoomImg.src = src;
    zoomImg.alt = alt || "";
    zoom.hidden = false;
    zoomOpen = true;
    overlay.inert = true;
    const close = zoom.querySelector(".zoom-x");
    if (close) close.focus({ preventScroll: true });
  };

  const findTransit = (id) => (window.TRIP.transit || []).find((x) => x.id === id);

  const setBackgroundInert = (inert) => {
    $$(".skip, .topnav, .main-nav, .storage-notice, #main").forEach((element) => {
      element.inert = inert;
    });
  };
  const hideTransit = () => {
    hideZoom();
    if (!transitOpen) return;
    overlay.hidden = true;
    setBackgroundInert(false);
    document.body.classList.remove("transit-open");
    transitOpen = null;
    const backTo = transitFocus;
    transitFocus = null;
    if (backTo && typeof backTo.focus === "function") {
      try { backTo.focus({ preventScroll: true }); } catch { /* ignore */ }
    }
  };

  const showTransit = (id) => {
    const seg = findTransit(id);
    if (!seg) return false;
    hideZoom();
    if (activeSec !== "itinerary") showSection("itinerary", 0, true);
    showDay(seg.day, { bump: false });
    sheet.innerHTML = transitPageHtml(seg);
    overlay.hidden = false;
    sheet.scrollTop = 0;
    if (!transitFocus) transitFocus = $$("[data-transit]").find((button) => button.dataset.transit === id);
    setBackgroundInert(true);
    document.body.classList.add("transit-open");
    transitOpen = id;
    if (!reduced()) {
      sheet.style.animation = "none";
      void sheet.offsetWidth;
      sheet.style.animation = "";
    }
    const back = overlay.querySelector(".transit-back");
    if (back) back.focus({ preventScroll: true });
    return true;
  };

  const openTransit = (id, trigger) => {
    if (!findTransit(id)) return;
    transitFocus = trigger;
    transitReturnY = window.scrollY;
    if (location.hash === `#transit/${id}`) { showTransit(id); return; }
    history.pushState({ transit: true, id }, "", `#transit/${id}`);
    showTransit(id);
  };

  const requestCloseTransit = () => {
    if (!(location.hash || "").startsWith("#transit/")) {
      hideTransit();
      return;
    }
    if (history.state && history.state.transit) {
      history.back();
      return;
    }
    const seg = findTransit((location.hash || "").slice(9));
    history.replaceState(null, "", seg ? `#${seg.day}` : "#itinerary");
    transitReturnY = null;
    hideTransit();
  };

  /* ---------- reveal on scroll ---------- */
  const initReveal = () => {
    $$(".section-head, .cover > *, .day-head").forEach((el) => { if (!el.closest(".day-block")) el.classList.add("reveal"); });
    $$("[data-stagger]").forEach((g) => [...g.children].forEach((c, i) => {
      c.classList.add("reveal");
      c.style.setProperty("--d", `${Math.min(i, 6) * 70}ms`);
    }));
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduced()) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  };

  const commitTime = (input) => {
    const article = input.closest(".t-item");
    const button = $("[data-edit-time]", article);
    const error = $(".field-error", article);
    const raw = input.value.trim();
    const value = raw ? normalizeTime(raw) : input.dataset.default;
    if (raw && !value) {
      input.setAttribute("aria-invalid", "true");
      error.hidden = false;
      error.textContent = "請輸入 3–4 位數時間，例如 937 或 09:37";
      input.focus({ preventScroll: true });
      return false;
    }
    input.removeAttribute("aria-invalid");
    error.hidden = true;
    error.textContent = "";
    const id = input.dataset.time;
    const changed = value !== input.dataset.default;
    const before = state.times[id];
    if (changed) state.times[id] = value;
    else delete state.times[id];
    if (before !== state.times[id]) saveState();
    input.value = value;
    button.textContent = value || "--:--";
    const label = article.querySelector(".t-title").textContent;
    button.setAttribute("aria-label", `編輯時間：${label}，${value || "未設定"}`);
    button.classList.toggle("edited", changed);
    button.setAttribute("aria-expanded", "false");
    $("[data-time-reset]", article).hidden = !changed;
    $(".time-editor", article).hidden = true;
    return true;
  };

  const boot = () => {
    renderFlights($("#flights-root"), trip);
    renderOverview($("#overview-root"), trip);
    renderDays($("#days-root"), trip);
    renderPrep($("#prep-root"), trip);
    if (hasLedger) {
      const root = $("#ledger-root");
      initLedger(root);
      root.addEventListener("focusin", (ev) => {
        if (ev.target.matches("input, select, .ledger-add")) ledgerFocus = ev.target;
      });
    }
    const navIcons = { flights: icons.plane, itinerary: icons.map, prep: icons.list, ledger: icons.wallet };
    $$("[data-sec]").forEach((button) => button.insertAdjacentHTML("afterbegin", navIcons[button.dataset.sec]));
    $$("[data-list-card]").forEach((c) => updateProg(c));
    initReveal();
    $(".skip").addEventListener("click", (event) => {
      event.preventDefault();
      $("#main").focus();
    });

    /* ---------- swipe left/right: flights <-> day 1..6 <-> prep <-> ledger ---------- */
    let swipeStart = null;
    let suppressClick = 0;
    const trySwipe = (x, y) => {
      if (!swipeStart) return;
      const dx = x - swipeStart.x;
      const dy = y - swipeStart.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      swipeStart = null;
      const dir = dx < 0 ? 1 : -1;
      let handled = false;
      if (activeSec === "flights" && dir > 0) { showSection("itinerary", dx); handled = true; }
      else if (activeSec === "prep" && dir < 0) { showSection("itinerary", dx); handled = true; }
      else if (activeSec === "prep" && dir > 0 && hasLedger) { showSection("ledger", dx); handled = true; }
      else if (activeSec === "ledger" && dir < 0) { showSection("prep", dx); handled = true; }
      else if (activeSec === "itinerary") {
        const cur = trip.days.findIndex((d) => {
          const b = document.getElementById(`day-${d.id}`);
          return b && !b.hidden;
        });
        const nextIdx = cur + dir;
        if (cur >= 0 && nextIdx >= 0 && nextIdx < trip.days.length) {
          goDay(trip.days[nextIdx].id, { force: true });
          handled = true;
        } else if (nextIdx >= trip.days.length) { showSection("prep", dx); handled = true; }
        else if (nextIdx < 0) { showSection("flights", dx); handled = true; }
      }
      if (handled) suppressClick = Date.now();
    };
    document.addEventListener("touchstart", (ev) => {
      if (ev.touches.length !== 1 || ev.target.closest("header, nav, .ov-grid, input, select, .transit-overlay, .zoom-overlay")) {
        swipeStart = null;
        return;
      }
      const t = ev.touches[0];
      swipeStart = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    document.addEventListener("touchmove", (ev) => {
      if (ev.touches.length !== 1) return;
      const t = ev.touches[0];
      trySwipe(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener("touchend", (ev) => {
      if (ev.changedTouches.length !== 1) { swipeStart = null; return; }
      const t = ev.changedTouches[0];
      trySwipe(t.clientX, t.clientY);
      swipeStart = null;
    }, { passive: true });
    document.addEventListener("touchcancel", () => { swipeStart = null; }, { passive: true });
    document.addEventListener("click", (ev) => {
      if (suppressClick && Date.now() - suppressClick < 350) {
        suppressClick = 0;
        ev.preventDefault();
        ev.stopPropagation();
      }
    }, true);

    $(".nav-track").addEventListener("click", (ev) => {
      const b = ev.target.closest("button[data-sec]");
      if (b && b.dataset.sec !== activeSec) {
        showSection(b.dataset.sec, SECS.indexOf(b.dataset.sec) > SECS.indexOf(activeSec) ? -1 : 1);
      }
    });

    document.addEventListener("click", (ev) => {
      const zoomClose = ev.target.closest("[data-zoom-close]");
      if (zoomClose) { hideZoom(); ev.preventDefault(); return; }
      const zoomBtn = ev.target.closest("[data-zoom]");
      if (zoomBtn) { showZoom(zoomBtn.dataset.zoom, zoomBtn.dataset.zoomAlt || "", zoomBtn); ev.preventDefault(); return; }
      const closeBtn = ev.target.closest("[data-transit-close]");
      if (closeBtn) { requestCloseTransit(); return; }
      const tr = ev.target.closest("[data-transit]");
      if (tr) { openTransit(tr.dataset.transit, tr); ev.preventDefault(); return; }
      const go = ev.target.closest("[data-go]");
      if (go) { goDay(go.dataset.go); return; }
      const edit = ev.target.closest("[data-edit-time]");
      if (edit) {
        const editor = $(".time-editor", edit.closest(".t-item"));
        editor.hidden = false;
        edit.setAttribute("aria-expanded", "true");
        $("input", editor).focus();
        $("input", editor).select();
        return;
      }
      const reset = ev.target.closest("[data-time-reset]");
      if (reset) {
        const article = reset.closest(".t-item");
        const input = $("[data-time]", article);
        input.value = "";
        commitTime(input);
        $("[data-edit-time]", article).focus({ preventScroll: true });
        return;
      }
      const check = ev.target.closest(".check-row");
      if (check) {
        const checked = check.getAttribute("aria-checked") === "false";
        if (checked) state.checks[check.dataset.id] = true;
        else delete state.checks[check.dataset.id];
        check.setAttribute("aria-checked", String(checked));
        saveState();
        updateProg(check.closest("[data-list-card]"), true);
        updateProg($(".prep-progress"));
        if (checked) burst($(".box", check));
        return;
      }
      const cd = ev.target.closest("#countdown");
      if (cd && !reduced()) {
        $$(".dg", cd).forEach((d) => { d.style.animation = "none"; void d.offsetWidth; d.style.animation = ""; });
      }
    });

    document.addEventListener("focusout", (ev) => {
      if (ev.target.matches("[data-time]")) commitTime(ev.target);
    });

    setInterval(renderCountdown, 60000);

    const applyHash = () => {
      const raw = (location.hash || "").slice(1);
      if (raw === "main") return;
      if (raw.startsWith("transit/")) {
        const id = raw.slice("transit/".length);
        if (!showTransit(id)) {
          hideTransit();
          if (/^d[1-6]$/.test(id)) goDay(id, { force: true, bump: false });
          else showSection("flights");
        }
        return;
      }
      if (transitOpen) hideTransit();
      const retY = transitReturnY;
      transitReturnY = null;
      if (/^d[1-6]$/.test(raw)) goDay(raw, { force: true, bump: false, keepScroll: retY !== null });
      else if (SECS.includes(raw)) showSection(raw);
      else showSection("flights");
      if (retY !== null) window.scrollTo({ top: retY, behavior: "instant" });
    };
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Tab" && transitOpen) {
        const dialog = zoomOpen ? zoom : sheet;
        const controls = $$('button:not([tabindex="-1"]), a[href]', dialog);
        const edge = ev.shiftKey ? controls[0] : controls.at(-1);
        if (!dialog.contains(document.activeElement) || edge === document.activeElement) {
          ev.preventDefault();
          (ev.shiftKey ? controls.at(-1) : controls[0]).focus();
        }
        return;
      }
      const tab = ev.target.closest(".ov-card");
      if (tab && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(ev.key)) {
        ev.preventDefault();
        const tabs = $$(".ov-card");
        const index = tabs.indexOf(tab);
        const next = ev.key === "Home" ? 0 : ev.key === "End" ? tabs.length - 1
          : (index + (ev.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        goDay(tabs[next].dataset.go);
        tabs[next].focus({ preventScroll: true });
      }
      if (ev.target.matches("[data-time]") && ["Escape", "Enter"].includes(ev.key)) {
        ev.preventDefault();
        const input = ev.target;
        if (ev.key === "Escape") input.value = state.times[input.dataset.time] || input.dataset.default;
        if (commitTime(input)) $("[data-edit-time]", input.closest(".t-item")).focus({ preventScroll: true });
        return;
      }
      if (ev.key === "Escape" && zoomOpen) {
        ev.preventDefault();
        hideZoom();
        return;
      }
      if (ev.key === "Escape" && transitOpen) {
        ev.preventDefault();
        requestCloseTransit();
      }
    });
    requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    /* popstate 不另外接 applyHash：上一頁／下一頁只要 hash 有變就會觸發 hashchange，
       兩個都接會讓同一次返回跑兩次 applyHash，第二次會把交通卡返回時還原的位置又捲回日程頂端。 */
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
