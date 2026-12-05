(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const escapeHtml = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

  const TYPE_LABEL = {
    spot: "景點",
    food: "餐廳",
    hotel: "住宿",
    transport: "交通",
    shop: "購物",
    note: "事項"
  };

  const icons = {
    spot: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 2v8.5a2.5 2.5 0 0 1-2 2.45V22h2V13h2v9h2V3a1 1 0 0 0-1-1H8zm10 2c-1.7 2.3-2 4.4-2 7v11h2V11h2V4h-2z"/></svg>',
    hotel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 11V9a5 5 0 0 1 10 0v2h6v9h-2v-3H4v3H2V8h2v3zm2-2a3 3 0 0 1 6 0v2H6V9z"/></svg>',
    transport: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8 2 4 3 4 7.5V16a2 2 0 0 0 2 2l-1 1v1h2.5L9 18h6l1.5 2H19v-1l-1-1a2 2 0 0 0 2-2V7.5C20 3 16 2 12 2zM7.5 15A1.5 1.5 0 1 1 9 13.5 1.5 1.5 0 0 1 7.5 15zm9 0A1.5 1.5 0 1 1 18 13.5 1.5 1.5 0 0 1 16.5 15zM6 10V7h12v3z"/></svg>',
    shop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 7V6a5 5 0 0 1 10 0v1h2l1 14H4L5 7h2zm2 0h6V6a3 3 0 0 0-6 0v1z"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 2h9l5 5v15H6zM14 3.5V8h4.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="5 13 10 18 19 7"/></svg>',
    plane: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9L2 14v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 10V6H2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4h20v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-6 5H8v-2h8v2zm0-4H8V9h8v2z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V7H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 6h-2.18c.11-.31.18-.65.18-1A3 3 0 0 0 15 2c-1.54 0-2.5 1.16-3 2.11C11.5 3.16 10.54 2 9 2a3 3 0 0 0-3 3c0 .35.07.69.18 1H4v15h16V6zM15 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM8 5c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1-1-.45-1-1zm4 15H6v-6h6v6zm8 0h-6v-6h6v6z"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>'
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

  const flagsHtml = (flags = []) => (flags.length
    ? `<div class="chip-row">${flags.map((f) => `<span class="flag">${escapeHtml(f)}</span>`).join("")}</div>`
    : "");

  const ratingsHtml = (ratings = []) => (ratings.length
    ? `<div class="ratings">${ratings.map((r) => `<span class="rate">${escapeHtml(r)}</span>`).join("")}</div>`
    : "");

  const mapsBtn = (href, label = "導航") => href
    ? `<a class="btn btn-maps" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${icons.pin}<span>${escapeHtml(label)}</span></a>`
    : "";

  const linksHtml = (links = []) => links.map((l) =>
    `<a class="btn btn-ghost" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
  ).join("");

  const actionsHtml = (maps, links = [], mapsLabel) => {
    const inner = `${mapsBtn(maps, mapsLabel || "導航")}${linksHtml(links)}`;
    return inner.trim() ? `<div class="actions">${inner}</div>` : "";
  };

  const factsHtml = (item) => {
    const lines = [];
    if (item.hours) lines.push(item.hours);
    for (const m of item.meta || []) lines.push(m);
    for (const b of item.body || []) lines.push(b);
    if (!lines.length) return "";
    return `<div class="facts">${lines.map((t) => `<p>${escapeHtml(t)}</p>`).join("")}</div>`;
  };

  const placeHtml = (place) => `
    <div class="subplace">
      <div class="t-title" style="margin-bottom:6px">${escapeHtml(place.title)}</div>
      ${ratingsHtml(place.ratings)}
      ${place.hours ? `<div class="facts"><p>${escapeHtml(place.hours)}</p></div>` : ""}
      ${actionsHtml(place.maps, place.links)}
    </div>`;

  const backupHtml = (backup) => {
    if (!backup) return "";
    return `
      <details class="backup">
        <summary class="backup-toggle">
          <span>備案：${escapeHtml(backup.title)}</span>
          ${icons.chev}
        </summary>
        <div class="backup-body">
          <p>${escapeHtml(backup.detail || "")}</p>
          ${actionsHtml(backup.maps, [], backup.mapsLabel)}
        </div>
      </details>`;
  };

  const itemHtml = (item) => {
    const type = item.type || "note";
    const typeLabel = TYPE_LABEL[type] || "";
    const time = item.time && item.time !== typeLabel ? item.time : "";
    return `
      <article class="t-item" data-type="${escapeHtml(type)}">
        <div class="t-dot">${icons[type] || icons.note}</div>
        <div class="t-card">
          <div class="t-time-row">
            ${time ? `<p class="t-time">${escapeHtml(time)}</p>` : ""}
            <span class="type-tag">${escapeHtml(typeLabel)}</span>
          </div>
          <h3 class="t-title">${escapeHtml(item.title)}</h3>
          ${flagsHtml(item.flags)}
          ${ratingsHtml(item.ratings)}
          ${factsHtml(item)}
          ${item.places ? `<div class="subplaces">${item.places.map(placeHtml).join("")}</div>` : ""}
          ${actionsHtml(item.maps, item.links)}
          ${backupHtml(item.backup)}
        </div>
      </article>`;
  };

  const countdownText = () => {
    const tzDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
    const today = new Date(`${tzDate}T00:00:00+08:00`);
    const dest = new Date("2027-10-20T00:00:00+08:00");
    const n = Math.round((dest - today) / 86400000);
    if (n > 0) return `出發倒數 ${n} 天`;
    if (n === 0) return "今天出發";
    return "已出發";
  };

  const PASSES = [
    {
      headLeft: "10/20（三）去程",
      headRight: "IT268",
      dep: "15:00",
      arr: "19:15",
      duration: "3h 15m",
      from: "高雄",
      to: "中部機場",
      flags: ["未確認"],
      lines: [
        "去程 IT268 高雄→名古屋",
        "2026 夏季班表 15:00→19:15",
        "2027 年時間未確認，訂票時看官網"
      ]
    },
    {
      headLeft: "10/25（一）回程",
      headRight: "IT269",
      dep: "20:05",
      arr: "22:30",
      duration: "3h 25m",
      from: "中部機場",
      to: "高雄",
      flags: [],
      lines: [
        "回程 IT269 名古屋→高雄",
        "2027 夏季班表（3/29–10/30）20:05→22:30",
        "週一三六"
      ]
    }
  ];

  const passHtml = (p) => `
    <article class="pass">
      <div class="pass-head">
        <span>${escapeHtml(p.headLeft)}</span>
        <span>${escapeHtml(p.headRight)}</span>
      </div>
      <div class="pass-body">
        <div class="pass-times">
          <div class="pass-time">${escapeHtml(p.dep)}</div>
          <div class="pass-mid">
            <div class="pass-dots"></div>
            <div class="pass-dur">${escapeHtml(p.duration)}</div>
          </div>
          <div class="pass-time to">${escapeHtml(p.arr)}</div>
        </div>
        <div class="pass-air">
          <span>${escapeHtml(p.from)}</span>
          <span>${escapeHtml(p.to)}</span>
        </div>
      </div>
      <div class="pass-foot">
        ${flagsHtml(p.flags)}
        ${p.lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}
      </div>
    </article>`;

  const renderFlights = (root, trip) => {
    root.innerHTML = `
      <div class="cover">
        ${HERO_SVG}
        <h1 class="cover-title">名古屋＋高山＋上高地<span class="cover-nights"><b>6</b> 天 <b>5</b> 夜</span></h1>
        <p class="cover-dates">2027/10/20（三）～10/25（一）</p>
        <div class="countdown" id="countdown">${escapeHtml(countdownText())}</div>
        <p class="cover-meta">
          ${escapeHtml(trip.airlineNote)}<br>
          ${escapeHtml(trip.metaLine)}<br>
          整理日期：${escapeHtml(trip.compiledAt)}（${escapeHtml(trip.status)}）
        </p>
      </div>
      <div class="section-head">
        <span class="ico" aria-hidden="true">${icons.plane}</span>
        <h2>航班</h2>
      </div>
      <p class="section-note">${escapeHtml(trip.extraFlightNote)}</p>
      <div class="passes">${PASSES.map(passHtml).join("")}</div>
      <div class="section-head">
        <span class="ico yellow" aria-hidden="true">${icons.ticket}</span>
        <h2>交通票券</h2>
      </div>
      <div class="grid grid-2">
        ${trip.tickets.map((t) => `
          <article class="card ticket-card">
            <div class="ticket-title">${escapeHtml(t.title)}</div>
            <p style="margin:0">${escapeHtml(t.detail)}</p>
            ${t.use ? `<p class="muted" style="margin:6px 0 0">${escapeHtml(t.use)}</p>` : ""}
          </article>`).join("")}
      </div>
      <div class="section-head">
        <span class="ico coral" aria-hidden="true">${icons.bed}</span>
        <h2>住宿</h2>
      </div>
      <div class="grid grid-3">
        ${trip.stays.map((s) => `
          <article class="card stay-card">
            <div class="stay-days">${escapeHtml(s.days)} · ${escapeHtml(s.nights)}</div>
            <div class="stay-name">${escapeHtml(s.name)}</div>
            ${flagsHtml(s.flags)}
            <p class="muted" style="margin:0">${escapeHtml(s.rating)}</p>
            <ul class="meta-list">
              <li>${escapeHtml(s.address)}</li>
              <li>${escapeHtml(s.access)}</li>
              ${s.note ? `<li>${escapeHtml(s.note)}</li>` : ""}
            </ul>
            <div class="actions">${mapsBtn(s.maps)}</div>
          </article>`).join("")}
      </div>
      <section class="card rules" style="margin-top:14px">
        <h3>${escapeHtml(trip.departureRules.title)}</h3>
        <p style="margin:0">${escapeHtml(trip.departureRules.intro)}</p>
        <ul>${trip.departureRules.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
        <p style="margin:0">${escapeHtml(trip.departureRules.outro)}</p>
      </section>`;
  };

  const renderItinerary = (root, trip) => {
    root.innerHTML = `
      <div class="day-subnav">
        <div class="day-scroll" role="tablist" aria-label="每日行程">
          ${trip.days.map((day, i) => `
            <button class="day-chip" type="button" data-day="${escapeHtml(day.id)}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
              ${escapeHtml(day.label)}
            </button>`).join("")}
        </div>
      </div>
      ${trip.days.map((day, i) => `
        <div class="day-block" id="day-${escapeHtml(day.id)}" ${i === 0 ? "" : "hidden"}>
          <div class="day-head">
            <h2>${escapeHtml(day.label)} ${escapeHtml(day.date)}</h2>
            <p>${escapeHtml(day.title)}</p>
          </div>
          <div class="timeline">${day.items.map(itemHtml).join("")}</div>
        </div>`).join("")}`;
  };

  const tableHtml = (block) => `
    <div style="margin-bottom:14px">
      <h3 style="margin:0 0 10px;font-size:18px;letter-spacing:.08em;font-weight:400">${escapeHtml(block.title)}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr>${block.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${block.rows.map((row) => `<tr>${row.map((cell, i) => `<td data-label="${escapeHtml(block.columns[i] || "")}">${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
      ${(block.notes || []).map((n) => `<p class="warn-note">${escapeHtml(n)}</p>`).join("")}
      ${block.source ? `<p class="source">${escapeHtml(block.source.label)}：<a href="${escapeHtml(block.source.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(block.source.href)}</a></p>` : ""}
    </div>`;

  const STORAGE_KEY = "japan-travel-checklist-v1";

  const loadChecks = (count) => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.from({ length: count }, (_, i) => Boolean(raw[i]));
    } catch {
      return Array.from({ length: count }, () => false);
    }
  };

  const saveChecks = (states) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
  };

  const renderPrep = (root, trip) => {
    const states = loadChecks(trip.checklist.length);
    root.innerHTML = `
      <div class="section-head">
        <span class="ico coral" aria-hidden="true">${icons.gift}</span>
        <h2>伴手禮</h2>
      </div>
      <p class="section-note">高山在 D4 朝市／老街買，名古屋在 D6 車站買。</p>
      ${tableHtml(trip.souvenirs.takayama)}
      ${tableHtml(trip.souvenirs.nagoya)}
      <div class="section-head">
        <span class="ico green" aria-hidden="true">${icons.list}</span>
        <h2>出發前再確認</h2>
      </div>
      <p class="section-note">勾選會存在這台手機／電腦裡，清掉網站資料才會消失。</p>
      <ul class="check-list">
        ${trip.checklist.map((text, i) => `
          <li>
            <label class="check-item">
              <input type="checkbox" data-check="${i}" ${states[i] ? "checked" : ""}>
              <span class="box">${icons.check}</span>
              <span class="check-text">${escapeHtml(text)}</span>
            </label>
          </li>`).join("")}
      </ul>`;
    root.addEventListener("change", (ev) => {
      const input = ev.target.closest("input[data-check]");
      if (!input) return;
      const next = loadChecks(trip.checklist.length);
      next[Number(input.dataset.check)] = input.checked;
      saveChecks(next);
    });
  };

  const TOP = ["flights", "itinerary", "prep"];

  const moveInk = () => {
    const track = $(".nav-track");
    const ink = $(".nav-ink", track);
    const selected = $("button[aria-selected='true']", track);
    if (!ink || !selected) return;
    ink.style.width = `${selected.offsetWidth - 16}px`;
    ink.style.transform = `translateX(${selected.offsetLeft + 8}px)`;
  };

  const showDay = (id, pushHash = true) => {
    const days = $$(".day-block");
    if (!days.length) return;
    const next = days.some((d) => d.id === `day-${id}`) ? id : "d1";
    days.forEach((el) => { el.hidden = el.id !== `day-${next}`; });
    $$(".day-chip").forEach((b) => {
      const on = b.dataset.day === next;
      b.setAttribute("aria-selected", on ? "true" : "false");
      if (on) b.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
    });
    if (pushHash) {
      const hash = `#${next}`;
      if (location.hash !== hash) history.replaceState(null, "", hash);
    }
  };

  const showTop = (id, dayId, pushHash = true) => {
    const next = TOP.includes(id) ? id : "flights";
    $$(".panel").forEach((p) => { p.hidden = p.id !== `panel-${next}`; });
    $$(".nav-track button").forEach((b) => {
      const on = b.dataset.panel === next;
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    moveInk();
    const panel = $(`#panel-${next}`);
    if (panel) {
      panel.style.animation = "none";
      void panel.offsetWidth;
      panel.style.animation = "";
    }
    if (next === "itinerary") showDay(dayId || "d1", false);
    if (pushHash) {
      const hash = `#${dayId && next === "itinerary" ? dayId : next}`;
      if (location.hash !== hash) history.replaceState(null, "", hash);
    }
    if (next === "flights") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const main = document.getElementById("main");
      if (main) main.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const applyHash = (pushHash = false) => {
    const raw = (location.hash || "#flights").slice(1);
    if (/^d[1-6]$/.test(raw)) showTop("itinerary", raw, pushHash);
    else if (TOP.includes(raw)) showTop(raw, "d1", pushHash);
    else showTop("flights", "d1", pushHash);
  };

  const boot = () => {
    const trip = window.TRIP;
    if (!trip) return;
    renderFlights($("#panel-flights"), trip);
    renderItinerary($("#panel-itinerary"), trip);
    renderPrep($("#panel-prep"), trip);

    $(".nav-track").addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-panel]");
      if (btn) showTop(btn.dataset.panel);
    });
    $("#panel-itinerary").addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-day]");
      if (btn) showDay(btn.dataset.day);
    });
    document.querySelector(".logo").addEventListener("click", (ev) => {
      ev.preventDefault();
      showTop("flights");
    });

    window.addEventListener("hashchange", () => applyHash(false));
    window.addEventListener("resize", moveInk);
    applyHash(false);
    requestAnimationFrame(moveInk);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(moveInk);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
