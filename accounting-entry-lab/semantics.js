// 源文档表格语义：仅补充栏目标题、父子层级与跨行关系，不改写分录正文。
const ENTRY_DISPLAY_SEMANTICS = {
  "4": {
    "外购": { labelCells: 1, columns: ["成本模式", "公允价值模式"] },
    "在建": { labelCells: 1, columns: ["成本模式", "公允价值模式"], commonWhenSingle: true },
    "后续计量": { labelCells: 1, columns: ["成本模式", "公允价值模式"], commonWhenSingle: true },
    "模式变更": { labelCells: 1, columns: ["成本模式变更为公允价值模式"], mergeExtraColumns: true },
    "转换": {
      labelCells: 0,
      columns: ["成本模式", "公允价值模式"],
      mergeExtraColumns: true,
      rowGroups: [[0], [1], [2, 3, 4], [5, 6]],
      rowLabels: [
        "投资性房地产转为固定资产",
        "投资性房地产转为存货",
        "固定资产转为投资性房地产",
        "存货转为投资性房地产"
      ]
    },
    "处置": {
      labelCells: 0,
      columns: ["成本模式", "公允价值模式"],
      mergeExtraColumns: true,
      rowGroups: [[0, 1]]
    }
  },
  "6": {
    "发行": { columns: ["一般公司债券", "可转换公司债券"] },
    "期末计息": { columns: ["一般公司债券", "可转换公司债券"], commonWhenSingle: true },
    "到期": { columns: ["一般公司债券", "可转换公司债券"] }
  },
  "9": {
    "等待期资产负债表日": { columns: ["权益结算", "现金结算"] },
    "可行权日之后": { columns: ["权益结算", "现金结算"] },
    "行权日": { columns: ["权益结算", "现金结算"] },
    "回购股份": { columns: ["权益结算", "现金结算"] },
    "主体": { labelCells: 0, headerOnly: true, columnsFromContent: true },
    "母公司(结算企业)": { columns: ["以权益结算", "以现金结算"] },
    "解锁日": {
      labelCells: 0,
      columns: ["达到解锁条件 (无需回购股票)", "未达到解锁条件 (需回购股票)"],
      mergeExtraColumns: true
    }
  },
  "10": {
    "未决诉讼": {
      labelCells: 0,
      columns: ["资产负债表日能够合理预计损失", "以后期间根据实际情况调整"],
      mergeExtraColumns: true
    }
  },
  "11": {
    "交易": { labelCells: 1, headerOnly: true, columnsFromContent: true },
    "与资产相关": { labelCells: 1, columns: ["总额法", "净额法"], commonWhenSingle: true },
    "与收益相关": { labelCells: 1, columns: ["总额法", "净额法"], commonWhenSingle: true }
  },
  "12": {
    "重分类前": { labelCells: 0, headerOnly: true, columnsFromContent: true }
  },
  "15": {
    "1 调成本调权益": { labelCells: 1, columns: ["第 1 年", "第 2 年"], commonWhenSingle: true },
    "3 抵": { labelCells: 1, columns: ["第 1 年", "第 2 年"], commonWhenSingle: true, pairColumnNotes: true },
    "2 调": { labelCells: 1, columns: ["第 1 年", "第 2 年"], commonWhenSingle: true, pairColumnNotes: true },
    "假设存货全部对外出售": { columns: ["第 1 年", "第 2 年"] },
    "未实现部分调整营业成本": { columns: ["第 1 年", "第 2 年"], pairColumnNotes: true },
    "考虑存货跌价准备": { columns: ["第 1 年", "第 2 年"] },
    "考虑所得税": { columns: ["第 1 年", "第 2 年"] },
    "存货→ 固定资产": { columns: ["第 1 年", "第 2 年"] },
    "固定资产→ 固定资产": { columns: ["第 1 年", "第 2 年"] },
    "无形资产→无形资产": { columns: ["第 1 年", "第 2 年"] },
    "债权债务 (以应收应付为例)": { columns: ["第 1 年", "第 2 年"] },
    "①公→权": { columns: ["个别财务报表", "合并财务报表"] },
    "②权→成": { labelCells: 1, columns: ["个别财务报表", "合并财务报表"], mergeExtraColumns: true },
    "③公→成": { labelCells: 1, columns: ["个别财务报表", "合并财务报表"], mergeExtraColumns: true },
    "④成→成": { columns: ["个别财务报表", "合并财务报表"] },
    "⑤权→公": { columns: ["个别财务报表", "合并财务报表"] },
    "⑥成→权": { columns: ["个别财务报表", "合并财务报表"], mergeExtraColumns: true },
    "⑦成→公": { labelCells: 1, columns: ["个别财务报表", "合并财务报表"], mergeExtraColumns: true },
    "⑧成→成": { labelCells: 1, columns: ["个别财务报表", "合并财务报表"], mergeExtraColumns: true }
  },
  "18": {
    "*": { columns: ["债权人", "债务人"] }
  },
  "19": {
    "资产转让不属于销售": { labelCells: 1, columns: ["卖方兼承租人", "买方兼出租人"] },
    "资产转让属于销售": { labelCells: 1, columns: ["卖方兼承租人", "买方兼出租人"] }
  }
};
