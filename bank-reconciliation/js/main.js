(() => {
  "use strict";

  const MAX_ROWS = 5;
  const DATE_TOLERANCE_DAYS = 7;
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
        <td><input type="number" min="0" step="100" inputmode="decimal" data-field="amount" value="${escapeHtml(row.amount)}" aria-label="第${index + 1}条银行流水金额"></td>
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
        <td><input type="number" min="0" step="100" inputmode="decimal" data-field="amount" value="${escapeHtml(row.amount)}" aria-label="第${index + 1}条总账金额"></td>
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
    renderBRS();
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
      collection.push({ id: nextId("B", collection), date: "2026-07-01", direction: "收入", amount: 100, counterparty: "", summary: "", reference: "" });
    } else {
      collection.push({ id: nextId("G", collection), date: "2026-07-01", voucher: "", direction: "借方", amount: 100, summary: "", auxiliary: "" });
    }

    renderEditors();
    invalidateResults("已新增空白记录，请填写后重新核对。");
    renderBRS();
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
    renderBRS();
  }

  function resetCase() {
    activeCaseKey = caseSelect.value;
    state = cloneCase(cases[activeCaseKey]);
    document.querySelector("#case-description").textContent = state.description;
    renderEditors();
    invalidateResults("案例已恢复为初始虚构数据。", true);
    syncBRSInputs();
    renderBRS();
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
        .filter((candidate) => candidate.dateDiff <= DATE_TOLERANCE_DAYS)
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

  function formatPlain(value) {
    return new Intl.NumberFormat("zh-CN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(Number(value) || 0);
  }

  function classifyUnmatched(result) {
    return {
      income: result.unmatchedBank.filter((row) => row.direction === "收入"),
      expense: result.unmatchedBank.filter((row) => row.direction === "支出"),
      debit: result.unmatchedLedger.filter((row) => row.direction === "借方"),
      credit: result.unmatchedLedger.filter((row) => row.direction === "贷方")
    };
  }

  function sumAmount(rows) {
    return rows.reduce((total, row) => total + (Number(row.amount) || 0), 0);
  }

  function categoryItemsText(rows) {
    if (!rows.length) return "无（当前案例无此类未达账项）";
    const parts = rows.map((row) => `${escapeHtml(row.id)} ${escapeHtml(row.summary || "")} ${formatPlain(row.amount)}`);
    return `${parts.join("；")} → 合计 ${formatPlain(sumAmount(rows))}`;
  }

  const brsBookInput = document.querySelector("#brs-book-balance");
  const brsStatementInput = document.querySelector("#brs-statement-balance");

  function syncBRSInputs() {
    if (brsBookInput) brsBookInput.value = Number(state.bookBalance) || 0;
    if (brsStatementInput) brsStatementInput.value = Number(state.statementBalance) || 0;
  }

  function renderBRS() {
    if (!brsBookInput || !brsStatementInput) return;
    const bookBalance = Number(brsBookInput.value) || 0;
    const statementBalance = Number(brsStatementInput.value) || 0;

    const result = reconcile();
    const { income, expense, debit, credit } = classifyUnmatched(result);

    const cIncome = sumAmount(income);
    const cExpense = sumAmount(expense);
    const cDebit = sumAmount(debit);
    const cCredit = sumAmount(credit);

    const adjBook = bookBalance + cIncome - cExpense;
    const adjStatement = statementBalance + cDebit - cCredit;

    const categories = [
      { cls: "brs-cat-bank", tag: "银收企未收", title: "银行已收，企业未收", rows: income },
      { cls: "brs-cat-bank", tag: "银付企未付", title: "银行已付，企业未付", rows: expense },
      { cls: "brs-cat-ledger", tag: "企收银未收", title: "企业已收，银行未收", rows: debit },
      { cls: "brs-cat-ledger", tag: "企付银未付", title: "企业已付，银行未付", rows: credit }
    ];

    const catsContainer = document.querySelector("#brs-cats");
    if (catsContainer) {
      catsContainer.innerHTML = categories.map((category) => `
        <article class="brs-cat ${category.cls}">
          <span class="brs-cat-tag">${escapeHtml(category.tag)}</span>
          <h4>${escapeHtml(category.title)}</h4>
          <p>${categoryItemsText(category.rows)}</p>
        </article>`).join("");
    }

    const body = document.querySelector("#brs-statement-body");
    if (body) {
      const bookAdd = `加：银收企未收（${income.length ? income.map((r) => `${escapeHtml(r.id)} ${formatPlain(r.amount)}`).join("；") : "无"}）`;
      const bookSub = `减：银付企未付（${expense.length ? expense.map((r) => `${escapeHtml(r.id)} ${formatPlain(r.amount)}`).join("；") : "无"}）`;
      const stmtAdd = `加：企收银未收（${debit.length ? debit.map((r) => `${escapeHtml(r.id)} ${formatPlain(r.amount)}`).join("；") : "无"}）`;
      const stmtSub = `减：企付银未付（${credit.length ? credit.map((r) => `${escapeHtml(r.id)} ${formatPlain(r.amount)}`).join("；") : "无"}）`;

      body.innerHTML = `
        <tr><td>企业银行存款日记账余额</td><td class="amount-column">${formatPlain(bookBalance)}</td><td>银行对账单余额</td><td class="amount-column">${formatPlain(statementBalance)}</td></tr>
        <tr><td>${bookAdd}</td><td class="amount-column">${formatPlain(cIncome)}</td><td>${stmtAdd}</td><td class="amount-column">${formatPlain(cDebit)}</td></tr>
        <tr><td>${bookSub}</td><td class="amount-column">${formatPlain(cExpense)}</td><td>${stmtSub}</td><td class="amount-column">${formatPlain(cCredit)}</td></tr>
        <tr class="brs-total"><td>调节后余额</td><td class="amount-column">${formatPlain(adjBook)}</td><td>调节后余额</td><td class="amount-column">${formatPlain(adjStatement)}</td></tr>`;
    }

    const note = document.querySelector("#brs-statement-note");
    if (note) {
      const balanced = toCents(adjBook) === toCents(adjStatement);
      if (balanced) {
        note.textContent = `✓ 调节后两边余额均为 ${formatPlain(adjBook)}，差异全部由未达账项解释，账面与银行实质一致。`;
        note.classList.remove("is-error");
        note.removeAttribute("data-error");
      } else {
        note.textContent = `✗ 调节后余额不相等（企业账面 ${formatPlain(adjBook)} / 银行对账单 ${formatPlain(adjStatement)}），可能存在漏记、错记或未经授权的收支，需继续追查。`;
        note.classList.add("is-error");
        note.setAttribute("data-error", "");
      }
    }
    const totalRow = body ? body.querySelector("tr.brs-total") : null;
    if (totalRow) {
      if (toCents(adjBook) === toCents(adjStatement)) totalRow.removeAttribute("data-error");
      else totalRow.setAttribute("data-error", "");
    }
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
      renderBRS();
      setRunningState(false);
      setMessage("核对完成，已生成规则结果与后续处理建议。", true);
      document.querySelector("#results").scrollIntoView({ behavior: "smooth", block: "start" });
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
  brsBookInput?.addEventListener("input", () => { state.bookBalance = Number(brsBookInput.value) || 0; renderBRS(); });
  brsStatementInput?.addEventListener("input", () => { state.statementBalance = Number(brsStatementInput.value) || 0; renderBRS(); });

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

  // ===== 导航平滑滚动：点击导航链接平滑滚动到对应区块 =====
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.length < 2) return;
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      closeNavigation();
      if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  });

  // ===== 滚动时自动高亮当前区块对应的导航项 =====
  const navLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
  const sections = navLinks.map((link) => {
    const id = link.getAttribute("href").slice(1);
    return { id, el: document.getElementById(id), link };
  }).filter((s) => s.el);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`));
      });
    }, { rootMargin: "-20% 0px -60% 0px", threshold: 0 });
    sections.forEach((s) => sectionObserver.observe(s.el));
  }

  renderEditors();
  syncBRSInputs();
  renderBRS();
})();
