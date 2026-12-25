/* =========================================================
   site.js ── 各分頁共用的版面程式（平常不用改；文字請改 content.js）
   ---------------------------------------------------------
   每個分頁的 <body data-page="..."> 決定要畫哪些區塊：
     home        首頁：首屏、關注領域、歷程（路線圖＋最新近況）
     experience  經歷
     work        代表作
     media       媒體
     notfound    找不到頁面（404.html）
   頁首（導覽、語言、CV）與頁尾（聯絡）所有分頁共用，只寫在這裡一份。

   ★ 分頁清單只維護在下面的 PAGES。新增分頁時：
     1. 在 PAGES 加一行
     2. 複製一個 *.html，改 <title> 和 data-page
     3. 在 content.js 的 pageInfo 加一行說明（給搜尋引擎與分享預覽）
     建置（tools/build.mjs）、前後對照（tools/preview.mjs）、sitemap.xml 都會自己找到新分頁，不用另外改。

   ★ 預先產生的頁面（tools/build.mjs 在 GitHub 上建置時，把畫好的內容直接寫進 HTML，
     讓搜尋引擎和社群預覽不用跑程式也看得到）：這裡一開始會把那份內容清掉、
     再照目前語言重畫一次，所以結果一樣，只是英文模式會換成英文。

   ★ 站內連結一律用「/」開頭，404 頁在任何網址下才不會壞。
   ========================================================= */
