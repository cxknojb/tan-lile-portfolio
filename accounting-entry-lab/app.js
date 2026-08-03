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

  function collectText(value, output) {
    const result = output || [];
    if (typeof value === "string") result.push(value);
    else if (Array.isArray(value)) value.forEach((item) => collectText(item, result));
    else if (value && typeof value === "object") Object.values(value).forEach((item) => collectText(item, result));
    return result;
  }

  function categoryMeta(name) {
    return CATEGORY_META[name] || { code: "ACCOUNTING", description: "该类别下的常见会计业务处理。", color: "#6687a2", soft: "#e8eef2" };
  }

  function setCategoryTheme(element, meta) {
    element.style.setProperty("--cat-color", meta.color);
    element.style.setProperty("--cat-soft", meta.soft);
  }

  function wrapNotes(plain) {
    return String(plain).replace(/【([^】]+)】/g, '<span class="lr-note">【$1】</span>');
  }

  function formatLedgerHtml(rawText) {
    const sourceLines = String(rawText || "")
      .replace(/\r/g, "")
      .split("\n")
      .flatMap((rawLine) => rawLine.trim().split(/(?=(?:借|贷)[：:])/g));
    const out = [];
    let inDirection = false;
    sourceLines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        out.push('<div class="lr-gap"></div>');
        inDirection = false;
        return;
      }
      const direction = line.match(/^(借|贷)[：:]\s*(.*)$/);
      if (direction) {
        out.push(
          '<div class="lr-line lr-dir-line">' +
            '<span class="lr-dir">' + direction[1] + '：</span>' +
            '<span class="lr-acc">' + wrapNotes(escapeHtml(direction[2])) + '</span>' +
          '</div>'
        );
        inDirection = true;
        return;
      }
      const explanatory = /[：:]$/.test(line) || /^(同时|期初|各期|批准前|批准后|确认收入|结转成本|盘盈|盘亏|计提|转回|处置|摊销|支付|达到|报废|资本性|费用性|购买|注)/.test(line);
      if (explanatory) {
        out.push('<div class="lr-line lr-head">' + wrapNotes(escapeHtml(line)) + '</div>');
        inDirection = false;
        return;
      }
      if (/^【.+】$/.test(line) || /[。.]$/.test(line)) {
        out.push('<div class="lr-line lr-note-line">' + wrapNotes(escapeHtml(line)) + '</div>');
        inDirection = false;
        return;
      }
      out.push(
        '<div class="lr-line lr-sub">' +
          '<span class="lr-acc">' + wrapNotes(escapeHtml(line)) + '</span>' +
        '</div>'
      );
      inDirection = true;
    });
    return out.join("");
  }

  function formatNarrativeHtml(rawText) {
    return String(rawText || "")
      .replace(/\r/g, "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => '<div class="lr-line lr-narrative">' + wrapNotes(escapeHtml(line)) + '</div>')
      .join("");
  }

  function semanticRows(entry) {
    return entry.rows || [];
  }

  function renderLedgerRow(item) {
    const block = document.createElement("section");
    block.className = "ledger-row";

    if (item.labels.length) {
      const path = document.createElement("div");
      path.className = "ledger-row-path";
      path.innerHTML = item.labels.map((label) => "<span>" + escapeHtml(label) + "</span>").join('<i aria-hidden="true">›</i>');
      block.appendChild(path);
    }

    const grid = document.createElement("div");
    grid.className = "ledger-grid";
    grid.style.setProperty("--columns", Math.min(item.columns.length || 1, 3));
    item.columns.forEach((column) => {
      const columnBlock = document.createElement("div");
      columnBlock.className = "ledger-column ledger-column--" + (column.kind || "ledger");
      if (column.heading) {
        const heading = document.createElement("div");
        heading.className = "ledger-column-heading";
        heading.textContent = column.heading;
        columnBlock.appendChild(heading);
      }
      const text = document.createElement("div");
      text.className = "ledger-text ledger-text--" + (column.kind || "ledger");
      text.innerHTML = column.kind === "ledger" ? formatLedgerHtml(column.text) : formatNarrativeHtml(column.text);
      if (column.notes && column.notes.length) {
        text.innerHTML += '<div class="ledger-attached-notes">' + column.notes.map((note) => wrapNotes(escapeHtml(note))).join(" ") + '</div>';
      }
      columnBlock.appendChild(text);
      grid.appendChild(columnBlock);
    });
    if (item.columns.length) block.appendChild(grid);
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

    const searchText = collectText([context.category.cat, context.topic.title, context.group.headings || [], context.group.notes || [], entry.name, entry.rows || []])
      .join(" ").toLowerCase();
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
        let previousHeadings = [];
        topic.groups.forEach((group) => {
          const headings = group.headings || [];
          let sharedDepth = 0;
          while (sharedDepth < headings.length && headings[sharedDepth] === previousHeadings[sharedDepth]) sharedDepth += 1;
          headings.slice(sharedDepth).forEach((text, offset) => {
            const headingIndex = sharedDepth + offset;
            const heading = document.createElement(headingIndex === 0 ? "h4" : "h5");
            heading.className = headingIndex === 0 ? "group-heading" : "group-subheading";
            heading.textContent = text;
            body.appendChild(heading);
          });
          previousHeadings = headings;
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

  function highlightTerm(root, term) {
    const lower = String(term || "").toLowerCase();
    if (!lower) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const idx = node.nodeValue.toLowerCase().indexOf(lower);
      if (idx >= 0) {
        const range = document.createRange();
        try {
          range.setStart(node, idx);
          range.setEnd(node, idx + lower.length);
          const mark = document.createElement("mark");
          mark.dataset.searchMark = "";
          range.surroundContents(mark);
        } catch (e) { /* ignore cross-node matches */ }
        return;
      }
    }
  }

  function highlightText(element, term) {
    highlightTerm(element, term);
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
