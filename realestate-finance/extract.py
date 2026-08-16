# -*- coding: utf-8 -*-
"""
地产板块行业分析平台 · 数据提取脚本
从 94 家地产公司的 Excel 提取全部数据，计算行业均值 / Top10 / Top5 / 同比，
输出前端数据文件 data.js（window.RE_DATA）。
"""
import os, json, csv
import openpyxl

BASE = r"C:/Users/32663/Desktop/个人简历项目优化/简历介绍网站/地产板块数据"
OUT = r"C:/Users/32663/Desktop/个人简历项目优化/简历介绍网站/realestate-finance-v2/data.js"
YEARS = list(range(2015, 2026))          # 11 年
NY = len(YEARS)

# 财务指标列名映射
FIN_COLS = {
    "资产负债率(%)": "debt_ratio", "毛利率(%)": "gross_margin", "净利率(%)": "net_margin",
    "ROE(%)": "roe", "总资产周转率(次)": "asset_turnover", "权益乘数": "equity_multiplier",
    "营业收入(亿元)": "revenue", "归母净利润(亿元)": "np", "ROA(%)": "roa",
}
FIN_KEYS = list(FIN_COLS.values())

VAL_COLS = {"年末收盘价": "close", "总股本(亿股)": "shares", "总市值(亿元)": "mktcap", "PE": "pe", "PB": "pb"}
VAL_KEYS = list(VAL_COLS.values())


def load_rows(path):
    wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
    ws = wb[wb.sheetnames[0]]
    rows = list(ws.iter_rows(values_only=True))
    wb.close()
    return rows


def num(v):
    if v is None or v == "":
        return None
    try:
        f = float(v)
        return None if f != f else round(f, 4)   # NaN 检查
    except (TypeError, ValueError):
        return None


def read_fin(sub):
    """财务指标.xlsx → {field: [11年值]}"""
    try:
        rows = load_rows(os.path.join(sub, "财务指标.xlsx"))
    except Exception:
        return None
    if not rows:
        return None
    header = [str(c).strip() for c in rows[0]]
    year_map = {}
    for r in rows[1:]:
        if r[0] is None:
            continue
        y = str(int(r[0]))
        year_map[y] = r
    out = {k: [None] * NY for k in FIN_KEYS}
    for i, y in enumerate(YEARS):
        r = year_map.get(str(y))
        if not r:
            continue
        for j, h in enumerate(header):
            if h in FIN_COLS and j < len(r):
                out[FIN_COLS[h]][i] = num(r[j])
    return out


def read_val(sub):
    """估值数据.xlsx → {field: [11年值]}"""
    try:
        rows = load_rows(os.path.join(sub, "估值数据.xlsx"))
    except Exception:
        return None
    if not rows:
        return None
    header = [str(c).strip() for c in rows[0]]
    year_map = {}
    for r in rows[1:]:
        if r[0] is None:
            continue
        year_map[str(int(r[0]))] = r
    out = {k: [None] * NY for k in VAL_KEYS}
    for i, y in enumerate(YEARS):
        r = year_map.get(str(y))
        if not r:
            continue
        for j, h in enumerate(header):
            if h in VAL_COLS and j < len(r):
                out[VAL_COLS[h]][i] = num(r[j])
    return out


def read_depr(sub):
    """资产减值折旧.xlsx（行=科目，列=年份）→ {科目: [11年值]}"""
    try:
        rows = load_rows(os.path.join(sub, "资产减值折旧.xlsx"))
    except Exception:
        return {}
    if not rows:
        return {}
    header = [str(c).strip() for c in rows[0]]  # 科目, 2015, ..., 2025
    idx = {}
    for j, h in enumerate(header[1:], start=1):
        try:
            idx[int(h)] = j
        except ValueError:
            pass
    out = {}
    for r in rows[1:]:
        name = r[0]
        if name is None:
            continue
        name = str(name).strip()
        if not name:
            continue
        arr = [None] * NY
        for i, y in enumerate(YEARS):
            j = idx.get(y)
            if j is not None and j < len(r):
                arr[i] = num(r[j])
        out[name] = arr
    return out


def read_statement(sub, fname):
    """三大报表（每年一个 sheet，科目|金额元|金额亿元）→ {科目: [11年值]}"""
    path = os.path.join(sub, fname)
    if not os.path.exists(path):
        return {}
    wb = openpyxl.load_workbook(path, data_only=True, read_only=True)
    by_year = {}
    for sn in wb.sheetnames:
        y = sn[:4]
        ws = wb[sn]
        m = {}
        for r in ws.iter_rows(values_only=True):
            if r and r[0] is not None and str(r[0]) != "科目":
                # 取金额(亿元)列（第3列）
                m[str(r[0]).strip()] = num(r[2] if len(r) > 2 else None)
        by_year[y] = m
    wb.close()
    subjects = set()
    for m in by_year.values():
        subjects |= set(m.keys())
    out = {}
    for s in subjects:
        arr = [None] * NY
        for i, y in enumerate(YEARS):
            arr[i] = by_year.get(str(y), {}).get(s)
        out[s] = arr
    return out


