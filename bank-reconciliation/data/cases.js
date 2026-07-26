window.RECONCILIATION_CASES = {
  propertyJuly: {
    label: "某物业服务公司 · 2026年7月",
    description: "包含正常匹配、银行端未匹配收入、银行端未匹配支出和总账端未匹配记录。",
    bookBalance: 2500,
    statementBalance: 6305,
    bank: [
      { id: "B001", date: "2026-07-01", direction: "收入", amount: 5000, counterparty: "A客户", summary: "物业服务费", reference: "BK001" },
      { id: "B002", date: "2026-07-02", direction: "支出", amount: 2000, counterparty: "绿化公司", summary: "支付绿化维护费", reference: "BK002" },
      { id: "B003", date: "2026-07-03", direction: "收入", amount: 3200, counterparty: "B客户", summary: "车位管理费", reference: "BK003" },
      { id: "B004", date: "2026-07-04", direction: "支出", amount: 15, counterparty: "银行", summary: "手续费扣款", reference: "BK004" },
      { id: "B005", date: "2026-07-05", direction: "收入", amount: 120, counterparty: "银行", summary: "活期存款利息", reference: "BK005" }
    ],
    ledger: [
      { id: "G001", date: "2026-07-01", voucher: "记-001", direction: "借方", amount: 5000, summary: "A客户物业服务费", auxiliary: "A客户" },
      { id: "G002", date: "2026-07-02", voucher: "记-002", direction: "贷方", amount: 2000, summary: "支付绿化维护费", auxiliary: "绿化公司" },
      { id: "G003", date: "2026-07-03", voucher: "记-003", direction: "借方", amount: 6000, summary: "C客户物业费", auxiliary: "C客户" },
      { id: "G004", date: "2026-07-06", voucher: "记-004", direction: "贷方", amount: 8000, summary: "支付工程维修款", auxiliary: "工程供应商" },
      { id: "G005", date: "2026-07-07", voucher: "记-005", direction: "借方", amount: 1500, summary: "D客户押金", auxiliary: "D客户" }
    ]
  }
};
