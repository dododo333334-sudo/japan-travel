(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) => String(v ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = () => (reduced() ? "auto" : "smooth");
  const NAV_H = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 60;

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
    <rect x="2.5" y="2.5" width="395" height="205" rx="28" fill="#F7FBFE" stroke="#3E3A39" stroke-width="3"/>
    <clipPath id="hero-clip"><rect x="2.5" y="2.5" width="395" height="205" rx="28"/></clipPath>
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
  const itemHtml = (item, i, dayId, idx) => {
    const type = item.type || "note";
    const typeLabel = TYPE_LABEL[type] || "";
    const label = item.time && item.time !== typeLabel ? item.time : "";
    const at = (item.at || "").trim();
    const ov = getTimeOverride(dayId, idx, item.title);
    const shown = ov || at;
    return `
      <article class="t-item" data-type="${esc(type)}" style="--i:${i}">
        <div class="t-clock${shown ? "" : " empty"}${ov ? " edited" : ""}" data-at="${esc(shown)}"><input type="text" inputmode="numeric" pattern="[0-9:]*" maxlength="5" placeholder="--:--" class="t-clock-input" value="${esc(shown)}" data-time data-day="${esc(dayId)}" data-idx="${idx}" data-title="${esc(item.title)}" data-default="${esc(at)}" aria-label="時間：${esc(item.title)}"></div>
        <div class="t-rail"><span class="t-dot">${icons[type] || icons.note}</span></div>
        <div class="t-card">
          <div class="t-time-row">
            ${label ? `<p class="t-time">${esc(label)}</p>` : ""}
            <span class="type-tag">${esc(typeLabel)}</span>
            ${ov ? `<button type="button" class="t-reset" data-time-reset="${esc(dayId)}:${idx}">恢復預設</button>` : ""}
          </div>
          <h3 class="t-title">${esc(item.title)}</h3>
          ${flagsHtml(item.flags)}
          ${factsHtml(item)}
          ${item.places ? `<div class="subplaces">${item.places.map(placeHtml).join("")}</div>` : ""}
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
  const routeText = (t) => [t.mode, t.line].map((x) => (x || "").trim()).filter(Boolean).join("／");
  const transitBtnHtml = (t, i) => {
    const kind = transitKind(t);
    const title = `${t.from} → ${t.to}`;
    return `
      <div class="t-transit" data-kind="${esc(kind)}" style="--i:${i}">
        <div class="t-clock" aria-hidden="true"></div>
        <div class="t-rail"><span class="t-dot">${transitIcon(kind)}</span></div>
        <div class="t-transit-main">
          <button type="button" class="transit-btn" data-kind="${esc(kind)}" data-transit="${esc(t.id)}" aria-label="搭車方式：${esc(title)}">
            <span class="tb-ico" aria-hidden="true">${transitIcon(kind)}</span>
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
      out.push(itemHtml(item, i++, day.id, idx));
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
      ? `<button type="button" class="step-photo" data-zoom="${esc(s.img)}" data-zoom-alt="${esc(s.alt)}"><img src="${esc(s.img)}" alt="${esc(s.alt)}" decoding="async"></button>`
      : "";
    return `<li>${esc(s.text)}${photo}</li>`;
  };
  const transitPageHtml = (t) => {
    const title = `${t.from} → ${t.to}`;
    const route = routeText(t);
    const steps = (t.steps || []).map(stepModel).filter((s) => s.text || s.img);
    const stepsInner = steps.length
      ? `<ol class="step-list">${steps.map(stepItemHtml).join("")}</ol>`
      : `<p class="pending">待補</p>`;
    return `
      <header class="transit-head">
        <button type="button" class="transit-back" data-transit-close>
          ${icons.back}<span>返回</span>
        </button>
        <div>
          <p class="transit-kicker">搭車方式</p>
          <h2 id="transit-heading">${esc(title)}</h2>
        </div>
      </header>
      <div class="transit-body">
        ${fieldHtml("交通工具／路線", `<p>${route ? esc(route) : '<span class="pending">待補</span>'}</p>`)}
        ${(t.links || []).length ? fieldHtml("購票", `<div class="actions">${linksHtml(t.links)}</div>`) : ""}
        ${fieldHtml("步驟", stepsInner)}
      </div>`;
  };

  /* ---------- state (localStorage) ---------- */
  const KEY = "japan-travel-v3";
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { state = {}; }
  const saveState = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ } };
  const isOn = (list, id) => Boolean(state[list] && state[list][id]);

  /* ---------- timeline time overrides (user-edited, survives pushes) ---------- */
  const timeOverrideKey = (dayId, idx) => `${dayId}:${idx}`;
  const getTimeOverride = (dayId, idx, title) => {
    const o = (state.timeOverrides || {})[timeOverrideKey(dayId, idx)];
    if (!o || o.title !== title) return "";
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(o.at || "") ? o.at : "";
  };
  /* "11:30" or "1130" (also "9:30") -> "HH:MM"; anything else -> "" */
  const normalizeTime = (raw) => {
    const text = String(raw || "").trim();
    if (/^([01]\d|2[0-3]):[0-5]\d$/.test(text)) return text;
    const digits = text.replace(/\D/g, "");
    if (digits.length === 4) {
      const hh = digits.slice(0, 2);
      const mm = digits.slice(2);
      if (+hh <= 23 && +mm <= 59) return `${hh}:${mm}`;
    }
    if (digits.length === 3) {
      const hh = `0${digits[0]}`;
      const mm = digits.slice(1);
      if (+mm <= 59) return `${hh}:${mm}`;
    }
    return "";
  };

  const migrateOldChecklist = (trip) => {
    if (state.checklist) return;
    state.checklist = {};
    try {
      const old = JSON.parse(localStorage.getItem("japan-travel-checklist-v1") || "[]");
      trip.checklist.forEach((t, i) => { if (old[i]) state.checklist[t] = true; });
    } catch { /* ignore */ }
  };

  /* ---------- check lists ---------- */
  const CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.5 4.5L19 7" pathLength="1"/></svg>';
  const rowHtml = (list, id, main, sub = "") => `
    <li>
      <label class="check-row">
        <input type="checkbox" data-list="${list}" data-id="${esc(id)}" ${isOn(list, id) ? "checked" : ""}>
        <span class="box">${CHECK_SVG}</span>
        <span class="check-body"><span class="check-text">${esc(main)}</span>${sub}</span>
      </label>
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
    const boxes = $$("input[type='checkbox']", card);
    const n = boxes.filter((b) => b.checked).length;
    const total = boxes.length;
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
  const PASSES = [
    {
      headLeft: "10/20（三）去程", headRight: "IT268",
      dep: "15:00", arr: "19:15", duration: "3h 15m", from: "高雄", to: "中部機場",
      flags: ["未確認"],
      lines: ["2026 夏季班表 15:00→19:15", "2027 年時間未確認，訂票時看官網"]
    },
    {
      headLeft: "10/25（一）回程", headRight: "IT269",
      dep: "20:05", arr: "22:30", duration: "3h 25m", from: "中部機場", to: "高雄",
      flags: [],
      lines: ["2027 夏季班表（3/29–10/30）20:05→22:30", "週一三六"]
    }
  ];
  const passHtml = (p) => `
    <article class="pass">
      <div class="pass-head"><span>${esc(p.headLeft)}</span><span>${esc(p.headRight)}</span></div>
      <div class="pass-body">
        <div class="pass-times">
          <div class="pass-time">${esc(p.dep)}</div>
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
    const dest = new Date("2027-10-20T00:00:00+08:00");
    return Math.round((dest - today) / 86400000);
  };
  const countdownHtml = (n) => {
    if (n > 0) {
      const digits = String(n).split("").map((d, i) => `<span class="dg" style="--i:${i}">${d}</span>`).join("");
      return `<span class="cd-label">出發倒數</span><span class="cd-num" aria-hidden="true">${digits}</span><span class="cd-unit">天</span>`;
    }
    return `<span class="cd-label">${n === 0 ? "今天出發" : "已出發"}</span>`;
  };
  const renderCountdown = () => {
    const el = $("#countdown");
    if (!el) return;
    const n = daysUntil();
    if (el.dataset.n === String(n)) return;
    el.dataset.n = String(n);
    el.setAttribute("aria-label", n > 0 ? `出發倒數 ${n} 天` : (n === 0 ? "今天出發" : "已出發"));
    el.innerHTML = countdownHtml(n);
  };

  const renderFlights = (root, trip) => {
    root.innerHTML = `
      <div class="cover">
        ${HERO_SVG}
        <h1 class="cover-title">名古屋・飛驒・上高地秋日漫旅<span class="cover-nights"><b>6</b> 天 <b>5</b> 夜</span></h1>
        <p class="cover-dates">2027/10/20（三）～10/25（一）</p>
        <button type="button" class="countdown" id="countdown" data-n=""></button>
      </div>
      <div class="section-head"><span class="ico" aria-hidden="true">${icons.plane}</span><h2>航班</h2></div>
      <div class="passes" data-stagger>${PASSES.map(passHtml).join("")}</div>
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
            <ul class="meta-list"><li>${esc(s.address)}</li><li>${esc(s.access)}</li></ul>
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
      <div class="section-head"><span class="ico yellow" aria-hidden="true">${icons.map}</span><h2>行程總覽</h2></div>
      <div class="ov-grid" data-stagger role="tablist" aria-label="每日行程">
        ${trip.daySummary.map((d, i) => `
          <button class="ov-card" type="button" role="tab" data-go="${esc(d.id)}" aria-controls="day-${esc(d.id)}" aria-selected="${i === 0 ? "true" : "false"}">
            <span class="ov-day">${esc(d.label)}</span>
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
        <div class="day-block" id="day-${esc(day.id)}" ${i === 0 ? "" : "hidden"}>
          <div class="day-head">
            <h2>${esc(day.label)}</h2>
            <p>${esc(day.title)}</p>
            ${day.weather ? `<p class="day-weather">天氣：${esc(day.weather)}</p>` : ""}
          </div>
          <div class="timeline">${timelineHtml(day, byDay[day.id] || {})}</div>
        </div>`).join("")}
      <p class="weather-note">天氣為歷年 10 月下旬平均，僅供穿衣參考；實際天氣請於出發前一週再查預報。</p>
      <p class="weather-note">時間軸左邊的時間點一下可以直接改，改過的會存在這支手機裡，網頁更新也不會不見。</p>`;
  };

  /* ---------- prep section ---------- */
  const renderPrep = (root, trip) => {
    const checklistRows = trip.checklist.map((t) => rowHtml("checklist", t, t)).join("");
    const packingCards = trip.packing.map((g) =>
      listCard("packing", g.group, g.items.map((t) => rowHtml("packing", t, t)).join(""))).join("");
    const souvCard = (block) => {
      const cols = block.columns;
      const rows = block.rows.map((row) => {
        const sub = `<span class="minis">${row.slice(1).map((cell, i) =>
          `<span class="mini"><i>${esc(cols[i + 1] || "")}</i>${esc(cell)}</span>`).join("")}</span>`;
        return rowHtml("souvenirs", row[0], row[0], sub);
      }).join("");
      const extra = `${(block.notes || []).map((n) => `<p class="warn-note">${esc(n)}</p>`).join("")}${block.source
        ? `<p class="source">${esc(block.source.label)}：<a href="${esc(block.source.href)}" target="_blank" rel="noopener noreferrer">${esc(block.source.href)}</a></p>` : ""}`;
      return listCard("souvenirs", block.title, rows, extra);
    };
    root.innerHTML = `
      <div class="section-head"><span class="ico green" aria-hidden="true">${icons.list}</span><h2>出發前再確認</h2></div>
      <div data-stagger>${listCard("checklist", "", checklistRows)}</div>
      <div class="section-head"><span class="ico" aria-hidden="true">${icons.bag}</span><h2>行李整理</h2></div>
      <div class="grid grid-2" data-stagger>${packingCards}</div>
      <div class="section-head"><span class="ico coral" aria-hidden="true">${icons.gift}</span><h2>伴手禮</h2></div>
      <div class="grid grid-2" data-stagger>${souvCard(trip.souvenirs.takayama)}${souvCard(trip.souvenirs.nagoya)}</div>
      <p class="end-mark" aria-hidden="true">おつかれさま</p>`;
  };

  /* ---------- ledger section ---------- */
  const LEDGER_CATS = ["交通", "住宿", "餐飲", "門票", "購物", "其他"];
  const LEDGER_RATE_DEFAULT = 0.21;
  const getLedger = () => {
    if (!state.ledger || !Array.isArray(state.ledger.entries)) state.ledger = { rate: LEDGER_RATE_DEFAULT, entries: [] };
    if (typeof state.ledger.rate !== "number" || !(state.ledger.rate > 0)) state.ledger.rate = LEDGER_RATE_DEFAULT;
    return state.ledger;
  };
  const fmtJPY = (n) => `¥${Math.round(n).toLocaleString("ja-JP")}`;
  const fmtTWD = (n) => `NT$${Math.round(n).toLocaleString("zh-TW")}`;
  const ledgerDefaultDate = () => {
    const now = new Date();
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    return iso >= "2027-10-20" && iso <= "2027-10-25" ? iso : "2027-10-20";
  };
  const renderLedger = (root) => {
    const ledger = getLedger();
    const entries = [...ledger.entries].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id));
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
    const rows = entries.map((e) => `
      <li class="ledger-row">
        <span class="ledger-date">${esc(e.date.slice(5).replace("-", "/"))}</span>
        <span class="ledger-item"><span class="name">${esc(e.item)}</span><br><span class="cat">${esc(e.cat)}</span></span>
        <span class="payer ${e.payer === "Adam" ? "payer-adam" : "payer-gf"}">${e.payer === "Adam" ? "Adam 付" : "女友付"}</span>
        <span class="ledger-amt"><span class="jpy">${fmtJPY(e.jpy)}</span><br><span class="twd">約 ${fmtTWD(e.jpy * rate)}</span></span>
        <button type="button" class="ledger-del" data-ledger-del="${e.id}" aria-label="刪除這筆">×</button>
      </li>`).join("");
    root.innerHTML = `
      <div class="section-head"><span class="ico yellow" aria-hidden="true">${icons.wallet}</span><h2>旅費記帳</h2></div>
      <div class="ledger-stats">
        <div class="ledger-stat"><div class="stat-label">總花費</div><div class="stat-jpy">${fmtJPY(total)}</div><div class="stat-twd">約 ${fmtTWD(total * rate)}</div></div>
        <div class="ledger-stat"><div class="stat-label">Adam 付了</div><div class="stat-jpy">${fmtJPY(adam)}</div><div class="stat-twd">約 ${fmtTWD(adam * rate)}</div></div>
        <div class="ledger-stat"><div class="stat-label">女友付了</div><div class="stat-jpy">${fmtJPY(gf)}</div><div class="stat-twd">約 ${fmtTWD(gf * rate)}</div></div>
      </div>
      <div class="card ledger-settle">${esc(settle)}${catLine ? `<div class="ledger-cats">${esc(catLine)}</div>` : ""}</div>
      <div class="card ledger-form-card">
        <form class="ledger-form" id="ledger-form">
          <div class="row-2">
            <div><label for="lg-date">日期</label><input id="lg-date" type="date" min="2027-10-20" max="2027-10-25" value="${ledgerDefaultDate()}" required></div>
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
      <label class="ledger-rate">匯率：1 日圓 ＝ <input id="lg-rate" type="number" inputmode="decimal" min="0.01" step="0.01" value="${rate}"> 台幣</label>
      ${entries.length ? `<ul class="ledger-list">${rows}</ul>` : `<p class="ledger-empty">還沒有任何花費紀錄。</p>`}
      <p class="source">記帳只存在這支手機的瀏覽器裡，換裝置或清除瀏覽資料會不見；匯率可以自己改，台幣金額是換算參考。</p>
      <p class="end-mark" aria-hidden="true">おつかれさま</p>`;
    $("#ledger-form", root).addEventListener("submit", (ev) => {
      ev.preventDefault();
      const date = $("#lg-date", root).value;
      const item = $("#lg-item", root).value.trim();
      const jpy = Math.round(Number($("#lg-amt", root).value));
      const cat = $("#lg-cat", root).value;
      const payer = $("#lg-payer", root).value;
      if (!date || !item || !(jpy > 0)) return;
      getLedger().entries.push({ id: Date.now(), date, item, cat, jpy, payer });
      saveState();
      renderLedger(root);
    });
    $("#lg-rate", root).addEventListener("change", (ev) => {
      const v = Number(ev.target.value);
      if (v > 0) { getLedger().rate = v; saveState(); renderLedger(root); }
      else ev.target.value = getLedger().rate;
    });
    if (!root.dataset.ledgerBound) {
      root.dataset.ledgerBound = "1";
      root.addEventListener("click", (ev) => {
        const del = ev.target.closest("[data-ledger-del]");
        if (!del) return;
        const id = Number(del.dataset.ledgerDel);
        const l = getLedger();
        l.entries = l.entries.filter((e) => e.id !== id);
        saveState();
        renderLedger(root);
      });
    }
  };

  /* ---------- sections: one visible at a time, swipe to switch ---------- */
  const SECS = ["flights", "itinerary", "prep", "ledger"];
  let activeSec = "flights";

  const movePill = () => {
    const track = $(".nav-track");
    const pill = $(".nav-pill", track);
    const btn = $(`button[data-sec='${activeSec}']`, track);
    if (!btn) return;
    pill.style.width = `${btn.offsetWidth}px`;
    pill.style.transform = `translateX(${btn.offsetLeft}px)`;
  };
  const setActive = (id) => {
    if (id === activeSec) return;
    activeSec = id;
    const track = $(".nav-track");
    track.dataset.active = id;
    $$("button[data-sec]", track).forEach((b) => b.setAttribute("aria-current", b.dataset.sec === id ? "true" : "false"));
    const pill = $(".nav-pill", track);
    if (!reduced()) { pill.classList.remove("squish"); void pill.offsetWidth; pill.classList.add("squish"); }
    movePill();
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
      if (on && bump && !reduced()) {
        c.classList.remove("bump");
        void c.offsetWidth;
        c.classList.add("bump");
      }
    });
    return next;
  };
  const goDay = (id, { force = false, bump = true, instant = false, keepScroll = false } = {}) => {
    const fromOther = activeSec !== "itinerary";
    if (fromOther) showSection("itinerary", 0, true);
    const next = showDay(id, { bump });
    const wrap = $("#days-root");
    const target = wrap.getBoundingClientRect().top + window.scrollY - NAV_H();
    if (!keepScroll && (force || window.scrollY > target)) {
      window.scrollTo({ top: target, behavior: instant || fromOther ? "instant" : behavior() });
    }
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
  zoom.innerHTML = `<button type="button" class="zoom-backdrop" data-zoom-close aria-label="關閉大圖"></button><figure class="zoom-frame"><img class="zoom-img" alt="" data-zoom-close><button type="button" class="zoom-x" data-zoom-close>關閉</button></figure>`;
  document.body.appendChild(zoom);
  const zoomImg = zoom.querySelector(".zoom-img");
  let zoomOpen = false;
  let zoomFocus = null;

  const hideZoom = () => {
    if (!zoomOpen) return;
    zoom.hidden = true;
    zoomOpen = false;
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
    const close = zoom.querySelector(".zoom-x");
    if (close) close.focus({ preventScroll: true });
  };

  const findTransit = (id) => (window.TRIP.transit || []).find((x) => x.id === id);

  const hideTransit = () => {
    hideZoom();
    if (!transitOpen) return;
    overlay.hidden = true;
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

  const openTransit = (id) => {
    if (!findTransit(id)) return;
    if (!transitFocus) transitFocus = document.activeElement;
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

  const boot = () => {
    const trip = window.TRIP;
    if (!trip) return;
    migrateOldChecklist(trip);
    renderFlights($("#flights-root"), trip);
    renderOverview($("#overview-root"), trip);
    renderDays($("#days-root"), trip);
    renderPrep($("#prep-root"), trip);
    renderLedger($("#ledger-root"));
    $$("[data-list-card]").forEach((c) => updateProg(c));
    initReveal();

    /* ---------- swipe left/right: flights <-> day 1..6 <-> prep <-> ledger ---------- */
    let swipeStart = null;
    let suppressClick = false;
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
      else if (activeSec === "prep" && dir > 0) { showSection("ledger", dx); handled = true; }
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
      if (ev.touches.length !== 1 || ev.target.closest("header, .transit-overlay, .zoom-overlay")) {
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
        suppressClick = false;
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
    $(".logo").addEventListener("click", (ev) => { ev.preventDefault(); showSection("flights", 1); });

    document.addEventListener("click", (ev) => {
      const zoomClose = ev.target.closest("[data-zoom-close]");
      if (zoomClose) { hideZoom(); ev.preventDefault(); return; }
      const zoomBtn = ev.target.closest("[data-zoom]");
      if (zoomBtn) { showZoom(zoomBtn.dataset.zoom, zoomBtn.dataset.zoomAlt || "", zoomBtn); ev.preventDefault(); return; }
      const closeBtn = ev.target.closest("[data-transit-close]");
      if (closeBtn) { requestCloseTransit(); return; }
      const tr = ev.target.closest("[data-transit]");
      if (tr) { openTransit(tr.dataset.transit); ev.preventDefault(); return; }
      const go = ev.target.closest("[data-go]");
      if (go) { { const n = showDay(go.dataset.go); if (history.replaceState) history.replaceState(null, "", `#${n}`); } return; }
      const trs = ev.target.closest("[data-time-reset]");
      if (trs) {
        const key = trs.dataset.timeReset || "";
        if (state.timeOverrides) delete state.timeOverrides[key];
        saveState();
        const article = trs.closest(".t-item");
        if (article) {
          const input = article.querySelector("input[data-time]");
          if (input) input.value = (input.dataset.default || "").trim();
          const clock = article.querySelector(".t-clock");
          if (clock) clock.classList.remove("edited");
        }
        trs.remove();
        return;
      }
      const cd = ev.target.closest("#countdown");
      if (cd && !reduced()) {
        $$(".dg", cd).forEach((d) => { d.style.animation = "none"; void d.offsetWidth; d.style.animation = ""; });
      }
    });

    document.addEventListener("change", (ev) => {
      const tinput = ev.target.closest("input[data-time]");
      if (tinput) {
        const dayId = tinput.dataset.day;
        const idx = tinput.dataset.idx;
        const title = tinput.dataset.title || "";
        const def = (tinput.dataset.default || "").trim();
        const prevShown = getTimeOverride(dayId, idx, title) || def;
        const raw = (tinput.value || "").trim();
        const val = raw === "" ? "" : normalizeTime(raw);
        if (raw !== "" && val === "") { tinput.value = prevShown; return; }
        if (val !== "" && val !== raw) tinput.value = val;
        state.timeOverrides = state.timeOverrides || {};
        const key = timeOverrideKey(dayId, idx);
        const hasOv = Boolean(val) && val !== def;
        if (hasOv) state.timeOverrides[key] = { at: val, title };
        else delete state.timeOverrides[key];
        if (raw === "") tinput.value = def;
        saveState();
        const article = tinput.closest(".t-item");
        if (article) {
          const clock = article.querySelector(".t-clock");
          if (clock) clock.classList.toggle("edited", hasOv);
          const timeRow = article.querySelector(".t-time-row");
          if (timeRow) {
            let btn = timeRow.querySelector("[data-time-reset]");
            if (hasOv && !btn) {
              btn = document.createElement("button");
              btn.type = "button";
              btn.className = "t-reset";
              btn.dataset.timeReset = `${dayId}:${idx}`;
              btn.textContent = "恢復預設";
              timeRow.appendChild(btn);
            } else if (!hasOv && btn) btn.remove();
          }
        }
        return;
      }
      const input = ev.target.closest("input[data-list]");
      if (!input) return;
      const { list, id } = input.dataset;
      state[list] = state[list] || {};
      if (input.checked) state[list][id] = true; else delete state[list][id];
      saveState();
      updateProg(input.closest("[data-list-card]"), true);
      if (input.checked) burst($(".box", input.closest("label")));
    });

    window.addEventListener("resize", movePill);
    setInterval(renderCountdown, 60000);

    const applyHash = () => {
      const raw = (location.hash || "").slice(1);
      if (raw.startsWith("transit/")) {
        const id = raw.slice("transit/".length);
        if (!showTransit(id)) {
          hideTransit();
          if (/^d[1-6]$/.test(id)) goDay(id, { force: true, bump: false, instant: true });
        }
        return;
      }
      if (transitOpen) hideTransit();
      const retY = transitReturnY;
      transitReturnY = null;
      if (/^d[1-6]$/.test(raw)) goDay(raw, { force: true, bump: false, instant: true, keepScroll: retY !== null });
      else if (SECS.includes(raw)) showSection(raw);
      else showSection("flights");
      if (retY !== null) window.scrollTo({ top: retY, behavior: "instant" });
    };
    document.addEventListener("keydown", (ev) => {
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
    movePill();
    const settle = () => { movePill(); applyHash(); };
    requestAnimationFrame(settle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
    window.addEventListener("hashchange", applyHash);
    /* popstate 不另外接 applyHash：上一頁／下一頁只要 hash 有變就會觸發 hashchange，
       兩個都接會讓同一次返回跑兩次 applyHash，第二次會把交通卡返回時還原的位置又捲回日程頂端。 */
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
