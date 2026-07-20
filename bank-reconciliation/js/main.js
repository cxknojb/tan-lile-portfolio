(() => {
  "use strict";

  const MAX_ROWS = 5;
  const cases = window.RECONCILIATION_CASES || {};
  const caseSelect = document.querySelector("#case-select");
  const bankBody = document.querySelector("#bank-editor-body");
  const ledgerBody = document.querySelector("#ledger-editor-body");
  const bankCount = document.querySelector("#bank-count");
  const ledgerCount = document.querySelector("#ledger-count");
  const toolMessage = document.querySelector("#tool-message");
  const emptyResults = document.querySelector("#empty-results");
  const resultContent = document.querySelector("#result-content");
  const resultStatus = document.querySelector("#result-status");
  const runButton = document.querySelector("#run-reconciliation");

  let activeCaseKey = caseSelect?.value || "propertyJuly";
  let state = cloneCase(cases[activeCaseKey]);
  let resultsAreVisible = false;

  function cloneCase(source) {
    if (!source) return { bank: [], ledger: [], label: "", description: "" };
    return JSON.parse(JSON.stringify(source));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatMoney(value) {
    return new Intl.NumberFormat("zh-CN", {
      style: "currency",
      currency: "CNY",
      minimumFractionDigits: 2
    }).format(Number(value) || 0);
  }

  function renderEditors() {
    bankBody.innerHTML = state.bank.map((row, index) => `
      <tr data-kind="bank" data-index="${index}">
        <td class="select-column"><input class="row-select" type="checkbox" aria-label="选择银行流水 ${escapeHtml(row.id || index + 1)}"></td>
        <td><input type="text" data-field="id" value="${escapeHtml(row.id)}" aria-label="第${index + 1}条银行流水ID"></td>
        <td><input type="date" data-field="date" value="${escapeHtml(row.date)}" aria-label="第${index + 1}条银行流水日期"></td>
        <td>
          <select data-field="direction" aria-label="第${index + 1}条银行流水方向">
            <option value="收入"${row.direction === "收入" ? " selected" : ""}>收入</option>
            <option value="支出"${row.direction === "支出" ? " selected" : ""}>支出</option>
          </select>
        </td>
        <td><input type="number" min="0.01" step="0.01" data-field="amount" value="${escapeHtml(row.amount)}" aria-label="第${index + 1}条银行流水金额"></td>
        <td><input type="text" data-field="counterparty" value="${escapeHtml(row.counterparty)}" aria-label="第${index + 1}条银行流水对方户名"></td>
        <td><input type="text" data-field="summary" value="${escapeHtml(row.summary)}" aria-label="第${index + 1}条银行流水摘要"></td>
        <td><input type="text" data-field="reference" value="${escapeHtml(row.reference)}" aria-label="第${index + 1}条银行流水号"></td>
      </tr>
    `).join("");

    ledgerBody.innerHTML = state.ledger.map((row, index) => `
      <tr data-kind="ledger" data-index="${index}">
        <td class="select-column"><input class="row-select" type="checkbox" aria-label="选择总账明细 ${escapeHtml(row.id || index + 1)}"></td>
        <td><input type="text" data-field="id" value="${escapeHtml(row.id)}" aria-label="第${index + 1}条总账明细ID"></td>
        <td><input type="date" data-field="date" value="${escapeHtml(row.date)}" aria-label="第${index + 1}条总账明细日期"></td>
        <td><input type="text" data-field="voucher" value="${escapeHtml(row.voucher)}" aria-label="第${index + 1}条总账凭证号"></td>
        <td>
          <select data-field="direction" aria-label="第${index + 1}条总账方向">
            <option value="借方"${row.direction === "借方" ? " selected" : ""}>借方</option>
            <option value="贷方"${row.direction === "贷方" ? " selected" : ""}>贷方</option>
          </select>
        </td>
        <td><input type="number" min="0.01" step="0.01" data-field="amount" value="${escapeHtml(row.amount)}" aria-label="第${index + 1}条总账金额"></td>
        <td><input type="text" data-field="summary" value="${escapeHtml(row.summary)}" aria-label="第${index + 1}条总账摘要"></td>
        <td><input type="text" data-field="auxiliary" value="${escapeHtml(row.auxiliary)}" aria-label="第${index + 1}条总账辅助信息"></td>
      </tr>
    `).join("");

    bankCount.textContent = `${state.bank.length} / ${MAX_ROWS} 条`;
    ledgerCount.textContent = `${state.ledger.length} / ${MAX_ROWS} 条`;
  }

  function updateStateFromField(target) {
    const row = target.closest("tr[data-kind]");
    if (!row || !target.dataset.field) return;

    const collection = row.dataset.kind === "bank" ? state.bank : state.ledger;
    const record = collection[Number(row.dataset.index)];
    if (!record) return;

    record[target.dataset.field] = target.dataset.field === "amount"
      ? Number(target.value)
      : target.value;

    invalidateResults("数据已更新，请重新运行核对。");
  }

  function nextId(prefix, collection) {
    const max = collection.reduce((current, item) => {
      const match = String(item.id || "").match(/(\d+)$/);
      return Math.max(current, match ? Number(match[1]) : 0);
    }, 0);
    return `${prefix}${String(max + 1).padStart(3, "0")}`;
  }

  function addRow(kind) {
    const collection = kind === "bank" ? state.bank : state.ledger;
    if (collection.length >= MAX_ROWS) {
      setMessage(`每张表最多保留 ${MAX_ROWS} 条记录，请先删除一条再新增。`, false);
      return;
    }

    if (kind === "bank") {
      collection.push({ id: nextId("B", collection), date: "2026-07-01", direction: "收入", amount: 0, counterparty: "", summary: "", reference: "" });
    } else {
      collection.push({ id: nextId("G", collection), date: "2026-07-01", voucher: "", direction: "借方", amount: 0, summary: "", auxiliary: "" });
    }

    renderEditors();
    invalidateResults("已新增空白记录，请填写后重新核对。");
  }

  function deleteSelected(kind) {
    const body = kind === "bank" ? bankBody : ledgerBody;
    const collection = kind === "bank" ? state.bank : state.ledger;
    const indexes = [...body.querySelectorAll(".row-select:checked")]
      .map((checkbox) => Number(checkbox.closest("tr").dataset.index))
      .sort((a, b) => b - a);

    if (!indexes.length) {
      setMessage("请先勾选需要删除的记录。", false);
      return;
    }

    indexes.forEach((index) => collection.splice(index, 1));
    renderEditors();
    invalidateResults(`已删除 ${indexes.length} 条记录，请重新运行核对。`);
  }

  function resetCase() {
    activeCaseKey = caseSelect.value;
    state = cloneCase(cases[activeCaseKey]);
    document.querySelector("#case-description").textContent = state.description;
    renderEditors();
    invalidateResults("案例已恢复为初始虚构数据。", true);
  }

  function validateData() {
    const errors = [];
    if (!state.bank.length) errors.push("银行流水表至少需要 1 条记录");
    if (!state.ledger.length) errors.push("总账明细表至少需要 1 条记录");

    const bankIds = new Set();
    state.bank.forEach((row, index) => {
      const label = `银行流水第 ${index + 1} 行`;
      if (!String(row.id).trim()) errors.push(`${label}缺少流水ID`);
      if (bankIds.has(String(row.id).trim())) errors.push(`${label}的流水ID重复`);
      bankIds.add(String(row.id).trim());
      if (!row.date) errors.push(`${label}缺少日期`);
      if (!['收入', '支出'].includes(row.direction)) errors.push(`${label}的方向无效`);
      if (!(Number(row.amount) > 0)) errors.push(`${label}的金额必须大于0`);
      if (!String(row.summary).trim()) errors.push(`${label}缺少摘要`);
    });

    const ledgerIds = new Set();
    state.ledger.forEach((row, index) => {
      const label = `总账明细第 ${index + 1} 行`;
      if (!String(row.id).trim()) errors.push(`${label}缺少明细ID`);
      if (ledgerIds.has(String(row.id).trim())) errors.push(`${label}的明细ID重复`);
      ledgerIds.add(String(row.id).trim());
      if (!row.date) errors.push(`${label}缺少日期`);
      if (!['借方', '贷方'].includes(row.direction)) errors.push(`${label}的方向无效`);
      if (!(Number(row.amount) > 0)) errors.push(`${label}的金额必须大于0`);
      if (!String(row.summary).trim()) errors.push(`${label}缺少摘要`);
    });

    return errors;
  }

  function toCents(value) {
    return Math.round((Number(value) || 0) * 100);
  }

  function dateDistance(first, second) {
    const a = Date.parse(`${first}T00:00:00`);
    const b = Date.parse(`${second}T00:00:00`);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return Number.MAX_SAFE_INTEGER;
    return Math.abs(Math.round((a - b) / 86400000));
  }

  function normalizedText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[\s\p{P}\p{S}]/gu, "");
  }

  function bigrams(value) {
    const text = normalizedText(value);
    if (!text) return new Set();
    if (text.length === 1) return new Set([text]);
    const result = new Set();
    for (let index = 0; index < text.length - 1; index += 1) {
      result.add(text.slice(index, index + 2));
    }
    return result;
  }

  function summarySimilarity(first, second) {
    const aText = normalizedText(first);
    const bText = normalizedText(second);
    if (!aText || !bText) return 0;
    if (aText.includes(bText) || bText.includes(aText)) return 1;

    const a = bigrams(aText);
    const b = bigrams(bText);
    const union = new Set([...a, ...b]);
    if (!union.size) return 0;
    const intersection = [...a].filter((item) => b.has(item)).length;
    return intersection / union.size;
  }

  function expectedLedgerDirection(bankDirection) {
    return bankDirection === "收入" ? "借方" : "贷方";
  }

  function reconcile() {
    const usedLedgerIndexes = new Set();
    const matches = [];

    state.bank.forEach((bankRow, bankIndex) => {
      const candidates = state.ledger
        .map((ledgerRow, ledgerIndex) => ({
          ledgerRow,
          ledgerIndex,
          dateDiff: dateDistance(bankRow.date, ledgerRow.date),
          summaryScore: summarySimilarity(bankRow.summary, ledgerRow.summary)
        }))
        .filter((candidate) => !usedLedgerIndexes.has(candidate.ledgerIndex))
        .filter((candidate) => candidate.ledgerRow.direction === expectedLedgerDirection(bankRow.direction))
        .filter((candidate) => toCents(candidate.ledgerRow.amount) === toCents(bankRow.amount))
        .sort((first, second) => (
          first.dateDiff - second.dateDiff
          || second.summaryScore - first.summaryScore
          || first.ledgerIndex - second.ledgerIndex
        ));

      if (!candidates.length) return;
      const selected = candidates[0];
      usedLedgerIndexes.add(selected.ledgerIndex);

      const reasonParts = ["方向一致", "金额一致"];
      reasonParts.push(selected.dateDiff === 0 ? "日期相同" : `日期相差${selected.dateDiff}天`);
      if (selected.summaryScore >= 0.6) reasonParts.push("摘要高度相近");
      else if (selected.summaryScore > 0) reasonParts.push("摘要部分相近");

      matches.push({
        bankIndex,
        ledgerIndex: selected.ledgerIndex,
        bank: bankRow,
        ledger: selected.ledgerRow,
        reason: reasonParts.join(" · ")
      });
    });

    const matchedBankIndexes = new Set(matches.map((match) => match.bankIndex));
    const unmatchedBank = state.bank.filter((_, index) => !matchedBankIndexes.has(index));
    const unmatchedLedger = state.ledger.filter((_, index) => !usedLedgerIndexes.has(index));
    return { matches, unmatchedBank, unmatchedLedger };
  }

  function bankJudgment(row) {
    if (row.direction === "收入") {
      return {
        label: "银行已收，企业账未匹配",
        suggestion: "纳入待认领或待核实清单，确认客户、项目和款项性质；银行利息等事项结合流水或回单补充入账。"
      };
    }
    return {
      label: "银行已付，企业账未匹配",
      suggestion: "核实手续费、自动扣款等性质，取得银行回单或扣款依据，确认费用或往来科目。"
    };
  }

  function ledgerJudgment(row) {
    if (row.direction === "借方") {
      return {
        label: "企业已记收款，银行未匹配",
        suggestion: "核查是否提前确认、跨期到账、记错银行账户、金额日期不一致或规则未识别。"
      };
    }
    return {
      label: "企业已记付款，银行未匹配",
      suggestion: "核查付款指令、银行回单和付款状态，确认是否付款失败、尚未出账或跨期扣款。"
    };
  }

  function renderResultTable(body, rows, renderer, emptyText) {
    body.innerHTML = rows.length
      ? rows.map(renderer).join("")
      : `<tr><td class="empty-row" colspan="7">${escapeHtml(emptyText)}</td></tr>`;
  }

  function renderResults(result) {
    const bankRate = state.bank.length ? Math.round((result.matches.length / state.bank.length) * 100) : 0;
    document.querySelector("#metric-bank").textContent = state.bank.length;
    document.querySelector("#metric-ledger").textContent = state.ledger.length;
    document.querySelector("#metric-matched").textContent = result.matches.length;
    document.querySelector("#metric-bank-unmatched").textContent = result.unmatchedBank.length;
    document.querySelector("#metric-ledger-unmatched").textContent = result.unmatchedLedger.length;
    document.querySelector("#metric-rate").textContent = `${bankRate}%`;

    const unmatchedIncome = result.unmatchedBank.filter((row) => row.direction === "收入").length;
    const unmatchedExpense = result.unmatchedBank.filter((row) => row.direction === "支出").length;
    document.querySelector("#result-narrative-text").textContent = `本次共识别 ${result.matches.length} 组正常匹配、${result.unmatchedBank.length} 条未匹配银行流水和 ${result.unmatchedLedger.length} 条未匹配总账明细。其中，${unmatchedIncome} 条收入类银行流水应优先确认业务归属，${unmatchedExpense} 条支出类银行流水应核实扣款依据；账面端异常需结合凭证、回单和到账或付款状态继续核查。`;

    renderResultTable(
      document.querySelector("#matched-body"),
      result.matches,
      (match) => `<tr>
        <td><strong>${escapeHtml(match.bank.id)}</strong></td>
        <td><strong>${escapeHtml(match.ledger.id)}</strong></td>
        <td><span class="status-tag tag-matched">${escapeHtml(match.bank.direction)} ↔ ${escapeHtml(match.ledger.direction)}</span></td>
        <td class="amount-column">${escapeHtml(formatMoney(match.bank.amount))}</td>
        <td>${escapeHtml(match.bank.summary)}</td>
        <td>${escapeHtml(match.ledger.summary)}</td>
        <td class="reason-cell">${escapeHtml(match.reason)}</td>
      </tr>`,
      "本次没有识别到匹配记录。"
    );

    renderResultTable(
      document.querySelector("#unmatched-bank-body"),
      result.unmatchedBank,
      (row) => {
        const judgment = bankJudgment(row);
        return `<tr>
          <td><strong>${escapeHtml(row.id)}</strong></td>
          <td>${escapeHtml(row.date)}</td>
          <td>${escapeHtml(row.direction)}</td>
          <td class="amount-column">${escapeHtml(formatMoney(row.amount))}</td>
          <td>${escapeHtml(row.counterparty || "—")}</td>
          <td><span class="status-tag tag-bank">${escapeHtml(judgment.label)}</span></td>
          <td>${escapeHtml(judgment.suggestion)}</td>
        </tr>`;
      },
      "全部银行流水均已匹配。"
    );

    renderResultTable(
      document.querySelector("#unmatched-ledger-body"),
      result.unmatchedLedger,
      (row) => {
        const judgment = ledgerJudgment(row);
        return `<tr>
          <td><strong>${escapeHtml(row.id)}</strong></td>
          <td>${escapeHtml(row.date)}</td>
          <td>${escapeHtml(row.voucher || "—")}</td>
          <td>${escapeHtml(row.direction)}</td>
          <td class="amount-column">${escapeHtml(formatMoney(row.amount))}</td>
          <td><span class="status-tag tag-ledger">${escapeHtml(judgment.label)}</span></td>
          <td>${escapeHtml(judgment.suggestion)}</td>
        </tr>`;
      },
      "全部总账明细均已匹配。"
    );

    emptyResults.hidden = true;
    resultContent.hidden = false;
    resultContent.classList.remove("is-updated");
    window.requestAnimationFrame(() => resultContent.classList.add("is-updated"));
    resultStatus.textContent = `本次核对完成：${result.matches.length} 组已匹配，${result.unmatchedBank.length + result.unmatchedLedger.length} 条待复核。`;
    resultsAreVisible = true;
  }

  function runReconciliation() {
    const errors = validateData();
    if (errors.length) {
      setMessage(`${errors[0]}${errors.length > 1 ? `，另有 ${errors.length - 1} 项需要检查。` : "。"}`, false);
      return;
    }

    setRunningState(true);
    setMessage("正在检查方向、金额、日期与摘要……", true);

    window.setTimeout(() => {
      const result = reconcile();
      renderResults(result);
      setRunningState(false);
      setMessage("核对完成，已生成规则结果与后续处理建议。", true);
      document.querySelector("#results").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }, 360);
  }

  function setRunningState(running) {
    if (!runButton) return;
    runButton.disabled = running;
    runButton.classList.toggle("is-running", running);
    runButton.setAttribute("aria-busy", String(running));
    runButton.innerHTML = running
      ? '<img src="./assets/icons/refresh-cw.svg" alt="" width="18" height="18">正在核对'
      : '<img src="./assets/icons/play.svg" alt="" width="18" height="18">开始核对';
  }

  function invalidateResults(message, success = false) {
    if (resultsAreVisible) {
      resultContent.hidden = true;
      emptyResults.hidden = false;
      resultStatus.textContent = "数据发生变化，请重新运行核对。";
      resultsAreVisible = false;
    }
    setMessage(message, success);
  }

  function setMessage(message, success) {
    toolMessage.textContent = message;
    toolMessage.classList.toggle("is-success", Boolean(success));
  }

  document.addEventListener("input", (event) => {
    if (event.target.matches(".editor-table input:not(.row-select)")) updateStateFromField(event.target);
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches(".editor-table select")) updateStateFromField(event.target);
  });

  document.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    if (action === "add-bank") addRow("bank");
    if (action === "add-ledger") addRow("ledger");
    if (action === "delete-bank") deleteSelected("bank");
    if (action === "delete-ledger") deleteSelected("ledger");
  });

  document.querySelector("#reset-case")?.addEventListener("click", resetCase);
  runButton?.addEventListener("click", runReconciliation);
  caseSelect?.addEventListener("change", resetCase);

  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  function closeNavigation() {
    navToggle?.setAttribute("aria-expanded", "false");
    const label = navToggle?.querySelector(".sr-only");
    if (label) label.textContent = "打开导航";
    primaryNav?.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }
  navToggle?.addEventListener("click", () => {
    const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", String(willOpen));
    const label = navToggle.querySelector(".sr-only");
    if (label) label.textContent = willOpen ? "关闭导航" : "打开导航";
    primaryNav.classList.toggle("is-open", willOpen);
    document.body.classList.toggle("nav-open", willOpen);
  });

  primaryNav?.addEventListener("click", (event) => {
    if (!event.target.matches("a")) return;
    closeNavigation();
  });

  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeNavigation(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 820) closeNavigation(); });

  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => header?.classList.toggle("scrolled", window.scrollY > 12), { passive: true });

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const navLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.2, 0.5] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  renderEditors();
})();
