/* ============================================================
 * CODM 地图点位攻略站 V1 · 数据文件
 * ------------------------------------------------------------
 * 说明：
 * - 数据与视图分离：本文件只提供数据，渲染逻辑见 app.js。
 * - 详情页以实景俯瞰图为底图，点位 pin 按 0–100 百分比坐标叠加；
 *   缩放 / 平移与点位列表双向高亮联动，渲染逻辑见 app.js。
 * - 点位描述为社区口径整理，verified=false 表示尚待实战 /
 *   同学试用核实，正式定稿前不要当作确认结论。
 * - 地图图片素材来源于 CODM 官方，仅用于课程教学参考。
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
      image: "assets/maps/map-nuketown.jpg",
      size: "small",
      style: "小型对称三线小镇",
      description:
        "经典对称小镇：左右两栋主房隔中部环岛对峙，环岛内以车辆作为掩体，顶部与底部各有一条突出通路。",
      // 本批名单一图只归属一个模式；用于列表筛选与卡片标注
      modeId: "hardpoint",

      // 区域多边形：[{ phase, points: [[x,y], ...] }]，百分比坐标；热点 phase=P1..Pn，爆破 phase=A/B/ATK/DEF；用 tools/annotate.html 描点后回填
      zones: [
        { phase: "P1", points: [[44.7, 9.9], [44.3, 22.2], [58.3, 22.4], [58.6, 11.3]] },
        { phase: "P2", points: [[64.1, 44.4], [60, 59.2], [72.7, 68.9], [76.6, 54.3]] },
        { phase: "P3", points: [[24.5, 36.7], [25.7, 52], [39.8, 47.8], [38.1, 31.9]] },
        { phase: "P4", points: [[38.1, 71], [49.5, 80.2], [62.5, 70.8], [50, 61.5]] }
      ],

      // 遗留自绘区域数据（旧 SVG 简图方案保留作兜底）；当前详情页以实景俯瞰图为底图。
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "3,38 9,34 11,40 15,37 23,30 35,26 41,24 44,8 55,8 57,24 63,26 71,30 81,38 87,43 93,47 99,52 95,66 87,71 81,78 69,81 56,86 44,82 34,79 17,81 11,66 6,58 3,44" },
          { shape: "rect", kind: "building", x: 43, y: 9,  w: 13, h: 12, label: "顶部突出" },
          { shape: "polygon", kind: "building",
            points: "18,34 35,32 35,50 31,50 31,66 24,66 24,52 18,52",
            label: "左·主房", labelX: 26, labelY: 48 },
          { shape: "polygon", kind: "building",
            points: "63,38 80,36 80,54 76,54 76,70 69,70 69,56 63,56",
            label: "右·主房", labelX: 71, labelY: 54 },
          { shape: "ellipse", kind: "cover", cx: 49, cy: 44, rx: 12, ry: 14, label: "中路环岛" },
          { shape: "polygon", kind: "cover", points: "45,36 49,35 50,62 46,63" },
          { shape: "polygon", kind: "cover", points: "52,19 55,20 54,40 51,39" },
          { shape: "rect", kind: "cover", x: 48, y: 70, w: 5, h: 8 }
        ]
      },

      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "map-nuketown-p1-01",
              name: "第 1 热点 点位 1",
              zone: "第 1 热点",
              x: 51.5, y: 13.1,
              position: "顶部车旁",
              purpose: "点内踩分",
              note: "无优劣活之分（车会爆炸产生伤害）",
              verified: false
            },
            {
              id: "map-nuketown-p1-02",
              name: "第 1 热点 点位 2",
              zone: "第 1 热点",
              x: 13.9, y: 40.7,
              position: "黄房后复活点",
              purpose: "组织进攻",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p1-03",
              name: "第 1 热点 点位 3",
              zone: "第 1 热点",
              x: 90.7, y: 51.8,
              position: "蓝房后复活点",
              purpose: "组织进攻",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p2-01",
              name: "第 2 热点 点位 1",
              zone: "第 2 热点",
              x: 68.1, y: 56.9,
              position: "蓝房一楼",
              purpose: "进点踩分",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p2-02",
              name: "第 2 热点 点位 2",
              zone: "第 2 热点",
              x: 94.9, y: 59.6,
              position: "围栏后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p2-03",
              name: "第 2 热点 点位 3",
              zone: "第 2 热点",
              x: 88.1, y: 74.7,
              position: "蓝房后院边",
              purpose: "补偿优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p3-01",
              name: "第 3 热点 点位 1",
              zone: "第 3 热点",
              x: 31.5, y: 42.1,
              position: "黄房一楼",
              purpose: "进点踩分",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p3-02",
              name: "第 3 热点 点位 2",
              zone: "第 3 热点",
              x: 7.3, y: 44.8,
              position: "围栏后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p3-03",
              name: "第 3 热点 点位 3",
              zone: "第 3 热点",
              x: 13, y: 59.2,
              position: "黄房后院边",
              purpose: "补偿优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p4-01",
              name: "第 4 热点 点位 1",
              zone: "第 4 热点",
              x: 49.1, y: 69.8,
              position: "下方车旁",
              purpose: "点内踩分",
              note: "无优劣活之分（车会爆炸产生伤害）",
              verified: false
            },
            {
              id: "map-nuketown-p4-02",
              name: "第 4 热点 点位 2",
              zone: "第 4 热点",
              x: 24.6, y: 63.6,
              position: "黄房后侧",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-nuketown-p4-03",
              name: "第 4 热点 点位 3",
              zone: "第 4 热点",
              x: 77.8, y: 47.8,
              position: "蓝房后侧",
              purpose: "复活点",
              note: "",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 热点战：攻坚训练场 ----------
    {
      id: "map-training",
      name: "攻坚训练场",
      image: "assets/maps/map-training.jpg",
      size: "medium",
      style: "纵向长条训练场",
      description: "顶部小建筑、右上房间，中部与下部各一道横楼横贯，左下接弧形道路。",
      modeId: "hardpoint",
      zones: [
        { phase: "P1", points: [[43.5, 49.5], [43.5, 60.4], [56.3, 60.5], [56.1, 49.5]] },
        { phase: "P2", points: [[71.2, 11.8], [70.4, 23.5], [84.6, 23.7], [85.4, 11.8]] },
        { phase: "P3", points: [[14.8, 40.9], [31.3, 41], [31.3, 53], [14.7, 53.1]] },
        { phase: "P4", points: [[84.6, 52.2], [69.2, 52.1], [68.9, 63], [83.8, 63]] },
        { phase: "P5", points: [[38.9, 77.5], [24.3, 77], [23.9, 67.5], [32.9, 67.4], [38.2, 71.7]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "32,2 68,2 68,10 86,10 86,90 64,98 36,98 14,90 14,10 32,10" },
          { shape: "rect", kind: "building", x: 40, y: 3,  w: 20, h: 8,  label: "顶部建筑" },
          { shape: "rect", kind: "building", x: 58, y: 18, w: 22, h: 24, label: "右上房间" },
          { shape: "rect", kind: "building", x: 16, y: 34, w: 30, h: 12, label: "中部横楼" },
          { shape: "rect", kind: "building", x: 8,  y: 64, w: 54, h: 16, label: "下部横楼" },
          { shape: "ellipse", kind: "path", cx: 28, cy: 84, rx: 18, ry: 10, label: "左下弧路" }
        ]
      },
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "map-training-p1-01",
              name: "第 1 热点 点位 1",
              zone: "第 1 热点",
              x: 49.9, y: 55.2,
              position: "中心箱子周围",
              purpose: "点内踩分",
              note: "无优劣活之分",
              verified: false
            },
            {
              id: "map-training-p1-02",
              name: "第 1 热点 点位 2",
              zone: "第 1 热点",
              x: 30.1, y: 62.9,
              position: "二楼",
              purpose: "直架左侧出的敌人",
              note: "",
              verified: false
            },
            {
              id: "map-training-p1-03",
              name: "第 1 热点 点位 3",
              zone: "第 1 热点",
              x: 23.8, y: 26.9,
              position: "上部左侧门",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p1-04",
              name: "第 1 热点 点位 4",
              zone: "第 1 热点",
              x: 70.3, y: 79.2,
              position: "下部高箱旁",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p2-01",
              name: "第 2 热点 点位 1",
              zone: "第 2 热点",
              x: 81.2, y: 18.3,
              position: "箱子后",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-training-p2-02",
              name: "第 2 热点 点位 2",
              zone: "第 2 热点",
              x: 54.9, y: 15.7,
              position: "中路墙后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p2-03",
              name: "第 2 热点 点位 3",
              zone: "第 2 热点",
              x: 27.4, y: 20.8,
              position: "左侧箱后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p2-04",
              name: "第 2 热点 点位 4",
              zone: "第 2 热点",
              x: 78.3, y: 68.4,
              position: "下方高箱前",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p3-01",
              name: "第 3 热点 点位 1",
              zone: "第 3 热点",
              x: 16.8, y: 46.4,
              position: "集装箱后",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-training-p3-02",
              name: "第 3 热点 点位 2",
              zone: "第 3 热点",
              x: 72.4, y: 59.5,
              position: "三辆车旁",
              purpose: "向中路施压",
              note: "",
              verified: false
            },
            {
              id: "map-training-p3-03",
              name: "第 3 热点 点位 3",
              zone: "第 3 热点",
              x: 40.3, y: 21.8,
              position: "上方复活点",
              purpose: "组织进攻",
              note: "",
              verified: false
            },
            {
              id: "map-training-p3-04",
              name: "第 3 热点 点位 4",
              zone: "第 3 热点",
              x: 35.2, y: 80.6,
              position: "叉车旁",
              purpose: "组织进攻",
              note: "",
              verified: false
            },
            {
              id: "map-training-p4-01",
              name: "第 4 热点 点位 1",
              zone: "第 4 热点",
              x: 73.2, y: 57.9,
              position: "三辆车中",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-training-p4-02",
              name: "第 4 热点 点位 2",
              zone: "第 4 热点",
              x: 72.5, y: 33.2,
              position: "板房旁",
              purpose: "进攻正面",
              note: "",
              verified: false
            },
            {
              id: "map-training-p4-03",
              name: "第 4 热点 点位 3",
              zone: "第 4 热点",
              x: 34.1, y: 56.8,
              position: "中心箱子旁",
              purpose: "向点侧面进攻",
              note: "",
              verified: false
            },
            {
              id: "map-training-p4-04",
              name: "第 4 热点 点位 4",
              zone: "第 4 热点",
              x: 59.3, y: 83,
              position: "下方中路墙后",
              purpose: "向点正面进攻",
              note: "",
              verified: false
            },
            {
              id: "map-training-p5-01",
              name: "第 5 热点 点位 1",
              zone: "第 5 热点",
              x: 33.4, y: 73.8,
              position: "叉车后",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-training-p5-02",
              name: "第 5 热点 点位 2",
              zone: "第 5 热点",
              x: 82.7, y: 84.1,
              position: "高箱后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-training-p5-03",
              name: "第 5 热点 点位 3",
              zone: "第 5 热点",
              x: 16.3, y: 44.4,
              position: "集装箱旁",
              purpose: "劣势复活点",
              note: "",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 热点战：山景别墅 ----------
    {
      id: "map-villa",
      name: "山景别墅",
      image: "assets/maps/map-villa.jpg",
      size: "medium",
      style: "横向别墅庭院",
      description: "顶部同心圆环形喷泉，中部连片房间群，左下突出房，右下两处椭圆泳池/温泉。",
      modeId: "hardpoint",
      zones: [
        { phase: "P1", points: [[51.8, 14.5], [54, 16], [55.8, 18.9], [55.7, 22.8], [54.7, 26.7], [52.1, 28.3], [49.1, 28.9], [45.9, 28.1], [43.9, 27.2], [42.9, 24.9], [42.2, 22.3], [41.6, 20.9], [41.7, 18.9], [43.3, 16.2], [45, 14.6], [47.6, 14.2], [48.9, 13.4]] },
        { phase: "P2", points: [[61.1, 50.8], [59.2, 50.4], [59, 57.3], [68.7, 57.6], [69, 50.8], [73.4, 50.6], [73.1, 44.6], [69.1, 44.3], [68.1, 46.2], [61.2, 46.3], [61.2, 50.4]] },
        { phase: "P3", points: [[2.2, 37.7], [2.1, 64.8], [13.9, 64.7], [13.9, 37.9]] },
        { phase: "P4", points: [[72, 68.2], [71.9, 87.6], [87.2, 87.3], [87.2, 69.9], [82.3, 64.5], [78.1, 67], [77.3, 68]] },
        { phase: "P5", points: [[41.8, 45.4], [41.7, 54.7], [56.5, 54.6], [56.5, 45.4]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "20,30 30,22 40,20 42,10 58,10 60,20 78,22 88,32 96,40 92,58 84,66 70,70 50,68 30,66 18,58 16,40" },
          { shape: "ellipse", kind: "cover", cx: 50, cy: 22, rx: 12, ry: 11, label: "环形喷泉" },
          { shape: "rect", kind: "building", x: 30, y: 30, w: 40, h: 18, label: "中部房间群" },
          { shape: "rect", kind: "building", x: 18, y: 48, w: 16, h: 16, label: "左下突出房" },
          { shape: "ellipse", kind: "cover", cx: 66, cy: 56, rx: 7, ry: 6 },
          { shape: "ellipse", kind: "cover", cx: 80, cy: 54, rx: 7, ry: 6 }
        ]
      },
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "map-villa-p1-01",
              name: "第 1 热点 点位 1",
              zone: "第 1 热点",
              x: 48.6, y: 22,
              position: "圆盘",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p1-02",
              name: "第 1 热点 点位 2",
              zone: "第 1 热点",
              x: 63, y: 21.8,
              position: "二楼1",
              purpose: "远距离控制点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p1-03",
              name: "第 1 热点 点位 3",
              zone: "第 1 热点",
              x: 32.7, y: 32.9,
              position: "二楼2",
              purpose: "远距离控制点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p1-04",
              name: "第 1 热点 点位 4",
              zone: "第 1 热点",
              x: 49.5, y: 56.6,
              position: "中路花园旁",
              purpose: "中路复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p2-01",
              name: "第 2 热点 点位 1",
              zone: "第 2 热点",
              x: 64.2, y: 52.9,
              position: "房间里",
              purpose: "进点踩分",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p2-02",
              name: "第 2 热点 点位 2",
              zone: "第 2 热点",
              x: 85.9, y: 53.8,
              position: "房间后树下",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p2-03",
              name: "第 2 热点 点位 3",
              zone: "第 2 热点",
              x: 35, y: 49.1,
              position: "左侧小道",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p2-04",
              name: "第 2 热点 点位 4",
              zone: "第 2 热点",
              x: 53.4, y: 31.3,
              position: "圆盘前",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p3-01",
              name: "第 3 热点 点位 1",
              zone: "第 3 热点",
              x: 7.6, y: 51.2,
              position: "车库",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p3-02",
              name: "第 3 热点 点位 2",
              zone: "第 3 热点",
              x: 35.4, y: 23.2,
              position: "车道",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p3-03",
              name: "第 3 热点 点位 3",
              zone: "第 3 热点",
              x: 40.6, y: 76.6,
              position: "水池旁",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p3-04",
              name: "第 3 热点 点位 4",
              zone: "第 3 热点",
              x: 11.1, y: 72,
              position: "车库墙边",
              purpose: "直架对方复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p4-01",
              name: "第 4 热点 点位 1",
              zone: "第 4 热点",
              x: 80, y: 77.8,
              position: "篮球场",
              purpose: "点内踩分",
              note: "小房中较隐蔽",
              verified: false
            },
            {
              id: "map-villa-p4-02",
              name: "第 4 热点 点位 2",
              zone: "第 4 热点",
              x: 87.1, y: 53.5,
              position: "台阶上",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p4-03",
              name: "第 4 热点 点位 3",
              zone: "第 4 热点",
              x: 44.8, y: 76.3,
              position: "水池另一端",
              purpose: "劣势复活点",
              note: "建议向中路进攻",
              verified: false
            },
            {
              id: "map-villa-p5-01",
              name: "第 5 热点 点位 1",
              zone: "第 5 热点",
              x: 47.3, y: 50.1,
              position: "中路花园",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p5-02",
              name: "第 5 热点 点位 2",
              zone: "第 5 热点",
              x: 75.7, y: 47.8,
              position: "右侧复活点",
              purpose: "组织进攻",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p5-03",
              name: "第 5 热点 点位 3",
              zone: "第 5 热点",
              x: 60.4, y: 27.8,
              position: "圆盘旁",
              purpose: "上方复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p5-04",
              name: "第 5 热点 点位 4",
              zone: "第 5 热点",
              x: 33, y: 50.1,
              position: "左侧小道",
              purpose: "左侧复活点",
              note: "",
              verified: false
            },
            {
              id: "map-villa-p5-05",
              name: "第 5 热点 点位 5",
              zone: "第 5 热点",
              x: 48.2, y: 70,
              position: "双梯下",
              purpose: "下方复活点",
              note: "",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 热点战：雪山之巅 ----------
    {
      id: "map-snowpeak",
      name: "雪山之巅",
      image: "assets/maps/map-snowpeak.jpg",
      size: "large",
      style: "竖长雪山据点",
      description: "顶部小块，中部一道大横楼，下部左右双房，左下油罐圆，外围为可作战范围。",
      modeId: "hardpoint",
      zones: [
        { phase: "P1", points: [[38.6, 42.6], [38.6, 50.9], [55.9, 51], [56.2, 43.4], [53.5, 41.6], [50.9, 41.7], [50.7, 42.8]] },
        { phase: "P2", points: [[21.3, 39.6], [23.6, 39.7], [23.3, 45], [25.2, 44.8], [25.3, 50.6], [28, 50.6], [28, 56], [24.7, 55.9], [24.7, 53.9], [22.1, 52.2], [22.1, 51.3], [19.9, 51.1], [19.6, 46.1], [21.2, 45.3]] },
        { phase: "P3", points: [[46.7, 64.1], [46.7, 74.3], [57.8, 74.5], [57.9, 64.2]] },
        { phase: "P4", points: [[55.4, 27.4], [55.5, 35.1], [62.3, 35], [62, 27.2]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "38,2 62,2 62,12 74,14 78,30 74,48 72,64 66,80 58,92 42,92 34,80 28,64 26,48 28,30 32,14 38,12" },
          { shape: "rect", kind: "building", x: 42, y: 4,  w: 16, h: 10, label: "顶部小块" },
          { shape: "rect", kind: "building", x: 30, y: 30, w: 40, h: 18, label: "中部大横楼" },
          { shape: "rect", kind: "building", x: 32, y: 56, w: 16, h: 18, label: "下部左房" },
          { shape: "rect", kind: "building", x: 54, y: 56, w: 16, h: 18, label: "下部右房" },
          { shape: "ellipse", kind: "cover", cx: 32, cy: 74, rx: 5, ry: 5, label: "油罐" }
        ]
      },
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "map-snowpeak-p1-01",
              name: "第 1 热点 点位 1",
              zone: "第 1 热点",
              x: 46.9, y: 46.9,
              position: "控制室一层",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p1-02",
              name: "第 1 热点 点位 2",
              zone: "第 1 热点",
              x: 35, y: 47.4,
              position: "控制室二层",
              purpose: "向点内架枪",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p1-03",
              name: "第 1 热点 点位 3",
              zone: "第 1 热点",
              x: 43.4, y: 25.4,
              position: "集装箱后",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p1-04",
              name: "第 1 热点 点位 4",
              zone: "第 1 热点",
              x: 29.6, y: 60.3,
              position: "左侧通道",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p2-01",
              name: "第 2 热点 点位 1",
              zone: "第 2 热点",
              x: 22.5, y: 48,
              position: "边缘围栏内",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p2-02",
              name: "第 2 热点 点位 2",
              zone: "第 2 热点",
              x: 42.6, y: 28.3,
              position: "集装箱后",
              purpose: "复活点1",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p2-03",
              name: "第 2 热点 点位 3",
              zone: "第 2 热点",
              x: 30.1, y: 66.9,
              position: "绿房门口",
              purpose: "复活点2",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p2-04",
              name: "第 2 热点 点位 4",
              zone: "第 2 热点",
              x: 28.5, y: 48.3,
              position: "控制室二楼阳台",
              purpose: "架复活点的敌人",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p3-01",
              name: "第 3 热点 点位 1",
              zone: "第 3 热点",
              x: 52.1, y: 68.8,
              position: "下方仓库",
              purpose: "点内踩分",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p3-02",
              name: "第 3 热点 点位 2",
              zone: "第 3 热点",
              x: 50.3, y: 93.6,
              position: "下方控制室后",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p3-03",
              name: "第 3 热点 点位 3",
              zone: "第 3 热点",
              x: 55.7, y: 51.8,
              position: "控制室一楼右侧",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p3-04",
              name: "第 3 热点 点位 4",
              zone: "第 3 热点",
              x: 26.9, y: 48.5,
              position: "控制室一楼左侧",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p4-01",
              name: "第 4 热点 点位 1",
              zone: "第 4 热点",
              x: 58.3, y: 30.7,
              position: "右上小房内",
              purpose: "进点踩分",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p4-02",
              name: "第 4 热点 点位 2",
              zone: "第 4 热点",
              x: 43.8, y: 14.3,
              position: "上方雪地",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p4-03",
              name: "第 4 热点 点位 3",
              zone: "第 4 热点",
              x: 55, y: 48.8,
              position: "控制室一楼",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p4-04",
              name: "第 4 热点 点位 4",
              zone: "第 4 热点",
              x: 75.3, y: 51,
              position: "雪道",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-snowpeak-p4-05",
              name: "第 4 热点 点位 5",
              zone: "第 4 热点",
              x: 26.5, y: 35.5,
              position: "左侧楼梯下",
              purpose: "劣势复活点",
              note: "",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 热点战：生态圈 ----------
    {
      id: "map-biosphere",
      name: "生态圈",
      image: "assets/maps/map-biosphere.jpg",
      size: "medium",
      style: "竖长窄形生态园区",
      description: "顶部窄条入口，中上部左右房间夹中路，中部错落建筑，右侧椭圆掩体，下部逐渐收窄。",
      modeId: "hardpoint",
      zones: [
        { phase: "P1", points: [[43.3, 44.3], [43.1, 53.2], [48.8, 53.3], [49.3, 44.5]] },
        { phase: "P2", points: [[46.7, 31.8], [46.8, 37.4], [58.9, 37.2], [59, 34], [56.6, 31.8]] },
        { phase: "P3", points: [[36.2, 66], [39.6, 65.8], [40, 63.5], [42.5, 63.7], [42.5, 62.2], [45.6, 62.5], [45.9, 72.2], [41.7, 72.5], [39, 71], [35.9, 70.9]] },
        { phase: "P4", points: [[57.3, 47.5], [65.4, 47.7], [65.5, 44.2], [75.4, 43.9], [68.6, 48.8], [74.9, 53.2], [65.8, 53.1], [65.5, 50], [57, 50]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "44,2 56,2 56,16 66,22 70,36 66,50 62,64 56,80 50,94 44,80 38,64 34,50 30,36 34,22 44,16" },
          { shape: "rect", kind: "building", x: 36, y: 24, w: 14, h: 16, label: "左上房间" },
          { shape: "rect", kind: "building", x: 52, y: 26, w: 14, h: 16, label: "右上房间" },
          { shape: "rect", kind: "building", x: 38, y: 42, w: 24, h: 14, label: "中部建筑" },
          { shape: "ellipse", kind: "cover", cx: 62, cy: 44, rx: 6, ry: 8, label: "右侧掩体" },
          { shape: "rect", kind: "building", x: 42, y: 64, w: 16, h: 18, label: "下部收窄" }
        ]
      },
      modes: [
        {
          modeId: "hardpoint",
          spots: [
            {
              id: "map-biosphere-p1-01",
              name: "第 1 热点",
              zone: "第 1 热点",
              x: 46.1, y: 48.6,
              position: "中心桥上",
              purpose: "进点踩分",
              note: "需注意队友站位，注意复活点交换情况，无优劣活之分",
              verified: false
            },
            {
              id: "map-biosphere-p1-02",
              name: "第 1 热点 点位 2",
              zone: "第 1 热点",
              x: 40.4, y: 21.1,
              position: "上部复活点",
              purpose: "向点内组织抱团进攻",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p1-03",
              name: "第 1 热点 点位 3",
              zone: "第 1 热点",
              x: 47.3, y: 79.8,
              position: "下部复活点",
              purpose: "向点内组织抱团进攻",
              note: "上下部复活点可根据双方站位随时切换",
              verified: false
            },
            {
              id: "map-biosphere-p2-01",
              name: "第 2 热点 点位 1",
              zone: "第 2 热点",
              x: 52.9, y: 34.1,
              position: "",
              purpose: "",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p2-02",
              name: "第 2 热点 点位 2",
              zone: "第 2 热点",
              x: 45.1, y: 15.7,
              position: "房间外",
              purpose: "优势复活点，此处复活极易控制当前热点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p2-03",
              name: "第 2 热点 点位 3",
              zone: "第 2 热点",
              x: 66.9, y: 48.4,
              position: "侧道",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p2-04",
              name: "第 2 热点 点位 4",
              zone: "第 2 热点",
              x: 42.8, y: 56.2,
              position: "中心桥后",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p3-01",
              name: "第 3 热点 点位 1",
              zone: "第 3 热点",
              x: 39.6, y: 67.9,
              position: "房间一楼",
              purpose: "站点踩分",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p3-02",
              name: "第 3 热点 点位 2",
              zone: "第 3 热点",
              x: 46.8, y: 80.3,
              position: "空地石群中",
              purpose: "优势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p3-03",
              name: "第 3 热点 点位 3",
              zone: "第 3 热点",
              x: 25.8, y: 42.1,
              position: "外侧桥后",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p3-04",
              name: "第 3 热点 点位 4",
              zone: "第 3 热点",
              x: 54.7, y: 46.1,
              position: "中心桥后",
              purpose: "劣势复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p4-01",
              name: "第 4 热点 点位 1",
              zone: "第 4 热点",
              x: 67.1, y: 48.4,
              position: "积水中",
              purpose: "进点踩分",
              note: "P4无优劣活之分",
              verified: false
            },
            {
              id: "map-biosphere-p4-02",
              name: "第 4 热点 点位 2",
              zone: "第 4 热点",
              x: 55.3, y: 25.3,
              position: "上方室外",
              purpose: "复活点",
              note: "",
              verified: false
            },
            {
              id: "map-biosphere-p4-03",
              name: "第 4 热点 点位 3",
              zone: "第 4 热点",
              x: 57, y: 66.6,
              position: "小道门口",
              purpose: "复活点",
              note: "",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 爆破：滨海酒镇 ----------
    {
      id: "map-winetown",
      name: "滨海酒镇",
      image: "assets/maps/map-winetown.jpg",
      size: "medium",
      style: "横向城镇巷战",
      description: "左上突出房，中部多块室内包点，右侧连片建筑群，右下斜切角。",
      modeId: "snd",
      // 区域多边形：爆破 phase=A/B/ATK/DEF（A 包点 / B 包点 / 攻方出生点 / 守方出生点），百分比坐标
      zones: [
        { phase: "A", points: [[76.7, 24.5], [76.7, 30.9], [82, 31], [81.9, 24.7]] },
        { phase: "B", points: [[18.4, 26.6], [18.3, 30.6], [24.6, 31.3], [23.9, 27.1]] },
        { phase: "ATK", points: [[44.7, 81.3], [44.7, 86.8], [55.5, 87.5], [54.9, 81.6]] },
        { phase: "DEF", points: [[59.3, 3.4], [58.9, 9.4], [67.1, 9.4], [66.4, 3.6]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "12,24 28,18 46,16 64,16 80,20 90,28 92,46 84,60 66,68 40,68 20,62 12,48" },
          { shape: "rect", kind: "building", x: 16, y: 26, w: 18, h: 16, label: "左上房" },
          { shape: "rect", kind: "building", x: 38, y: 26, w: 22, h: 24, label: "中部包点" },
          { shape: "rect", kind: "building", x: 64, y: 24, w: 22, h: 28, label: "右侧建筑群" },
          { shape: "ellipse", kind: "cover", cx: 50, cy: 40, rx: 5, ry: 5 }
        ]
      },
      modes: [
        {
          modeId: "snd",
          spots: [
            {
              id: "map-winetown-a-01",
              name: "A 包点",
              zone: "A 包点",
              x: 79.3, y: 27.8,
              position: "A 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-winetown-b-01",
              name: "B 包点",
              zone: "B 包点",
              x: 21.3, y: 28.9,
              position: "B 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-winetown-atk-01",
              name: "攻方出生点",
              zone: "攻方出生点",
              x: 50, y: 84.3,
              position: "攻方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-winetown-def-01",
              name: "守方出生点",
              zone: "守方出生点",
              x: 62.9, y: 6.5,
              position: "守方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 爆破：突尼斯 ----------
    {
      id: "map-tunis",
      name: "突尼斯",
      image: "assets/maps/map-tunis.jpg",
      size: "medium",
      style: "近方形中东城镇",
      description: "顶部突出小块，左右房间夹中路，右下一处椭圆掩体，左侧外伸小块。",
      modeId: "snd",
      zones: [
        { phase: "A", points: [[83, 52.9], [82.8, 56.3], [87.3, 56], [87.4, 52.9]] },
        { phase: "B", points: [[26.6, 66.7], [26.3, 68.8], [29.5, 68.9], [29.5, 66.5]] },
        { phase: "ATK", points: [[41.4, 7], [41.2, 12.8], [49.8, 12.8], [49.5, 6.9]] },
        { phase: "DEF", points: [[63.3, 85.3], [63.3, 88.7], [71.2, 88.8], [70.6, 85.5]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "16,20 30,14 44,14 46,6 56,6 58,14 74,16 86,24 88,44 80,58 60,64 38,62 20,56 14,40" },
          { shape: "rect", kind: "building", x: 44, y: 6,  w: 12, h: 10, label: "顶部突出" },
          { shape: "rect", kind: "building", x: 20, y: 26, w: 18, h: 22, label: "左房" },
          { shape: "rect", kind: "building", x: 62, y: 26, w: 18, h: 22, label: "右房" },
          { shape: "rect", kind: "path",     x: 40, y: 26, w: 18, h: 22, label: "中路" },
          { shape: "ellipse", kind: "cover", cx: 72, cy: 50, rx: 6, ry: 6, label: "椭圆掩体" }
        ]
      },
      modes: [
        {
          modeId: "snd",
          spots: [
            {
              id: "map-tunis-a-01",
              name: "A 包点",
              zone: "A 包点",
              x: 85.1, y: 54.5,
              position: "A 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-tunis-b-01",
              name: "B 包点",
              zone: "B 包点",
              x: 28, y: 67.7,
              position: "B 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-tunis-atk-01",
              name: "攻方出生点",
              zone: "攻方出生点",
              x: 45.5, y: 9.9,
              position: "攻方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-tunis-def-01",
              name: "守方出生点",
              zone: "守方出生点",
              x: 67.1, y: 87.1,
              position: "守方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 爆破：枪火战区 ----------
    {
      id: "map-gunfire",
      name: "枪火战区",
      image: "assets/maps/map-gunfire.jpg",
      size: "medium",
      style: "开阔工业废墟",
      description: "中部一片大空地，右上建筑块，右下长条房，左下小块。（本站收录于爆破板块）。",
      modeId: "snd",
      zones: [
        { phase: "A", points: [[72, 80.9], [75.3, 80.7], [75, 83.3], [72, 84]] },
        { phase: "B", points: [[69.3, 21.1], [69.1, 24.4], [73.2, 24.4], [72.9, 20.7]] },
        { phase: "ATK", points: [[12.9, 59.9], [12.7, 66.4], [17.6, 66.5], [17.5, 59.9]] },
        { phase: "DEF", points: [[91.9, 45.8], [90, 51.3], [94.8, 52.9], [96, 46.9]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "10,30 24,22 42,18 60,20 78,22 90,30 96,42 88,56 70,64 44,64 20,58 10,46" },
          { shape: "rect", kind: "building", x: 64, y: 26, w: 22, h: 18, label: "右上建筑" },
          { shape: "rect", kind: "building", x: 56, y: 48, w: 30, h: 12, label: "右下长条房" },
          { shape: "rect", kind: "building", x: 14, y: 32, w: 18, h: 16, label: "左块" },
          { shape: "ellipse", kind: "path", cx: 44, cy: 38, rx: 18, ry: 13, label: "中部空地" }
        ]
      },
      modes: [
        {
          modeId: "snd",
          spots: [
            {
              id: "map-gunfire-a-01",
              name: "A 包点",
              zone: "A 包点",
              x: 73.5, y: 82.2,
              position: "A 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-gunfire-b-01",
              name: "B 包点",
              zone: "B 包点",
              x: 71.2, y: 22.7,
              position: "B 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-gunfire-atk-01",
              name: "攻方出生点",
              zone: "攻方出生点",
              x: 15.2, y: 63.2,
              position: "攻方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-gunfire-def-01",
              name: "守方出生点",
              zone: "守方出生点",
              x: 93.2, y: 49.3,
              position: "守方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 爆破：发射基地 ----------
    {
      id: "map-launch",
      name: "发射基地",
      image: "assets/maps/map-launch.jpg",
      size: "large",
      style: "近方形发射场区",
      description: "顶部多房间，左中方房，右侧一座弧形大厅，中部圆台，底部竖楼，散布多个小圆掩体。",
      modeId: "snd",
      zones: [
        { phase: "A", points: [[72.5, 40.4], [72.4, 42.7], [75.4, 42.6], [75.3, 40.1]] },
        { phase: "B", points: [[40.3, 38.6], [40.2, 41.4], [43.5, 41.1], [43.2, 38.5]] },
        { phase: "ATK", points: [[59.6, 83], [59.3, 86.1], [65, 85.8], [64.6, 82.5]] },
        { phase: "DEF", points: [[47.3, 11.3], [53.6, 11.3], [53.2, 14.8], [47.3, 14.8]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "24,16 40,10 60,10 76,16 84,30 84,50 76,64 60,70 40,68 26,58 22,40" },
          { shape: "rect", kind: "building", x: 32, y: 14, w: 20, h: 14, label: "顶部房间" },
          { shape: "rect", kind: "building", x: 24, y: 30, w: 16, h: 18, label: "左中方房" },
          { shape: "ellipse", kind: "building", cx: 70, cy: 42, rx: 14, ry: 18, label: "弧形大厅" },
          { shape: "ellipse", kind: "cover", cx: 48, cy: 38, rx: 7, ry: 7, label: "中部圆台" },
          { shape: "rect", kind: "building", x: 44, y: 52, w: 12, h: 16, label: "底部竖楼" }
        ]
      },
      modes: [
        {
          modeId: "snd",
          spots: [
            {
              id: "map-launch-a-01",
              name: "A 包点",
              zone: "A 包点",
              x: 73.9, y: 41.5,
              position: "A 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-launch-b-01",
              name: "B 包点",
              zone: "B 包点",
              x: 41.8, y: 39.9,
              position: "B 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-launch-atk-01",
              name: "攻方出生点",
              zone: "攻方出生点",
              x: 62.2, y: 84.4,
              position: "攻方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-launch-def-01",
              name: "守方出生点",
              zone: "守方出生点",
              x: 50.4, y: 13,
              position: "守方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            }
          ]
        }
      ]
    },

    // ---------- 爆破：废弃办公室 ----------
    {
      id: "map-office",
      name: "废弃办公室",
      image: "assets/maps/map-office.jpg",
      size: "medium",
      style: "纵向办公楼废墟",
      description: "顶部两块小房，中部左右房间夹中庭大方块，右侧一列房，下部一块外场大块，左侧外伸一块。",
      modeId: "snd",
      zones: [
        { phase: "A", points: [[77, 63.3], [77, 66.2], [80.4, 66], [80.4, 63.2]] },
        { phase: "B", points: [[29.5, 53.7], [29.2, 56.6], [33.3, 56.5], [33.2, 53.3]] },
        { phase: "ATK", points: [[49.8, 6.9], [49.7, 9.5], [54.3, 9.4], [53.9, 6.8]] },
        { phase: "DEF", points: [[55.3, 89.6], [55.3, 92.6], [61.1, 92.5], [60.6, 89.5]] }
      ],
      schematic: {
        regions: [
          { shape: "polygon", kind: "outline",
            points: "32,6 68,6 68,18 82,24 82,44 78,50 78,74 66,78 34,78 22,74 22,44 18,30 32,18" },
          { shape: "rect", kind: "building", x: 36, y: 10, w: 14, h: 10, label: "顶部小房" },
          { shape: "rect", kind: "building", x: 36, y: 30, w: 28, h: 22, label: "中庭方块" },
          { shape: "rect", kind: "building", x: 66, y: 26, w: 12, h: 30, label: "右侧列房" },
          { shape: "rect", kind: "building", x: 28, y: 56, w: 44, h: 18, label: "下部外场" }
        ]
      },
      modes: [
        {
          modeId: "snd",
          spots: [
            {
              id: "map-office-a-01",
              name: "A 包点",
              zone: "A 包点",
              x: 78.7, y: 64.7,
              position: "A 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-office-b-01",
              name: "B 包点",
              zone: "B 包点",
              x: 31.3, y: 55,
              position: "B 包点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-office-atk-01",
              name: "攻方出生点",
              zone: "攻方出生点",
              x: 51.9, y: 8.2,
              position: "攻方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            },
            {
              id: "map-office-def-01",
              name: "守方出生点",
              zone: "守方出生点",
              x: 58.1, y: 91.1,
              position: "守方出生点区域内（占位落点，坐标待实战核实）",
              purpose: "作为该分组的参考落点；具体架枪/交火位置待补充",
              note: "占位点位，坐标与打法描述待实战/同学试用核实",
              verified: false
            }
          ]
        }
      ]
    }
  ]
};

