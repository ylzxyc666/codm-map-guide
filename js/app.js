/* ============================================================
 * CODM 地图点位攻略站 V1 · 前端逻辑
 * 职责：读取 data.js 中的数据，渲染列表页 / 详情页，
 *       处理模式筛选、名称搜索与 hash 路由。
 * 说明：纯原生 JS，不依赖框架与构建工具。
 * ============================================================ */

// 点位类型元信息：标签文案与样式类
const SPOT_TYPE_META = {
  attack:             { label: "进攻位",       cls: "tag-attack" },
  defense:            { label: "防守/架枪位", cls: "tag-defense" },
  rotate:             { label: "转点路线",     cls: "tag-rotate" },
  "spawn-advantage":  { label: "优活",         cls: "tag-spawn-adv" },
  "spawn-disadvantage": { label: "劣活",       cls: "tag-spawn-dis" }
};

// 页面状态：当前筛选模式与搜索关键字
const state = {
  mode: "all",
  keyword: ""
};

/* ---------- 工具函数 ---------- */

// HTML 转义，避免示例数据中的字符破坏页面结构
function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 按 modeId 取模式名称
function modeName(modeId) {
  const found = MAPS_DATA.modes.find((m) => m.modeId === modeId);
  return found ? found.modeName : modeId;
}

// 当前路由：列表页 或 地图详情页
function currentRoute() {
  const hash = location.hash.replace(/^#/, "");
  if (hash.startsWith("/map/")) {
    return { view: "detail", id: decodeURIComponent(hash.slice("/map/".length)) };
  }
  return { view: "list" };
}

// 按筛选条件得到地图列表
function filteredMaps() {
  const keyword = state.keyword.trim().toLowerCase();
  return MAPS_DATA.maps.filter((map) => {
    const matchMode =
      state.mode === "all" ||
      map.modes.some((section) => section.modeId === state.mode);
    const matchKeyword = !keyword || map.name.toLowerCase().includes(keyword);
    return matchMode && matchKeyword;
  });
}

/* ---------- 渲染：标签 ---------- */

function makeTag(text, cls) {
  const tag = document.createElement("span");
  tag.className = `tag ${cls || ""}`;
  tag.textContent = text;
  return tag;
}

/* ---------- 渲染：列表页 ---------- */

function renderList(view) {
  const maps = filteredMaps();
  view.innerHTML = "";

  if (maps.length === 0) {
    view.innerHTML = '<p class="empty-state">没有匹配的地图，换个模式或关键字试试。</p>';
    return;
  }

  const grid = document.createElement("div");
  grid.className = "map-grid";

  maps.forEach((map) => {
    const card = document.createElement("article");
    card.className = "map-card";
    card.dataset.mapId = map.id;

    const title = document.createElement("h3");
    title.textContent = map.name;

    const desc = document.createElement("p");
    desc.className = "map-desc";
    desc.textContent = map.description;

    const tags = document.createElement("div");
    tags.className = "card-tags";
    map.modes.forEach((section) => {
      tags.appendChild(makeTag(modeName(section.modeId), "tag-mode"));
    });

    card.append(title, desc, tags);
    grid.appendChild(card);
  });

  view.appendChild(grid);
}

/* ---------- 渲染：详情页 ---------- */

// 渲染单个点位条目
function renderSpot(spot) {
  const meta = SPOT_TYPE_META[spot.type] || { label: spot.type, cls: "" };

  const card = document.createElement("div");
  card.className = "spot-card";

  const head = document.createElement("div");
  head.className = "spot-head";
  head.appendChild(makeTag(meta.label, meta.cls));
  if (spot.zone) {
    const zone = document.createElement("span");
    zone.className = "spot-zone";
    zone.textContent = `对应：${spot.zone}`;
    head.appendChild(zone);
  }
  const name = document.createElement("span");
  name.className = "spot-name";
  name.textContent = spot.name;
  head.appendChild(name);

  const body = document.createElement("dl");
  body.innerHTML = `
    <dt>位置</dt><dd>${escapeHtml(spot.position)}</dd>
    <dt>用途</dt><dd>${escapeHtml(spot.purpose)}</dd>
  `;

  card.append(head, body);

  if (spot.note) {
    const note = document.createElement("p");
    note.className = "spot-note";
    note.textContent = `备注：${spot.note}`;
    card.appendChild(note);
  }

  return card;
}

function renderDetail(view, mapId) {
  const map = MAPS_DATA.maps.find((m) => m.id === mapId);
  view.innerHTML = "";

  if (!map) {
    view.innerHTML = '<p class="empty-state">未找到该地图。</p>';
    return;
  }

  const back = document.createElement("button");
  back.className = "detail-back";
  back.textContent = "← 返回地图列表";
  back.addEventListener("click", () => { location.hash = "#/"; });

  const header = document.createElement("header");
  header.className = "detail-header";
  header.innerHTML = `
    <h2>${escapeHtml(map.name)}</h2>
    <p>${escapeHtml(map.style)} · ${escapeHtml(map.description)}</p>
  `;

  const list = document.createElement("div");
  list.className = "spot-list";

  map.modes.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "mode-section";

    const title = document.createElement("h3");
    title.textContent = modeName(section.modeId);
    sectionEl.appendChild(title);

    const spots = document.createElement("div");
    spots.className = "spot-list";
    section.spots.forEach((spot) => spots.appendChild(renderSpot(spot)));
    sectionEl.appendChild(spots);

    list.appendChild(sectionEl);
  });

  view.append(back, header, list);
}

/* ---------- 渲染：模式筛选按钮 ---------- */

function renderFilterButtons() {
  const box = document.getElementById("modeFilters");
  box.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = `filter-btn${state.mode === "all" ? " active" : ""}`;
  allBtn.dataset.mode = "all";
  allBtn.textContent = "全部";
  box.appendChild(allBtn);

  MAPS_DATA.modes.forEach((m) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn${state.mode === m.modeId ? " active" : ""}`;
    btn.dataset.mode = m.modeId;
    btn.textContent = m.modeName;
    box.appendChild(btn);
  });
}

/* ---------- 主渲染入口 ---------- */

function render() {
  renderFilterButtons();
  const view = document.getElementById("view");
  const route = currentRoute();
  if (route.view === "detail") {
    renderDetail(view, route.id);
  } else {
    renderList(view);
  }
}

/* ---------- 事件绑定 ---------- */

function bindEvents() {
  // 模式筛选（事件委托）
  document.getElementById("modeFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.mode = btn.dataset.mode;
    render();
  });

  // 名称搜索
  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.keyword = e.target.value;
    render();
  });

  // 卡片点击进入详情（事件委托）
  document.getElementById("view").addEventListener("click", (e) => {
    const card = e.target.closest(".map-card");
    if (!card) return;
    location.hash = `/map/${card.dataset.mapId}`;
  });

  // 路由变化时重新渲染
  window.addEventListener("hashchange", render);
}

/* ---------- 初始化 ---------- */

bindEvents();
render();
