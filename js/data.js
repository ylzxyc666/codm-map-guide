/* ============================================================
 * CODM 地图点位攻略站 V1 · 示例数据
 * ------------------------------------------------------------
 * 说明：当前为占位示例数据，仅用于验证列表 / 详情结构与交互。
 * 正式内容须对照实际地图布局整理，并经实战或同学试用核实后替换。
 * 数据字段与 proposal.md 第 7 节保持一致。
 * ============================================================ */

const MAPS_DATA = {
  // 模式元信息：modeId 与点位条目中的 modeId 对应
  modes: [
    { modeId: "hardpoint", modeName: "热点战" },
    { modeId: "snd", modeName: "爆破" }
  ],

  maps: [
    {
      id: "map-demo-01",
      name: "示例地图 A（待替换）",
      size: "medium",
      style: "中型交汇地图",
      description: "示例数据，用于展示卡片与详情结构；正式地图名单在 P1 阶段确认后替换。",
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "hp-01-spot-01",
              name: "中路掩体一侧复活点",
              type: "spawn-advantage",
              zone: "第 1 热点",
              position: "靠近中路掩体、距当前热点较近的一侧",
              purpose: "离热点更近，队友在近点一侧复活后可依托掩体控点、压缩敌方空间",
              note: "示例描述，正式内容按实战核对"
            },
            {
              id: "hp-01-spot-02",
              name: "外侧通路复活点",
              type: "spawn-disadvantage",
              zone: "第 1 热点",
              position: "远离热点的外侧通路，转点路线长、掩体较少",
              purpose: "处于劣活时避免贸然冲出，优先依托掩体推进，防止被提前架枪",
              note: "示例描述，正式内容按实战核对"
            },
            {
              id: "hp-01-spot-03",
              name: "热点旁高台窗口",
              type: "defense",
              zone: "第 2 热点",
              position: "第 2 热点旁高台窗口，可俯视点内进出路线",
              purpose: "控制点内与主要通道进出，支援队友占点",
              note: "注意侧翼绕后"
            },
            {
              id: "hp-01-spot-04",
              name: "侧巷提前转点路线",
              type: "rotate",
              zone: "第 1 → 第 2 热点",
              position: "沿侧巷前往下一个热点的路线",
              purpose: "提前抵达下一热点并控制优活，避免落到劣活一侧",
              note: "建议在热点轮换前提前转点"
            }
          ]
        },
        {
          modeId: "snd",
          spots: [
            {
              id: "snd-01-spot-01",
              name: "包点 A 突进路线",
              type: "attack",
              zone: "进攻方",
              position: "从中路向包点 A 推进的主要路线",
              purpose: "协同队友推进、寻找下包时机",
              note: "示例描述，正式内容按实战核对"
            },
            {
              id: "snd-01-spot-02",
              name: "包点 B 入口架枪位",
              type: "defense",
              zone: "防守方",
              position: "包点 B 入口掩体后",
              purpose: "拦截进攻方进入包点，拖延拆包 / 下包节奏",
              note: "示例描述，正式内容按实战核对"
            }
          ]
        }
      ]
    },
    {
      id: "map-demo-02",
      name: "示例地图 B（待替换）",
      size: "small",
      style: "小型近距离地图",
      description: "第二张示例地图，用于验证多地图列表筛选与搜索。",
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "hp-02-spot-01",
              name: "近点一侧复活点",
              type: "spawn-advantage",
              zone: "第 1 热点",
              position: "距当前热点较近、掩体较多的一侧",
              purpose: "控制优活后围绕热点拉扯拿分",
              note: "示例描述，正式内容按实战核对"
            },
            {
              id: "hp-02-spot-02",
              name: "远点一侧复活点",
              type: "spawn-disadvantage",
              zone: "第 1 热点",
              position: "距离热点较远、开阔路段较多的一侧",
              purpose: "处于劣活时稳妥推进，避免在开阔段被架",
              note: "示例描述，正式内容按实战核对"
            }
          ]
        },
        {
          modeId: "snd",
          spots: [
            {
              id: "snd-02-spot-01",
              name: "中路夹攻路线",
              type: "attack",
              zone: "进攻方",
              position: "中路夹攻包点的协同路线",
              purpose: "分散防守方注意力，创造下包机会",
              note: "示例描述，正式内容按实战核对"
            }
          ]
        }
      ]
    }
  ]
};