(function () {
  var U = window.UTIL, S = U.S, L = U.getLang(), t = U.t, esc = U.esc;
  var page = document.body.getAttribute("data-page") || "home";

  /* 清掉預先產生的內容，避免重畫後出現兩份頁首頁尾 */
  document.querySelectorAll("header.topbar, footer.contact, script[type='application/ld+json']").forEach(function (el) { el.remove(); });
  var EN = L === "en";
  function tx(zh, en) { return EN ? en : zh; }
  document.documentElement.lang = EN ? "en" : "zh-Hant";

  /* 動畫：系統設定「減少動態效果」的人不播。
     .anim 掛在 <html> 上，所有「先藏起來、進畫面才浮現」的樣式都以它為前提，
     沒有 JavaScript 或關掉動畫時內容一律直接顯示。 */
  var ANIM = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  document.documentElement.classList.toggle("anim", ANIM);

  var PAGES = [
    { id: "experience", href: "/experience.html", zh: "經歷",     en: "Experience" },
    { id: "work",       href: "/work.html",       zh: "代表作",   en: "Work" },
    { id: "media",      href: "/media.html",      zh: "媒體",     en: "Media" }
  ];

  /* ---------- 給搜尋引擎與分享預覽看的資料（<head>） ----------
     標題、說明、正式網址都在這裡填：說明取自 content.js 的 pageInfo，網址用 common.js 的 SITE_URL。
     建置時這些會直接寫進發布的 HTML，所以各 *.html 不用（也不要）自己寫。404 頁不填。 */
  (function setHead() {
    if (page === "notfound") return;
    var cur = PAGES.filter(function (p) { return p.id === page; })[0];
    if (!cur && page !== "home") return;
    var site = S.name.zh + " " + S.name.en;
    var title = cur ? tx(cur.zh, cur.en) + "｜" + site : site;
    var desc = t((S.pageInfo || {})[page], L) || t(S.summary, L) || "";
    var url = U.SITE_URL + (cur ? cur.href.replace(/^\//, "") : "");
    function set(tag, key, name, attr, value) {
      var el = document.head.querySelector(tag + "[" + key + '="' + name + '"]');
      if (!el) { el = document.createElement(tag); el.setAttribute(key, name); document.head.appendChild(el); }
      el.setAttribute(attr, value);
    }
    document.title = title;
    set("meta", "name", "description", "content", desc);
    set("link", "rel", "canonical", "href", url);
    set("meta", "property", "og:title", "content", title);
    set("meta", "property", "og:description", "content", desc);
    set("meta", "property", "og:url", "content", url);
    set("meta", "property", "og:image", "content", U.SITE_URL + "assets/og.jpg");
  })();

  /* 正式 CV 的 PDF：GitHub 每次建置時自動產生（tools/build.mjs）。
     download 是對方存檔時看到的檔名。 */
  var CV_PDF = EN ? { href: "/cv/alan-yu-cv-en.pdf", name: "Alan_Yu_CV.pdf" }
                  : { href: "/cv/yuboan-cv-zh.pdf", name: "游博安_CV.pdf" };
  /* CV 的定位（2026-11-02）：CV 就是投履歷時附的那份 PDF，網站只提供最新版（經歷頁上方「下載正式 CV」）。
     可勾選選項的 cv.html 是使用者自己的工具，網站上不連結（網址 /cv.html 仍可用，不給搜尋引擎收錄）。 */

  /* ---------- 頁首 ---------- */
  var nav = PAGES.map(function (p) {
    return '<a class="navlink' + (p.id === page ? " is-current" : "") + '" href="' + p.href + '"' +
      (p.id === page ? ' aria-current="page"' : "") + ">" + esc(EN ? p.en : p.zh) + "</a>";
  }).join("");
  var header = document.createElement("header");
  header.className = "topbar";
  header.innerHTML =
    '<a class="skip" href="#main">' + tx("跳到主要內容", "Skip to content") + "</a>" +
    '<div class="wrap"><a class="brand" href="/">' + esc(S.name.zh) + "<span>" + esc(S.name.en) + "</span></a>" +
    '<nav class="topnav" aria-label="' + tx("主選單", "Main") + '">' + nav +
    (U.ENGLISH ? '<button class="lang-btn" type="button" id="langBtn">' + (EN ? "中文" : "EN") + "</button>" : "") +
    "</nav></div>";
  document.body.insertBefore(header, document.body.firstChild);
  if (U.ENGLISH) document.getElementById("langBtn").onclick = function () { U.setLang(EN ? "zh" : "en"); };

  var main = document.getElementById("main");

  /* ---------- 小工具 ---------- */
  function block(id, title, inner, washed) {
    return '<section class="block' + (washed ? " washed" : "") + '" id="' + id + '"><div class="wrap">' +
      '<div class="block-head" data-reveal><h2 class="block-title">' + esc(title) + "</h2></div>" + inner + "</div></section>";
  }
  function setTitle(title) { document.title = (title ? title + "｜" : "") + S.name.zh + " " + S.name.en; }
  /* 路線與站點：line 決定顏色；期間有「今」＝實心（現在進行中） */
  function lineOf(x) { return (x && x.line) || "none"; }
  /* 一筆經歷可以有多個職務（roles）；舊格式（直接寫 role/period）也照樣能用 */
  function rolesOf(it) { return it.roles ? U.visible(it.roles, "web") : [{ role: it.role, period: it.period, points: it.points, station: it.station }]; }
  function isNow(x) {
    if (x && x.roles) return x.roles.some(function (r) { return r.show !== false && /今/.test(r.period || ""); });
    return /今/.test((x && x.period) || "");
  }
  function dot(x, now) { return '<span class="dot' + (now ? " is-now" : "") + '" data-line="' + lineOf(x) + '" aria-hidden="true"></span>'; }
  /* 期間開頭的年月，用來排序：「2023.09 – 2026.01」→ 202309 */
  function startKey(p) { var m = String(p || "").match(/(\d{4})(?:\.(\d{1,2}))?/); return m ? (+m[1]) * 100 + (+(m[2] || 0)) : 0; }
  /* 每筆經歷的錨點 id（路線圖站點連過去用）：依組織中文名產生，名字不變 id 就不變 */
  function idOf(it) {
    var str = t(it.org, "zh"), h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return "e" + h.toString(36);
  }
  /* 路線名稱（色弱也看得懂：顏色之外一定有文字） */
  function lineName(line) {
    var f = U.visible(S.focus, "web").filter(function (x) { return x.line === line; })[0];
    return f ? t(f.title, L) : "";
  }
  /* 組織圓章：有 logo 用標誌圖檔，沒有就顯示 mark 簡稱 */
  function orgMark(it) {
    var inner = it.logo
      ? '<img src="/' + esc(String(it.logo).replace(/^\//, "")) + '" alt="" loading="lazy">'
      : '<span>' + esc(it.mark || t(it.org, "zh").charAt(0)) + "</span>";
    var long = !it.logo && String(it.mark || "").length > 2;
    return '<span class="org-mark' + (isNow(it) ? " is-now" : "") + (it.logo ? " has-logo" : "") + (long ? " is-long" : "") + '" data-line="' + lineOf(it) + '" aria-hidden="true">' + inner + "</span>";
  }

  /* 圖例：三條路線的名稱取自 content.js 的 focus */
  function legend(cls, withEvents) {
    var items = U.visible(S.focus, "web").filter(function (f) { return f.line; }).map(function (f) {
      return '<span data-line="' + f.line + '">' + (cls === "route-legend" ? "" : dot(f, true)) + esc(t(f.title, L)) + "</span>";
    }).join("");
    return items ? '<div class="' + cls + '">' + items + (cls === "route-legend" ? (withEvents ? '<span class="ev">' + tx("近況", "Updates") + "</span>" : "") + '<span class="now">' + tx("最新一站", "Latest") + "</span>" : "") + "</div>" : "";
  }

  /* 求職狀態輪播：content.js 的 seekingRotate 有寫時，「{}」換成輪流出現的職缺類型。
     沒有動畫（減少動態效果、搜尋引擎）時照樣顯示完整的 seeking 句子 */
  function seekingHtml(seek) {
    var rot = t(S.seekingRotate && S.seekingRotate.text ? S.seekingRotate.text : null, L);
    var words = S.seekingRotate && S.seekingRotate.words ? (S.seekingRotate.words[L] || S.seekingRotate.words.zh || []) : [];
    if (!rot || rot.indexOf("{}") < 0 || !words.length) return esc(seek);
    var parts = rot.split("{}");
    return '<span class="seek-static">' + esc(seek) + '</span><span class="seek-rot" aria-hidden="true">' + esc(parts[0]) +
      '<span class="rot">' + words.map(function (w, i) { return '<span class="rot-w' + (i ? "" : " is-on") + '">' + esc(w) + "</span>"; }).join("") + "</span>" + esc(parts[1] || "") + "</span>";
  }
  /* 簡介關鍵字：content.js 的 highlights 裡的詞，包成螢光筆劃記（第一次出現的那一處） */
  function highlight(text) {
    var out = esc(text), hs = (S.highlights && (S.highlights[L] || S.highlights.zh)) || [];
    hs.forEach(function (h, i) { var e = esc(h); var k = out.indexOf(e); if (h && k >= 0) out = out.slice(0, k) + '<mark class="hl" style="--h:' + i + '">' + e + "</mark>" + out.slice(k + e.length); });
    return out;
  }

  /* 一個點是一票：把每場投票的票數畫成一顆顆圓點（canvas），第一場深藍、第二場紅。
     有動畫時，捲到才從第一票畫到最後一票；沒有動畫（減少動態效果、自動化瀏覽器）時直接畫滿。
     票數寫在旁邊的文字裡，canvas 只是圖，螢幕閱讀器不讀。 */
  function drawVotesAll() {
    [].forEach.call(document.querySelectorAll(".votes[data-votes]"), function (box) {
      var cv = box.querySelector("canvas"), ns = box.getAttribute("data-votes").split(",").map(Number);
      var total = ns.reduce(function (a, b) { return a + b; }, 0);
      if (!cv || !cv.getContext || !total) return;
      var css = getComputedStyle(document.documentElement);
      var colors = [css.getPropertyValue("--navy").trim() || "#000024", css.getPropertyValue("--accent").trim() || "#e60012"];
      var shown = total, W = 0;
      function paint() {
        W = box.clientWidth; if (!W) return;
        var pitch = W >= 700 ? 6 : W / 100, cols = Math.max(1, Math.floor(W / pitch)), rows = Math.ceil(total / cols);
        var dpr = Math.min(2, window.devicePixelRatio || 1), H = Math.ceil(rows * pitch);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + "px";
        var g = cv.getContext("2d"); g.scale(dpr, dpr);
        var r = pitch * 0.32, i = 0, n = Math.round(shown);
        for (var k = 0, edge = 0; k < ns.length; k++) {
          edge += ns[k]; g.fillStyle = colors[k % colors.length]; g.beginPath();
          for (; i < Math.min(edge, n); i++) { var x = (i % cols + 0.5) * pitch, y = (Math.floor(i / cols) + 0.5) * pitch; g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832); }
          g.fill();
        }
      }
      var timer; window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(function () { if (box.clientWidth !== W) paint(); }, 150); });
      if (ANIM && !navigator.webdriver && "IntersectionObserver" in window) {
        shown = 0; paint();
        var io = new IntersectionObserver(function (es) {
          if (!es[0].isIntersecting) return; io.disconnect();
          var t0 = performance.now(), dur = 1800;
          (function step(now) { var p = Math.min(1, (now - t0) / dur); shown = total * (1 - Math.pow(1 - p, 3)); paint(); if (p < 1) requestAnimationFrame(step); })(t0);
        }, { rootMargin: "0px 0px -15% 0px" });
        io.observe(box);
      } else paint();
    });
  }

  /* ---------- 首頁 ---------- */
  function renderHome() {
    setTitle("");
    var roles = U.visible(S.roles, "web").map(function (r) {
      var s = t(r, L), org = s, role = "";
      if (EN) { var i = s.indexOf(", "); if (i > 0) { role = s.slice(0, i); org = s.slice(i + 2); } }
      else { var j = s.lastIndexOf("　"); if (j > 0) { org = s.slice(0, j).trim(); role = s.slice(j + 1).trim(); } }
      return "<li>" + dot(r, true) + '<span class="org">' + esc(org) + '</span><span class="role">' + esc(role) + "</span></li>";
    }).join("");
    var tl = t(S.tagline, L);
    var seek = t(S.seeking, L);

    /* 職涯路線圖（歷程與近況整合在同一條線上，2026-11-02）：
       大站＝經歷裡有 station 的職務，依開始年月排列；
       小站＝近況（content.js 的 news），依日期插進大站之間；最後一個點是「最新一站」 */
    var stations = [];
    (S.groups || []).forEach(function (g) {
      if (g.show === false || g.web === false) return;
      U.visible(g.items, "web").forEach(function (it) {
        rolesOf(it).forEach(function (r) {
          if (r.station) stations.push({ org: it.org, line: it.line, item: it, station: r.station, role: r.role, period: r.period, k: startKey(r.period) });
        });
      });
    });
    var events = U.visible(S.news, "web").map(function (n) {
      return { ev: n, line: n.line || "", k: startKey(String(n.date || "").replace("-", ".")) };
    });
    var stops = stations.concat(events).sort(function (a, b) { return a.k - b.k || (a.ev ? 1 : 0) - (b.ev ? 1 : 0); });
    /* 起點（content.js 的 routeStart）：排在最前面的小站，年份欄顯示 label */
    if (S.routeStart && t(S.routeStart.text, L)) stops.unshift({ ev: { date: t(S.routeStart.label, L), text: S.routeStart.text }, line: S.routeStart.line || "none", k: 0 });
    /* 小站沒寫 line 時，沿用前一個大站的路線色 */
    var lastLine = "";
    stops.forEach(function (s) { if (s.ev) { if (!s.line) s.line = lastLine; } else lastLine = s.line; });
    /* 路線分段上色：通往某一站的那一段，用那一站的路線色（像捷運圖）。大站都連到經歷頁的那一筆 */
    function stopHtml(it, i) {
      var here = i === stops.length - 1, ev = it.ev;
      var seg = i ? '<span class="seg" data-line="' + lineOf(it) + '"></span>' : "";
      var cls = "station" + (ev ? " is-event" : "") + (here ? " is-here" : "");
      if (ev) {
        var label = '<span class="dot" data-line="' + lineOf(it) + '" aria-hidden="true"></span><span class="y">' + esc(String(ev.date || "").replace("-", ".")) +
          '</span><span class="n">' + esc(t(ev.text, L)) + "</span>";
        return '<li class="' + cls + '" style="--i:' + i + '">' + seg +
          (ev.url ? '<a href="' + esc(ev.url) + '" target="_blank" rel="noopener">' + label + "</a>" : '<span class="stop">' + label + "</span>") + "</li>";
      }
      /* 站點預覽小卡：滑過（手機點一下）顯示組織標誌、全名、職稱與期間；最右邊兩站往左對齊，不超出畫面 */
      var card = '<span class="stop-card' + (i >= stops.length - 2 ? " is-flip" : "") + '" aria-hidden="true">' + orgMark(it.item) +
        '<span class="sc-body"><b>' + esc(t(it.org, L)) + "</b><span>" + esc(t(it.role, L)) + '</span><span class="sc-p">' + esc(U.period(it.period, L)) +
        (lineName(it.line) ? "　" + esc(lineName(it.line)) : "") + '</span><span class="sc-go">' + tx("看經歷 →", "See experience →") + "</span></span></span>";
      return '<li class="' + cls + '" style="--i:' + i + '">' + seg +
        '<a href="/experience.html#' + idOf(it.item) + '" aria-label="' + esc(t(it.station, L) + "：" + t(it.org, L) + "　" + t(it.role, L) + "　" + U.period(it.period, L)) + '">' +
        dot(it, /今/.test(it.period || "")) + '<span class="y">' + String(it.k).slice(0, 4) + '</span><span class="n">' + esc(t(it.station, L)) + "</span>" + card + "</a></li>";
    }
    var route = stops.length ? '<div class="route" data-reveal aria-label="' + tx("經歷路線圖", "Career route") + '">' + legend("route-legend", events.length) +
      '<ol class="route-track" style="--n:' + stops.length + '">' + stops.map(stopHtml).join("") + "</ol></div>" : "";

    /* 首頁首屏（2026-11-28 改版，使用者要求）：
       姓名（最大）→ 信念句（第二層）→ 求職一句；右邊是本人照片（content.js 的 photo，裁成圓形）。
       取代 2026-11-11 版「姓名小、信念句最大、卡通點陣頭像」。 */
    var belief = t(S.belief, L).replace(/。$/, "");   /* 句尾的句號由紅色圓點代替（style.css .belief） */
    var bi = belief.indexOf("，");
    var beliefHtml = (!EN && bi > 0) ? "<span>" + esc(belief.slice(0, bi + 1)) + "</span><span>" + esc(belief.slice(bi + 1)) + "</span>" : esc(belief);
    var photo = S.photo ? '<div class="lead-photo"><img src="/' + esc(String(S.photo).replace(/^\//, "")) + '" alt="' + esc(tx("游博安的照片", "Photo of Alan Yu")) +
        '" width="900" height="1200" fetchpriority="high"></div>' : "";
    var html =
      '<section class="lead"><div class="wrap"><div class="lead-grid"><div class="lead-text">' +
        '<div class="who-name"><h1>' + esc(EN ? S.name.en : S.name.zh) + '</h1><span class="en">' + esc(EN ? S.name.zh : S.name.en) + "</span></div>" +
        (belief ? '<p class="belief">' + beliefHtml + "</p>" : "") +
        (tl ? '<p class="tagline">' + esc(tl) + "</p>" : "") +
        (seek ? '<p class="seeking"><span class="seeking-dot" aria-hidden="true"></span>' + esc(seek) + "</p>" : "") +
      "</div>" + photo + "</div></div></section>";

    /* 頁面內的連結按鈕：每一區看完，接到對應的分頁 */
    function goto(href, zh, en) {
      return '<p class="go" data-reveal><a class="go-btn" href="' + href + '"><span class="go-dot" aria-hidden="true"></span>' + esc(tx(zh, en)) + "</a></p>";
    }

    /* 信念句的證據：首屏下方一行（大字＋一兩句＋連結），不另加標題。有 votes 的才在下面畫整面圓點（drawVotesAll） */
    var ev = U.visible(S.evidence, "web");
    if (ev.length) html += '<section class="block proof" id="evidence"><div class="wrap"><div class="evidence">' + ev.map(function (e) {
      var big = e.num != null
        ? '<span class="count" data-count-to="' + esc(e.num) + '">' + esc(Number(e.num).toLocaleString("en-US")) + "</span><small>" + esc(t(e.unit, L)) + "</small>"
        : esc(t(e.big, L));
      var votes = "";
      if (e.votes && e.votes.length) {
        votes = '<div class="votes" data-votes="' + e.votes.map(function (v) { return +v.n || 0; }).join(",") + '"><canvas aria-hidden="true"></canvas>' +
          '<ul class="votes-legend">' + e.votes.map(function (v, k) {
            return '<li><span class="vdot v' + k + '" aria-hidden="true"></span>' + esc(t(v.label, L)) + "　<b>" + esc(Number(v.n).toLocaleString("en-US")) + "</b>" + tx(" 票", " votes") + "</li>";
          }).join("") + '<li class="votes-note">' + tx("一個點是一票", "One dot is one vote") + "</li></ul></div>";
      }
      return '<article class="ev' + (votes ? " has-votes" : "") + '" data-reveal><p class="ev-big">' + big + '</p><div class="ev-body"><p class="ev-text">' + esc(t(e.text, L)) + "</p>" +
        (e.link ? '<p class="ev-link"><a href="' + esc(e.link) + '">' + esc(t(e.linkText, L) || tx("看更多", "More")) + " →</a></p>" : "") + "</div>" + votes + "</article>";
    }).join("") + "</div></div></section>";

    /* 現在在做的事：現職（content.js 的 roles，順序照使用者排的） */
    if (roles) html += block("now", t(S.nowHeading, L), '<ul class="roles" data-reveal>' + roles + "</ul>", true);

    /* 歷程：一條路線就是全部（近況已經是路線上的小站） */
    if (route) html += block("history", tx("歷程", "Journey"), route + goto("/experience.html", "看完整經歷", "See full experience"));

    main.innerHTML = html;

    drawVotesAll();

    addPersonData();
  }

  /* ---------- 經歷：每一組是一段路線，條目是站點 ----------
     段落＝content.js 的 groups（學生自治、研究與教學、人本交通、學歷、其他）。
     每段內：主要經歷在前、次要（minor）在後；同一類「現職在前、過去在後」，其餘照 content.js 的順序。
     次要經歷先收起來，按「顯示其他」才出現。現職／過去用實心／空心圓章表示，不另加標籤。 */
  function renderExperience() {
    var title = tx("經歷", "Experience");
    setTitle(title);
    var groups = (S.groups || []).filter(function (g) { return g.show !== false && g.web !== false && U.visible(g.items, "web").length; });
    function ordered(items) {
      return items.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) {
        return (a.it.minor ? 1 : 0) - (b.it.minor ? 1 : 0) || (isNow(a.it) ? 0 : 1) - (isNow(b.it) ? 0 : 1) || a.i - b.i;
      }).map(function (x) { return x.it; });
    }
    function roleLine(r) { return esc(t(r.role, L)) + (r.period ? "　" + esc(U.period(r.period, L)) : ""); }
    function item(it, i) {
      /* 一個組織職務超過三個時，先顯示三個，其餘收合；content.js 寫 fold: false 的全部展開 */
      var rs = rolesOf(it), ROLES_SHOWN = it.fold === false ? 99 : 3;
      var rolesHtml = rs.map(function (r, ri) {
        var p = U.period(r.period, L), now = /今/.test(r.period || "");
        /* 經歷頁不放條列說明（docs/experience-rules.md 第 8 條）：points 只給 CV 用，細節放代表作 */
        var pts = "";
        return '<li class="exp-role' + (now ? " is-now" : "") + (ri >= ROLES_SHOWN ? " is-extra" : "") + '"><div class="exp-role-head"><span class="role-name">' + esc(t(r.role, L)) + "</span>" +
          (p ? '<span class="exp-period">' + esc(p) + "</span>" : "") + "</div>" +
          (pts ? '<ul class="item-points">' + pts + "</ul>" : "") + "</li>";
      }).join("");
      var more = it.more ? '<a class="exp-more" href="' + esc(it.more) + '">' + tx("完整過程見代表作", "See the full story") + " →</a>" : "";
      return '<li class="exp-item' + (it.minor ? " is-more is-minor" : "") + '" id="' + idOf(it) + '" data-reveal data-line="' + lineOf(it) + '" style="--i:' + i + '">' + orgMark(it) +
        '<div><div class="exp-head"><div class="item-main">' + esc(t(it.org, L)) + "</div></div>" +
        /* 只有一個職務也用同樣的圓點樣式，全頁每一行職務看起來一致 */
        '<ul class="exp-roles is-multi">' + rolesHtml + "</ul>" +
        (rs.length > ROLES_SHOWN ? '<button class="roles-more" type="button">' + tx("顯示其他 " + (rs.length - ROLES_SHOWN) + " 個職務", "Show " + (rs.length - ROLES_SHOWN) + " more roles") + "</button>" : "") +
        more + "</div></li>";
    }
    /* 橫跨兩段的經歷（also）：正式放在自己那段，另一段只放一行連結 */
    function alsoLines(g) {
      var out = [];
      groups.forEach(function (h) {
        if (h === g) return;
        U.visible(h.items, "web").forEach(function (it) {
          if (it.also !== g.key) return;
          var r = rolesOf(it)[0];
          out.push('<li class="exp-also" data-line="' + lineOf(it) + '"><a href="#' + idOf(it) + '">' + esc(t(it.org, L)) + "　" + (r ? roleLine(r) : "") + "</a>" +
            '<span class="exp-also-note">' + tx("見「" + t(h.title, L) + "」", "see " + t(h.title, L)) + "</span></li>");
        });
      });
      return out.join("");
    }
    /* 正式 CV 的下載只放在經歷頁（2026-11-02 使用者決定，頁首不放） */
    var cvBtn = '<p class="exp-cv"><a class="go-btn" href="' + CV_PDF.href + '" download="' + esc(CV_PDF.name) + '"><span class="go-dot" aria-hidden="true"></span>' + tx("下載正式 CV（PDF）", "Download CV (PDF)") + "</a></p>";
    /* 社會參與（groups 的 civic，2026-11-08）：一次性或短期的參與，不是有任期的職務。
       依 kind 分小類，每筆一行「活動｜身分」、日期靠右；圓點顏色用每筆自己的 line。 */
    var CIVIC_KINDS = [
      { k: "talk", zh: "受邀分享", en: "Invited Talks" },
      { k: "event", zh: "合作與活動", en: "Collaborations & Events" },
      { k: "training", zh: "研習與營隊", en: "Training & Camps" }
    ];
    function civicGroup(g) {
      var items = U.visible(g.items, "web");
      var subs = CIVIC_KINDS.map(function (c) {
        var rows = items.filter(function (it) { return it.kind === c.k; });
        if (!rows.length) return "";
        return '<h4 class="civic-kind">' + tx(c.zh, c.en) + '</h4><ul class="exp-roles is-multi civic-list">' + rows.map(function (it) {
          var p = U.period(it.period, L);
          /* 網站顯示短名（name）；正式全名（full）放在滑過時的提示，完整紀錄在 content.js */
          var full = t(it.full, L);
          return '<li class="exp-role civic-row" data-line="' + lineOf(it) + '"' + (full ? ' title="' + esc(full) + '"' : "") + '><div class="exp-role-head"><span class="role-name">' + esc(t(it.name, L)) +
            (t(it.role, L) ? '<span class="civic-role">' + esc(t(it.role, L)) + "</span>" : "") + "</span>" +
            (p ? '<span class="exp-period">' + esc(p) + "</span>" : "") + "</div></li>";
        }).join("") + "</ul>";
      }).join("");
      return '<div class="exp-group exp-civic" id="g-' + esc(g.key) + '" data-line="' + esc(g.line || "") + '">' +
        '<h3 class="exp-title">' + esc(t(g.title, L)) + "</h3>" + subs + "</div>";
    }
    var inner = cvBtn + '<div class="exp-grid">' + groups.map(function (g) {
      if (g.key === "civic") return civicGroup(g);
      var items = ordered(U.visible(g.items, "web"));
      /* 整段都是次要經歷（例：其他經歷與研習）時直接展開，不然那一段只剩一顆按鈕、看起來是空的 */
      var minorN = items.filter(function (it) { return it.minor; }).length, allMinor = minorN === items.length;
      return '<div class="exp-group' + (allMinor ? " show-all" : "") + '" id="g-' + esc(g.key || "") + '" data-line="' + esc(g.line || "") + '">' +
        '<h3 class="exp-title">' + esc(t(g.title, L)) + '</h3><ul class="exp-list">' + items.map(item).join("") + alsoLines(g) + "</ul>" +
        (minorN && !allMinor ? '<button class="more-btn" type="button" data-g="g-' + esc(g.key || "") + '">' +
          tx("顯示其他 " + minorN + " 筆", "Show " + minorN + " more") + "</button>" : "") +
      "</div>";
    }).join("") + "</div>";
    main.innerHTML = block("experience", title, inner);
    main.querySelectorAll(".more-btn[data-g]").forEach(function (b) {
      b.onclick = function () { document.getElementById(b.dataset.g).classList.add("show-all"); b.remove(); };
    });
    main.querySelectorAll(".roles-more").forEach(function (b) {
      b.onclick = function () { b.previousElementSibling.classList.add("show-extra"); b.remove(); };
    });
  }

  /* ---------- 代表作 ----------
     由上而下：分區標籤 → 故事（content.js 的 story）→ 其他代表作（works）→ 文章（writing）→ 海報與圖像（gallery）。
     story.style 是 "poster" 時，故事區就畫成原本的代表作卡片（整張海報縮圖）；"story" 時畫成一步一步的圖文。
     story.work 指到的那筆代表作，數字與連結接在故事後面，不在「其他代表作」重複。 */
  function src(p) { return "/" + esc(String(p || "").replace(/^\//, "")); }
  function figure(img, cls) {
    if (!img || !img.src) return "";
    return '<figure class="' + cls + '"><a href="' + src(img.src) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + src(img.src) +
      '" alt="' + esc(t(img.alt, L)) + '"></a>' + (t(img.caption, L) ? "<figcaption>" + esc(t(img.caption, L)) + "</figcaption>" : "") + "</figure>";
  }
  function paras(x) { return String(t(x, L) || "").split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""); }
  function workLinks(w) {
    var links = (w.links || []).filter(function (l) { return l.url; }).map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(t(l.label, L)) + "</a>";
    }).join("");
    return links ? '<div class="proof">' + links + "</div>" : "";
  }
  function workStats(w) {
    /* 數字（content.js 的 stats）：捲到時從 0 累加；沒有動畫時直接顯示 */
    return w.stats && w.stats.length ? '<dl class="work-stats">' + w.stats.map(function (st) {
      return '<div><dt><span class="count" data-count-to="' + esc(st.num) + '">' + esc(Number(st.num).toLocaleString("en-US")) + "</span><small>" + esc(t(st.unit, L)) + "</small></dt><dd>" + esc(t(st.label, L)) + "</dd></div>";
    }).join("") + "</dl>" : "";
  }
  function workCard(w) {
    var steps = (w.steps || []).map(function (s) { return "<li>" + esc(t(s, L)) + "</li>"; }).join("");
    return '<article class="work" data-reveal data-line="' + lineOf(w) + '"><div><h3>' + dot(w, true) + esc(t(w.title, L)) + '</h3><p class="desc">' + esc(t(w.text, L)) + "</p>" +
      workStats(w) + workLinks(w) +
      /* 作品圖（content.js 的 image）：縮圖，點開看原圖 */
      (w.image && w.image.src ? '<a class="work-img" href="' + src(w.image.src) + '" target="_blank" rel="noopener"><img loading="lazy" src="' +
        src(w.image.src) + '" alt="' + esc(t(w.image.alt, L)) + '"><span>' + esc(t(w.image.caption, L)) + "</span></a>" : "") + "</div>" +
      (steps ? '<ol class="steps">' + steps + "</ol>" : "") + "</article>";
  }
  /* 票數點陣：一個點＝一票（content.js 章節的 votes）。點畫在 canvas 上，數字與圖例另外寫成文字，
     不看圖也讀得到；canvas 在 drawVotes() 依實際寬度畫，視窗改變大小時重畫。 */
  function votesHTML(v) {
    if (!v || !v.length) return "";
    var total = v.reduce(function (a, x) { return a + (+x.num || 0); }, 0);
    var label = v.map(function (x) { return t(x.label, L) + " " + Number(x.num).toLocaleString("en-US"); }).join("、");
    return '<figure class="votes" data-reveal><canvas class="votes-canvas" role="img" aria-label="' + esc(tx("一個點代表一票：", "One dot per vote: ") + label) +
      '" data-votes="' + esc(JSON.stringify(v.map(function (x) { return { n: +x.num || 0, line: x.line || "none" }; }))) + '"></canvas>' +
      '<figcaption><b>' + Number(total).toLocaleString("en-US") + tx(" 票，一個點代表一票", " votes, one dot each") + "</b>" +
      v.map(function (x) { return '<span data-line="' + esc(x.line || "none") + '"><i aria-hidden="true"></i>' + esc(t(x.label, L)) + " " + Number(x.num).toLocaleString("en-US") + "</span>"; }).join("") +
      "</figcaption></figure>";
  }
  function drawVotes() {
    document.querySelectorAll(".votes-canvas").forEach(function (cv) {
      var data = JSON.parse(cv.getAttribute("data-votes") || "[]"), total = 0;
      data.forEach(function (d) { total += d.n; });
      var w = cv.parentNode.clientWidth; if (!w || !total) return;
      var gap = w < 500 ? 3.2 : 4.4, cols = Math.floor(w / gap), rows = Math.ceil(total / cols), h = Math.ceil(rows * gap);
      var dpr = window.devicePixelRatio || 1, ctx = cv.getContext("2d");
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + "px"; cv.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      var css = getComputedStyle(document.documentElement), i = 0;
      data.forEach(function (d) {
        ctx.fillStyle = css.getPropertyValue("--line-" + d.line).trim() || "#999";
        for (var k = 0; k < d.n; k++, i++) {
          ctx.beginPath(); ctx.arc((i % cols) * gap + gap / 2, Math.floor(i / cols) * gap + gap / 2, gap * 0.36, 0, 6.2832); ctx.fill();
        }
      });
    });
  }
  /* 成果狀態：實心＝已完成、半實心＝進行中、空心＝還沒解決（沿用路線圖的圓點語言） */
  function outcomesHTML(o) {
    if (!o || !o.length) return "";
    var names = { done: tx("已完成", "Done"), doing: tx("進行中", "In progress"), todo: tx("還沒解決", "Not yet") };
    return '<div class="outcomes" data-reveal>' + ["done", "doing", "todo"].map(function (k) {
      var rows = o.filter(function (x) { return x.status === k; });
      return rows.length ? '<div class="outcome-group is-' + k + '"><h5><span class="odot" aria-hidden="true"></span>' + names[k] + "</h5><ul>" +
        rows.map(function (x) { return "<li>" + esc(t(x.text, L)) + "</li>"; }).join("") + "</ul></div>" : "";
    }).join("") + "</div>";
  }
  function storyHTML(st, w) {
    var ch = U.visible(st.chapters, "web");
    return '<article class="story" data-line="' + lineOf(st) + '">' +
      '<header class="story-head" data-reveal><h3>' + esc(t(st.title, L)) + "</h3>" +
        (t(st.sub, L) ? '<p class="story-sub">' + esc(t(st.sub, L)) + "</p>" : "") + "</header>" +
      figure(st.hero, "story-hero") +
      /* 我負責的事：和團隊成果分開，讓讀者看得出個人角色 */
      (st.role && st.role.length ? '<aside class="story-role" data-reveal><h4>' + tx("我負責的事", "My role") + "</h4><ul>" +
        st.role.map(function (r) { return "<li>" + esc(t(r, L)) + "</li>"; }).join("") + "</ul></aside>" : "") +
      (t(st.lead, L) ? '<div class="story-lead" data-reveal>' + paras(st.lead) + "</div>" : "") +
      '<ol class="story-chapters">' + ch.map(function (c, i) {
        return '<li class="chapter" id="ch-' + (i + 1) + '" data-reveal><div class="chapter-text"><h4><span class="chapter-n">' +
          String(i + 1).padStart(2, "0") + "</span>" + esc(t(c.heading, L)) + "</h4>" + paras(c.text) + "</div>" +
          votesHTML(c.votes) + outcomesHTML(c.outcomes) + figure(c.image, "chapter-img") + "</li>";
      }).join("") + "</ol>" +
      (t(st.quote, L) ? '<blockquote class="story-quote" data-reveal>' + esc(t(st.quote, L)) + "</blockquote>" : "") +
      (w ? '<div class="story-foot" data-reveal>' + workStats(w) + workLinks(w) + "</div>" : "") +
      "</article>";
  }
  function renderWork() {
    var title = tx("代表作", "Selected Work");
    setTitle(title);
    var st = S.story && S.story.show !== false ? S.story : null;
    var works = U.visible(S.works, "web");
    var linked = st ? works.filter(function (w) { return t(w.title, "zh") === st.work; })[0] : null;
    var others = works.filter(function (w) { return w !== linked; });
    var writing = U.visible(S.writing, "web"), gallery = U.visible(S.gallery, "web");
    var parts = [];
    if (st) parts.push({ id: "story", zh: "故事", en: "Story",
      html: st.style === "poster" ? '<div class="works">' + workCard(linked || {}) + "</div>" : storyHTML(st, linked) });
    if (others.length) parts.push({ id: "projects", zh: st ? "其他代表作" : "代表作", en: "More work",
      html: '<div class="works">' + others.map(workCard).join("") + "</div>" });
    if (writing.length) parts.push({ id: "writing", zh: "寫作與傳播", en: "Writing & Media",
      html: '<div class="writing">' + writing.map(function (a) {
        var ext = /^https?:/.test(a.url || "");
        return '<a class="article-card" data-reveal href="' + esc(a.url || "#") + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
          '<div class="article-meta"><span class="tag">' + esc(t(a.kind, L)) + "</span>" + esc(t(a.outlet, L)) + (a.date ? "・" + esc(a.date) : "") +
            (a.minutes ? "・" + tx("約 " + a.minutes + " 分鐘", "~" + a.minutes + " min") : "") + "</div>" +
          "<h4>" + esc(t(a.title, L)) + "</h4>" + (t(a.sub, L) ? '<p class="article-sub">' + esc(t(a.sub, L)) + "</p>" : "") +
          (t(a.summary, L) ? "<p>" + esc(t(a.summary, L)) + "</p>" : "") +
          '<div class="article-foot">' + (t(a.authors, L) ? "<span>" + esc(t(a.authors, L)) + "</span>" : "<span></span>") +
          '<span class="article-go">' + (/影片|Video/.test(t(a.kind, "zh")) ? tx("看影片", "Watch") : tx(ext ? "讀原文" : "打開", ext ? "Read" : "Open")) + " →</span></div></a>";
      }).join("") + "</div>" });
    if (gallery.length) parts.push({ id: "gallery", zh: "海報與圖像", en: "Posters & Graphics",
      html: '<div class="gallery">' + gallery.map(function (g) {
        return '<figure class="gallery-item" data-reveal><a href="' + src(g.src) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + src(g.src) +
          '" alt="' + esc(t(g.alt, L)) + '"></a><figcaption><b>' + esc(t(g.caption, L)) + "</b>" + (t(g.note, L) ? "<span>" + esc(t(g.note, L)) + "</span>" : "") + "</figcaption></figure>";
      }).join("") + "</div>" });
    /* 30 秒看懂（content.js 的 workGuide）：每張卡片一種能力＋一行證據，點了跳到頁內那一段 */
    var G = S.workGuide && U.visible(S.workGuide.items, "web");
    var guide = G && G.length ? '<div class="work-guide" data-reveal><p class="guide-head">' + esc(t(S.workGuide.heading, L)) + '</p><div class="guide-grid">' +
      G.map(function (g) {
        return '<a class="guide-card" data-line="' + lineOf(g) + '" href="' + esc(g.href || "#") + '"><b>' + esc(t(g.title, L)) + "</b><span>" + esc(t(g.proof, L)) + "</span><i aria-hidden=\"true\">↓</i></a>";
      }).join("") + "</div></div>" : "";
    /* 分區標籤只在沒有「30 秒看懂」時出現：兩者都是頁內導覽，同時放會重複 */
    var tabs = !guide && parts.length > 1 ? '<nav class="work-tabs" aria-label="' + tx("本頁分區", "Sections") + '">' + parts.map(function (p) {
      return '<a href="#' + p.id + '">' + esc(tx(p.zh, p.en)) + "</a>";
    }).join("") + "</nav>" : "";
    main.innerHTML = block("works", title, guide + tabs + parts.map(function (p) {
      return '<section class="work-part" id="' + p.id + '"><h3 class="part-title">' + esc(tx(p.zh, p.en)) + "</h3>" + p.html + "</section>";
    }).join(""));
    drawVotes();
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(drawVotes, 150); });
  }

  /* ---------- 媒體 ----------
     政論節目依 content.js 的 mediaList：
       "summary" 每個節目一行（名稱、年份、一集一個點），"full" 逐集列出。
     新聞受訪逐則列出；已在上方精選出現的不重複。 */
  function renderMedia() {
    var title = tx("媒體", "Media");
    setTitle(title);
    var media = U.visible(S.media, "web"), full = S.mediaList === "full";
    function src(m) { return t(m.kind === "show" ? m.program : m.outlet, L); }
    function vurl(m) { return m.url || ("https://www.youtube.com/watch?v=" + m.id); }
    function byDate(a, b) { return String(b.date).localeCompare(String(a.date)); }
    /* 日期顯示和全站一致：「2025-05-05」→「2025.05」；只知道年份就只寫年份 */
    function day(m) { return String(m.date || "").replace(/^(\d{4})-(\d{2}).*$/, "$1.$2"); }
    function row(m, label) {
      return '<li><a href="' + esc(vurl(m)) + '" target="_blank" rel="noopener"><span class="d">' + esc(day(m)) +
        "</span><span>" + (label ? "<b>" + esc(label) + "</b>　" : "") + esc(t(m.title, L)) + "</span></a></li>";
    }
    /* 精選：文字卡（2026-11-02 起不用 YouTube 自動縮圖——縮圖裡多半是別人、標題字聳動，看不出你的角色）。
       content.js 可寫 note（你在片中的角色或觀點，一句話）；真的要縮圖就寫 thumb: true */
    var feat = media.filter(function (m) { return m.featured; });
    var html = feat.length ? '<div class="media-feat">' + feat.map(function (m) {
      var thumb = m.thumb && m.id ? '<div class="thumb"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/' + esc(m.id) + '/hqdefault.jpg"></div>' : "";
      var note = t(m.note, L);
      return '<a class="vid' + (thumb ? "" : " is-card") + '" data-reveal href="' + esc(vurl(m)) + '" target="_blank" rel="noopener">' + thumb +
        '<div class="src">' + esc(src(m)) + '</div><div class="vt">' + esc(t(m.title, L)) + "</div>" +
        (note ? '<div class="vn">' + esc(note) + "</div>" : "") +
        '<div class="vd">' + esc(day(m)) + '<span class="watch">' + tx("看影片", "Watch") + " ↗</span></div></a>";
    }).join("") + "</div>" : "";

    var shows = {}, order = [], news = [];
    media.forEach(function (m) {
      if (m.kind === "show") { var k = src(m); if (!shows[k]) { shows[k] = []; order.push(k); } shows[k].push(m); }
      else if (!m.featured || full) news.push(m);
    });
    var groups = "";
    if (order.length && !full) {
      var total = 0;
      groups += '<div class="mgroup"><h3>' + tx("政論節目來賓", "TV talk shows") + "<small>__TOTAL__</small></h3><ul>" + order.map(function (k) {
        var ys = shows[k].map(function (m) { return String(m.date || "").slice(0, 4); }).filter(Boolean).sort();
        var span = ys.length ? (ys[0] === ys[ys.length - 1] ? ys[0] : ys[0] + "–" + ys[ys.length - 1]) : "";
        total += shows[k].length;
        return '<li class="show"><div class="show-top"><span class="show-name">' + esc(k) + '</span><span class="show-meta">' + esc(span) + "　" +
          shows[k].length + tx(" 集", " episodes") + '</span></div><div class="ep-dots" data-reveal aria-hidden="true">' + shows[k].map(function (m, n) { return '<i style="--k:' + n + '"></i>'; }).join("") + "</div></li>";
      }).join("") + "</ul></div>";
      groups = groups.replace("__TOTAL__", '<span class="count" data-count-to="' + total + '">' + total + "</span>" + tx(" 集", " episodes"));
    }
    if (order.length && full) groups += order.map(function (k) {
      return '<div class="mgroup"><h3>' + esc(k) + "<small>" + shows[k].length + tx(" 集", "") + "</small></h3><ul>" +
        shows[k].slice().sort(byDate).map(function (m) { return row(m); }).join("") + "</ul></div>";
    }).join("");
    if (news.length) groups += '<div class="mgroup"><h3>' + tx("新聞受訪", "News interviews") + "<small>" + news.length + tx(" 則", "") + "</small></h3><ul>" +
      news.sort(byDate).map(function (m) { return row(m, src(m)); }).join("") + "</ul></div>";
    if (groups) html += '<div class="media-groups">' + groups + "</div>";
    main.innerHTML = block("media", title, html);
  }

  /* ---------- 404 ---------- */
  function renderNotFound() {
    setTitle(tx("找不到這個頁面", "Page not found"));
    main.innerHTML = block("notfound", tx("找不到這個頁面", "Page not found"),
      '<p class="summary">' + tx("網址可能打錯了，或這個頁面已經移除。", "The address may be mistyped, or the page has moved.") + "</p>" +
      '<p class="nf-links"><a href="/">' + tx("回首頁", "Go to the homepage") + "</a></p>");
  }

  /* ---------- 頁尾：聯絡（所有分頁共用） ---------- */
  function renderFooter() {
    var links = U.activeLinks();
    var mail = links.filter(function (l) { return l.type === "email"; })[0];
    var social = links.filter(function (l) { return l.type !== "email"; }).map(function (l) {
      return '<a href="' + esc(U.href(l)) + '" target="_blank" rel="noopener" aria-label="' + esc(l.label) + '" title="' + esc(l.label) + '">' + U.icon(l.type) + "</a>";
    }).join("");
    var f = document.createElement("footer");
    f.className = "contact"; f.id = "contact";
    f.innerHTML = '<div class="wrap"><div class="block-head"><h2 class="block-title">' + tx("聯絡", "Contact") + "</h2></div>" +
      (mail ? '<a class="contact-mail" href="' + esc(U.href(mail)) + '">' + esc(mail.url.replace(/^mailto:/, "")) + "</a>" : "") +
      (social ? '<div class="social">' + social + "</div>" : "") +
      '<p class="footnote">' + esc(S.name.zh + " " + S.name.en) + "　" + tx("最後更新 ", "Last updated ") + esc(S.updated || "") + "</p></div>";
    document.body.appendChild(f);
  }

  /* ---------- 結構化資料（schema.org Person），只放首頁 ----------
     Google 用來辨識「游博安」這個人；內容全部取自 content.js。
     網址用 common.js 的 SITE_URL（換網域只改那裡）。 */
  var SITE_URL = U.SITE_URL;
  function addPersonData() {
    try {
      var em = U.activeLinks().filter(function (l) { return l.type === "email"; })[0];
      var ld = {
        "@context": "https://schema.org", "@type": "Person",
        name: S.name.zh, alternateName: S.name.en, url: SITE_URL, image: SITE_URL + (S.photo || ""),
        description: t(S.summary, "zh"), jobTitle: t(U.visible(S.roles, "web")[0] || "", "zh"),
        alumniOf: { "@type": "CollegeOrUniversity", name: "國立政治大學", alternateName: "National Chengchi University" },
        knowsAbout: U.visible(S.expertise, "web").map(function (e) { return e.zh; }),
        sameAs: U.activeLinks().filter(function (l) { return l.type !== "email"; }).map(function (l) { return l.url; })
      };
      if (em) ld.email = "mailto:" + em.url.replace(/^mailto:/, "");
      var sc = document.createElement("script");
      sc.type = "application/ld+json"; sc.textContent = JSON.stringify(ld);
      document.head.appendChild(sc);
    } catch (e) {}
  }

  ({ home: renderHome, experience: renderExperience, work: renderWork, media: renderMedia, notfound: renderNotFound }[page] || renderHome)();
  renderFooter();

  /* ---------- 動畫：進畫面才浮現（像水滴落下） ---------- */
  var targets = document.querySelectorAll("[data-reveal]");
  if (ANIM && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  } else targets.forEach(function (el) { el.classList.add("is-in"); });

  /* ---------- 動畫：畫面外的區塊暫停循環動畫（省電、捲動順） ----------
     看不到的區塊加 is-off，style.css 第 10-3 段把裡面的動畫暫停；捲回來就繼續 */
  if (ANIM && "IntersectionObserver" in window) {
    var off = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
    }, { rootMargin: "120px 0px" });
    document.querySelectorAll("#main > section, footer.contact").forEach(function (el) { off.observe(el); });
  }

  /* ---------- 動畫：點按鈕時，從點的位置盪開一圈水波 ---------- */
  if (ANIM) document.addEventListener("pointerdown", function (ev) {
    var el = ev.target.closest && ev.target.closest(".btn, .lang-btn, .more-btn, .proof a, .contact .social a");
    if (!el) return;
    var r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
    var w = document.createElement("span");
    w.className = "tap-ripple";
    w.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (ev.clientX - r.left - d / 2) + "px;top:" + (ev.clientY - r.top - d / 2) + "px";
    el.appendChild(w);
    setTimeout(function () { w.remove(); }, 700);
  });

  /* ---------- 從首頁路線圖點過來：捲到那一筆並閃一下 ---------- */
  if (location.hash.length > 1) {
    var hit = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (hit) {
      hit.classList.add("is-in");
      var grp = hit.closest(".exp-group");
      if (grp) { grp.classList.add("show-all"); var mb = grp.querySelector(".more-btn"); if (mb) mb.remove(); }
      setTimeout(function () { hit.scrollIntoView({ block: "center", behavior: ANIM ? "smooth" : "auto" }); hit.classList.add("flash"); }, 60);
    }
  }
})();