def mean_valid(arr):
    vals = [v for v in arr if v is not None]
    return round(sum(vals) / len(vals), 4) if vals else None


# 指标合理范围（用于剔除极端值，避免个别 ST/亏损股污染板块均值）
FIN_RANGE = {
    "debt_ratio": (0, 150), "gross_margin": (-60, 100), "net_margin": (-150, 100),
    "roe": (-200, 200), "asset_turnover": (0, 3), "equity_multiplier": (0, 30),
    "revenue": (0, 20000), "np": (-5000, 5000), "roa": (-100, 100),
}


def robust_mean(arr, key):
    lo, hi = FIN_RANGE.get(key, (None, None))
    vals = [v for v in arr if v is not None]
    if lo is not None:
        vals = [v for v in vals if lo <= v <= hi]
    return round(sum(vals) / len(vals), 4) if vals else None


def median_valid(arr):
    vals = sorted(v for v in arr if v is not None)
    if not vals:
        return None
    n = len(vals)
    return round((vals[n // 2] if n % 2 else (vals[n // 2 - 1] + vals[n // 2]) / 2), 4)


def main():
    # 1. 成分股清单
    companies = []
    with open(os.path.join(BASE, "地产板块成分股清单.csv"), encoding="utf-8-sig") as f:
        for row in csv.reader(f):
            if row[0] == "代码":
                continue
            companies.append({"code": row[0], "name": row[1], "industry": row[2]})

    fin, val, depr = {}, {}, {}
    bs, is_, cf = {}, {}, {}
    failed = []

    for c in companies:
        code, name = c["code"], c["name"]
        sub = os.path.join(BASE, f"{code}_{name}")
        if not os.path.isdir(sub):
            failed.append(code)
            continue
        f = read_fin(sub)
        if f is None:
            failed.append(code)
            continue
        fin[code] = f
        v = read_val(sub)
        val[code] = v if v else {k: [None] * NY for k in VAL_KEYS}
        depr[code] = read_depr(sub)
        bs[code] = read_statement(sub, "资产负债表.xlsx")
        is_[code] = read_statement(sub, "利润表.xlsx")
        cf[code] = read_statement(sub, "现金流量表.xlsx")

    # 2. 过滤失败公司，按 2025 市值降序排序
    companies = [c for c in companies if c["code"] in fin]
    def mkt2025(code):
        return val.get(code, {}).get("mktcap", [None] * NY)[NY - 1] or 0
    companies.sort(key=lambda c: mkt2025(c["code"]), reverse=True)
    order = [c["code"] for c in companies]
    print(f"有效公司: {len(order)} 家，失败: {len(failed)} 家 -> {failed}")

    # 3. 板块级：财务指标求和 + 同比
    sector = {"mktcap": [], "profit_cnt": [], "avg_pe": [], "avg_pb": []}
    for i in range(NY):
        # 总市值合计（仅估值齐全的公司）
        mc = [val[c]["mktcap"][i] for c in order if val.get(c) and val[c]["mktcap"][i] is not None]
        sector["mktcap"].append(round(sum(mc), 2) if mc else None)
        # 盈利公司数 + 平均PE(剔负值及>200) + 平均PB(剔>10)
        pes, pbs, pc = [], [], 0
        for c in order:
            v = val.get(c)
            if not v:
                continue
            pe, pb = v["pe"][i], v["pb"][i]
            if pe is not None and pe > 0:
                pc += 1
                if pe <= 200:
                    pes.append(pe)
            if pb is not None and 0 < pb <= 10:
                pbs.append(pb)
        sector["profit_cnt"].append(pc)
        sector["avg_pe"].append(round(sum(pes) / len(pes), 2) if pes else None)
        sector["avg_pb"].append(round(sum(pbs) / len(pbs), 2) if pbs else None)

    # 财务指标求和 + 同比
    for key, lab in [("revenue", "sum_revenue"), ("np", "sum_np")]:
        arr = []
        for i in range(NY):
            vals = [fin[c][key][i] for c in order if fin[c][key][i] is not None]
            arr.append(round(sum(vals), 2) if vals else None)
        sector[lab] = arr
    for src, dst in [("sum_revenue", "rev_yoy"), ("sum_np", "np_yoy")]:
        arr = [None]
        for i in range(1, NY):
            a, b = sector[src][i - 1], sector[src][i]
            arr.append(round((b - a) / a * 100, 2) if (a and b) else None)
        sector[dst] = arr

    # 4. 对标基准：板块均值/中位数 + Top10/Top5
    def series_mean(codes, key):
        return [mean_valid([fin[c][key][i] for c in codes if fin[c][key][i] is not None]) for i in range(NY)]

    benchmark = {"all": {}, "top10": {}, "top5": {}}
    for key in FIN_KEYS:
        benchmark["all"][key] = {
            "mean": [robust_mean([fin[c][key][i] for c in order if fin[c][key][i] is not None], key) for i in range(NY)],
            "median": [median_valid([fin[c][key][i] for c in order if fin[c][key][i] is not None]) for i in range(NY)],
        }
    top10 = order[:10]
    top5 = order[:5]
    for key in FIN_KEYS:
        benchmark["top10"][key] = [robust_mean([fin[c][key][i] for c in top10 if fin[c][key][i] is not None], key) for i in range(NY)]
        benchmark["top5"][key] = [robust_mean([fin[c][key][i] for c in top5 if fin[c][key][i] is not None], key) for i in range(NY)]
    # 估值维度对标（mktcap 均值用全板块）
    benchmark["all"]["mktcap"] = {"mean": [mean_valid([val[c]["mktcap"][i] for c in order if val[c]["mktcap"][i] is not None]) for i in range(NY)]}

    # 5. 三大报表科目并集（用于财报页），并做科目板块均值（供资产/负债/费用/权益页的均值线）
    BS_SUBJECTS = sorted(set().union(*[set(bs[c].keys()) for c in order])) if order else []
    IS_SUBJECTS = sorted(set().union(*[set(is_[c].keys()) for c in order])) if order else []
    CF_SUBJECTS = sorted(set().union(*[set(cf[c].keys()) for c in order])) if order else []
    DEPR_SUBJECTS = sorted(set().union(*[set(depr[c].keys()) for c in order])) if order else []

    def subject_mean(dict_map, subject, codes=None):
        codes = codes if codes is not None else order
        arr = []
        for i in range(NY):
            vals = [dict_map[c].get(subject, [None] * NY)[i] for c in codes
                    if c in dict_map and dict_map[c].get(subject, [None] * NY)[i] is not None]
            arr.append(round(sum(vals) / len(vals), 4) if vals else None)
        return arr

    benchmark["bsMean"] = {s: subject_mean(bs, s) for s in BS_SUBJECTS}
    benchmark["isMean"] = {s: subject_mean(is_, s) for s in IS_SUBJECTS}
    benchmark["cfMean"] = {s: subject_mean(cf, s) for s in CF_SUBJECTS}
    benchmark["deprMean"] = {s: subject_mean(depr, s) for s in DEPR_SUBJECTS}
    # 三大报表科目的 Top10 / Top5 均值（供对比分析扩展）
    benchmark["bsTop10"] = {s: subject_mean(bs, s, top10) for s in BS_SUBJECTS}
    benchmark["bsTop5"] = {s: subject_mean(bs, s, top5) for s in BS_SUBJECTS}
    benchmark["isTop10"] = {s: subject_mean(is_, s, top10) for s in IS_SUBJECTS}
    benchmark["isTop5"] = {s: subject_mean(is_, s, top5) for s in IS_SUBJECTS}
    benchmark["cfTop10"] = {s: subject_mean(cf, s, top10) for s in CF_SUBJECTS}
    benchmark["cfTop5"] = {s: subject_mean(cf, s, top5) for s in CF_SUBJECTS}
    benchmark["deprTop10"] = {s: subject_mean(depr, s, top10) for s in DEPR_SUBJECTS}
    benchmark["deprTop5"] = {s: subject_mean(depr, s, top5) for s in DEPR_SUBJECTS}
    # 行业总资产同比均值（由全板块总资产均值求同比）
    ta_mean = benchmark["bsMean"].get("资产总计") or []
    benchmark["assetYoy"] = [None] + [
        round((ta_mean[i] - ta_mean[i - 1]) / ta_mean[i - 1] * 100, 2)
        if (ta_mean[i] is not None and ta_mean[i - 1]) else None
        for i in range(1, NY)
    ]

    # 6. 名称变更记录（用于公司列表按年份标注 ST / 更名）
    name_changes = []
    ncf = os.path.join(BASE, "地产板块名称变更记录.xlsx")
    if os.path.exists(ncf):
        wb = openpyxl.load_workbook(ncf, data_only=True, read_only=True)
        ws = wb[wb.sheetnames[0]]
        for r in list(ws.iter_rows(values_only=True))[1:]:
            if r[0] is not None and r[2] is not None:
                name_changes.append({
                    "code": str(r[0]).strip().zfill(6),
                    "year": int(r[2]),
                    "type": str(r[4]).strip() if r[4] is not None else "",
                    "desc": str(r[3]).strip() if r[3] is not None else "",
                })
        wb.close()

    data = {
        "meta": {"years": YEARS, "count": len(companies), "updated": "2026-08-16",
                 "bsSubjects": BS_SUBJECTS, "isSubjects": IS_SUBJECTS, "cfSubjects": CF_SUBJECTS},
        "companies": companies,
        "fin": fin, "val": val, "depr": depr,
        "bs": bs, "is": is_, "cf": cf,
        "sector": sector, "benchmark": benchmark,
        "top10": top10, "top5": top5,
        "nameChanges": name_changes,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("window.RE_DATA = ")
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    sz = os.path.getsize(OUT)
    print(f"OK: {len(order)}/{len(companies)} 家成功，失败 {len(failed)}：{failed[:10]}")
    print(f"data.js 大小: {sz/1024/1024:.2f} MB")
    print("资产负债科目数:", len(BS_SUBJECTS), "利润科目数:", len(IS_SUBJECTS), "现金流科目数:", len(CF_SUBJECTS))


if __name__ == "__main__":
    main()
