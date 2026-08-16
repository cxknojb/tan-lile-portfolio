# 地产板块行业分析平台

A 股房地产板块（88 家上市公司）财务与估值可视化分析平台，2015–2025 共 11 年数据。

## 快速开始

- **本地预览**：直接双击 `index.html` 用浏览器打开（需联网加载 ECharts 与字体，字体失败会自动降级系统字体）。
- **本地服务器**（推荐，避免 file:// 限制）：在此目录运行 `python -m http.server 8080`，浏览器访问 `http://localhost:8080`。

## 文件结构

```
realestate-finance-v2/
├─ data.js                    # 数据唯一入口（由 extract.py 生成，约 1.4MB）
├─ extract.py                 # 数据提取脚本：从 94 家 Excel 生成 data.js
├─ assets/
│  ├─ common.css              # 设计系统（财经期刊风）
│  └─ common.js               # 导航 / 筛选器 / 图表公共逻辑
├─ index.html                 # 封面
├─ overview.html              # 总览（市场概况）
├─ companies.html             # 公司列表
├─ benchmark.html             # 板块对标
├─ profitability.html         # 盈利能力
├─ solvency.html              # 偿债能力
├─ growth.html                # 发展能力
├─ operation.html             # 营运能力
├─ asset.html                 # 资产结构
├─ liability.html             # 负债结构
├─ expense.html               # 费用分析
├─ equity.html                # 权益结构
├─ statement-balance.html     # 财报 · 资产负债表
├─ statement-income.html      # 财报 · 利润表
└─ statement-cashflow.html    # 财报 · 现金流量表
```

## 数据来源

数据来自 `../地产板块数据/` 目录（94 家 A 股地产公司，每家 6 个 Excel）：

| 文件 | 内容 |
|---|---|
| 财务指标.xlsx | 9 指标 × 11 年（资产负债率/毛利率/净利率/ROE/ROA/总资产周转率/权益乘数/营收/归母净利） |
| 资产负债表.xlsx | 科目 × 11 年 |
| 利润表.xlsx | 科目 × 11 年 |
| 现金流量表.xlsx | 科目 × 11 年 |
| 估值数据.xlsx | 年末收盘价/总股本/总市值/PE/PB × 11 年 |
| 资产减值折旧.xlsx | 12 科目 × 11 年 |

另有 `连续市值公司/年度市值统计.xlsx`（板块级市值/盈利家数/平均PE/平均PB）。

## 更新数据

数据变了之后，重新运行提取脚本即可（会重新生成 `data.js`）：

```bash
python extract.py
```

## 关键口径

- 年末市值 = 年末收盘价 × 总股本；PE = 市值 / 全年归母净利（亏损为负）；PB = 市值 / 年末归母净资产
- 平均 PE 剔除亏损及 >200；平均 PB 剔除 >10 异常
- Top10 / Top5 按 2025 年末市值排序取头部
- 板块均值 = 各公司算术平均（财务指标另剔除极端值）

## 部署

纯静态站，直接把整个 `realestate-finance-v2/` 目录上传到任意静态托管（GitHub Pages / 对象存储 / Nginx）即可。ECharts 与字体走 CDN；如需离线，把 ECharts 下载为本地 `echarts.min.js` 并修改各页面 `<head>` 中的引用路径。

## 验证

`_verify.js` 为运行时验证脚本（jsdom + ECharts SSR），替换数据后可重跑：

```bash
node _verify.js .
```
