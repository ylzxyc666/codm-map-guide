/* ============================================================
 * CODM 地图点位攻略站 V1 · 前端逻辑
 * 职责：读取 data.js 中的数据，渲染列表页 / 详情页，
 *       处理模式筛选、名称搜索、hash 路由，以及简图上
 *       可点击点位与下方点位列表的互斥展开联动。
 * 说明：纯原生 JS，不依赖框架与构建工具。
 * ============================================================ */

// 点位类型元信息：标签文案与样式类
const SPOT_TYPE_META = {
  attack:               { label: "进攻位",       cls: "tag-attack" },
  defense:              { label: "防守/架枪位", cls: "tag-defense" },
  rotate:               { label: "转点路线",     cls: "tag-rotate" },
  "spawn-advantage":    { label: "优活",         cls: "tag-spawn-adv" },
  "spawn-disadvantage": { label: "劣活",         cls: "tag-spawn-dis" }
};

// 页面状态：当前筛选模式、搜索关键字、当前展开的点位 id
const state = {
  mode: "all",
  keyword: "",
  openSpotId: null
};

/* ---------- 工具函数 ---------- */

// HTML 转义，避免数据中的字符破坏页面结构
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

// 汇总一张地图下全部分区的点位（简图上的 pin 用），保留所属分区
function allSpots(map) {
  const result = [];
  map.modes.forEach((section) => {
    section.spots.forEach((spot) => result.push({ spot, section }));
  });
  return result;
}

// 按筛选条件得到地图列表
function filteredMaps() {
  const keyword = state.keyword.trim().toLowerCase();
  return MAPS_DATA.maps.filter((map) => {
    const matchMode =
      state.mode === "all" ||
      map.modeId === state.mode ||
      map.modes.some((section) => section.modeId === state.mode);
    const matchKeyword = !keyword || map.name.toLowerCase().includes(keyword);
    return matchMode && matchKeyword;
  });
}

// 展开 / 收起点位：同一时刻只展开一个，再点已展开项则收起
function toggleSpot(spotId) {
  state.openSpotId = state.openSpotId === spotId ? null : spotId;
  render();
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

/* ---------- 渲染：实景地图查看器（图片底图 + 可缩放 + pin 叠加） ---------- */

function renderMapViewer(map) {
  const wrap = document.createElement("div");
  wrap.className = "map-viewer";

  // 顶部缩放工具栏
  const bar = document.createElement("div");
  bar.className = "map-toolbar";
  const btnOut = document.createElement("button");
  btnOut.className = "zoom-btn";
  btnOut.type = "button";
  btnOut.textContent = "−";
  btnOut.title = "缩小";
  const zoomLabel = document.createElement("span");
  zoomLabel.className = "zoom-label";
  zoomLabel.textContent = "100%";
  const btnIn = document.createElement("button");
  btnIn.className = "zoom-btn";
  btnIn.type = "button";
  btnIn.textContent = "＋";
  btnIn.title = "放大";
  const btnReset = document.createElement("button");
  btnReset.className = "zoom-btn";
  btnReset.type = "button";
  btnReset.textContent = "重置";
  btnReset.title = "重置视图";
  bar.append(btnOut, zoomLabel, btnIn, btnReset);

  // 可平移画布：图片与 pin 层一同随缩放 / 平移
  const canvas = document.createElement("div");
  canvas.className = "map-canvas";

  const img = document.createElement("img");
  img.className = "map-img";
  img.src = map.image;
  img.alt = `${map.name} 俯瞰图`;
  img.draggable = false;

  const pinLayer = document.createElement("div");
  pinLayer.className = "pin-layer";
  allSpots(map).forEach((entry, index) => {
    const { spot } = entry;
    const meta = SPOT_TYPE_META[spot.type] || { cls: "" };
    const active = state.openSpotId === spot.id;
    const pin = document.createElement("div");
    pin.className = `pin ${meta.cls}${active ? " active" : ""}`;
    pin.dataset.spotId = spot.id;
    pin.style.left = `${spot.x}%`;
    pin.style.top = `${spot.y}%`;
    const dot = document.createElement("span");
    dot.className = "pin-dot";
    const num = document.createElement("span");
    num.className = "pin-num";
    num.textContent = String(index + 1);
    pin.append(dot, num);
    pinLayer.appendChild(pin);
  });

  canvas.append(img, pinLayer);
  wrap.append(bar, canvas);

  // 缩放与平移状态（进入详情时重置）
  let zoom = 1, panX = 0, panY = 0;
  const apply = () => {
    canvas.style.transform = `translate(${panX}px, ${panY}px) scale(${zoom})`;
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  };
  const setZoom = (next) => {
    zoom = Math.min(3, Math.max(1, next));
    apply();
  };

  btnIn.addEventListener("click", () => setZoom(zoom + 0.25));
  btnOut.addEventListener("click", () => setZoom(zoom - 0.25));
  btnReset.addEventListener("click", () => { zoom = 1; panX = 0; panY = 0; apply(); });

  // 滚轮缩放
  wrap.addEventListener("wheel", (e) => {
    e.preventDefault();
    setZoom(zoom + (e.deltaY < 0 ? 0.15 : -0.15));
  }, { passive: false });

  // 拖拽平移（点在 pin 或工具栏上时不触发）
  let dragging = false, startX = 0, startY = 0;
  wrap.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".pin") || e.target.closest(".map-toolbar")) return;
    dragging = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    apply();
  });
  const endDrag = () => { dragging = false; };
  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);

  return wrap;
}

