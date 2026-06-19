// public/site-helper.js
(function () {
  "use strict";

  // --- 配置数据 ---
  var CONFIG = {
    siteUrl: "https://site-main-hth.com.cn",
    keywords: ["华体会", "体育赛事", "活动提醒", "会员专区"],
    tips: [
      "使用前请确认网络连接稳定",
      "推荐使用 Chrome 或 Firefox 最新版本",
      "部分功能需登录账户",
      "页面内容可能因维护临时调整"
    ],
    badgeColors: ["#4A90D9", "#7B68EE", "#E67E22", "#2ECC71"]
  };

  // --- 工具函数 ---
  function createElement(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function appendChildren(parent) {
    for (var i = 1; i < arguments.length; i++) {
      if (arguments[i]) parent.appendChild(arguments[i]);
    }
    return parent;
  }

  // --- 生成关键词徽章 ---
  function buildBadge(keyword, index) {
    var badge = createElement("span", "helper-badge", keyword);
    var color = CONFIG.badgeColors[index % CONFIG.badgeColors.length];
    badge.style.backgroundColor = color;
    badge.style.color = "#fff";
    badge.style.padding = "4px 12px";
    badge.style.borderRadius = "14px";
    badge.style.fontSize = "0.85em";
    badge.style.margin = "4px 6px 4px 0";
    badge.style.display = "inline-block";
    return badge;
  }

  function renderBadges(container) {
    CONFIG.keywords.forEach(function (kw, idx) {
      container.appendChild(buildBadge(kw, idx));
    });
  }

  // --- 生成提示卡片 ---
  function buildTipCard(tipText) {
    var card = createElement("div", "helper-tip-card");
    var icon = createElement("span", "helper-tip-icon", "💡");
    var text = createElement("span", "helper-tip-text", tipText);
    card.appendChild(icon);
    card.appendChild(text);
    card.style.padding = "8px 14px";
    card.style.margin = "6px 0";
    card.style.background = "#f9f9ff";
    card.style.borderLeft = "4px solid #4A90D9";
    card.style.borderRadius = "6px";
    card.style.fontSize = "0.95em";
    return card;
  }

  function renderTips(container) {
    CONFIG.tips.forEach(function (tip) {
      container.appendChild(buildTipCard(tip));
    });
  }

  // --- 生成访问说明 ---
  function buildAccessNotice() {
    var notice = createElement("div", "helper-access-notice");
    var title = createElement("h3", "helper-notice-title", "访问说明");
    var urlPara = createElement("p", "helper-notice-url", "官方网址：");
    var urlLink = createElement("a", "helper-url-link", CONFIG.siteUrl);
    urlLink.href = CONFIG.siteUrl;
    urlLink.target = "_blank";
    urlLink.style.color = "#2E86C1";
    urlLink.style.textDecoration = "underline";
    urlPara.appendChild(urlLink);

    var desc = createElement("p", "helper-notice-desc", "本页面提供关键词和提示信息，帮助您快速了解站点功能。");

    appendChildren(notice, title, urlPara, desc);
    return notice;
  }

  // --- 主渲染 ---
  function renderHelper() {
    // 避免重复渲染
    if (document.getElementById("site-helper-root")) return;

    var root = createElement("div", "site-helper-root");
    root.id = "site-helper-root";
    root.style.position = "fixed";
    root.style.bottom = "20px";
    root.style.right = "20px";
    root.style.zIndex = "99999";
    root.style.maxWidth = "360px";
    root.style.background = "#ffffff";
    root.style.border = "1px solid #ddd";
    root.style.borderRadius = "12px";
    root.style.boxShadow = "0 4px 16px rgba(0,0,0,0.12)";
    root.style.padding = "18px 20px";
    root.style.fontFamily = "system-ui, -apple-system, sans-serif";
    root.style.fontSize = "14px";
    root.style.lineHeight = "1.5";
    root.style.color = "#333";

    // 折叠按钮
    var toggleBtn = createElement("button", "helper-toggle", "✕");
    toggleBtn.style.position = "absolute";
    toggleBtn.style.top = "8px";
    toggleBtn.style.right = "10px";
    toggleBtn.style.border = "none";
    toggleBtn.style.background = "transparent";
    toggleBtn.style.fontSize = "18px";
    toggleBtn.style.cursor = "pointer";
    toggleBtn.style.padding = "0 4px";
    toggleBtn.addEventListener("click", function () {
      root.style.display = (root.style.display === "none") ? "block" : "none";
    });
    root.appendChild(toggleBtn);

    // 标题
    var header = createElement("div", "helper-header");
    header.textContent = "站点助手";
    header.style.fontWeight = "600";
    header.style.fontSize = "1.1em";
    header.style.marginBottom = "12px";
    root.appendChild(header);

    // 关键词区
    var badgeContainer = createElement("div", "helper-badges");
    badgeContainer.style.marginBottom = "14px";
    renderBadges(badgeContainer);
    root.appendChild(badgeContainer);

    // 提示卡片区
    var tipContainer = createElement("div", "helper-tips");
    renderTips(tipContainer);
    root.appendChild(tipContainer);

    // 访问说明
    var notice = buildAccessNotice();
    root.appendChild(notice);

    // 临时隐藏按钮（重新显示）
    var reShowBtn = createElement("button", "helper-reshow", "重新打开");
    reShowBtn.style.marginTop = "12px";
    reShowBtn.style.padding = "4px 12px";
    reShowBtn.style.border = "1px solid #aaa";
    reShowBtn.style.borderRadius = "6px";
    reShowBtn.style.background = "#f0f0f0";
    reShowBtn.style.cursor = "pointer";
    reShowBtn.style.fontSize = "0.85em";
    reShowBtn.addEventListener("click", function () {
      root.style.display = "block";
    });
    root.appendChild(reShowBtn);

    document.body.appendChild(root);
  }

  // --- 初始化 ---
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderHelper);
  } else {
    renderHelper();
  }
})();