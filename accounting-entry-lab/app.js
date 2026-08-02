// 会计分录大全：保留 data.js 原始数据，本文件仅负责目录、渲染与查询交互。
(function () {
  "use strict";

  const CATEGORY_META = {
    "资产类": { code: "ASSETS", description: "企业拥有或控制的资源，包括存货、固定资产、无形资产等相关业务。", color: "#637f96", soft: "#edf2f5" },
    "金融工具类": { code: "FINANCIAL", description: "金融资产、金融负债及其确认、计量与处置相关业务。", color: "#766f89", soft: "#f0eef3" },
    "负债类": { code: "LIABILITIES", description: "企业负债的确认、计量、偿还及相关费用处理。", color: "#8a735d", soft: "#f3efeb" },
    "所有者权益类": { code: "EQUITY", description: "投入资本、留存收益及权益内部结转等相关业务。", color: "#687f70", soft: "#edf2ee" },
    "损益类": { code: "PROFIT & LOSS", description: "收入、费用、所得税和利润形成过程中的常见处理。", color: "#8b6870", soft: "#f4edef" }
  };

  const state = {
    entries: [],
    activeTopic: "",
    highlightTimer: null
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const countEntries = (topic) => topic.groups.reduce((sum, group) => sum + group.entries.length, 0);
  const pad = (number) => String(number).padStart(2, "0");

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function categoryMeta(name) {
    return CATEGORY_META[name] || { code: "ACCOUNTING", description: "该类别下的常见会计业务处理。", color: "#6687a2", soft: "#e8eef2" };
  }

  function setCategoryTheme(element, meta) {
    element.style.setProperty("--cat-color", meta.color);
    element.style.setProperty("--cat-soft", meta.soft);
  }

  function formatLedgerText(rawText) {
    const output = [];
    let inDirection = false;

    const sourceLines = String(rawText || "")
      .replace(/\r/g, "")
      .split("\n")
      .flatMap((rawLine) => rawLine.trim().split(/\s+(?=(?:借|贷)[：:])/g));

    sourceLines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        if (output.length && output[output.length - 1] !== "") output.push("");
        inDirection = false;
        return;
      }

      const direction = line.match(/^(借|贷)[：:]\s*(.*)$/);
      if (direction) {
        if (output.length && output[output.length - 1] !== "") output.push("");
        output.push(direction[1] + "：" + direction[2]);
        inDirection = true;
        return;
      }

      const explanatoryLine = /[：:]$/.test(line) || /^(同时|期初|各期|批准前|批准后|确认收入|结转成本|盘盈|盘亏|计提|转回|处置)/.test(line);
      if (explanatoryLine) {
        if (output.length && output[output.length - 1] !== "") output.push("");
        output.push(line);
        inDirection = false;
        return;
      }

      output.push(inDirection ? "    " + line : line);
    });

    return output.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function normalizeLabel(value) {
    return String(value || "").replace(/\s+/g, "").replace(/[()（）]/g, "").toLowerCase();
  }

  function looksLikeRowLabel(value) {
    const text = String(value || "").trim();
    return Boolean(text) && !text.includes("\n") && text.length <= 36 && !/(?:借|贷)[：:]/.test(text) && !text.includes("【");
  }

  function entryDisplayConfig(topicNumber, entryName) {
    const topicConfig = (typeof ENTRY_DISPLAY_SEMANTICS !== "undefined" && ENTRY_DISPLAY_SEMANTICS[String(topicNumber)]) || {};
    return topicConfig[entryName] || topicConfig["*"] || {};
  }

  function splitSemanticRow(row, entry, config) {
    const cells = (row || []).map((cell) => String(cell || "").trim()).filter(Boolean);
    let labelCount = Number.isInteger(config.labelCells) ? config.labelCells : 0;
    if (!Number.isInteger(config.labelCells)) {
      while (labelCount < cells.length - 1 && looksLikeRowLabel(cells[labelCount])) labelCount += 1;
    }

    const labels = cells.slice(0, labelCount).filter((label) => normalizeLabel(label) !== normalizeLabel(entry.name));
    let columns = cells.slice(labelCount);
    if (config.pairColumnNotes && columns.length > 2) {
      if (columns.length === 4) {
        columns = [columns[0] + "\n" + columns[1], columns[2] + "\n" + columns[3]];
      } else if (columns.length === 3) {
        const middleIsNote = /^【/.test(columns[1]);
        const lastIsNote = /^【/.test(columns[2]);
        if (middleIsNote) columns = [columns[0] + "\n" + columns[1], columns[2]];
        else if (lastIsNote) columns = [columns[0], columns[1] + "\n" + columns[2]];
      }
    }
    if (config.mergeExtraColumns && config.columns && columns.length > config.columns.length) {
      const keep = columns.slice(0, Math.max(config.columns.length - 1, 0));
      const tail = columns.slice(Math.max(config.columns.length - 1, 0)).join("\n");
      columns = keep.concat(tail);
    }
    return { labels, columns };
  }

  function combineSemanticRows(rows, entry, config, groupIndex) {
    const parsed = rows.map((row) => splitSemanticRow(row, entry, config));
    const labels = [];
    parsed.forEach((item) => item.labels.forEach((label) => {
      if (!labels.some((existing) => normalizeLabel(existing) === normalizeLabel(label))) labels.push(label);
    }));
    if (config.rowLabels && config.rowLabels[groupIndex]) labels.unshift(config.rowLabels[groupIndex]);

    const width = Math.max(0, ...parsed.map((item) => item.columns.length));
    const columns = Array.from({ length: width }, (_, columnIndex) => {
      const parts = [];
      parsed.forEach((item) => {
        const value = item.columns[columnIndex];
        if (value && !parts.some((part) => normalizeLabel(part) === normalizeLabel(value))) parts.push(value);
      });
      return parts.join("\n");
    }).filter(Boolean);
    return { labels, columns };
  }

  function semanticRows(entry, context) {
    const config = entryDisplayConfig(context.topic.num, entry.name);
    const rows = entry.detail || [];
    if (!config.rowGroups) return rows.map((row) => splitSemanticRow(row, entry, config));
    return config.rowGroups.map((indexes, groupIndex) => combineSemanticRows(indexes.map((index) => rows[index]).filter(Boolean), entry, config, groupIndex));
  }

  function renderLedgerRow(item, entry, context) {
    const config = entryDisplayConfig(context.topic.num, entry.name);
    const block = document.createElement("section");
    block.className = "ledger-row";

    if (item.labels.length) {
      const path = document.createElement("div");
      path.className = "ledger-row-path";
      path.innerHTML = item.labels.map((label) => "<span>" + escapeHtml(label) + "</span>").join('<i aria-hidden="true">›</i>');
      block.appendChild(path);
    }

    if (config.headerOnly) {
      const legend = document.createElement("div");
      legend.className = "semantic-column-legend";
      const labels = config.columnsFromContent ? item.columns : (config.columns || item.columns);
      labels.forEach((label) => {
        const badge = document.createElement("span");
        badge.textContent = label;
        legend.appendChild(badge);
      });
      block.appendChild(legend);
      return block;
    }

    const grid = document.createElement("div");
    grid.className = "ledger-grid";
    grid.style.setProperty("--columns", Math.min(item.columns.length || 1, 2));
    item.columns.forEach((column, columnIndex) => {
      const columnBlock = document.createElement("div");
      columnBlock.className = "ledger-column";
      let header = config.columns && config.columns[columnIndex];
      if (config.commonWhenSingle && item.columns.length === 1 && config.columns && config.columns.length > 1) header = config.commonLabel || "两种模式通用";
      if (header) {
        const heading = document.createElement("div");
        heading.className = "ledger-column-heading";
        heading.textContent = header;
        columnBlock.appendChild(heading);
      }
      const text = document.createElement("pre");
      text.className = "ledger-text";
      text.textContent = formatLedgerText(column);
      columnBlock.appendChild(text);
      grid.appendChild(columnBlock);
    });
    block.appendChild(grid);
    return block;
  }

  function renderOverview(data) {
    const overview = $("#categoryOverview");
    const topicTotal = data.reduce((sum, category) => sum + category.topics.length, 0);
    $("#topicTotal").textContent = topicTotal;

    data.forEach((category, index) => {
      const meta = categoryMeta(category.cat);
      const item = document.createElement("article");
      item.className = "overview-item";
      setCategoryTheme(item, meta);
      item.innerHTML = "<strong>" + pad(index + 1) + " · " + escapeHtml(category.cat) + "</strong><p>" + escapeHtml(meta.description) + "</p>";
      overview.appendChild(item);
    });
  }

  function renderSidebar(data) {
    const root = $("#categoryNav");
    data.forEach((category, categoryIndex) => {
      const meta = categoryMeta(category.cat);
      const section = document.createElement("section");
      section.className = "nav-category";
      section.dataset.categoryIndex = String(categoryIndex);
      setCategoryTheme(section, meta);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "nav-category-button";
      button.setAttribute("aria-expanded", "true");
      button.innerHTML = '<span class="nav-category-mark"></span><strong>' + escapeHtml(category.cat) + '</strong><span class="nav-category-arrow" aria-hidden="true">▾</span>';
      button.addEventListener("click", () => {
        const collapsed = section.classList.toggle("collapsed");
        button.setAttribute("aria-expanded", String(!collapsed));
      });

      const list = document.createElement("ul");
      list.className = "nav-topic-list";
      category.topics.forEach((topic) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "nav-topic";
        link.href = "#topic-" + topic.num;
        link.dataset.topic = String(topic.num);
        link.dataset.categoryIndex = String(categoryIndex);
        link.innerHTML = "<span>" + escapeHtml(topic.title) + "</span><small>" + countEntries(topic) + "</small>";
        link.addEventListener("click", () => {
          setActiveTopic(topic.num, categoryIndex);
          if (isMobile()) closeSidebar();
        });
        item.appendChild(link);
        list.appendChild(item);
      });

      section.append(button, list);
      root.appendChild(section);
    });
  }

  function buildEntry(entry, context, entryIndex) {
    const wrapper = document.createElement("article");
    wrapper.className = "entry";
    wrapper.dataset.entryId = context.topic.num + "-" + entryIndex;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "entry-name";
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<span class="entry-index">' + pad(entryIndex) + '</span><span class="entry-label">' + escapeHtml(entry.name) + '</span><span class="entry-caret" aria-hidden="true"></span>';

    const detail = document.createElement("div");
    detail.className = "entry-detail";
    detail.setAttribute("aria-hidden", "true");

    const explanation = document.createElement("p");
    explanation.className = "entry-explanation";
    explanation.innerHTML = "<strong>业务提示：</strong>以下整理“" + escapeHtml(entry.name) + "”事项的常见会计处理。";
    detail.appendChild(explanation);

    semanticRows(entry, context).forEach((item) => detail.appendChild(renderLedgerRow(item, entry, context)));

    button.addEventListener("click", () => setEntryOpen(wrapper, !wrapper.classList.contains("open")));
    wrapper.append(button, detail);

    const searchText = [context.category.cat, context.topic.title, context.group.heading || "", context.group.notes || [], entry.name, entry.detail || []]
      .flat(Infinity).join(" ").toLowerCase();
    state.entries.push({ wrapper, button, detail, label: $(".entry-label", button), entry, context, searchText });
    return wrapper;
  }

  function setEntryOpen(wrapper, open) {
    wrapper.classList.toggle("open", open);
    $(".entry-name", wrapper).setAttribute("aria-expanded", String(open));
    $(".entry-detail", wrapper).setAttribute("aria-hidden", String(!open));
  }

  function renderContent(data) {
    const content = $("#content");
    data.forEach((category, categoryIndex) => {
      const meta = categoryMeta(category.cat);
      const section = document.createElement("section");
      section.className = "cat-section";
      section.id = "category-" + categoryIndex;
      section.dataset.categoryIndex = String(categoryIndex);
      setCategoryTheme(section, meta);
      section.innerHTML = '<header class="cat-header"><span class="cat-code">' + pad(categoryIndex + 1) + " / " + escapeHtml(meta.code) + '</span><div><h2>' + escapeHtml(category.cat) + "</h2><p>" + escapeHtml(meta.description) + "</p></div></header>";

      category.topics.forEach((topic) => {
        const topicSection = document.createElement("section");
        topicSection.className = "topic-section";
        topicSection.id = "topic-" + topic.num;
        topicSection.dataset.topic = String(topic.num);
        topicSection.dataset.categoryIndex = String(categoryIndex);
        topicSection.innerHTML = '<header class="topic-header"><div class="topic-title-wrap"><span class="topic-number">专题 ' + pad(topic.num) + '</span><h3>' + escapeHtml(topic.title) + '</h3></div><span class="topic-count">' + countEntries(topic) + " 个事项</span></header>";

        const body = document.createElement("div");
        body.className = "topic-body";
        topic.groups.forEach((group) => {
          if (group.heading) {
            const heading = document.createElement("h4");
            heading.className = "group-heading";
            heading.textContent = group.heading;
            body.appendChild(heading);
          }
          if (group.notes && group.notes.length) {
            const note = document.createElement("p");
            note.className = "group-note";
            note.textContent = group.notes.join(" ");
            body.appendChild(note);
          }
          group.entries.forEach((entry, entryIndex) => body.appendChild(buildEntry(entry, { category, categoryIndex, topic, group }, entryIndex + 1)));
        });
        topicSection.appendChild(body);
        section.appendChild(topicSection);
      });
      content.appendChild(section);
    });
  }

  function setActiveTopic(topicNumber, categoryIndex) {
    const topicValue = String(topicNumber);
    if (state.activeTopic === topicValue) return;
    state.activeTopic = topicValue;
    $$(".nav-topic").forEach((link) => {
      const active = link.dataset.topic === topicValue;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    $$(".nav-category").forEach((category) => category.classList.toggle("current", category.dataset.categoryIndex === String(categoryIndex)));
    const activeLink = $('.nav-topic[data-topic="' + topicValue + '"]');
    if (activeLink) {
      const parent = activeLink.closest(".nav-category");
      parent.classList.remove("collapsed");
      $(".nav-category-button", parent).setAttribute("aria-expanded", "true");
      activeLink.scrollIntoView({ block: "nearest" });
    }
  }

  function setupScrollTracking() {
    const topics = $$(".topic-section");
    let scheduled = false;
    const syncTopic = () => {
      scheduled = false;
      const readingLine = isMobile() ? 92 : 100;
      let current = topics[0];
      topics.forEach((topic) => {
        if (topic.getBoundingClientRect().top <= readingLine) current = topic;
      });
      if (current) setActiveTopic(current.dataset.topic, current.dataset.categoryIndex);
    };
    window.addEventListener("scroll", () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(syncTopic);
    }, { passive: true });
    syncTopic();

    const homeObserver = new IntersectionObserver((items) => {
      const onHome = items.some((item) => item.isIntersecting);
      $(".nav-home").classList.toggle("active", onHome);
    }, { threshold: .18 });
    homeObserver.observe($("#home"));
  }

  function clearHighlights() {
    $$("mark[data-search-mark]").forEach((mark) => mark.replaceWith(document.createTextNode(mark.textContent)));
  }

  function highlightText(element, term) {
    const text = element.textContent;
    const index = text.toLowerCase().indexOf(term.toLowerCase());
    if (index < 0) return;
    element.textContent = "";
    const mark = document.createElement("mark");
    mark.dataset.searchMark = "";
    mark.textContent = text.slice(index, index + term.length);
    element.append(document.createTextNode(text.slice(0, index)), mark, document.createTextNode(text.slice(index + term.length)));
  }

  function openSearchResult(item, term) {
    clearHighlights();
    setEntryOpen(item.wrapper, true);
    item.wrapper.classList.add("search-hit");
    highlightText(item.label, term);
    const matchingLedger = $$(".ledger-text", item.wrapper).find((node) => node.textContent.toLowerCase().includes(term.toLowerCase()));
    if (matchingLedger) highlightText(matchingLedger, term);
    item.wrapper.scrollIntoView({ behavior: "auto", block: "center" });
    setActiveTopic(item.context.topic.num, item.context.categoryIndex);
    history.replaceState(null, "", "#topic-" + item.context.topic.num);
    if (isMobile()) closeSidebar();
    window.clearTimeout(state.highlightTimer);
    state.highlightTimer = window.setTimeout(() => {
      item.wrapper.classList.remove("search-hit");
      clearHighlights();
    }, 2400);
  }

  function setupSearch() {
    const input = $("#search");
    const status = $("#searchStatus");
    const results = $("#searchResults");
    const clear = $("#clearSearch");

    function update() {
      const rawTerm = input.value.trim();
      const term = rawTerm.toLowerCase();
      clear.hidden = !term;
      results.innerHTML = "";
      if (!term) {
        status.textContent = "输入关键词快速定位";
        results.hidden = true;
        return;
      }

      const matches = state.entries.filter((item) => item.searchText.includes(term));
      status.textContent = matches.length ? "找到 " + matches.length + " 个匹配事项" : "未找到匹配内容";
      results.hidden = false;
      if (!matches.length) {
        results.innerHTML = '<p class="search-empty">没有找到“' + escapeHtml(rawTerm) + '”相关分录，请尝试更短的关键词。</p>';
        return;
      }

      matches.slice(0, 40).forEach((item) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "search-result";
        button.innerHTML = "<strong>" + escapeHtml(item.entry.name) + "</strong><span>" + escapeHtml(item.context.category.cat + " > " + item.context.topic.title + " > " + item.entry.name) + "</span>";
        button.addEventListener("click", () => openSearchResult(item, rawTerm));
        results.appendChild(button);
      });
      if (matches.length > 40) {
        const more = document.createElement("p");
        more.className = "search-empty";
        more.textContent = "仅显示前 40 项，请继续细化关键词。";
        results.appendChild(more);
      }
    }

    input.addEventListener("input", update);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const first = $(".search-result", results);
        if (first) first.click();
      }
      if (event.key === "Escape") {
        input.value = "";
        update();
      }
    });
    clear.addEventListener("click", () => {
      input.value = "";
      update();
      input.focus();
    });
  }

  function isMobile() {
    return window.matchMedia("(max-width: 760px)").matches;
  }

  function updateSidebarAria(open) {
    $("#sidebar").setAttribute("aria-hidden", String(!open));
    $("#sidebarToggle").setAttribute("aria-expanded", String(open));
    $("#sidebarToggle").setAttribute("aria-label", open ? "收起分录目录" : "打开分录目录");
  }

  function openSidebar() {
    if (isMobile()) {
      document.body.classList.add("drawer-open", "no-scroll");
      updateSidebarAria(true);
      return;
    }
    document.body.classList.remove("sidebar-collapsed");
    localStorage.setItem("accountingTool.sidebarCollapsed", "false");
    updateSidebarAria(true);
  }

  function closeSidebar() {
    if (isMobile()) {
      document.body.classList.remove("drawer-open", "no-scroll");
      updateSidebarAria(false);
      return;
    }
    document.body.classList.add("sidebar-collapsed");
    localStorage.setItem("accountingTool.sidebarCollapsed", "true");
    updateSidebarAria(false);
  }

  function toggleSidebar() {
    const open = isMobile() ? document.body.classList.contains("drawer-open") : !document.body.classList.contains("sidebar-collapsed");
    if (open) closeSidebar();
    else openSidebar();
  }

  function setupControls() {
    $("#sidebarToggle").addEventListener("click", toggleSidebar);
    $("#sidebarClose").addEventListener("click", closeSidebar);
    $("#sidebarMask").addEventListener("click", closeSidebar);
    $("#inlineDirectoryButton").addEventListener("click", openSidebar);
    $("#expandAll").addEventListener("click", () => state.entries.forEach((item) => setEntryOpen(item.wrapper, true)));
    $("#collapseAll").addEventListener("click", () => state.entries.forEach((item) => setEntryOpen(item.wrapper, false)));
    $(".nav-home").addEventListener("click", () => { if (isMobile()) closeSidebar(); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && document.body.classList.contains("drawer-open")) closeSidebar();
    });
    window.addEventListener("resize", () => {
      document.body.classList.remove("drawer-open", "no-scroll");
      const open = isMobile() ? false : !document.body.classList.contains("sidebar-collapsed");
      updateSidebarAria(open);
    });
  }

  function restoreSidebar() {
    document.body.classList.remove("drawer-open", "no-scroll");
    if (isMobile()) {
      document.body.classList.remove("sidebar-collapsed");
      updateSidebarAria(false);
      return;
    }
    const collapsed = localStorage.getItem("accountingTool.sidebarCollapsed") === "true";
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    updateSidebarAria(!collapsed);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderOverview(DATA);
    renderSidebar(DATA);
    renderContent(DATA);
    setupSearch();
    setupControls();
    setupScrollTracking();
    restoreSidebar();
  });
})();
