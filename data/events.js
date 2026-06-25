const events = [
  {
    id: 1,
    title: "山东大旱",
    reportTitle: "户部尚书上奏：",
    description: "山东大旱，请陛下圣裁。",
    options: [
      {
        label: "A. 开仓赈灾",
        effects: {
          morale: 10, treasury: -100,
          abilities: { livelihood: 8, economy: -5 }
        }
      },
      {
        label: "B. 减免赋税",
        effects: {
          morale: 5, treasury: -50,
          abilities: { livelihood: 5, economy: 3, politics: 2 }
        }
      },
      {
        label: "C. 地方自救",
        effects: {
          morale: -10,
          abilities: { livelihood: -8, politics: -5 }
        }
      }
    ]
  },
  {
    id: 2,
    title: "边疆叛乱",
    reportTitle: "兵部尚书上奏：",
    description: "边疆叛乱，请陛下圣裁。",
    options: [
      {
        label: "A. 亲征平叛",
        effects: {
          morale: 5, military: 10, treasury: -150,
          abilities: { military: 10, politics: 3 }
        }
      },
      {
        label: "B. 遣将征讨",
        effects: {
          military: 5, treasury: -80,
          abilities: { military: 6, politics: 2 }
        }
      },
      {
        label: "C. 招安抚定",
        effects: {
          morale: 8, military: -5, treasury: -60,
          abilities: { politics: 8, military: -3, livelihood: 5 }
        }
      }
    ]
  },
  {
    id: 3,
    title: "官员贪腐",
    reportTitle: "都察院上奏：",
    description: "官员贪腐，请陛下圣裁。",
    options: [
      {
        label: "A. 严惩贪腐",
        effects: {
          morale: 10, military: -5,
          abilities: { politics: 10, reform: 8 }
        }
      },
      {
        label: "B. 罢黜处分",
        effects: {
          morale: 5,
          abilities: { politics: 5, reform: 3 }
        }
      },
      {
        label: "C. 姑息纵容",
        effects: {
          morale: -15,
          abilities: { politics: -10, reform: -8 }
        }
      }
    ]
  },
  {
    id: 4,
    title: "瘟疫爆发",
    reportTitle: "太医院上奏：",
    description: "瘟疫爆发，请陛下圣裁。",
    options: [
      {
        label: "A. 广施医药",
        effects: {
          morale: 12, treasury: -120,
          abilities: { livelihood: 10, economy: -5 }
        }
      },
      {
        label: "B. 隔离防疫",
        effects: {
          morale: 6, treasury: -40,
          abilities: { livelihood: 6, reform: 5 }
        }
      },
      {
        label: "C. 听天由命",
        effects: {
          morale: -12, military: -5,
          abilities: { livelihood: -10, politics: -5 }
        }
      }
    ]
  },
  {
    id: 5,
    title: "科举舞弊",
    reportTitle: "礼部尚书上奏：",
    description: "科举舞弊，请陛下圣裁。",
    options: [
      {
        label: "A. 重新开考",
        effects: {
          morale: 8, treasury: -30,
          abilities: { reform: 10, politics: 5 }
        }
      },
      {
        label: "B. 惩处主考",
        effects: {
          morale: 5,
          abilities: { politics: 6, reform: 4 }
        }
      },
      {
        label: "C. 遮掩了事",
        effects: {
          morale: -10, military: -3,
          abilities: { politics: -8, reform: -10 }
        }
      }
    ]
  },
  {
    id: 6,
    title: "黄河决口",
    reportTitle: "户部尚书上奏：",
    description: "黄河决口，千里成泽，请陛下圣裁。",
    options: [
      {
        label: "A. 征发民夫堵口",
        effects: {
          morale: 8, treasury: -130, military: -3,
          abilities: { livelihood: 8, economy: -6 }
        }
      },
      {
        label: "B. 迁民就高",
        effects: {
          morale: 5, treasury: -70,
          abilities: { livelihood: 5, politics: 4 }
        }
      },
      {
        label: "C. 暂缓修筑",
        effects: {
          morale: -12,
          abilities: { livelihood: -9, politics: -6 }
        }
      }
    ]
  },
  {
    id: 7,
    title: "江淮洪涝",
    reportTitle: "户部尚书上奏：",
    description: "江淮连月暴雨，田庐尽没，请陛下圣裁。",
    options: [
      {
        label: "A. 拨帑赈济",
        effects: {
          morale: 10, treasury: -110,
          abilities: { livelihood: 9, economy: -4 }
        }
      },
      {
        label: "B. 以工代赈",
        effects: {
          morale: 6, treasury: -60,
          abilities: { livelihood: 6, economy: 5, reform: 3 }
        }
      },
      {
        label: "C. 听任漂没",
        effects: {
          morale: -14, military: -3,
          abilities: { livelihood: -10, politics: -7 }
        }
      }
    ]
  },
  {
    id: 8,
    title: "北狄寇边",
    reportTitle: "兵部尚书上奏：",
    description: "北狄铁骑南下，边关告急，请陛下圣裁。",
    options: [
      {
        label: "A. 集结大军迎击",
        effects: {
          morale: 6, military: 12, treasury: -140,
          abilities: { military: 9, politics: 2 }
        }
      },
      {
        label: "B. 坚壁清野",
        effects: {
          military: 6, treasury: -50, morale: -3,
          abilities: { military: 5, economy: 3 }
        }
      },
      {
        label: "C. 遣使求和",
        effects: {
          morale: -8, military: -8, treasury: -90,
          abilities: { politics: -6, military: -5 }
        }
      }
    ]
  },
  {
    id: 9,
    title: "倭寇犯岸",
    reportTitle: "兵部尚书上奏：",
    description: "倭寇袭扰沿海，百姓流离，请陛下圣裁。",
    options: [
      {
        label: "A. 增派水师剿灭",
        effects: {
          morale: 8, military: 8, treasury: -100,
          abilities: { military: 8, economy: -3 }
        }
      },
      {
        label: "B. 筑墩设防",
        effects: {
          military: 4, treasury: -65, morale: 3,
          abilities: { military: 4, reform: 4 }
        }
      },
      {
        label: "C. 禁海避战",
        effects: {
          morale: -6, military: -4, treasury: -20,
          abilities: { economy: -5, politics: -4 }
        }
      }
    ]
  },
  {
    id: 10,
    title: "士子请愿",
    reportTitle: "礼部尚书上奏：",
    description: "天下士子联名请愿，求开科取士，请陛下圣裁。",
    options: [
      {
        label: "A. 增开恩科",
        effects: {
          morale: 10, treasury: -40,
          abilities: { reform: 8, politics: 6 }
        }
      },
      {
        label: "B. 严限人数",
        effects: {
          morale: 2, treasury: -15,
          abilities: { politics: 4, reform: 2 }
        }
      },
      {
        label: "C. 驱散士子",
        effects: {
          morale: -12, military: -2,
          abilities: { politics: -9, reform: -6 }
        }
      }
    ]
  },
  {
    id: 11,
    title: "寒门诉求",
    reportTitle: "礼部尚书上奏：",
    description: "寒门子弟上书，求均科举之途，请陛下圣裁。",
    options: [
      {
        label: "A. 放宽限制",
        effects: {
          morale: 9, treasury: -25,
          abilities: { reform: 9, livelihood: 5 }
        }
      },
      {
        label: "B. 维持旧制",
        effects: {
          morale: -2,
          abilities: { politics: 3, reform: -2 }
        }
      },
      {
        label: "C. 禁绝上书",
        effects: {
          morale: -10,
          abilities: { politics: -8, reform: -7 }
        }
      }
    ]
  },
  {
    id: 12,
    title: "盐政腐败",
    reportTitle: "都察院上奏：",
    description: "盐引舞弊，官商勾结，请陛下圣裁。",
    options: [
      {
        label: "A. 彻查盐政",
        effects: {
          morale: 9, treasury: 50, military: -3,
          abilities: { politics: 9, reform: 7 }
        }
      },
      {
        label: "B. 换官不换法",
        effects: {
          morale: 3, treasury: 20,
          abilities: { politics: 4, reform: 2 }
        }
      },
      {
        label: "C. 照旧纵容",
        effects: {
          morale: -12, treasury: -30,
          abilities: { politics: -10, economy: -6 }
        }
      }
    ]
  },
  {
    id: 13,
    title: "宦官干政",
    reportTitle: "都察院上奏：",
    description: "内廷宦官干预朝政，百官侧目，请陛下圣裁。",
    options: [
      {
        label: "A. 削夺内权",
        effects: {
          morale: 8, military: -4,
          abilities: { politics: 10, reform: 6 }
        }
      },
      {
        label: "B. 分权制衡",
        effects: {
          morale: 4,
          abilities: { politics: 5, reform: 3 }
        }
      },
      {
        label: "C. 委信内侍",
        effects: {
          morale: -10, military: 3,
          abilities: { politics: -9, reform: -8 }
        }
      }
    ]
  },
  {
    id: 14,
    title: "藩国朝贡",
    reportTitle: "鸿胪寺上奏：",
    description: "藩国遣使朝贡，礼仪繁缛，请陛下圣裁。",
    options: [
      {
        label: "A. 厚往薄来",
        effects: {
          morale: 8, treasury: -80, military: 3,
          abilities: { politics: 7, economy: -3 }
        }
      },
      {
        label: "B. 礼制从简",
        effects: {
          morale: 3, treasury: -30,
          abilities: { politics: 5, economy: 4 }
        }
      },
      {
        label: "C. 拒而不见",
        effects: {
          morale: -5, military: -3,
          abilities: { politics: -7, military: -2 }
        }
      }
    ]
  },
  {
    id: 15,
    title: "和亲之议",
    reportTitle: "鸿胪寺上奏：",
    description: "北疆请和，愿以公主和亲，请陛下圣裁。",
    options: [
      {
        label: "A. 允和亲之策",
        effects: {
          morale: -3, military: 5, treasury: -50,
          abilities: { politics: 7, military: -2 }
        }
      },
      {
        label: "B. 增币修好",
        effects: {
          morale: 2, treasury: -70,
          abilities: { politics: 5, economy: -3 }
        }
      },
      {
        label: "C. 严辞拒绝",
        effects: {
          morale: 5, military: -5,
          abilities: { military: 4, politics: -3 }
        }
      }
    ]
  },
  {
    id: 16,
    title: "夷使滋事",
    reportTitle: "鸿胪寺上奏：",
    description: "异域使节在京滋事，中外哗然，请陛下圣裁。",
    options: [
      {
        label: "A. 依法惩治",
        effects: {
          morale: 7, military: 2,
          abilities: { politics: 8, military: 3 }
        }
      },
      {
        label: "B. 遣返本国",
        effects: {
          morale: 4, treasury: -20,
          abilities: { politics: 5, economy: 2 }
        }
      },
      {
        label: "C. 委曲求全",
        effects: {
          morale: -8, treasury: -40,
          abilities: { politics: -8, military: -4 }
        }
      }
    ]
  },
  {
    id: 17,
    title: "变法奏章",
    reportTitle: "内阁大学士上奏：",
    description: "大臣呈变法奏章，欲革除宿弊，请陛下圣裁。",
    options: [
      {
        label: "A. 全力支持",
        effects: {
          morale: 5, treasury: -60, military: -5,
          abilities: { reform: 12, politics: 4 }
        }
      },
      {
        label: "B. 试点推行",
        effects: {
          morale: 3, treasury: -30,
          abilities: { reform: 7, politics: 3 }
        }
      },
      {
        label: "C. 搁置不议",
        effects: {
          morale: -5,
          abilities: { reform: -8, politics: -3 }
        }
      }
    ]
  },
  {
    id: 18,
    title: "均田之议",
    reportTitle: "户部尚书上奏：",
    description: "有臣奏请均田，以抑兼并，请陛下圣裁。",
    options: [
      {
        label: "A. 颁行均田",
        effects: {
          morale: 10, treasury: -50, military: -4,
          abilities: { reform: 10, livelihood: 6 }
        }
      },
      {
        label: "B. 限田不均",
        effects: {
          morale: 5, treasury: -20,
          abilities: { reform: 5, politics: 4 }
        }
      },
      {
        label: "C. 维持现状",
        effects: {
          morale: -6,
          abilities: { reform: -6, livelihood: -4 }
        }
      }
    ]
  },
  {
    id: 19,
    title: "财税整顿",
    reportTitle: "户部尚书上奏：",
    description: "税赋紊乱，漏征严重，请陛下圣裁。",
    options: [
      {
        label: "A. 清丈田亩",
        effects: {
          morale: -2, treasury: 80,
          abilities: { economy: 10, reform: 6 }
        }
      },
      {
        label: "B. 简化税则",
        effects: {
          morale: 4, treasury: 40,
          abilities: { economy: 6, politics: 4 }
        }
      },
      {
        label: "C. 照旧征收",
        effects: {
          morale: -8, treasury: -20,
          abilities: { economy: -7, politics: -5 }
        }
      }
    ]
  },
  {
    id: 20,
    title: "流民遍野",
    reportTitle: "户部尚书上奏：",
    description: "连年灾荒，流民遍野，请陛下圣裁。",
    options: [
      {
        label: "A. 设粥厂收容",
        effects: {
          morale: 11, treasury: -90,
          abilities: { livelihood: 10, economy: -4 }
        }
      },
      {
        label: "B. 遣返原籍",
        effects: {
          morale: 3, treasury: -35, military: 2,
          abilities: { livelihood: 4, politics: 3 }
        }
      },
      {
        label: "C. 驱之出境",
        effects: {
          morale: -13, military: 4,
          abilities: { livelihood: -10, politics: -8 }
        }
      }
    ]
  },
  {
    id: 21,
    title: "粮价飞涨",
    reportTitle: "户部尚书上奏：",
    description: "京师粮价飞涨，民怨渐起，请陛下圣裁。",
    options: [
      {
        label: "A. 开仓平粜",
        effects: {
          morale: 9, treasury: -85,
          abilities: { livelihood: 8, economy: 4 }
        }
      },
      {
        label: "B. 打击囤积",
        effects: {
          morale: 6, treasury: 30,
          abilities: { economy: 7, politics: 5 }
        }
      },
      {
        label: "C. 任其自然",
        effects: {
          morale: -11,
          abilities: { livelihood: -9, politics: -6 }
        }
      }
    ]
  },
  {
    id: 22,
    title: "徭役繁重",
    reportTitle: "户部尚书上奏：",
    description: "各地徭役繁重，民不堪命，请陛下圣裁。",
    options: [
      {
        label: "A. 减免徭役",
        effects: {
          morale: 10, treasury: -45, military: -5,
          abilities: { livelihood: 9, reform: 5 }
        }
      },
      {
        label: "B. 以钱代役",
        effects: {
          morale: 5, treasury: 25,
          abilities: { livelihood: 5, economy: 5, reform: 4 }
        }
      },
      {
        label: "C. 加紧征发",
        effects: {
          morale: -12, military: 6, treasury: 20,
          abilities: { livelihood: -10, politics: -5 }
        }
      }
    ]
  },
  {
    id: 23,
    title: "寺产占田",
    reportTitle: "太常寺上奏：",
    description: "寺院占田日广，侵夺民业，请陛下圣裁。",
    options: [
      {
        label: "A. 限田还民",
        effects: {
          morale: 7, treasury: 35,
          abilities: { reform: 7, livelihood: 6 }
        }
      },
      {
        label: "B. 征收寺田税",
        effects: {
          morale: 2, treasury: 50,
          abilities: { economy: 6, politics: 3 }
        }
      },
      {
        label: "C. 不予干涉",
        effects: {
          morale: -7,
          abilities: { livelihood: -6, reform: -4 }
        }
      }
    ]
  },
  {
    id: 24,
    title: "灭佛之议",
    reportTitle: "太常寺上奏：",
    description: "有臣奏请限佛，以充国用，请陛下圣裁。",
    options: [
      {
        label: "A. 限佛还俗",
        effects: {
          morale: -5, treasury: 70, military: 3,
          abilities: { reform: 8, economy: 6 }
        }
      },
      {
        label: "B. 稍事限制",
        effects: {
          morale: 2, treasury: 30,
          abilities: { reform: 4, politics: 4 }
        }
      },
      {
        label: "C. 崇佛如故",
        effects: {
          morale: 4, treasury: -40,
          abilities: { politics: -3, economy: -4 }
        }
      }
    ]
  },
  {
    id: 25,
    title: "道教宫观",
    reportTitle: "太常寺上奏：",
    description: "道士献长生之术，请建宫观，请陛下圣裁。",
    options: [
      {
        label: "A. 大兴宫观",
        effects: {
          morale: -3, treasury: -100,
          abilities: { politics: -4, economy: -6 }
        }
      },
      {
        label: "B. 小规模修建",
        effects: {
          morale: 2, treasury: -40,
          abilities: { politics: 2, reform: 2 }
        }
      },
      {
        label: "C. 斥为妖术",
        effects: {
          morale: 5,
          abilities: { reform: 6, politics: 5 }
        }
      }
    ]
  },
  {
    id: 26,
    title: "重修河堤",
    reportTitle: "工部尚书上奏：",
    description: "河堤年久失修，亟需修筑，请陛下圣裁。",
    options: [
      {
        label: "A. 大举修筑",
        effects: {
          morale: 7, treasury: -120, military: -3,
          abilities: { economy: 8, livelihood: 6 }
        }
      },
      {
        label: "B. 分段修缮",
        effects: {
          morale: 4, treasury: -60,
          abilities: { economy: 5, reform: 3 }
        }
      },
      {
        label: "C. 暂缓工程",
        effects: {
          morale: -8,
          abilities: { economy: -7, livelihood: -5 }
        }
      }
    ]
  },
  {
    id: 27,
    title: "筑城固边",
    reportTitle: "工部尚书上奏：",
    description: "边关城垣倾圮，请筑城固边，请陛下圣裁。",
    options: [
      {
        label: "A. 大兴土木",
        effects: {
          military: 10, treasury: -110, morale: -2,
          abilities: { military: 6, economy: 4 }
        }
      },
      {
        label: "B. 重点修筑",
        effects: {
          military: 6, treasury: -55,
          abilities: { military: 4, economy: 3 }
        }
      },
      {
        label: "C. 权且搁置",
        effects: {
          military: -8, morale: -4,
          abilities: { military: -6, politics: -3 }
        }
      }
    ]
  },
  {
    id: 28,
    title: "开凿漕渠",
    reportTitle: "工部尚书上奏：",
    description: "请开漕渠，通南北漕运，请陛下圣裁。",
    options: [
      {
        label: "A. 全力开凿",
        effects: {
          morale: 4, treasury: -130, military: -4,
          abilities: { economy: 10, reform: 7 }
        }
      },
      {
        label: "B. 疏浚旧渠",
        effects: {
          morale: 3, treasury: -50,
          abilities: { economy: 6, reform: 4 }
        }
      },
      {
        label: "C. 不予兴工",
        effects: {
          morale: -5, treasury: 10,
          abilities: { economy: -6, reform: -4 }
        }
      }
    ]
  },
  {
    id: 29,
    title: "边市互市",
    reportTitle: "兵部尚书上奏：",
    description: "边疆请开互市，以马易茶，请陛下圣裁。",
    options: [
      {
        label: "A. 开放边市",
        effects: {
          morale: 6, military: 4, treasury: -30,
          abilities: { economy: 7, politics: 5 }
        }
      },
      {
        label: "B. 有限通商",
        effects: {
          morale: 3, treasury: 15,
          abilities: { economy: 4, politics: 4 }
        }
      },
      {
        label: "C. 严禁互市",
        effects: {
          morale: -4, military: 3,
          abilities: { economy: -5, politics: -4 }
        }
      }
    ]
  },
  {
    id: 30,
    title: "屯垦边疆",
    reportTitle: "兵部尚书上奏：",
    description: "请屯田戍边，以固边防，请陛下圣裁。",
    options: [
      {
        label: "A. 大规模屯垦",
        effects: {
          military: 8, treasury: -75, morale: 4,
          abilities: { military: 5, livelihood: 6, economy: 4 }
        }
      },
      {
        label: "B. 试点屯田",
        effects: {
          military: 4, treasury: -35,
          abilities: { military: 3, livelihood: 4 }
        }
      },
      {
        label: "C. 专重戍守",
        effects: {
          military: 5, treasury: -50, morale: -2,
          abilities: { military: 4, economy: -3 }
        }
      }
    ]
  }
];
