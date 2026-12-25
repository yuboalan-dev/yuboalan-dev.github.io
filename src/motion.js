/* =========================================================
   motion.js ── 互動效果（2026-11-02，平常不用改）
   ---------------------------------------------------------
   site.js 畫好頁面之後才執行；樣式在 style.css 第 12 段。
     1. 路線隨捲動畫出：捲到哪，路線就走到哪一站
     2. 站點預覽小卡：手機第一次點站點先打開小卡，再點一次才進經歷頁
     3. 代表作、媒體的數字：捲到時從 0 累加
     4. 頁尾掛繩識別證：可以拖著甩（只在寬螢幕）
   2026-12 拿掉首頁改版後用不到的舊效果：首屏點陣水面、求職輪播、簡介螢光筆。
   原則：只在訪客捲動、移動、點擊時才動。
   ・系統設定「減少動態效果」時（<html> 沒有 .anim），第 2 項以外全部不做，內容照樣完整。
   ・自動化瀏覽器（tools/build.mjs 預先產生網頁、tools/preview.mjs 拍前後對照）也不做，
     存下來的 HTML 與截圖才會是完整的靜態內容。
   ========================================================= */
(function () {
  var html = document.documentElement;
  var U = window.UTIL, S = U && U.S;
  if (!U) return;
  var L = U.getLang(), EN = L === "en";
  function tx(zh, en) { return EN ? en : zh; }
  var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var route = document.querySelector(".route");
  var stations = route ? [].slice.call(route.querySelectorAll(".station")) : [];

  /* ---------- 2. 站點預覽小卡（觸控）：不算動畫，減少動態效果時也要能用 ---------- */
  if (route && !fine) {
    route.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest(".station:not(.is-event) a");
      if (!a) return;
      var li = a.parentElement;
      if (!li.classList.contains("is-open")) {
        e.preventDefault();
        stations.forEach(function (s) { s.classList.remove("is-open"); });
        li.classList.add("is-open");
      }
    });
    document.addEventListener("click", function (e) {
      if (!(e.target.closest && e.target.closest(".station"))) stations.forEach(function (s) { s.classList.remove("is-open"); });
    });
  }

  if (!html.classList.contains("anim") || navigator.webdriver) return;
  var raf = window.requestAnimationFrame.bind(window);

  /* ---------- 1. 路線隨捲動畫出 ---------- */
  if (route && stations.length) {
    var track = route.querySelector(".route-track");
    route.classList.add("is-scroll");
    var front = -2;
    var updateRoute = function () {
      var vh = window.innerHeight, reached;
      if (getComputedStyle(track).flexDirection === "column") {
        /* 手機直式：每一站的上緣過了畫面 78% 就算走到 */
        reached = stations.filter(function (s) { return s.getBoundingClientRect().top < vh * 0.78; }).length - 1;
      } else {
        /* 桌機橫式：路線從畫面 90% 處捲到 35% 處，依比例走完全程 */
        var p = (vh * 0.9 - route.getBoundingClientRect().top) / (vh * 0.55);
        reached = p <= 0 ? -1 : Math.round(Math.min(1, p) * (stations.length - 1));
      }
      stations.forEach(function (s, i) { s.classList.toggle("is-reached", i <= reached); });
      if (reached !== front) {
        stations.forEach(function (s) { s.classList.remove("is-front"); });
        if (reached >= 0) { void stations[reached].offsetWidth; stations[reached].classList.add("is-front"); }
        front = reached;
      }
    };
    var routeQueued = false;
    var queueRoute = function () { if (!routeQueued) { routeQueued = true; raf(function () { routeQueued = false; updateRoute(); }); } };
    window.addEventListener("scroll", queueRoute, { passive: true });
    window.addEventListener("resize", queueRoute);
    updateRoute();
  }

  /* ---------- 3. 數字從 0 累加 ---------- */
  var counts = [].slice.call(document.querySelectorAll(".count[data-count-to]"));
  counts.forEach(function (el) { el.textContent = "0"; });
  var countUp = function (el) {
    var to = +el.getAttribute("data-count-to") || 0, t0 = performance.now(), dur = 1100;
    var step = function (now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e).toLocaleString("en-US");   /* 千分位：9,843 */
      if (p < 1) raf(step);
    };
    raf(step);
  };
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        countUp(e.target);
        seen.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    counts.forEach(function (el) { seen.observe(el); });
  } else {
    counts.forEach(function (el) { el.textContent = (+el.getAttribute("data-count-to") || 0).toLocaleString("en-US"); });
  }

  /* ---------- 4. 頁尾掛繩識別證 ---------- */
  var footWrap = document.querySelector("footer.contact .wrap");
  if (footWrap && S) {
    var rig = document.createElement("div");
    rig.className = "badge-rig"; rig.setAttribute("aria-hidden", "true");
    var esc = U.esc, photo = S.photo ? "/" + String(S.photo).replace(/^\//, "") : "";
    rig.innerHTML = '<div class="badge-swing"><span class="badge-strap"></span><div class="badge-card">' +
      (photo ? '<div class="badge-photo"><img src="' + esc(photo) + '" alt="" draggable="false"></div>' : "") +
      '<div class="badge-name">' + esc(EN ? S.name.en : S.name.zh) + '</div><div class="badge-en">' + esc(EN ? S.name.zh : S.name.en) + "</div>" +
      '<div class="badge-line"></div><div class="badge-org">' + esc(U.t(S.headline, L)) + "</div>" +
      '<span class="badge-tag">' + tx("求職中", "Open to work") + "</span></div></div>";
    footWrap.appendChild(rig);
    var swing = rig.querySelector(".badge-swing"), card = rig.querySelector(".badge-card");
    var ang = 0, vel = 0, dragging = false, offset = 0, lastAng = 0, swinging = false, last = 0;
    var apply = function () { swing.style.transform = "rotate(" + ang.toFixed(2) + "deg)"; };
    var tick = function (now) {
      var dt = Math.min(3, (now - last) / 16.67 || 1); last = now;
      if (!dragging) {
        vel += -0.0045 * ang * dt;            /* 擺盪：約 1.5 秒一個來回 */
        vel *= Math.pow(0.975, dt);           /* 阻尼：慢慢停下來 */
        ang += vel * dt;
      }
      apply();
      if (dragging || Math.abs(vel) > 0.01 || Math.abs(ang) > 0.05) raf(tick); else { swinging = false; ang = 0; vel = 0; apply(); }
    };
    var start = function () { if (!swinging) { swinging = true; last = performance.now(); raf(tick); } };
    var pointerAngle = function (e) {
      var r = rig.getBoundingClientRect(), px = r.left + r.width / 2, py = r.top;
      return -Math.atan2(e.clientX - px, e.clientY - py) * 180 / Math.PI;
    };
    card.addEventListener("pointerdown", function (e) {
      dragging = true; offset = ang - pointerAngle(e); lastAng = ang;
      card.setPointerCapture(e.pointerId); start(); e.preventDefault();
    });
    card.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var a = Math.max(-75, Math.min(75, pointerAngle(e) + offset));
      vel = (a - lastAng) * 0.6; lastAng = a; ang = a;
    });
    var release = function () { dragging = false; };
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    /* 捲進畫面時輕輕晃一下；捲動越快晃越大 */
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var dy = window.scrollY - lastY; lastY = window.scrollY;
      if (rig.offsetParent && Math.abs(dy) > 2) { vel += Math.max(-1.2, Math.min(1.2, dy * 0.02)); start(); }
    }, { passive: true });
  }
})();
