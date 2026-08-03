// 自动生成：请运行 build_data.py，不要手工编辑本文件。
// 数据源：原始 DOCX 标题层级 + Word 最终版面 PDF 表格（含浮动文本框）。
const DATA_META = {
  "sourceTables": 45,
  "sourcePages": 32,
  "topics": 19,
  "entries": 112,
  "debitMarkers": 334,
  "creditMarkers": 334,
  "ledgerColumns": 246,
  "oneSidedLedgerColumns": 0,
  "oneSidedSamples": [],
  "sourceChunks": 529,
  "sourceChunkCoverage": 1.0,
  "missingSourceChunks": 0,
  "missingSamples": []
};
const DATA = [
  {
    "cat": "资产类",
    "topics": [
      {
        "num": 1,
        "title": "存货",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "外购",
                "sourcePage": 3,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：库存商品\n应交税费—应交增值税 ( 进项税额)\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "加工",
                "sourcePage": 3,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：生产成本\n制造费用\n贷：原材料\n应付职工薪酬\n银行存款等",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "减值",
                "sourcePage": 3,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "计提减值:\n借：资产减值损失\n贷：存货跌价准备",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "减值转回:\n借：存货跌价准备\n贷：资产减值损失",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "销售商品",
                "sourcePage": 3,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "确认收入:\n借：银行存款\n贷：主营业务收入\n应交税费—应交增值税 ( 销项税额)",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "结转成本:\n借：主营业务成本\n贷：库存商品\n借：存货跌价准备\n贷：主营业务成本",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "盘盈盘亏",
                "sourcePage": 3,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "盘盈:\n批准前:\n借：库存商品等\n贷：待处理财产损溢\n批准后:\n借：待处理财产损溢\n贷：管理费用",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "盘亏:\n批准前:\n借：待处理财产损溢\n贷：库存商品等\n批准后:\n借：管理费用 【 计量差错或管理不善】\n营业外支出 【 自然灾害】\n其他应收款 【 残料价值 、 赔偿款】\n贷：待处理财产损溢",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 2,
        "title": "固定资产",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "正常购入",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "无需安装:\n借：固定资产\n应交税费—应交增值税 ( 进项税额)\n贷：银行存款等",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "需安装:\n借：在建工程\n贷：银行存款/应付职工薪酬等\n借：固定资产\n贷：在建工程",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "分期购买",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "购入固定资产时:\n借：固定资产/在建工程 【 各期付款额现值之和】\n未确认融资费用 【 差额】\n贷：长期应付款 【 各期付款额之和】",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "每期期末:\n借：财务费用 【 固定资产完工后】\n在建工程 【 在建期间】\n贷：未确认融资费用 【 期初应付本金× 实际利率】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "弃置费用",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "期初:\n借：固定资产\n贷：在建工程 【 实际发生的成本】\n预计负债 【 弃置费用的现值】",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "各期:\n借：财务费用 【 每期期初预计负债的摊余成本 × 实际利率】\n贷：预计负债\n借：预计负债\n贷：银行存款 【 发生弃置费用支出时】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "提取安全生产费",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "提取时确认专项储备:\n借：生产成本等 ( 或当期损益)\n贷：专项储备\n费用性支出:\n借：专项储备\n贷：银行存款",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "资本性支出 ， 形成固定资产 ， 达到预定可使用\n状态:\n借：固定资产\n贷：在建工程\n同时:\n借：专项储备\n贷：累计折旧",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "折旧",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：制造费用/ 管理费用/销售费用/在建工程等\n贷：累计折旧",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "减值",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资产减值损失\n贷：固定资产减值准备",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "处置",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：固定资产清理\n累计折旧\n固定资产减值准备\n贷：固定资产",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：固定资产清理\n资产处置损益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "盘亏",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "报经批准前:\n借：待处理财产损溢\n累计折旧\n固定资产减值准备\n贷：固定资产",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "报经批准后:\n借：其他应收款\n营业外支出\n贷：待处理财产损溢",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "盘盈",
                "sourcePage": 4,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：固定资产\n贷：以前年度损益调整",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 3,
        "title": "无形资产",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "自行研发",
                "sourcePage": 5,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：研发支出— 费用化支出\n— 资本化支出\n贷：应付职工薪酬\n银行存款等",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "费用化部分 ， 资产负债表日:\n借：管理费用\n贷：研发支出— 费用化支出\n资本化部分 ， 达到预定可使用状态:\n借：无形资产\n贷：研发支出— 资本化支出",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "分期付款外购",
                "sourcePage": 5,
                "rows": [
                  {
                    "labels": [
                      "购买无形资产时"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：无形资产 【 购买价款的现值】\n未确认融资费用 【 未付的利息】\n应交税费—应交增值税 ( 进项税额)\n贷：长期应付款 【 未付的本息和】\n银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "达到预定可使用状态后摊销"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：财务费用\n贷：未确认融资费用",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "每期末支付款项"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期应付款\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "摊销",
                "sourcePage": 5,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：管理费用/制造费用/在建工程/其他业务成本等\n贷：累计摊销",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "处置",
                "sourcePage": 5,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n无形资产减值准备\n累计摊销\n贷：无形资产\n应交税费—应交增值税 ( 销项税额)\n资产处置损益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "报废",
                "sourcePage": 5,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：营业外支出\n累计摊销\n无形资产减值准备\n贷：无形资产",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 4,
        "title": "投资性房地产",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "外购",
                "sourcePage": 6,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产\n贷：银行存款",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产—成本\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "在建",
                "sourcePage": 6,
                "rows": [
                  {
                    "labels": [
                      "转为在建"
                    ],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产—在建\n投资性房地产累计折旧\n投资性房地产减值准备\n贷：投资性房地产",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产—在建\n贷：投资性房地产—成本\n—公允价值变动",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "资本化"
                    ],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产—在建\n贷：银行存款等",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "费用化"
                    ],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：其他业务成本\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "后续计量",
                "sourcePage": 6,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：其他业务成本\n贷：投资性房地产累计折旧\n借：资产减值损失\n贷：投资性房地产减值准备",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产—公允价值变动\n贷：公允价值变动损益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "取得租金收入:\n借：银行存款\n贷：其他业务收入",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "模式变更",
                "sourcePage": 6,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：投资性房地产 【 变更日公允价值】\n投资性房地产累计折旧\n投资性房地产减值准备\n贷：投资性房地产 【 原价】\n盈余公积 ( 或借方)\n利润分配— 未分配利润 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "转换",
                "sourcePage": 7,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "投资性房地产 ( 成本模式) → 固定资产:\n借：固定资产\n投资性房地产累计折旧\n投资性房地产减值准备\n贷：累计折旧\n固定资产减值准备\n投资性房地产",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "投资性房地产 (公允价值模式) → 固定资产:\n借：固定资产 【 转换日公允价值】\n公允价值变动损益 【 借方差额】\n贷：投资性房地产—成本\n—公允价值变动\n公允价值变动损益 【 贷方差额】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "投资性房地产 ( 成本模式) →存货:\n借：开发产品\n投资性房地产累计折旧\n投资性房地产减值准备\n贷：投资性房地产",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "投资性房地产 (公允价值模式) →存货:\n借：开发产品 【 转换日公允价值】\n公允价值变动损益 【 借方差额】\n贷：投资性房地产—成本\n—公允价值变动\n公允价值变动损益 【 贷方差额】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "固定资产→投资性房地产 ( 成本模式):\n借：投资性房地产\n累计折旧\n固定资产减值准备\n贷：固定资产\n投资性房地产累计折旧\n投资性房地产减值准备",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "固定资产→投资性房地产 ( 公允价值模式):\n借：投资性房地产—成本 【 转换日公允价值】\n公允价值变动损益 【 借方差额】\n累计折旧\n固定资产减值准备\n贷：固定资产\n其他综合收益 【 贷方差额】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "存货→投资性房地产 ( 成本模式):\n借：投资性房地产\n存货跌价准备\n贷：开发产品",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "存货→投资性房地产 (公允价值模式):\n借：投资性房地产—成本 【 转换日公允价值】\n公允价值变动损益 【 借方差额】\n存货跌价准备\n贷：开发产品\n其他综合收益 【 贷方差额】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "处置",
                "sourcePage": 7,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "成本模式",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他业务收入\n应交税费—应交增值税 (销项税额)\n借：其他业务成本\n投资性房地产累计折旧\n投资性房地产减值准备\n贷：投资性房地产",
                        "notes": []
                      },
                      {
                        "heading": "公允价值模式",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他业务收入\n应交税费—应交增值税 ( 销项税额)\n借：其他业务成本\n贷：投资性房地产—成本\n—公允价值变动\n借：其他综合收益\n公允价值变动损益 ( 或贷方)\n贷：其他业务成本 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 5,
        "title": "资产减值",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "相关资产减值",
                "sourcePage": 8,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资产减值损失\n贷：固定资产减值准备\n在建工程减值准备\n无形资产减值准备\n投资性房地产减值准备\n商誉减值准备 【 个别财务报表】\n长期股权投资减值准备",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 13,
        "title": "长期股权投资",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "重大影响或共同控制",
                "sourcePage": 17,
                "rows": [
                  {
                    "labels": [
                      "初始计量"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资—投资成本 【 支付对价公允价值＋相关交易费用】\n贷：支付对价视同处置 【 参照非同控处理】\n应交税费—应交增值税 ( 销项税额)\n银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "后续计量(权益法)",
                      "调整初始投资成本"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资—投资成本\n贷：营业外收入",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被投资方实现净利润(净亏损)"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资—损益调整\n贷：投资收益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被投资方宣告发放现金股利"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收股利\n贷：长期股权投资—损益调整",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被投资方发生超额亏损"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：投资收益\n贷：长期股权投资—损益调整 【 以账面价值为限】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被投资方其他综合收益发生变化"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资—其他综合收益\n贷：其他综合收益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被投资方其他所有者权益发生变化"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资—其他权益变动\n贷：资本公积—其他资本公积\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "长期股权投资减值"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资产减值损失\n贷：长期股权投资减值准备",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "假设全部处置:\n借：银行存款\n贷：长期股权投资\n投资收益 ( 或借方)\n借：其他综合收益 ( 若有) 【 可转损益】\n资本公积—其他资本公积 ( 若有)\n贷：投资收益\n( 或相反分录)\n借：其他综合收益 ( 若有) 【 不可转损益】\n贷：盈余公积\n利润分配— 未分配利润\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "控制",
                "sourcePage": 18,
                "rows": [
                  {
                    "labels": [
                      "初始计量(同一控制下企业合并)"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：支付对价的账面价值\n应交税费—应交增值税 ( 销项税额)\n资本公积—股本溢价 【 倒挤】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "初始计量(非同一控制下企业合并)"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "subheading",
                        "text": "科目序号对应的非货\n币性资产作为对价的\n情形 ， 另需做结转处\n理的 ， 在下方列示 。",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资 【 包含增值税的公允价值】\n应收股利 【 支付对价中包含的已宣告但尚未发放现金股利或利润】\n贷：银行存款\n主营业务收入①\n其他业务收入②\n无形资产/固定资产清理③\n资产处置损益③\n应交税费—应交增值税 ( 销项税额)\n交易性金融资产/其他债权投资④\n投资收益④\n其他权益工具投资⑤\n盈余公积⑤\n利润分配— 未分配利润⑤\n股本 ( 或实收资本) ⑥\n资本公积—股本溢价 ( 或资本溢价) ⑥",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "与取得长期股权投资相关手续费"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：管理费用\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "⑥与发行权益性证券相关手续费及佣金"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资本公积—股本溢价\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "subheading",
                        "text": "支付对价",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "subheading",
                        "text": "会计分录",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "①库存商品"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：主营业务成本\n存货跌价准备\n贷：库存商品",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "②投资性房地产"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：主营业务成本\n其他综合收益\n贷：投资性房地产\n公允价值变动损益 ( 或借方)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "③固定资产"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：固定资产清理\n累计折旧\n固定资产减值准备\n贷：固定资产",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "④其他债权投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他综合收益\n贷：投资收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "⑤其他权益工具投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他综合收益\n贷：盈余公积\n利润分配— 未分配利润",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "后续计量(成本法)",
                      "子公司宣告分配现金股利"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收股利\n贷：投资收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "长期股权投资减值"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资产减值损失\n贷：长期股权投资减值准备",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "假设全部处置:\n借：银行存款\n贷：长期股权投资\n投资收益",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "cat": "金融工具类",
    "topics": [
      {
        "num": 12,
        "title": "金融工具",
        "groups": [
          {
            "headings": [
              "一、 金融资产的分类"
            ],
            "notes": [],
            "entries": [
              {
                "name": "债权投资",
                "sourcePage": 14,
                "rows": [
                  {
                    "labels": [
                      "投资时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：债权投资—成本 【 面值】\n贷：银行存款\n债权投资—利息调整 ( 或借方)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "持有期间",
                      "确认利息收入"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收利息 【 面值× 票面利率】\n债权投资—利息调整 【 差额 ， 或贷方】\n贷：投资收益 【 账面余额/摊余成本× 实际利率】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "汇兑差额"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：财务费用\n贷：债权投资",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "减值"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：信用减值损失\n贷：债权投资减值准备",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n债权投资减值准备\n贷：债权投资—成本\n—利息调整 ( 或借方)\n投资收益 【 差额 ， 或借方】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "其他债权投资",
                "sourcePage": 15,
                "rows": [
                  {
                    "labels": [
                      "投资时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他债权投资—成本 【 面值】\n贷：银行存款\n其他债权投资—利息调整 ( 或借方)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "持有期间",
                      "确认利息收入"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收利息 【 面值× 票面利率】\n其他债权投资—利息调整 【 差额 ， 或贷方】\n贷：投资收益 【 账面余额/摊余成本× 实际利率】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "公允价值变动"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他债权投资—公允价值变动\n贷：其他综合收益—其他债权投资公允价值变动\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "汇兑差额"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：财务费用\n贷：其他债权投资",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "减值"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：信用减值损失\n贷：其他综合收益—信用减值准备",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他债权投资—成本\n—公允价值变动\n—利息调整 ( 或借方)\n投资收益 ( 或借方)\n借：其他综合收益\n贷：投资收益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "其他权益工具投资",
                "sourcePage": 15,
                "rows": [
                  {
                    "labels": [
                      "投资时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他权益工具投资—成本 【 公允价值＋交易费用】\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "持有期间",
                      "确认股利收入"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收股利\n贷：投资收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "公允价值变动/汇兑差额"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他权益工具投资—公允价值变动\n贷：其他综合收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他权益工具投资—成本\n—公允价值变动 ( 或借方)\n盈余公积 ( 或借方)\n利润分配— 未分配利润 ( 或借方)\n借：其他综合收益\n贷：盈余公积\n利润分配— 未分配利润\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "交易性金融资产",
                "sourcePage": 16,
                "rows": [
                  {
                    "labels": [
                      "投资时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：交易性金融资产—成本 【 公允价值】\n投资收益 【 交易费用】\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "持有期间",
                      "确认利息/股利收入"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收股利/应收利息\n贷：投资收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "公允价值变动/汇兑差额"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：交易性金融资产—公允价值变动\n贷：公允价值变动损益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "处置时点"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：交易性金融资产—成本\n—公允价值变动 ( 或借方)\n投资收益 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "二、 金融资产的重分类"
            ],
            "notes": [],
            "entries": [
              {
                "name": "债权投资",
                "sourcePage": 16,
                "rows": [
                  {
                    "labels": [
                      "其他债权投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他债权投资 【 公允价值】\n债权投资减值准备\n贷：债权投资\n其他综合收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "交易性金融资产"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：交易性金融资产 【 公允价值】\n债权投资减值准备\n贷：债权投资\n公允价值变动损益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "交易性金融资产",
                "sourcePage": 16,
                "rows": [
                  {
                    "labels": [
                      "债权投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：债权投资\n贷：交易性金融资产",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "其他债权投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他债权投资\n贷：交易性金融资产",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "其他债权投资",
                "sourcePage": 16,
                "rows": [
                  {
                    "labels": [
                      "债权投资"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：债权投资—成本\n—利息调整\n贷：其他债权投资—成本\n—利息调整\n借：其他综合收益—其他债权投资公允价值变动\n贷：其他债权投资—公允价值变动\n借：其他综合收益—信用减值准备\n贷：债权投资减值准备",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "交易性金融资产"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：交易性金融资产\n贷：其他债权投资\n借：公允价值变动损益\n贷：其他综合收益",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "cat": "负债类",
    "topics": [
      {
        "num": 6,
        "title": "负债",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "发行",
                "sourcePage": 8,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "一般公司债券",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：应付债券— 面值\n—利息调整 ( 或借方)",
                        "notes": []
                      },
                      {
                        "heading": "可转换公司债券",
                        "kind": "ledger",
                        "text": "借：银行存款\n应付债券— 可转换公司债券 ( 利息调整)\n贷：应付债券— 可转换公司债券 ( 面值)\n其他权益工具",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "期末计息",
                "sourcePage": 8,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "一般公司债券",
                        "kind": "ledger",
                        "text": "借：在建工程/ 财务费用等\n应付债券—利息调整 ( 或贷方)\n贷：应付利息 【 分期付息】\n应付债券—应计利息\n【 到期一次还本付息】",
                        "notes": []
                      },
                      {
                        "heading": "可转换公司债券",
                        "kind": "ledger",
                        "text": "借：在建工程/ 财务费用等\n贷：应付债券— 可转换公司债券 ( 利息调整)\n应付利息 【 分期付息】\n应付债券— 可转换公司债券 ( 应计利息)\n【 到期一次还本付息】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "一般公司债券",
                        "kind": "note",
                        "text": "当期实际确认利息费用＝期初摊余成本× 实际利率\n期末摊余成本＝期初摊余成本× ( １＋实际利率) －支付的利息",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "到期",
                "sourcePage": 8,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "一般公司债券",
                        "kind": "ledger",
                        "text": "到期归还本金及利息:\n借：应付债券— 面值\n—应计利息\n应付利息\n【 分期付息债券的最后一次利息】\n贷：银行存款",
                        "notes": []
                      },
                      {
                        "heading": "可转换公司债券",
                        "kind": "ledger",
                        "text": "转股时:\n借：应付债券— 可转换公司债券 【 账面余额】\n其他权益工具\n应付利息\n贷：股本 【 股票面值× 转换的股数】\n资本公积—股本溢价 【 差额】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 7,
        "title": "借款费用",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "借款费用",
                "sourcePage": 9,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：在建工程 【 资本化利息】\n应收利息 【 闲置资金投资收益】\n财务费用 【 费用化利息】\n贷：应付利息\n应付债券—利息调整 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 8,
        "title": "职工薪酬",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "货币性短期薪酬",
                "sourcePage": 9,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：生产成本 【 生产工人】\n制造费用 【 车间管理人员】\n管理费用 【 管理人员】\n销售费用 【 销售人员】\n在建工程 【 基建人员】\n研发支出 【 研发人员】\n贷：应付职工薪酬— 工资\n—社会保险费等",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "自产产品/外购商品发放给职工",
                "sourcePage": 9,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "自产产品发放给职工作为福利:\n( １) 决定发放时:\n借：管理费用等\n贷：应付职工薪酬—非货币性福利\n(２) 实际发放时:\n借：应付职工薪酬—非货币性福利\n贷：主营业务收入\n应交税费—应交增值税 ( 销项\n税额)\n借：主营业务成本\n贷：库存商品",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "外购商品发放给职工作为福利:\n( １) 购入时:\n借：库存商品等\n应交税费—应交增值税 ( 进项税额)\n贷：银行存款\n(２) 决定发放非货币性福利时:\n借：管理费用等\n贷：应付职工薪酬—非货币性福利\n( ３) 实际发放时:\n借：应付职工薪酬—非货币性福利\n贷：库存商品等\n应交税费—应交增值税 (进项税额转出)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "拥有房屋/租赁房屋无偿提供给职工",
                "sourcePage": 9,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "拥有的房屋等资产无偿提供给职工使用:\n借：管理费用等\n贷：应付职工薪酬—非货币性福利\n借：应付职工薪酬—非货币性福利\n贷：累计折旧",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "租赁住房无偿提供给职工使用:\n借：管理费用等\n贷：应付职工薪酬—非货币性福利\n借：应付职工薪酬—非货币性福利\n贷：其他应付款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "提供包含补贴的住房",
                "sourcePage": 10,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "(１) 购入住房时:\n借：固定资产\n贷：银行存款\n(２) 出售住房时:\n借：银行存款\n长期待摊费用 【 如约定了服务年限】\n贷：固定资产\n(３) 摊销长期待摊费用时:\n借：管理费用等\n贷：应付职工薪酬—非货币性福利\n借：应付职工薪酬—非货币性福利\n贷：长期待摊费用",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 9,
        "title": "股份支付",
        "groups": [
          {
            "headings": [
              "一、 股份支付的账务处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "等待期资产负债表日",
                "sourcePage": 10,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "权益结算",
                        "kind": "ledger",
                        "text": "借：管理费用等\n贷：资本公积—其他资本公积",
                        "notes": []
                      },
                      {
                        "heading": "现金结算",
                        "kind": "ledger",
                        "text": "借：管理费用等\n贷：应付职工薪酬",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "可行权日之后",
                "sourcePage": 10,
                "rows": [
                  {
                    "labels": [
                      "不作账务处理"
                    ],
                    "columns": [
                      {
                        "heading": "现金结算",
                        "kind": "ledger",
                        "text": "借：公允价值变动损益\n贷：应付职工薪酬\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "行权日",
                "sourcePage": 10,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "权益结算",
                        "kind": "ledger",
                        "text": "发行股份结算:\n借：银行存款 【 企业收到的股票价款】\n资本公积—其他资本公积\n【 等待期内资本公积累计确认的金额】\n贷：股本\n资本公积—股本溢价",
                        "notes": []
                      },
                      {
                        "heading": "现金结算",
                        "kind": "ledger",
                        "text": "借：应付职工薪酬\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "回购股份",
                "sourcePage": 10,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "权益结算",
                        "kind": "ledger",
                        "text": "回购股份结算:\n(１) 回购股份:\n借：库存股\n贷：银行存款\n(２) 等待期内:\n借：管理费用等\n贷：资本公积—其他资本公积\n(３) 行权:\n借：银行存款\n资本公积—其他资本公积\n贷：库存股\n资本公积—股本溢价",
                        "notes": []
                      },
                      {
                        "heading": "现金结算",
                        "kind": "subheading",
                        "text": "—",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "二、 限制性股票的账务处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "授予日",
                "sourcePage": 11,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款 【 职工缴纳的实际认股款】\n贷：股本 【 发行的股本金额】\n资本公积—股本溢价 【 差额】\n同时 ， 就回购义务确认负债 ( 作回购库存股处理):\n借：库存股 【 发行限制性股票的数量× 相应的回购价格】\n贷：其他应付款— 限制性股票回购义务",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "等待期内",
                "sourcePage": 11,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "note",
                        "text": "(１) 与限制性股票有关的会计处理:\n按权益结算的股份支付确认与计量原则处理 ， 在等待期内每个资产负债表日 ， 企业应将职工提供的服\n务计入成本费用 ， 金额按照授予日权益工具的公允价值为基础计量 。\n(２) 分配现金股利的会计处理 ， 宣告发放时:",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "现金股利可撤销"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "预计未来可解锁:\n借：利润分配—应付现金股利\n贷：应付股利— 限制性股票股利\n同时 ， 按分配的现金股利金额冲销回购义务:\n借：其他应付款— 限制性股票回购义务\n贷：库存股",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "预计未来不可解锁:\n借：其他应付款— 限制性股票回购义务\n贷：应付股利— 限制性股票股利",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "现金股利不可撤销"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "预计未来可解锁:\n借：利润分配—应付现金股利\n贷：应付股利— 限制性股票股利",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "预计未来不可解锁:\n借：管理费用等\n贷：应付股利— 限制性股票股利",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "实际发放时:\n借：应付股利— 限制性股票股利\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "解锁日",
                "sourcePage": 11,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "达到解锁条件 (无需回购股票):\n借：其他应付款— 限制性股票回购义务 【 按照解锁股票相对应的负债的账面价值】\n贷：库存股 【 按照解锁股票相对应的库存股的账面价值】\n资本公积—股本溢价 【 差额】",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "未达到解锁条件 (需回购股票):\n借：其他应付款— 限制性股票回购义务\n【 应支付的金额】\n贷：银行存款\n同时:\n借：股本 【 按照注销的限制性股票数量相对应的股本金额】\n资本公积—股本溢价 【 差额】\n贷：库存股 【 注销的限制性股票数量相对应的库存股的账面价值】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "三、 集团股份支付的账务处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "母公司(结算企业)",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "母公司自身权益工具",
                        "kind": "ledger",
                        "text": "以权益结算:\n借：长期股权投资\n贷：资本公积—其他资本公积",
                        "notes": []
                      },
                      {
                        "heading": "其他方式",
                        "kind": "ledger",
                        "text": "以现金结算:\n借：长期股权投资\n贷：应付职工薪酬",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "子公司(接受服务企业)",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "母公司自身权益工具",
                        "kind": "ledger",
                        "text": "以权益结算:\n借：管理费用等\n贷：资本公积—其他资本公积",
                        "notes": []
                      },
                      {
                        "heading": "其他方式",
                        "kind": "ledger",
                        "text": "以权益结算:\n借：管理费用等\n贷：资本公积—其他资本公积",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "合报调整分录",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "母公司自身权益工具",
                        "kind": "ledger",
                        "text": "借：资本公积\n贷：长期股权投资",
                        "notes": []
                      },
                      {
                        "heading": "其他方式",
                        "kind": "ledger",
                        "text": "(１) 当合并报表层面属于现金结算的股份\n支付时 ， 合并报表中认可结算企业的 “ 应\n付职工薪酬”， 并且按照 “ 应付职工薪酬”\n调整 “ 管理费用”\n借：资本公积—其他资本公积\n管理费用 ( 或贷方)\n贷：长期股权投资\n(２) 当合并报表层面属于权益结算的股份\n支付时 ， 合并报表认可接受服务企业的会\n计处理 ， 将结算企业会计处理反向冲销:\n借：应付职工薪酬\n贷：长期股权投资",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 10,
        "title": "或有事项",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "未决诉讼",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "资产负债表日能够合理预计损失:\n借：管理费用 【 预计诉讼费】\n营业外支出 【 预计赔偿支出】\n贷：预计负债",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "以后期间根据实际情况调整:\n借：预计负债\n贷：其他应付款 【 实际诉讼损失】\n营业外支出 【 差额 ， 或借方】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "债务担保",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "已判决 ， 无异议:\n借：营业外支出\n贷：其他应付款",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "已判决 ， 有异议上诉/ 尚未判决 ， 符合确认条件:\n借：营业外支出\n贷：预计负债",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "产品质量保证",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：销售费用—产品质量保证\n贷：预计负债—产品质量保证",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "亏损合同",
                "sourcePage": 12,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "存在标的资产:\n借：资产减值损失\n贷：存货跌价准备\n如有超出部分:\n借：营业外支出 【 超出部分金额】\n贷：预计负债",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "不存在标的资产:\n借：营业外支出\n贷：预计负债",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "重组义务",
                "sourcePage": 13,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "自愿遣散/强制遣散 ( 确认预计负债):\n借：管理费用\n贷：应付职工薪酬",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "不再使用的厂房租赁撤销违约金 ( 确认预计负债):\n借：营业外支出\n贷：预计负债",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "特定的不动产 、厂房和设备减值损失 ( 不确认预计负债):\n借：资产减值损失\n贷：固定资产减值准备",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 18,
        "title": "债务重组",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "以金融资产清偿债务(假设以其他债权投资清偿，债权人仍作为其他债权投资核算)",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "债权人",
                        "kind": "ledger",
                        "text": "借：其他债权投资 【 金融资产公允价值】\n坏账准备\n投资收益 ( 或贷方)\n贷：应收账款",
                        "notes": []
                      },
                      {
                        "heading": "债务人",
                        "kind": "ledger",
                        "text": "借：应付账款 【 债务账面价值】\n贷：其他债权投资 【 偿债金融资产账面价值】\n投资收益 ( 或借方)\n借：其他综合收益\n贷：投资收益\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "以非金融资产清偿债务(假设以无形资产清偿，债权人仍作为无形资产核算)",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "债权人",
                        "kind": "ledger",
                        "text": "借：无形资产 ( 放弃债权公允\n价值＋相关税费)\n坏账准备\n投资收益 ( 或贷方)\n贷：应收账款",
                        "notes": []
                      },
                      {
                        "heading": "债务人",
                        "kind": "ledger",
                        "text": "借：应付账款\n无形资产减值准备\n累计摊销\n贷：无形资产\n其他收益—债务重组收益 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "将债务转为权益工具",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "债权人",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n投资收益 ( 或贷方)\n贷：应收账款",
                        "notes": []
                      },
                      {
                        "heading": "债务人",
                        "kind": "ledger",
                        "text": "借：应付账款\n贷：实收资本/股本\n资本公积— 资本溢价/股本溢价\n投资收益 ( 或借方)",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 19,
        "title": "租赁",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "初始计量",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "承租人账务处理",
                        "kind": "ledger",
                        "text": "借：使用权资产 【 成本】\n银行存款 【 租赁激励】\n租赁负债— 未确认融资费用\n贷：租赁负债—租赁付款额 【 未来付款额】\n银行存款 【 初始直接费用】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "后续计量",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "承租人账务处理",
                        "kind": "ledger",
                        "text": "使用权资产:\n借：管理费用\n贷：使用权资产累计折旧\n借：资产减值损失\n贷：使用权资产减值准备",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "租赁负债:\n借：租赁负债—租赁付款额\n贷：银行存款\n借：财务费用\n贷：租赁负债— 未确认融资费用",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "出租人账务处理—融资租赁",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：应收融资租赁款—租赁收款额\n借：应收融资租赁款— 未实现融资收益\n贷：租赁收入",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "实际行使购买选择权",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "承租人账务处理",
                        "kind": "ledger",
                        "text": "借：固定资产\n使用权资产累计折旧\n租赁负债—租赁付款额\n贷：使用权资产\n租赁负债— 未确认融资费用\n银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "初始计量(租赁期开始日)",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "出租人账务处理—融资租赁",
                        "kind": "ledger",
                        "text": "借：应收融资租赁款—租赁收款额\n银行存款\n贷：融资租赁资产\n资产处置损益\n应收融资租赁款— 未实现融资收益\n银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "涉及保证金",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [
                      "收到租赁保证金"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他应收款—租赁保证金",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "以保证金抵作租金"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他应收款—租赁保证金\n贷：应收融资租赁款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "没收保证金"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：其他应收款—租赁保证金\n贷：营业外收入",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "资产转让不属于销售",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "售后租回 / 卖方兼承租人",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：长期应付款",
                        "notes": []
                      },
                      {
                        "heading": "买方兼出租人",
                        "kind": "ledger",
                        "text": "借：长期应收款\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "资产转让属于销售",
                "sourcePage": 32,
                "rows": [
                  {
                    "labels": [
                      "初始计量"
                    ],
                    "columns": [
                      {
                        "heading": "售后租回 / 卖方兼承租人",
                        "kind": "ledger",
                        "text": "与额外融资相关:\n借：银行存款\n贷：长期应付款\n与租赁相关:\n借：银行存款\n使用权资产\n累计折旧\n租赁负债— 未确认融资费用\n贷：固定资产\n租赁负债—租赁付款额\n资产处置损益",
                        "notes": []
                      },
                      {
                        "heading": "买方兼出租人",
                        "kind": "ledger",
                        "text": "借：固定资产\n长期应收款\n贷：银行存款",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "后续计量"
                    ],
                    "columns": [
                      {
                        "heading": "售后租回 / 卖方兼承租人",
                        "kind": "ledger",
                        "text": "借：租赁负债—租赁付款额\n长期应付款\n财务费用\n贷：租赁负债— 未确认融资费用\n银行存款",
                        "notes": []
                      },
                      {
                        "heading": "买方兼出租人",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：租赁收入\n利息收入\n长期应收款",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "cat": "所有者权益类",
    "topics": [
      {
        "num": 15,
        "title": "企业合并与合并财务报表",
        "groups": [
          {
            "headings": [
              "一、 同一控制下企业合并处理",
              "( 一) 合并日"
            ],
            "notes": [
              "１ 抵 １ 恢复 (抵权益 ， 恢复留存收益) 。"
            ],
            "entries": [
              {
                "name": "１抵 · 抵权益",
                "sourcePage": 19,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：股本 ( 或实收资本)\n资本公积\n其他综合收益 → 【 子公司所有者权益账面价值】\n盈余公积\n未分配利润\n贷：长期股权投资\n少数股东权益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "１恢复 · 恢复留存收益",
                "sourcePage": 19,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资本公积\n贷：盈余公积 【 子公司盈余公积×母公司持股比例】\n未分配利润 【 子公司未分配利润×母公司持股比例】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "一、 同一控制下企业合并处理",
              "( 二) 合并日后"
            ],
            "notes": [
              "１ 调 ３ 抵 １ 恢复 ( 成本调权益 ꎻ 抵权益 ， 抵损益 ， 抵股利 ꎻ 恢复留存收益) 。"
            ],
            "entries": [
              {
                "name": "１调 · 成本调权益",
                "sourcePage": 20,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：投资收益 【 ( 净利润－子公司分红 ) ×母公司持股比例】\n其他综合收益\n资本公积",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：年初未分配利润 【 上年】\n投资收益 【 本年】\n其他综合收益 【 上年＋本年】\n资本公积 【 上年＋本年】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "３抵",
                "sourcePage": 20,
                "rows": [
                  {
                    "labels": [
                      "(１)抵权益"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：股本 ( 或实收资本)\n资本公积\n其他综合收益\n盈余公积 【 期初＋本期提取】\n未分配利润 【 期初＋本期净利润－分红－提取盈余公积】\n贷：长期股权投资\n少数股东权益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "(２)抵损益"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：年初未分配利润 【 子公司已知】\n投资收益 【 子公司净利润×母公司持股比例】\n少数股东损益 【 子公司净利润× 少数股东持股比例】\n贷：提取盈余公积 【 子公司提取盈余】\n向股东分配利润 【 子公司全部分红】\n年末未分配利润 【 子公司】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "(３)抵股利"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：其他应付款\n贷：其他应收款",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "１恢复 · 恢复留存收益",
                "sourcePage": 20,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "( 照抄合并日时恢复留存收益的会计处理)\n借：资本公积\n贷：盈余公积\n未分配利润",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "二、 非同一控制下企业合并处理",
              "( 一) 购买日"
            ],
            "notes": [
              "１ 调 １ 抵 ( 账面调公允 ， 抵权益) 。"
            ],
            "entries": [
              {
                "name": "１调 · 账面调公允",
                "sourcePage": 21,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：存货 、 固定资产等 【 公允价值－账面价值】\n贷：资本公积\n若考虑所得税:\n借：递延所得税资产\n资本公积 ( 或贷方)\n贷：递延所得税负债",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "１抵 · 抵权益",
                "sourcePage": 21,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：股本 ( 或实收资本)\n资本公积\n其他综合收益 → 【 子公司所有者权益公允价值】\n盈余公积\n未分配利润\n商誉\n贷：长期股权投资 【 合并成本＝可辨认净资产公允价值×母公司持股比例＋商誉】\n少数股东权益 【 可辨认净资产公允价值× 少数股东持股比例】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "二、 非同一控制下企业合并处理",
              "( 二) 购买日后"
            ],
            "notes": [
              "２ 调 ３ 抵有后续 ( 账面调公允 ， 成本调权益 ꎻ 抵权益 ， 抵损益 ， 抵股利) 。"
            ],
            "entries": [
              {
                "name": "２调",
                "sourcePage": 22,
                "rows": [
                  {
                    "labels": [
                      "(１)账面调公允"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "( 照抄购买日时会计处理)\n借：存货 、 固定资产等 【 公允价值－账面价值】\n贷：资本公积\n借：递延所得税资产\n资本公积\n贷：递延所得税负债",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "调公允后续:\n借：管理费用\n贷：固定资产\n借：营业成本\n贷：存货 【 本年对外出售】\n借：递延所得税负债\n所得税费用 ( 或贷方)\n贷：递延所得税资产",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "调公允后续—照抄上年:\n借：年初未分配利润\n贷：固定资产 【 上年】\n借：年初未分配利润\n贷：存货 【 上年已出售】\n借：递延所得税负债\n年初未分配利润 【 上年】\n贷：递延所得税资产\n调公允后续—本年:\n借：管理费用\n贷：固定资产 【 本年】\n借：营业成本\n贷：存货 【 本年对外出售】\n借：递延所得税负债\n所得税费用\n贷：递延所得税资产",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "(２)成本调权益"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：投资收益 【(子公司调整后净利润－分红) ×持股比例】\n其他综合收益\n资本公积",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：年初未分配利润 【 上年】\n投资收益 【 本年】\n其他综合收益 【 上年＋本年】\n资本公积 【 上年＋本年】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "３抵",
                "sourcePage": 23,
                "rows": [
                  {
                    "labels": [
                      "(１)抵权益"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：股本 【 期初＋本期】\n资本公积 【 期初＋评估增值＋本期】\n其他综合收益 【 期初＋本期】\n盈余公积 【 期初＋本期提取】\n未分配利润 【 期初＋本期调整后净利润－分红－提取盈余公积】\n商誉 【 仍为购买日金额】\n贷：长期股权投资 【 按购买日可辨认净资产公允价值持续计算的净资产×母公司持股比例＋商誉】\n少数股东权益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "(２)抵损益"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：投资收益 【 子公司调整后净利润×母公司持股比例】\n少数股东损益 【 子公司调整后净利润× 少数股东持股比例】\n年初未分配利润\n贷：提取盈余公积\n向股东分配利润\n年末未分配利润",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "(３)抵股利"
                    ],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：其他应付款\n贷：其他应收款",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "三、 内部交易",
              "( 一) 内部交易商品的合并处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "假设存货全部对外出售",
                "sourcePage": 23,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：营业收入\n贷：营业成本 【 内部交易售价】",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：年初未分配利润 【 上期未实现部分】\n贷：营业成本",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "未实现部分调整营业成本",
                "sourcePage": 23,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：营业成本\n贷：存货 【 当年未实现部分】",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：营业成本\n贷：存货 【 最终未实现部分】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "考虑存货跌价准备",
                "sourcePage": 23,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：存货—存货跌价准备\n贷：资产减值损失\n因销售存货结转:\n借：营业成本\n贷：存货—存货跌价准备",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：存货—存货跌价准备\n贷：年初未分配利润 【 上期】\n借：年初未分配利润 【 上期销售结转】\n贷：存货—存货跌价准备\n借：存货—存货跌价准备\n贷：资产减值损失 【 本期】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "考虑所得税",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：递延所得税资产\n贷：所得税费用",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：递延所得税资产\n贷：年初未分配利润 【 上期】\n借：递延所得税资产\n贷：所得税费用 【 本期】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "三、 内部交易",
              "( 二) 内部固定资产、 无形资产交易以及债权、 债务的合并处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "存货→固定资产",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：营业收入\n贷：营业成本\n固定资产—原价\n借：固定资产— 累计折旧\n贷：管理费用",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：年初未分配利润\n贷：固定资产—原价\n借：固定资产— 累计折旧\n贷：年初未分配利润\n借：固定资产— 累计折旧\n贷：管理费用",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "固定资产→固定资产",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：资产处置收益\n贷：固定资产—原价\n借：固定资产— 累计折旧\n贷：管理费用",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：年初未分配利润\n贷：固定资产—原价\n借：固定资产— 累计折旧\n贷：年初未分配利润\n借：固定资产— 累计折旧\n贷：管理费用",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "无形资产→无形资产",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：资产处置收益\n贷：无形资产\n借：无形资产— 累计摊销\n贷：管理费用",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：年初未分配利润\n贷：无形资产—原价\n借：无形资产— 累计摊销\n贷：年初未分配利润\n借：无形资产— 累计摊销\n贷：管理费用",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "债权债务(以应收应付为例)",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：应付账款\n贷：应收账款\n借：应收账款—坏账准备\n贷：信用减值损失",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：应付账款 【 期末余额】\n贷：应收账款\n借：应收账款\n贷：年初未分配利润\n借：信用减值损失 【 本年】\n贷：应收账款—坏账准备\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "考虑所得税",
                "sourcePage": 24,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "第１年",
                        "kind": "ledger",
                        "text": "借：递延所得税资产\n贷：所得税费用\n( 或相反分录)",
                        "notes": []
                      },
                      {
                        "heading": "第２年",
                        "kind": "ledger",
                        "text": "借：递延所得税资产\n贷：年初未分配利润 【 上年】\n借：所得税费用\n贷：递延所得税资产\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "四、特殊交易",
              "( 一) 追加投资"
            ],
            "notes": [
              "图 １ 追加投资的四种情形",
              "注:表格中金融资产以 “ 其他权益工具投资” 为例 ， 交易性金融资产核算同理ꎻ 以下分步交易均不属于 “ 一揽子交易”。"
            ],
            "entries": [
              {
                "name": "①公→权",
                "sourcePage": 25,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "跨界 ， 视同处置 ， 先卖后买:\n借：长期股权投资 【 原股权公允＋新支付对价公允】\n贷：其他权益工具投资 【 账面价值】\n盈余公积\n利润分配— 未分配利润\n银行存款等\n借：其他综合收益\n贷：盈余公积\n利润分配— 未分配利润",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "subheading",
                        "text": "无合报",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "②权→成",
                "sourcePage": 26,
                "rows": [
                  {
                    "labels": [
                      "同一"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "直接计算 ， 只认账面:\n借：长期股权投资 【 被合并方在最终控制方合并财务报表净资产账面价值份额＋商誉 ( 若有) 】\n贷：长期股权投资—投资成本\n—损益调整\n—其他综合收益\n—其他权益变动\n支付对价账面价值\n资本公积—股本溢价",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "subheading",
                        "text": "合并报表以不早于合并方与被合并方同处\n于最终控制方的控制之下的时点为限进行\n追溯调整",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "非同一"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "未跨界 ， 不视同处置ꎻ 其他综合收益 、 资\n本公积不转出 ， 处置时再转出:\n借：长期股权投资 【 原股权账面＋新支付对价公允价值】\n贷：长期股权投资—投资成本\n—损益调整\n—其他综合收益\n—其他权益变动\n银行存款等",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "ledger",
                        "text": "形成控制 ， 视同处置 ， 先卖后买 ， 其他综\n合收益 、 资本公积转出 。\n合并成本＝原股权公允价值＋新支付对价公\n允价值\n合并商誉＝合并成本－购买日可辨认净资产\n公允价值的份额\n调整抵销分录:\n借：长期股权投资 【 原股权公允＋新支付对价公允】\n贷：长期股权投资 【 原股权账面＋新支付对价公允】\n投资收益\n借：其他综合收益 【 假设均可转损益】\n资本公积\n贷：投资收益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "③公→成",
                "sourcePage": 26,
                "rows": [
                  {
                    "labels": [
                      "同一"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "直接计算 ， 只认账面:\n借：长期股权投资 【 被合并方在最终控制方合并财务报表净资产账面价值份额＋商誉 ( 若有) 】\n贷：其他权益工具投资 【 账面价值】\n新支付对价账面价值\n资本公积—股本溢价",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "subheading",
                        "text": "合并报表以不早于合并方与被合并方同处\n于最终控制方的控制之下的时点为限进行\n追溯调整",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "非同一"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "跨界 ， 视同处置 ， 先卖后买:\n借：长期股权投资 【 原股权公允＋新支付对价公允】\n贷：其他权益工具投资 【 账面价值】\n盈余公积\n利润分配— 未分配利润\n银行存款等\n借：其他综合收益\n贷：盈余公积\n利润分配— 未分配利润",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "note",
                        "text": "形成控制 ， 视同处置 ， 先卖后买 ꎻ 与个报\n认定一致 ， 无需调整 。\n合并成本＝原股权公允价值＋新支付对价公\n允价值\n合并商誉＝合并成本－购买日可辨认净资产\n公允价值的份额",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "④成→成",
                "sourcePage": 27,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "不属于企业合并:\n借：长期股权投资 【 支付对价公允价值】\n贷：银行存款等",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "note",
                        "text": "权益性交易 ， 商誉不变 。\n合报调增资本公积＝ 自购买日/合并日持续\n计算净资产账面价值×新增份额－支付对价",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "四、特殊交易",
              "( 二) 处置投资"
            ],
            "notes": [
              "图 ２ 处置投资的四种情形",
              "子公司按购买日可辨认净资产公允价值持续计算的净资产账面价值＝购买日子公司可辨认净资产公允价值＋子公司调整后净利润－子公司分配的现金股利± 子公司其他综合收益 、其他权益变动",
              "子公司调整后净利润＝子公司账面净利润±评估增值或减值对净损益的影响"
            ],
            "entries": [
              {
                "name": "⑤权→公",
                "sourcePage": 27,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "视同全部处置 ， 先卖后买 ， 其他综合收\n益 ， 资本公积全部转出 。\n借：银行存款\n其他权益工具投资【剩余股权公允价值】\n贷：长期股权投资—投资成本\n—损益调整\n—其他综合收益\n—其他权益变动\n投资收益\n借：其他综合收益 【 全部转出 ， 假设均可转损益】\n资本公积 【 全部转出】\n贷：投资收益",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "subheading",
                        "text": "无合报",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "⑥成→权",
                "sourcePage": 28,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "处置部分股权:\n个别报表确认的投资收益＝处置部分售价－\n个报中处置部分账面价值\n借：银行存款\n贷：长期股权投资 【 个报处置部分账面价值】\n投资收益①\n剩余部分股权追溯调整:\n借：长期股权投资—损益调整 【 剩余部分股权】\n—其他综合收益\n—其他权益变动\n贷：盈余公积 【 (往期调整后净利润－分配股利) ×剩余部分比例× １０％】\n利润分配— 未分配利润\n投资收益\n其他综合收益\n资本公积—其他资本公积\n注:剩余部分初始投资成本小于形成控制\n时可辨认净资产公允价值 。\n借：长期股权投资—投资成本\n贷：盈余公积\n利润分配— 未分配利润",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "ledger",
                        "text": "丧失控制权 ， 视同全部处置 ， 先卖后买 。\n合并财务报表确认的投资收益＝ ( 处置部分售价\n＋剩余股权公允价值) － ( 子公司按购买日可辨\n认净资产公允价值持续计算的净资产账面价值×\n原持股比例＋商誉) ± 其他综合收益 ( 可转损\n益) 、其他权益变动×原持股比例＝①＋②－③＋④\n借：长期股权投资 【 剩余部分公允价值】\n贷：长期股权投资 【 个报剩余部分追溯调整后账面价值】\n投资收益②\n借：投资收益③\n贷：盈余公积 【 (往期调整后净利润－分配股利) ×处置部分比例× １０％】\n未分配利润\n其他综合收益 【 期间其他综合收益×处置部分比例】\n资本公积 【 期间其他权益变动×处置部分比例】\n借：其他综合收益 【 期间其他综合收益×总比例 ， 假设均可转损益】\n资本公积 【 期间其他权益变动×总比例】\n贷：投资收益④",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "⑦成→公",
                "sourcePage": 29,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "视同处置 ， 先卖后买:\n借：银行存款\n其他权益工具投资 【剩余股权公允价值】\n贷：长期股权投资\n投资收益①",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "ledger",
                        "text": "丧失控制权 ， 视同处置 ， 先卖后买 ， 处置部分调\n整归属期间 。 (该分录较难 ， 无需过多关注)\n合并财务报表确认的投资收益＝ ( 处置部分售价\n＋剩余股权公允价值) － ( 子公司按购买日可辨\n认净资产公允价值持续计算的净资产账面价值 ×\n原持股比例＋商誉) ± 其他综合收益 ( 可转损\n益) 、其他权益变动× 原持股比例＝①－②＋③\n借：投资收益②\n贷：盈余公积 【 (往期调整后净利润－分配股利) × 总比例× １０％ 】\n未分配利润\n其他综合收益 【 期间其他综合收益×总比例】\n资本公积 【 期间其他权益变动× 总比例】\n借：其他综合收益 【 期间其他综合收益×总比例 ， 假设均可转损益】\n资本公积 【 期间其他权益变动× 总比例】\n贷：投资收益③",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "⑧成→成",
                "sourcePage": 29,
                "rows": [
                  {
                    "labels": [
                      "主动减资"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "ledger",
                        "text": "借：银行存款 【 处置部分售价】\n贷：长期股权投资【 处置部分账面价值】\n投资收益",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "note",
                        "text": "权益性交易 ， 商誉不变 。\n合报中确认的资本公积＝处置价款－自购买日/合\n并日开始持续计算的净资产账面价值×处置比例",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "被动稀释"
                    ],
                    "columns": [
                      {
                        "heading": "个别财务报表",
                        "kind": "subheading",
                        "text": "不作账务处理",
                        "notes": []
                      },
                      {
                        "heading": "合并财务报表",
                        "kind": "note",
                        "text": "合报中确认的资本公积＝增资后子公司账面净资\n产 ×增资后持股比例－增资前子公司账面净资产×\n增资前持股比例",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "四、特殊交易",
              "( 三) 权益法内部交易在合报中的处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "权益法顺流交易合报处理",
                "sourcePage": 29,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：营业收入\n贷：营业成本\n投资收益",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "权益法逆流交易合报处理",
                "sourcePage": 29,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：长期股权投资\n贷：存货",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 17,
        "title": "所有者权益",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "接受现金资产投资",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：实收资本/股本\n资本公积— 资本溢价 ( 或股本溢价)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "接受非现金资产投资",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：固定资产/原材料/无形资产\n应交税费—应交增值税 ( 进项税额)\n贷：实收资本/股本\n资本公积— 资本溢价 ( 或股本溢价)",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "资本公积转增资本",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：资本公积— 资本溢价 ( 或股本溢价)\n贷：实收资本/股本",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "盈余公积转增资本",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：盈余公积\n贷：实收资本/股本",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "回购股票并注销",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "回购公司股票时:\n借：库存股\n贷：银行存款",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "注销股票时:\n借：股本\n资本公积—股本溢价\n贷：库存股",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "提取盈余公积",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：利润分配—提取法定盈余公积\n—提取任意盈余公积\n贷：盈余公积— 法定盈余公积\n—任意盈余公积",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "分配股利",
                "sourcePage": 31,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "宣告分配现金股利:\n借：利润分配—应付现金股利或利润\n贷：应付股利",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "subheading",
                        "text": "宣告分配股票股利:\n不作账务处理",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "实际分配现金股利:\n借：应付股利\n贷：银行存款",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "实际分配股票股利:\n借：利润分配—转作股本的股利\n贷：股本",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "cat": "损益类",
    "topics": [
      {
        "num": 11,
        "title": "政府补助",
        "groups": [
          {
            "headings": [
              "一、 政府补助的账务处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "与资产相关",
                "sourcePage": 13,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "总额法",
                        "kind": "ledger",
                        "text": "取得政府补助时:\n借：银行存款\n贷：递延收益",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "总额法",
                        "kind": "ledger",
                        "text": "按资产使用寿命按合理方法分摊:\n借：递延收益\n贷：其他收益 【 日常活动】\n营业外收入 【 非日常活动】",
                        "notes": []
                      },
                      {
                        "heading": "净额法",
                        "kind": "ledger",
                        "text": "借：递延收益\n贷：固定资产\n借：管理费用等\n贷：累计折旧 【 冲减后成本为基础计算】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "与收益相关",
                "sourcePage": 13,
                "rows": [
                  {
                    "labels": [
                      "补偿以后"
                    ],
                    "columns": [
                      {
                        "heading": "总额法",
                        "kind": "ledger",
                        "text": "取得政府补助时:\n借：银行存款\n贷：递延收益\n暂时无法确定能否满足所附条件时:\n借：银行存款\n贷：其他应付款\n待满足条件后再转入 “ 递延收益” 科目",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "总额法",
                        "kind": "ledger",
                        "text": "借：递延收益\n贷：其他收益 【 日常活动】\n营业外收入 【 非日常活动】",
                        "notes": []
                      },
                      {
                        "heading": "净额法",
                        "kind": "ledger",
                        "text": "借：递延收益\n贷：营业外支出/ 管理费用等",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "补偿以前"
                    ],
                    "columns": [
                      {
                        "heading": "总额法",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：其他收益 【 日常活动】\n营业外收入 【 非日常活动】",
                        "notes": []
                      },
                      {
                        "heading": "净额法",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：营业外支出/ 管理费用等",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "headings": [
              "二、 政策性优惠贷款贴息的账务处理"
            ],
            "notes": [],
            "entries": [
              {
                "name": "拨付给银行",
                "sourcePage": 14,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "优惠利率法:\n借：银行存款\n贷：长期借款—本金\n借：在建工程\n贷：应付利息 【 本金×优惠利率】",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "实际利率法:\n借：银行存款\n长期借款—利息调整\n贷：长期借款—本金\n递延收益\n借：在建工程\n贷：应付利息\n长期借款—利息调整\n借：递延收益\n贷：在建工程",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "拨付给企业",
                "sourcePage": 14,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：长期借款—本金\n借：在建工程\n贷：应付利息\n借：其他应收款\n贷：在建工程",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 14,
        "title": "所得税",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "确认递延",
                "sourcePage": 19,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "发生可抵扣暂时性差异且满足确认条件时:\n借：递延所得税资产\n贷：所得税费用/其他综合收益等",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "转回:\n借：所得税费用/其他综合收益等\n贷：递延所得税资产",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "发生应纳税暂时性差异且满足确认条件时:\n借：所得税费用/其他综合收益等\n贷：递延所得税负债",
                        "notes": []
                      },
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "转回:\n借：递延所得税负债\n贷：所得税费用/其他综合收益等",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "确认所得税",
                "sourcePage": 19,
                "rows": [
                  {
                    "labels": [],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：所得税费用 【 当期所得税＋递延所得税费用】\n递延所得税资产 ( 或贷方)\n贷：递延所得税负债 ( 或借方)\n应交税费—应交所得税 【 应纳税所得额× 适用所得税税率】",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "num": 16,
        "title": "收入 、费用和利润",
        "groups": [
          {
            "headings": [],
            "notes": [],
            "entries": [
              {
                "name": "附有销售退回条款",
                "sourcePage": 30,
                "rows": [
                  {
                    "labels": [
                      "发出时"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应收账款等\n贷：主营业务收入 【 估计不会退的部分】\n预计负债—应付退货款 【 估计会退的部分】\n应交税费—应交增值税 【 销项税额】\n借：主营业务成本 【 估计不会退的部分】\n应收退货成本 【 估计会退的部分】\n贷：库存商品 【 全部成本】",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "重新评估"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：预计负债—应付退货款\n贷：主营业务收入\n( 或相反分录)\n借：主营业务成本\n贷：应收退货成本\n( 或相反分录)",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "退货期满"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：应交税费—应交增值税 【 销项税额】\n预计负债—应付退货款 【 全部冲销】\n贷：银行存款 【 退货款】\n主营业务收入 【 多退在借方 ， 少退在贷方】\n借：库存商品 【 实际收到的退货】\n主营业务成本 ( 或贷方)\n贷：应收退货成本 【 全部冲销】",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "附有客户额外购买选择权的销售",
                "sourcePage": 30,
                "rows": [
                  {
                    "labels": [
                      "取得价款时"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：银行存款\n贷：主营业务收入\n合同负债",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "符合确认收入条件"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：合同负债\n贷：主营业务收入",
                        "notes": []
                      }
                    ]
                  }
                ]
              },
              {
                "name": "建造工程合同",
                "sourcePage": 30,
                "rows": [
                  {
                    "labels": [
                      "实际发生工程成本"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：合同履约成本\n贷：原材料\n应付职工薪酬等",
                        "notes": []
                      }
                    ]
                  },
                  {
                    "labels": [
                      "合同结算"
                    ],
                    "columns": [
                      {
                        "heading": "",
                        "kind": "ledger",
                        "text": "借：合同结算—收入结转\n贷：主营业务收入\n借：主营业务成本\n贷：合同履约成本\n借：应收账款\n贷：合同结算—价款结算\n应交税费—应交增值税 ( 销项税额)\n借：银行存款\n贷：应收账款",
                        "notes": []
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
