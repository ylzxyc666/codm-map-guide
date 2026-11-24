/* ============================================================
 * CODM 地图点位攻略站 V1 · 数据文件
 * ------------------------------------------------------------
 * 说明：
 * - 数据与视图分离：本文件只提供数据，渲染逻辑见 app.js。
 * - 当前为骨架阶段，先以「核弹小镇」一张图跑通自绘简图 +
 *   可点击点位 + 下方互斥展开的交互；其余地图在 P2 阶段补充。
 * - 点位描述为社区口径整理，verified=false 表示尚待实战 /
 *   同学试用核实，正式定稿前不要当作确认结论。
 * - 简图为自绘示意，不使用官方地图截图；坐标 x/y 为 0–100
 *   的百分比相对位置，对应 SVG viewBox 100×100。
 * ============================================================ */

const MAPS_DATA = {
  // 模式元信息：modeId 与点位条目中的 modeId 对应
  modes: [
    { modeId: "hardpoint", modeName: "热点战" },
    { modeId: "snd", modeName: "爆破" }
  ],

  maps: [
    {
      id: "map-nuketown",
      name: "核弹小镇",
      size: "small",
      style: "小型对称三线小镇",
      description:
        "经典对称三线图：南北两栋二层房对峙，中间环岛以车辆作为掩体，交火集中在中路与两侧通路。",
      // 本批名单一图只归属一个模式；用于列表筛选与卡片标注
      modeId: "hardpoint",

      // 自绘简图：viewBox 固定 100×100，区域按相对坐标摆放
      schematic: {
        regions: [
          { shape: "rect", kind: "building", x: 22, y: 6,  w: 28, h: 24, label: "北·绿蓝二层房" },
          { shape: "rect", kind: "building", x: 50, y: 70, w: 28, h: 24, label: "南·黄二层房" },
          { shape: "ellipse", kind: "cover",  cx: 50, cy: 50, rx: 16, ry: 11, label: "中路环岛" },
          { shape: "rect", kind: "path", x: 4,  y: 38, w: 12, h: 24, label: "西侧通路" },
          { shape: "rect", kind: "path", x: 84, y: 38, w: 12, h: 24, label: "东侧通路" }
        ]
      },

      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "nt-hp-01",
              name: "北房二楼窗口",
              type: "defense",
              zone: "第 1 热点",
              x: 35, y: 18,
              position: "北侧二层房窗口，可俯视中路与环岛",
              purpose: "控制中路进出路线，支援队友围绕热点拉扯",
              note: "对面南房二楼可能反架，注意侧翼绕后；待实战核实",
              verified: false
            },
            {
              id: "nt-hp-02",
              name: "南房二楼窗口",
              type: "defense",
              zone: "第 1 热点",
              x: 65, y: 82,
              position: "南侧二层房窗口，与北房二楼隔中路对称",
              purpose: "从另一侧俯视环岛与中路，压制前压的敌人",
              note: "与北房二楼互为对枪位，开局注意抢先；待实战核实",
              verified: false
            },
            {
              id: "nt-hp-03",
              name: "环岛巴士与卡车掩体",
              type: "rotate",
              zone: "第 1 → 第 2 热点",
              x: 50, y: 50,
              position: "中路环岛内的巴士、卡车等车辆掩体后",
              purpose: "借车辆遮挡推进与转点，避免在开阔路面被直架",
              note: "车辆两侧都可能被穿，停留在掩体后别长时间露头；待实战核实",
              verified: false
            },
            {
              id: "nt-hp-04",
              name: "西侧房侧路",
              type: "attack",
              zone: "进攻方",
              x: 12, y: 50,
              position: "西侧房外侧的狭长通路",
              purpose: "从边路迂回拉扯，分散中路防守方的注意力",
              note: "窄路遭遇战多，提前预瞄拐角；待实战核实",
              verified: false
            },
            {
              id: "nt-hp-05",
              name: "东侧路障侧路",
              type: "attack",
              zone: "进攻方",
              x: 88, y: 50,
              position: "东侧路障后的对称通路",
              purpose: "与西侧侧路呼应，提供另一侧的迂回路线",
              note: "对称结构，留意对面同侧反清；待实战核实",
              verified: false
            }
          ]
        }
      ]
    }
  ]
};
