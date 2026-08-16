/* 地产板块行业分析平台 · 公共逻辑 */
(function () {
  const D = window.RE_DATA;
  const YEARS = D.meta.years;
  const NY = YEARS.length;

  /* ---------- 数据访问 ---------- */
  const fin = (code, k) => (D.fin[code] && D.fin[code][k]) || [];
  const val = (code, k) => (D.val[code] && D.val[code][k]) || [];
  const bs = (code, s) => (D.bs[code] && D.bs[code][s]) || [];
  const is_ = (code, s) => (D.is[code] && D.is[code][s]) || [];
  const cf = (code, s) => (D.cf[code] && D.cf[code][s]) || [];
  const depr = (code, s) => (D.depr[code] && D.depr[code][s]) || [];
  const coName = (code) => { const c = D.companies.find(x => x.code === code); return c ? c.name : code; };

  /* ---------- 全局状态（localStorage 跨页共享） ---------- */
  const state = {
    code: localStorage.getItem('re.code') || '000002',
    bm: localStorage.getItem('re.bm') || 'all',
    bmCode: localStorage.getItem('re.bmCode') || '600048',
  };
  function saveState() {
    localStorage.setItem('re.code', state.code);
    localStorage.setItem('re.bm', state.bm);
    localStorage.setItem('re.bmCode', state.bmCode);
  }

  /* ---------- 对标基准取值 ---------- */
  const BM_KEYS = ['debt_ratio','gross_margin','net_margin','roe','asset_turnover','equity_multiplier','revenue','np','roa'];
  function benchSeries(key) {
    if (state.bm === 'top10') return D.benchmark.top10[key] || [];
    if (state.bm === 'top5') return D.benchmark.top5[key] || [];
    if (state.bm === 'company') return fin(state.bmCode, key);
    return (D.benchmark.all[key] && D.benchmark.all[key].mean) || [];
  }
  /* 科目类数据（资产负债/利润/现金流/折旧摊销）对标基准取值 */
  const SUBJECT_SRC = { bs: 'bs', is: 'is', cf: 'cf', depr: 'depr' };
  function getSubject(map, code, subject) {
    const src = { bs: D.bs, is: D.is, cf: D.cf, depr: D.depr }[map];
    return (src && src[code] && src[code][subject]) || [];
  }
  function subjectBench(map, subject) {
    if (state.bm === 'top10') return (D.benchmark[map + 'Top10'] && D.benchmark[map + 'Top10'][subject]) || [];
    if (state.bm === 'top5') return (D.benchmark[map + 'Top5'] && D.benchmark[map + 'Top5'][subject]) || [];
    if (state.bm === 'company') return getSubject(map, state.bmCode, subject);
    return (D.benchmark[map + 'Mean'] && D.benchmark[map + 'Mean'][subject]) || [];
  }
  function benchLabel() {
    if (state.bm === 'top10') return '市值Top10均值';
    if (state.bm === 'top5') return '市值Top5均值';
    if (state.bm === 'company') return coName(state.bmCode);
    return '板块均值';
  }

  /* ---------- ECharts 公共 ---------- */
  const charts = {};
  function el(id) { if (!charts[id]) charts[id] = echarts.init(document.getElementById(id)); return charts[id]; }
  function resetCharts() {
    Object.values(charts).forEach(function (c) { try { c.dispose(); } catch (e) {} });
    for (var k in charts) delete charts[k];
  }
  const C = {
    navy: '#123A5C', gold: '#B8902F', blue: '#6B8BA4', sage: '#7A8B6F', stone: '#9AA3AB', sand: '#D9C79A',
    up: '#A63D2F', down: '#3E7C59', ink: '#1F2A33', soft: '#5B6B7A', faint: '#65737F',
    line: '#DDD5C7', grid: '#EDE7DC',
  };
  const FONT = '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';
  const SERIF = '"Noto Serif SC","Songti SC",Georgia,serif';

  function axisBase(xData, extra) {
    const o = Object.assign({
      grid: { left: 8, right: 16, top: 36, bottom: 8, containLabel: true },
      textStyle: { color: C.soft, fontSize: 11, fontFamily: FONT },
      tooltip: {
        trigger: 'axis', backgroundColor: '#fff', borderColor: C.line, borderWidth: 1,
        textStyle: { color: C.ink, fontSize: 12, fontFamily: FONT },
        extraCssText: 'box-shadow:0 4px 14px rgba(18,42,66,.10);border-radius:6px',
      },
      xAxis: {
        type: 'category', data: xData, boundaryGap: true,
        axisLine: { lineStyle: { color: C.line } }, axisTick: { show: false },
        axisLabel: { color: C.soft, fontSize: 11 },
      },
      yAxis: {
        type: 'value', splitLine: { lineStyle: { color: C.grid } },
        axisLabel: { color: C.soft, fontSize: 11 },
      },
    }, extra || {});
    return o;
  }

  /* 万科/当前公司 深蓝粗线 + 对标基准 金色虚线 */
  function trendCompare(id, key, opt) {
    opt = opt || {};
    const x = YEARS;
    const co = fin(state.code, key);
    const bm = benchSeries(key);
    const name = opt.name || key;
    const unit = opt.unit || '';
    el(id).setOption(axisBase(x, {
      legend: { data: [coName(state.code), benchLabel()], top: 4, right: 0, itemWidth: 14, itemHeight: 8 },
      tooltip: { trigger: 'axis', valueFormatter: v => v == null ? '—' : v + unit, backgroundColor: '#fff', borderColor: C.line, textStyle: { color: C.ink, fontSize: 12 } },
      yAxis: { type: 'value', splitLine: { lineStyle: { color: C.grid } }, axisLabel: { color: C.soft, fontSize: 11, formatter: '{value}' + unit } },
      series: [
        { name: coName(state.code), type: 'line', data: co, symbol: 'circle', symbolSize: 5, lineStyle: { color: C.navy, width: 2.5 }, itemStyle: { color: C.navy } },
        { name: benchLabel(), type: 'line', data: bm, symbol: 'none', lineStyle: { color: C.gold, width: 1.5, type: 'dashed' }, itemStyle: { color: C.gold } },
      ],
    }));
    return { co, bm };
  }

  /* 柱状图（正负着色） */
  function barChart(id, data, opt) {
    opt = opt || {};
    const x = opt.x || YEARS;
    el(id).setOption(axisBase(x, {
      tooltip: { trigger: 'axis', valueFormatter: v => v == null ? '—' : v + (opt.unit || ''), backgroundColor: '#fff', borderColor: C.line, textStyle: { color: C.ink, fontSize: 12 } },
      yAxis: { type: 'value', splitLine: { lineStyle: { color: C.grid } }, axisLabel: { color: C.soft, fontSize: 11, formatter: '{value}' + (opt.unit || '') } },
      series: [{ type: 'bar', data: data, barWidth: '46%',
        itemStyle: { color: p => (opt.signed && p.value < 0 ? C.down : C.navy), borderRadius: [3, 3, 0, 0] },
        label: opt.label ? { show: true, position: 'top', color: C.ink, fontSize: 10 } : undefined }],
    }));
  }

  /* 双轴：柱（规模）+ 线（增速） */
  function barLine(id, barData, lineData, opt) {
    opt = opt || {};
    el(id).setOption(axisBase(YEARS, {
      legend: { data: [opt.barName || '规模', opt.lineName || '增速'], top: 4, right: 0, itemWidth: 14, itemHeight: 8 },
      yAxis: [
        { type: 'value', splitLine: { lineStyle: { color: C.grid } }, axisLabel: { color: C.soft, fontSize: 11, formatter: '{value}' + (opt.barUnit || '') } },
        { type: 'value', splitLine: { show: false }, axisLabel: { color: C.soft, fontSize: 11, formatter: '{value}%' } },
      ],
      series: [
        { name: opt.barName || '规模', type: 'bar', data: barData, barWidth: '42%', itemStyle: { color: C.navy, borderRadius: [3, 3, 0, 0] } },
        { name: opt.lineName || '增速', type: 'line', yAxisIndex: 1, data: lineData, symbol: 'circle', symbolSize: 5, lineStyle: { color: C.gold, width: 2 }, itemStyle: { color: C.gold } },
      ],
    }));
  }

  /* 100% 堆叠柱 */
  function percentStack(id, seriesArr, opt) {
    opt = opt || {};
    el(id).setOption(axisBase(YEARS, {
      legend: { data: seriesArr.map(s => s.name), top: 4, right: 0, itemWidth: 14, itemHeight: 8, type: 'scroll' },
      tooltip: { trigger: 'axis', valueFormatter: v => v == null ? '—' : v + '%', backgroundColor: '#fff', borderColor: C.line, textStyle: { color: C.ink, fontSize: 12 } },
      yAxis: { type: 'value', max: 100, splitLine: { lineStyle: { color: C.grid } }, axisLabel: { color: C.soft, fontSize: 11, formatter: '{value}%' } },
      series: seriesArr.map(s => ({ name: s.name, type: 'bar', stack: 'p', data: s.data, barWidth: '52%', itemStyle: { color: s.color } })),
    }));
  }

  /* 饼图 */
  function pie(id, data, opt) {
    opt = opt || {};
    el(id).setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {c}' + (opt.unit || '') + ' ({d}%)', backgroundColor: '#fff', borderColor: C.line, textStyle: { color: C.ink, fontSize: 12 } },
      legend: { bottom: 0, itemWidth: 12, itemHeight: 8, textStyle: { color: C.soft, fontSize: 11 } },
      series: [{ type: 'pie', radius: ['40%', '66%'], center: ['50%', '42%'],
        itemStyle: { borderColor: '#fff', borderWidth: 2 },
        label: { color: C.ink, fontSize: 11, formatter: '{b}\n{d}%' },
        data: data, color: opt.colors || [C.navy, C.gold, C.blue, C.sage, C.stone, C.sand] }],
    });
  }

  /* ---------- 同比计算 ---------- */
  function yoy(arr) {
    const out = [null];
    for (let i = 1; i < arr.length; i++) {
      const a = arr[i - 1], b = arr[i];
      out.push((a != null && b != null && a !== 0) ? +((b - a) / Math.abs(a) * 100).toFixed(2) : null);
    }
    return out;
  }

  /* ---------- 导航渲染 ---------- */
  const NAV = [
    { key: 'cover', label: '封面', href: 'index.html' },
    { key: 'overview', label: '总览', href: 'overview.html' },
    { key: 'companies', label: '公司列表', href: 'companies.html' },
    { key: 'benchmark', label: '板块对标', href: 'benchmark.html' },
    { key: 'dupont', label: '杜邦分析', href: 'dupont.html' },
    { key: 'dim', label: '四维能力', href: 'profitability.html', children: [
      { label: '盈利能力', href: 'profitability.html' }, { label: '偿债能力', href: 'solvency.html' },
      { label: '发展能力', href: 'growth.html' }, { label: '营运能力', href: 'operation.html' }] },
    { key: 'bal', label: '资产与负债', href: 'asset.html', children: [
      { label: '资产', href: 'asset.html' }, { label: '负债', href: 'liability.html' },
      { label: '费用', href: 'expense.html' }, { label: '权益', href: 'equity.html' }] },
    { key: 'stmt', label: '财报数据', href: 'statement-balance.html', children: [
      { label: '资产负债表', href: 'statement-balance.html' }, { label: '利润表', href: 'statement-income.html' },
      { label: '现金流量表', href: 'statement-cashflow.html' }] },
  ];
  function renderNav(active) {
    const box = document.getElementById('topnav');
    if (!box) return;
    const cur = window.location.pathname.split('/').pop();
    box.innerHTML = '<div class="topbar"><div class="topbar-inner">'
      + '<a class="brand" href="index.html">地产板块<span class="dot">·</span>行业分析</a>'
      + '<nav class="mainnav">'
      + NAV.map(n => {
        const hasKids = n.children && n.children.length;
        const isActive = hasKids ? n.children.some(c => c.href === cur) : n.href === cur;
        return (hasKids
          ? '<div class="nav-item' + (isActive ? ' active' : '') + '">' + n.label + '<span class="caret">▾</span>'
            + '<div class="dropdown">' + n.children.map(c => '<a class="' + (c.href === cur ? 'cur' : '') + '" href="' + c.href + '">' + c.label + '</a>').join('') + '</div></div>'
          : '<a class="nav-item' + (isActive ? ' active' : '') + '" href="' + n.href + '">' + n.label + '</a>');
      }).join('')
      + '</nav>'
      + '<a class="nav-back" href="https://cxknojb.github.io/tan-lile-portfolio/" title="返回个人作品集">返回作品集 <span>↗</span></a>'
      + '</div></div>';
  }

  /* ---------- 工具栏（公司筛选 + 对标基准） ---------- */
  function renderToolbar(showBm) {
    const box = document.getElementById('toolbar');
    if (!box) return;
    const coOpts = D.companies.map(c => `<option value="${c.code}">${c.name}</option>`).join('');
    let bmHtml = '';
    if (showBm) {
      const bmSel = [
        ['all', '板块均值'], ['top10', '市值Top10均值'], ['top5', '市值Top5均值'], ['company', '指定公司'],
      ].map(([v, l]) => `<option value="${v}" ${state.bm === v ? 'selected' : ''}>${l}</option>`).join('');
      const bmCo = D.companies.map(c => `<option value="${c.code}" ${state.bmCode === c.code ? 'selected' : ''}>${c.name}</option>`).join('');
      bmHtml = `<div class="tgroup"><span class="tlabel">对标基准</span>
        <select class="tsel" id="bmSel">${bmSel}</select>
        <select class="tsel" id="bmCoSel" style="${state.bm === 'company' ? '' : 'display:none'}">${bmCo}</select></div>`;
    }
    box.innerHTML = '<div class="toolbar"><div class="toolbar-inner">'
      + '<div class="tgroup"><span class="tlabel">当前公司</span><select class="tsel" id="coSel">' + coOpts + '</select></div>'
      + bmHtml
      + '<span class="tinfo">数据范围 2015–2025 · 默认万科A</span>'
      + '</div></div>';

    const coSel = document.getElementById('coSel');
    coSel.value = state.code;
    coSel.addEventListener('change', () => { state.code = coSel.value; saveState(); resetCharts(); onStateChange(); });
    if (showBm) {
      document.getElementById('bmSel').addEventListener('change', (e) => {
        state.bm = e.target.value; saveState();
        document.getElementById('bmCoSel').style.display = state.bm === 'company' ? '' : 'none';
        resetCharts(); onStateChange();
      });
      document.getElementById('bmCoSel').addEventListener('change', (e) => { state.bmCode = e.target.value; saveState(); resetCharts(); onStateChange(); });
    }
  }

  /* 页面状态变化回调（由各页面覆写） */
  let onStateChange = () => {};

  /* ---------- 初始化 ---------- */
  function init() {
    if (typeof echarts === 'undefined') {
      document.querySelectorAll('.chartbox').forEach(b => b.innerHTML = '<div class="empty">图表库加载失败，请联网后刷新（需加载 ECharts）。</div>');
      return;
    }
    renderNav();
    renderToolbar(window.PAGE && PAGE.showBm);
    if (window.PAGE && PAGE.init) { onStateChange = PAGE.init; PAGE.init(); }
    window.addEventListener('resize', () => Object.values(charts).forEach(c => c.resize()));
  }
  document.addEventListener('DOMContentLoaded', init);

  /* ---------- 导出 ---------- */
  window.RE = {
    D, YEARS, NY, state, saveState,
    fin, val, bs, is: is_, cf, depr, coName,
    benchSeries, benchLabel, yoy, subjectBench, getSubject,
    charts, el, C, FONT, SERIF, axisBase,
    trendCompare, barChart, barLine, percentStack, pie,
    renderNav, renderToolbar, set onState(fn) { onStateChange = fn; },
  };
})();
