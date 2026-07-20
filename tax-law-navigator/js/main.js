(() => {
  "use strict";

  const taxEntries = [
    { no: "01", name: "增值税", group: "流转与交易", note: "应税交易、销项税额、进项抵扣与简易计税。", status: "重点展开", focus: true, anchor: "focus" },
    { no: "02", name: "消费税", group: "流转与交易", note: "特定消费品、纳税环节与从价/从量/复合计税。", status: "重点展开", focus: true, anchor: "focus" },
    { no: "03", name: "企业所得税", group: "所得", note: "会计利润、税会差异、纳税调整与年度汇算。", status: "重点展开", focus: true, anchor: "focus" },
    { no: "04", name: "个人所得税", group: "所得", note: "所得分类、预扣预缴、扣除与综合所得汇算。", status: "重点展开", focus: true, anchor: "focus" },
    { no: "05", name: "城建税及附加", group: "流转与交易", note: "以实际缴纳的增值税、消费税税额为主要计税基础。", status: "简明卡片", anchor: "small-taxes" },
    { no: "06", name: "关税与进口环节税", group: "流转与交易", note: "完税价格、关税税率与进口增值税/消费税链条。", status: "简明卡片", anchor: "small-taxes" },
    { no: "07", name: "土地增值税", group: "财产与行为", note: "转让收入减除扣除项目后，按增值率分档计税。", status: "简明卡片", anchor: "small-taxes" },
    { no: "08", name: "房产税", group: "财产与行为", note: "经营性房产按余值或租金收入计税。", status: "简明卡片", anchor: "small-taxes" },
    { no: "09", name: "契税", group: "财产与行为", note: "土地、房屋权属转移时由承受方缴纳。", status: "简明卡片", anchor: "small-taxes" },
    { no: "10", name: "印花税", group: "财产与行为", note: "对列明的应税凭证和证券交易征税。", status: "简明卡片", anchor: "small-taxes" },
    { no: "11", name: "资源税", group: "资源与环境", note: "开采应税资源，按销售额或销售数量计税。", status: "简明卡片", anchor: "small-taxes" },
    { no: "12", name: "环境保护税", group: "资源与环境", note: "直接排放法定应税污染物，按污染当量等计税。", status: "简明卡片", anchor: "small-taxes" },
    { no: "13", name: "车船税与车辆购置税", group: "财产与行为", note: "分别关注车船持有管理与应税车辆购置自用。", status: "简明卡片", anchor: "small-taxes" },
    { no: "14", name: "税收征管与综合应用", group: "申报与管理", note: "连接合同、凭证、发票、账簿、申报、缴税和资料留存。", status: "基础框架", anchor: "calendar" }
  ];

  const smallTaxes = [
    { no: "05", name: "城市维护建设税及附加", intro: "随增值税、消费税形成附加税费链条，通常与主税同步申报。", base: "实际缴纳的增值税、消费税税额", method: "城建税 7% / 5% / 1%；教育费附加 3%；地方教育附加通常 2%", deadline: "原则上与增值税、消费税同时申报缴纳", path: "增值税及附加税费申报表；优惠略" },
    { no: "06", name: "关税与进口环节税", intro: "进口货物围绕完税价格、商品归类、原产地和税率形成计税链条。", base: "关税完税价格；进口环节增值税组成计税价格", method: "关税 = 完税价格 × 关税税率；进口增值税按组成计税价格计算", deadline: "按海关缴款书载明期限办理，通常自填发之日起 15 日内缴纳", path: "国际贸易“单一窗口”/海关渠道；优惠略" },
    { no: "07", name: "土地增值税", intro: "对有偿转让国有土地使用权及地上建筑物并取得收入的增值额征税。", base: "转让收入减除法定扣除项目后的增值额", method: "按增值率适用 30%—60% 四级超率累进税率", deadline: "存量房等通常在合同签订后 7 日内申报；房地产项目预征、清算按项目和当地规定", path: "财产和行为税合并申报；优惠略" },
    { no: "08", name: "房产税", intro: "经营性房产通常区分从价计征与从租计征。", base: "房产余值或不含增值税租金收入", method: "从价税率 1.2%；从租税率 12%（具体减除比例由地方规定）", deadline: "按年计算、分期缴纳，月/季/半年等频率及截止日由当地确定", path: "财产和行为税合并申报；优惠略" },
    { no: "09", name: "契税", intro: "土地、房屋权属转移时，由承受权属的单位或个人缴纳。", base: "成交价格、市场价格或依法核定的计税价格", method: "法定税率幅度 3%—5%，具体适用税率由省级确定", deadline: "依法办理土地、房屋权属登记手续前申报缴纳", path: "电子税务局/办税服务厅/不动产联办；优惠略" },
    { no: "10", name: "印花税", intro: "对法定列明的应税合同、产权转移书据、营业账簿和证券交易征税。", base: "凭证所列金额或证券交易成交金额", method: "计税依据 × 对应税目税率；先按合同实质匹配税目", deadline: "按季/按年：期满后 15 日内；按次：义务发生后 15 日内", path: "财产和行为税合并申报；优惠略" },
    { no: "11", name: "资源税", intro: "在中国领域和管辖海域开发应税资源的单位和个人为纳税人。", base: "应税资源产品销售额或销售数量", method: "从价：销售额 × 税率；从量：销售数量 × 单位税额", deadline: "按月/按季：期满后 15 日内；按次：义务发生后 15 日内", path: "财产和行为税合并申报；地方税率与优惠略" },
    { no: "12", name: "环境保护税", intro: "对直接向环境排放法定应税大气、水、固体废物或噪声的生产经营者征税。", base: "污染当量数、固体废物排放量或超标分贝数", method: "计税数量 × 适用税额", deadline: "按季：季度终了后 15 日内；按次：义务发生后 15 日内", path: "财产和行为税合并申报；减免情形略" },
    { no: "13A", name: "车船税", intro: "关注依法应登记的车辆、船舶持有或管理环节，税额标准具有地方性。", base: "辆、整备质量吨位、净吨位或艇身长度", method: "按年适用税额标准计算", deadline: "按年申报缴纳，具体期限由省级规定；常由交强险机构代收代缴", path: "财产和行为税合并申报/保险机构代收；优惠略" },
    { no: "13B", name: "车辆购置税", intro: "在境内购置并自用应税车辆的单位和个人一次性缴纳。", base: "不含增值税的计税价格", method: "应纳税额 = 计税价格 × 10%", deadline: "自纳税义务发生之日起 60 日内申报，通常在车辆登记前完成", path: "电子税务局车辆购置税申报/办税服务厅；优惠略" }
  ];

  const calendarItems = [
    { tag: "monthly", label: "月度", title: "增值税、消费税", time: "所属期结束后 15 日内", note: "以月为纳税期时适用；城建税及附加通常同步申报。" },
    { tag: "monthly", label: "月度", title: "个人所得税扣缴", time: "次月 15 日内", note: "扣缴义务人缴入预扣、代扣税款并报送扣缴申报表。" },
    { tag: "quarterly", label: "季度", title: "企业所得税预缴", time: "季度终了后 15 日内", note: "具体按月或按季预缴由税务机关核定，居民企业实践中常见按季。" },
    { tag: "quarterly", label: "季度", title: "资源税、环境保护税", time: "季度终了后 15 日内", note: "资源税也可按月；不能按固定期限计算的，可按次申报。" },
    { tag: "annual", label: "年度", title: "企业所得税汇算清缴", time: "年度终了后 5 个月内", note: "通常为次年 1 月 1 日至 5 月 31 日，结清应补应退税款。" },
    { tag: "annual", label: "年度", title: "个人综合所得汇算", time: "次年 3 月 1 日至 6 月 30 日", note: "符合办理条件的居民个人，通过个人所得税 APP 等渠道办理。" },
    { tag: "event", label: "按次/事项", title: "印花税按次申报", time: "纳税义务发生后 15 日内", note: "若当地核定按季或按年计征，则按对应期满后 15 日内申报。" },
    { tag: "event", label: "登记前", title: "契税", time: "权属登记手续前", note: "先申报缴纳并取得完税、减免信息，再办理土地房屋权属登记。" },
    { tag: "event", label: "60 日", title: "车辆购置税", time: "义务发生之日起 60 日内", note: "实行一车一申报，通常在公安机关办理车辆登记前完成。" }
  ];

  const header = document.querySelector("#site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector("#primary-nav");
  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll("main section[id]")];
  const toast = document.querySelector("#toast");
  let toastTimer;

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatMoney(value) {
    return new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value) || 0);
  }

  function showToast(message) {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function renderTaxMap() {
    const container = document.querySelector("#tax-map");
    if (!container) return;
    container.innerHTML = taxEntries.map((item) => `
      <a class="tax-entry${item.focus ? " is-focus" : ""}" href="#${escapeHtml(item.anchor)}" data-reveal>
        <div class="tax-entry-head"><span>${escapeHtml(item.no)}</span><small>${escapeHtml(item.group)}</small></div>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.note)}</p>
        <b>${escapeHtml(item.status)} →</b>
      </a>
    `).join("");
  }

  function renderSmallTaxes() {
    const container = document.querySelector("#small-tax-grid");
    if (!container) return;
    container.innerHTML = smallTaxes.map((item) => `
      <details class="small-tax-card" data-reveal>
        <summary><span>${escapeHtml(item.no)}</span><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.intro)}</p></div><b>+</b></summary>
        <div class="small-tax-body">
          <div class="small-tax-facts">
            <div><small>计税依据</small><strong>${escapeHtml(item.base)}</strong></div>
            <div><small>基础计算</small><strong>${escapeHtml(item.method)}</strong></div>
            <div><small>申报时间</small><strong>${escapeHtml(item.deadline)}</strong></div>
            <div><small>申报方式</small><strong>${escapeHtml(item.path)}</strong></div>
          </div>
          <p>提示：具体税率、税额、纳税地点和地方申报频率，上线前应按纳税义务发生地复核。</p>
        </div>
      </details>
    `).join("");
  }

  function renderCalendar() {
    const container = document.querySelector("#calendar-grid");
    if (!container) return;
    container.innerHTML = calendarItems.map((item, index) => `
      <article class="calendar-card" data-calendar-tag="${escapeHtml(item.tag)}" data-reveal>
        <div class="calendar-card-head"><span>${String(index + 1).padStart(2, "0")}</span><small>${escapeHtml(item.label)}</small></div>
        <h3>${escapeHtml(item.title)}</h3>
        <strong>${escapeHtml(item.time)}</strong>
        <p>${escapeHtml(item.note)}</p>
      </article>
    `).join("");
  }

  renderTaxMap();
  renderSmallTaxes();
  renderCalendar();

  function updateHeader() { header?.classList.toggle("scrolled", window.scrollY > 24); }
  function closeNavigation() {
    navToggle?.setAttribute("aria-expanded", "false");
    const label = navToggle?.querySelector(".sr-only");
    if (label) label.textContent = "打开导航";
    primaryNav?.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }
  function toggleNavigation() {
    if (!navToggle || !primaryNav) return;
    const open = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(open));
    const label = navToggle.querySelector(".sr-only");
    if (label) label.textContent = open ? "关闭导航" : "打开导航";
    primaryNav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  navToggle?.addEventListener("click", toggleNavigation);
  navLinks.forEach((link) => link.addEventListener("click", closeNavigation));
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeNavigation(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeNavigation(); });

  const allRevealItems = [...document.querySelectorAll("[data-reveal]")];
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    document.querySelectorAll(".hero [data-reveal]").forEach((item) => item.classList.add("is-visible"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    allRevealItems.filter((item) => !item.closest(".hero")).forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-24% 0px -58% 0px", threshold: [0.01, 0.2, 0.5] });
    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    allRevealItems.forEach((item) => item.classList.add("is-visible"));
  }

  function activateTabs(buttons, panels, key, tabAttribute, panelAttribute) {
    buttons.forEach((button) => {
      const active = button.dataset[tabAttribute] === key;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.dataset[panelAttribute] === key;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
  }

  const taxTabButtons = [...document.querySelectorAll("[data-tax-tab]")];
  const taxPanels = [...document.querySelectorAll("[data-tax-panel]")];
  taxTabButtons.forEach((button) => button.addEventListener("click", () => activateTabs(taxTabButtons, taxPanels, button.dataset.taxTab, "taxTab", "taxPanel")));

  const calcTabButtons = [...document.querySelectorAll("[data-calc-tab]")];
  const calcPanels = [...document.querySelectorAll("[data-calc-panel]")];
  calcTabButtons.forEach((button) => button.addEventListener("click", () => activateTabs(calcTabButtons, calcPanels, button.dataset.calcTab, "calcTab", "calcPanel")));

  const calendarButtons = [...document.querySelectorAll("[data-calendar-filter]")];
  const calendarCards = [...document.querySelectorAll("[data-calendar-tag]")];
  calendarButtons.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.calendarFilter;
    calendarButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    calendarCards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.calendarTag !== filter; });
  }));

  document.querySelectorAll(".small-tax-card").forEach((card) => card.addEventListener("toggle", () => {
    if (!card.open) return;
    document.querySelectorAll(".small-tax-card[open]").forEach((other) => { if (other !== card) other.open = false; });
  }));

  function valueOf(form, name) { return Number(new FormData(form).get(name)) || 0; }

  function renderCalculation(output, { eyebrow, badge, label, value, steps, footnote }) {
    output.innerHTML = `<div class="result-heading"><span>${eyebrow}</span><em>${badge}</em></div>
      <p class="result-label">${label}</p><strong>${formatMoney(value)} <small>元</small></strong>
      <ol class="calculation-ledger">${steps.map((step, index) => `<li${index === steps.length - 1 ? ' class="ledger-total"' : ""}><span>${String(index + 1).padStart(2, "0")} ${step.title}</span><b>${step.formula}</b><em>${step.amount}</em></li>`).join("")}</ol>
      <p class="result-footnote">${footnote}</p>`;
  }

  const vatForm = document.querySelector("#calc-vat");
  function syncVatFields() {
    if (!vatForm) return;
    const isGeneral = new FormData(vatForm).get("vatMethod") === "general";
    [vatForm.querySelector("[data-vat-rate-row]"), vatForm.querySelector("[data-vat-input-row]")].forEach((row) => {
      if (!row) return;
      row.setAttribute("aria-disabled", String(!isGeneral));
      row.querySelectorAll("input, select").forEach((field) => { field.disabled = !isGeneral; });
    });
  }
  vatForm?.querySelector('[name="vatMethod"]')?.addEventListener("change", syncVatFields);
  syncVatFields();

  vatForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const amount = valueOf(form, "vatAmount");
    const method = new FormData(form).get("vatMethod");
    const output = document.querySelector("#vat-result");
    if (method === "general") {
      const rate = valueOf(form, "vatRate");
      const inputTax = valueOf(form, "vatInput");
      const sales = rate > 0 ? amount / (1 + rate) : amount;
      const outputTax = sales * rate;
      const payable = Math.max(0, outputTax - inputTax);
      renderCalculation(output, {
        eyebrow: "GENERAL METHOD", badge: `一般计税 ${rate * 100}%`, label: "本期应纳税额", value: payable,
        steps: [
          { title: "换算销售额", formula: `${formatMoney(amount)} ÷ (1 + ${rate * 100}%)`, amount: `${formatMoney(sales)} 元` },
          { title: "计算销项", formula: `${formatMoney(sales)} × ${rate * 100}%`, amount: `${formatMoney(outputTax)} 元` },
          { title: "抵扣进项", formula: "销项税额 − 允许抵扣进项", amount: `− ${formatMoney(inputTax)} 元` },
          { title: "得出税额", formula: `${formatMoney(outputTax)} − ${formatMoney(inputTax)}`, amount: `${formatMoney(payable)} 元` }
        ],
        footnote: outputTax < inputTax ? "本期销项小于进项，差额可能形成留抵；本演示不处理退税和结转条件。" : "进项能否抵扣取决于扣税凭证、用途、主体和申报时点，不能只凭票面税额判断。"
      });
    } else if (method === "exempt") {
      renderCalculation(output, {
        eyebrow: "THRESHOLD EXEMPTION", badge: "小规模 · 起征点内", label: "演示应纳税额", value: 0,
        steps: [
          { title: "确认身份", formula: "小规模纳税人", amount: "已选择" },
          { title: "确认纳税期限", formula: "按月 10 万 / 按季 30 万", amount: "需核对" },
          { title: "确认销售额", formula: "按适用口径归集销售额", amount: `${formatMoney(amount)} 元` },
          { title: "适用免税", formula: "满足起征点及交易条件", amount: "0.00 元" }
        ],
        footnote: "仅演示选择了“起征点内免税”后的结果；超过标准、放弃免税、差额计税或不动产交易应另行判断。"
      });
    } else {
      const rate = method === "small1" ? 0.01 : 0.03;
      const sales = amount / (1 + rate);
      const payable = sales * rate;
      renderCalculation(output, {
        eyebrow: "SIMPLIFIED METHOD", badge: method === "small1" ? "3% 减按 1%" : "3% 征收率", label: "本期应纳税额", value: payable,
        steps: [
          { title: "确认方法", formula: "小规模纳税人简易计税", amount: "不抵扣进项" },
          { title: "换算销售额", formula: `${formatMoney(amount)} ÷ (1 + ${rate * 100}%)`, amount: `${formatMoney(sales)} 元` },
          { title: "适用征收率", formula: `${formatMoney(sales)} × ${rate * 100}%`, amount: `${formatMoney(payable)} 元` },
          { title: "得出税额", formula: "销售额 × 征收率", amount: `${formatMoney(payable)} 元` }
        ],
        footnote: method === "small1" ? "1% 为 2026—2027 年阶段性减征口径，且不适用于销售、出租不动产或转让土地使用权等排除情形。" : "简易计税通常不得抵扣进项税额；是否另有减免仍需结合交易和所属期判断。"
      });
    }
    showToast("增值税演示结果已更新");
  });

  document.querySelector("#calc-cit")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const profit = valueOf(form, "citProfit");
    const increase = valueOf(form, "citIncrease");
    const decrease = valueOf(form, "citDecrease");
    const loss = valueOf(form, "citLoss");
    const adjusted = profit + increase - decrease;
    const taxable = Math.max(0, adjusted - loss);
    const profile = new FormData(form).get("citProfile");
    const profiles = {
      basic: { rate: .25, badge: "居民企业 · 25%", eyebrow: "RESIDENT ENTERPRISE", note: "25% 为居民企业基本税率，实际申报还需继续处理所得减免、税额抵免等项目。" },
      hightech: { rate: .15, badge: "高新技术企业 · 15%", eyebrow: "HIGH-TECH ENTERPRISE", note: "15% 以高新技术企业资格持续有效并满足后续管理要求为前提。" },
      advanced: { rate: .15, badge: "技术先进型服务企业 · 15%", eyebrow: "ADVANCED SERVICE", note: "需经认定并持续满足技术先进型服务业务、人员和收入占比等条件。" },
      small: { rate: .05, badge: "小型微利 · 实际 5%", eyebrow: "SMALL LOW-PROFIT", note: "实际税负 5% 来自应纳税所得额减按 25% × 20%，政策执行至 2027 年底，并需同时满足四项资格条件。" },
      nonresident: { rate: .10, badge: "非居民特定所得 · 10%", eyebrow: "NON-RESIDENT", note: "仅对应境内无机构场所或所得与机构场所无实际联系等特定境内来源所得；税收协定可能另有规定。" }
    };
    const selected = profiles[profile] || profiles.basic;
    const tax = taxable * selected.rate;
    const taxFormula = profile === "small" ? `${formatMoney(taxable)} × 25% × 20%` : `${formatMoney(taxable)} × ${selected.rate * 100}%`;
    renderCalculation(document.querySelector("#cit-result"), {
      eyebrow: selected.eyebrow, badge: selected.badge, label: "应纳企业所得税", value: tax,
      steps: [
        { title: "会计起点", formula: "会计利润", amount: `${formatMoney(profit)} 元` },
        { title: "纳税调整", formula: `+ ${formatMoney(increase)} − ${formatMoney(decrease)}`, amount: `${adjusted >= profit ? "+ " : "− "}${formatMoney(Math.abs(adjusted - profit))} 元` },
        { title: "弥补亏损", formula: `${formatMoney(adjusted)} − ${formatMoney(loss)}`, amount: `${formatMoney(taxable)} 元` },
        { title: "计算税额", formula: taxFormula, amount: `${formatMoney(tax)} 元` }
      ], footnote: selected.note
    });
    showToast("企业所得税演示结果已更新");
  });

  const annualIitBrackets = [
    { ceiling: 36000, rate: 0.03, deduction: 0 },
    { ceiling: 144000, rate: 0.10, deduction: 2520 },
    { ceiling: 300000, rate: 0.20, deduction: 16920 },
    { ceiling: 420000, rate: 0.25, deduction: 31920 },
    { ceiling: 660000, rate: 0.30, deduction: 52920 },
    { ceiling: 960000, rate: 0.35, deduction: 85920 },
    { ceiling: Infinity, rate: 0.45, deduction: 181920 }
  ];

  document.querySelector("#calc-iit")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const wages = valueOf(form, "iitWages");
    const laborAmount = valueOf(form, "iitLabor") * .8;
    const manuscriptAmount = valueOf(form, "iitManuscript") * .8 * .7;
    const royaltyAmount = valueOf(form, "iitRoyalty") * .8;
    const incomeAmount = wages + laborAmount + manuscriptAmount + royaltyAmount;
    const social = valueOf(form, "iitSocial");
    const special = valueOf(form, "iitSpecial");
    const other = valueOf(form, "iitOther");
    const taxable = Math.max(0, incomeAmount - 60000 - social - special - other);
    const bracket = annualIitBrackets.find((item) => taxable <= item.ceiling) || annualIitBrackets[annualIitBrackets.length - 1];
    const annualTax = Math.max(0, taxable * bracket.rate - bracket.deduction);
    const prepaid = valueOf(form, "iitPrepaid");
    const balance = annualTax - prepaid;
    renderCalculation(document.querySelector("#iit-result"), {
      eyebrow: "ANNUAL RECONCILIATION", badge: `综合所得 · ${bracket.rate * 100}% 档`, label: balance > 0 ? "预计补税" : balance < 0 ? "预计退税" : "预计补退税差额", value: Math.abs(balance),
      steps: [
        { title: "归集收入额", formula: "工资 + 劳务×80% + 稿酬×80%×70% + 特许权×80%", amount: `${formatMoney(incomeAmount)} 元` },
        { title: "减费用与扣除", formula: `− 60,000 − ${formatMoney(social)} − ${formatMoney(special)} − ${formatMoney(other)}`, amount: `${formatMoney(taxable)} 元` },
        { title: "年度税额", formula: `${formatMoney(taxable)} × ${bracket.rate * 100}% − ${formatMoney(bracket.deduction)}`, amount: `${formatMoney(annualTax)} 元` },
        { title: "比较已预缴", formula: `${formatMoney(annualTax)} − ${formatMoney(prepaid)}`, amount: `${balance >= 0 ? "+ " : "− "}${formatMoney(Math.abs(balance))} 元` }
      ], footnote: "居民个人年度汇算将四项综合所得合并计算；本演示未纳入免税收入、捐赠、境外税额抵免等特殊事项。"
    });
    showToast("个人所得税演示结果已更新");
  });

  document.querySelector("#iit-withholding-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const type = new FormData(form).get("withholdingType");
    const amount = valueOf(form, "withholdingAmount");
    const expense = amount <= 4000 ? Math.min(800, amount) : amount * .2;
    let taxable = Math.max(0, amount - expense);
    let rate = .2;
    let deduction = 0;
    let label = "特许权使用费";
    if (type === "labor") {
      label = "劳务报酬";
      if (taxable > 50000) { rate = .4; deduction = 7000; }
      else if (taxable > 20000) { rate = .3; deduction = 2000; }
    } else if (type === "manuscript") {
      label = "稿酬";
      taxable *= .7;
    }
    const tax = Math.max(0, taxable * rate - deduction);
    document.querySelector("#withholding-result").innerHTML = `<span>${label}预扣</span><strong>${formatMoney(tax)} 元</strong><p>收入 ${formatMoney(amount)} 元 − 减除费用 ${formatMoney(expense)} 元${type === "manuscript" ? "，收入额再减按 70%" : ""}；预扣应纳税所得额 ${formatMoney(taxable)} 元 × ${rate * 100}%${deduction ? ` − ${formatMoney(deduction)} 元` : ""}。</p>`;
    showToast(`${label}预扣演示已更新`);
  });
})();