/* ---------- 渲染：点位列表（互斥展开） ---------- */

// 渲染单个点位卡片：头行常显，正文仅展开时显示
function renderSpotCard(entry, index) {
  const { spot } = entry;
  const meta = SPOT_TYPE_META[spot.type] || { label: spot.type, cls: "" };
  const active = state.openSpotId === spot.id;

  const card = document.createElement("div");
  card.className = `spot-card${active ? " active" : ""}`;
  card.dataset.spotId = spot.id;

  // 头行（可点击切换展开）
  const head = document.createElement("button");
  head.className = "spot-head";
  head.type = "button";

  const num = document.createElement("span");
  num.className = "spot-index";
  num.textContent = String(index + 1);

  head.appendChild(makeTag(meta.label, meta.cls));
  if (spot.zone) {
    const zone = document.createElement("span");
    zone.className = "spot-zone";
    zone.textContent = spot.zone;
    head.appendChild(zone);
  }
  const name = document.createElement("span");
  name.className = "spot-name";
  name.textContent = spot.name;
  head.append(num, name);

  const chevron = document.createElement("span");
  chevron.className = "spot-chevron";
  chevron.textContent = active ? "−" : "+";
  head.appendChild(chevron);

  // 展开正文
  const body = document.createElement("div");
  body.className = "spot-body";

  const dl = document.createElement("dl");
  dl.innerHTML = `
    <dt>位置</dt><dd>${escapeHtml(spot.position)}</dd>
    <dt>用途</dt><dd>${escapeHtml(spot.purpose)}</dd>
  `;
  body.appendChild(dl);

  if (spot.note) {
    const note = document.createElement("p");
    note.className = "spot-note";
    note.textContent = `备注：${spot.note}`;
    body.appendChild(note);
  }

  const verify = document.createElement("span");
  verify.className = `verify-tag${spot.verified ? " verified" : ""}`;
  verify.textContent = spot.verified ? "已核实" : "待核实";
  body.appendChild(verify);

  card.append(head, body);
  return card;
}

/* ---------- 渲染：详情页 ---------- */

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

  // 实景地图查看器
  const schematicTitle = document.createElement("h3");
  schematicTitle.className = "block-title";
  schematicTitle.textContent = "地图实景图（点位标注，方位以实战为准）";
  const schematic = renderMapViewer(map);

  // 点位列表：按模式分区
  const list = document.createElement("div");
  list.className = "spot-list";

  let spotIndex = 0; // 全局序号，与简图 pin 对应
  map.modes.forEach((section) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "mode-section";

    const title = document.createElement("h3");
    title.textContent = modeName(section.modeId);
    sectionEl.appendChild(title);

    const spots = document.createElement("div");
    spots.className = "spot-list";
    section.spots.forEach((spot) => {
      spots.appendChild(renderSpotCard({ spot, section }, spotIndex));
      spotIndex += 1;
    });
    sectionEl.appendChild(spots);
    list.appendChild(sectionEl);
  });

  // 暂无点位时的空态提示
  if (allSpots(map).length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "点位待补充，后续经实战 / 同学试用核实后录入。";
    list.appendChild(empty);
  }

  // 素材来源声明
  const credit = document.createElement("p");
  credit.className = "map-credit";
  credit.textContent = "地图图片素材来源于 CODM 官方，仅用于课程教学参考。";

  view.append(back, header, schematicTitle, schematic, credit, list);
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

  // 详情页：点位头行展开 / 收起，或简图 pin 点击联动
  document.getElementById("view").addEventListener("click", (e) => {
    const head = e.target.closest(".spot-head");
    if (head) {
      toggleSpot(head.closest(".spot-card").dataset.spotId);
      return;
    }
    const pin = e.target.closest(".pin");
    if (pin) {
      toggleSpot(pin.dataset.spotId);
    }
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
