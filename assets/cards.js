/* 収録カード一覧（cards.html・cards-<弾>.html）の便利機能。2026-12-06 持ち主の希望。
   ① 並べ替え・しぼりこみ ② 持っているカードの記録（この端末の localStorage「cm-own-v1」だけ。サーバーには送らない）
   ③ 値上がり・値下がりの印（数字は cardlist.py がページに書く。ここでは並べ替えに使うだけ） ⑥ カードを大きく見る */
(function () {
  "use strict";
  var KEY = "cm-own-v1";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* 保存できなくても見るだけはできる */ } }
  function track(action, value) { try { if (window.gtag) window.gtag("event", "cards", { action: action, value: value || "" }); } catch (e) { /* 計測できなくても動く */ } }
  function yen(n) { return Number(n).toLocaleString("ja-JP"); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---------------------------------------------------------------- 一覧（cards.html）：弾ごとの「持ってる」の数
  var tools = $("#cl-tools");
  if (!tools) {
    // 持ってるカードをまとめて表示（2026-12-06 持ち主の希望）。カードの情報は data/cards.js（検索と同じデータ）
    // 各カードの × ですぐ外せる。2段より多いときは2段だけ見せて「すべて見る」で開く
    var all = $("#cl-mine-all"), box = $("#cl-own-list"), D = window.CARDS, hint0 = all ? all.innerHTML : "", open = false;
    var more = document.createElement("button");
    more.type = "button"; more.className = "cl-more"; more.hidden = true;
    if (box) box.after(more);
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); };
    function fold() {
      if (!box) return;
      box.style.maxHeight = "";
      var lis = $$("li", box), tops = [];
      lis.forEach(function (li) { if (tops.indexOf(li.offsetTop) < 0) tops.push(li.offsetTop); });
      tops.sort(function (a, b) { return a - b; });
      if (tops.length <= 2) { more.hidden = true; return; }
      more.hidden = false;
      more.textContent = open ? "とじる ▲" : "すべて見る（全" + lis.length + "種）▼";
      more.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) box.style.maxHeight = (tops[2] - tops[0] - 8) + "px";
    }
    function render() {
      var own0 = load(), total = 0, sets = 0;
      $$(".cl-item[data-code]").forEach(function (li) {
        var n = (own0[li.dataset.code] || []).length, old = $(".cl-have", li);
        if (old) old.remove();
        if (!n) return;
        total += n; sets++;
        var div = $("div", li);
        if (div) div.insertAdjacentHTML("beforeend", '<span class="cl-have">✓ 持ってる ' + n + " / " + li.dataset.total + "種</span>");
      });
      // 登録が無いときは「持ってるカード」の欄ごと隠す（2026-12-08 持ち主の希望。HTML でも最初は hidden）
      var sec = $("#cl-owned");
      if (sec) sec.hidden = !total || !D;
      if (!all || !D) return;
      if (!total) { all.innerHTML = hint0; box.innerHTML = ""; fold(); return; }
      var setOrder = Object.keys(D.sets), money = 0;
      var got = D.cards.filter(function (c) { return (own0[c[1]] || []).indexOf(String(c[6])) >= 0; });
      got.sort(function (a, b) { return (b[4] || 0) - (a[4] || 0) || setOrder.indexOf(a[1]) - setOrder.indexOf(b[1]); });
      got.forEach(function (c) { money += c[4] || 0; });
      all.innerHTML = "あなたが持ってるカード <b>" + total + "</b>種（" + sets + "弾）"
        + (money ? "<br>当たりカードの相場の合計 約<b>" + yen(money) + "</b>円（目安）" : "");
      box.innerHTML = got.map(function (c) {
        return '<li><a href="cards-' + c[1] + ".html#c-" + c[6] + '">'
          + (c[5] ? '<img src="' + c[5] + '" alt="" width="300" height="419" loading="lazy">' : '<span class="ni">' + esc(c[3]) + "</span>")
          + "<b>" + esc(c[0]) + "</b><small>" + esc(D.sets[c[1]]) + "・" + esc(c[3]) + "</small>"
          + (c[4] ? "<em>" + yen(c[4]) + "円</em>" : "") + "</a>"
          + '<button type="button" class="cl-del" data-c="' + c[1] + '" data-id="' + esc(c[6]) + '" aria-label="' + esc(c[0]) + "を持ってるから外す\">×</button></li>";
      }).join("");
      fold();
    }
    render();
    if (box) {
      box.addEventListener("click", function (ev) {
        var b = ev.target.closest(".cl-del");
        if (!b) return;
        var o = load(), list = (o[b.dataset.c] || []).filter(function (id) { return id !== b.dataset.id; });
        if (list.length) o[b.dataset.c] = list; else delete o[b.dataset.c];
        save(o); track("own_remove", b.dataset.c);
        render();
      });
      more.addEventListener("click", function () { open = !open; fold(); if (!open) $("#cl-owned").scrollIntoView({ block: "start" }); });
      var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(fold, 150); });
      window.addEventListener("load", fold);  // 画像が読みこまれて高さが決まってから測り直す
    }
    return;
  }

  // ---------------------------------------------------------------- 弾のページ
  // カード名をコピー・Amazon／楽天で探す（2026-12-06 持ち主の希望）
  function copyText(s) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(s).catch(function () { return oldCopy(s); });
    return oldCopy(s);
  }
  function oldCopy(s) {
    return new Promise(function (ok, ng) {
      var t = document.createElement("textarea");
      t.value = s; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? ok() : ng(); } catch (e) { ng(e); }
      t.remove();
    });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest(".cl-copy");
    if (b) {
      var back = function () { b.classList.remove("done"); b.textContent = "カード名をコピー"; };
      copyText(b.dataset.name).then(function () {
        b.classList.add("done"); b.textContent = "コピーしました ✓";
        setTimeout(back, 1800);
      }, function () { b.textContent = "コピーできませんでした"; setTimeout(back, 2500); });
      track("copy", b.dataset.name);
      return;
    }
    var a = ev.target.closest(".cl-shop a");
    if (a) track("shop_" + a.dataset.shop, code);
  });
  var code = tools.dataset.code, own = load(), mine = {};
  (own[code] || []).forEach(function (id) { mine[id] = 1; });
  var items = $$('.cl-g li[id^="c-"]');
  var cards = $$(".cl-g-img .cl-card");
  var home = cards.map(function (c) { return c.parentNode; });
  var sorted = $("#cl-sorted"), empty = $("#cl-empty"), summary = $("#cl-mine"), hint = summary.innerHTML;
  var state = { s: "no", g: "", f: "" };
  function idOf(li) { return li.id.slice(2); }

  function paint(li) {
    var on = !!mine[idOf(li)], b = $(".cl-own", li);
    li.classList.toggle("own", on);
    if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = b.classList.contains("sm") ? (on ? "✓" : "＋") : (on ? "✓ 持ってる" : "＋ 持ってる"); }
  }
  function sum() {
    var n = 0, hit = 0, money = 0;
    items.forEach(function (li) { if (mine[idOf(li)]) n++; });
    cards.forEach(function (c) { if (mine[idOf(c)]) { hit++; money += +c.dataset.sell || 0; } });
    if (!n) { summary.innerHTML = hint; return; }
    summary.innerHTML = "持ってるカード <b>" + n + "</b> / " + tools.dataset.total + "種（当たり <b>" + hit + "</b> / " + cards.length + "種）"
      + (money ? "<br>持っている当たりカードの相場の合計 約<b>" + yen(money) + "</b>円（目安）" : "");
  }
  function toggle(li) {
    var id = idOf(li);
    if (mine[id]) delete mine[id]; else { mine[id] = 1; track("own", code); }
    own[code] = Object.keys(mine);
    if (!own[code].length) delete own[code];
    save(own);
    paint(li); sum();
  }
  items.forEach(paint); sum();
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest(".cl-g .cl-own, #cl-sorted .cl-own");
    if (!b) return;
    toggle(b.closest("li"));
    if (state.f) apply();
  });

  // 並べ替え・しぼりこみ
  if (cards.some(function (c) { return c.dataset.d1 || c.dataset.d7; })) $$('#cl-sort [data-s="up"], #cl-sort [data-s="dn"]').forEach(function (b) { b.hidden = false; });
  function chg(c) { var v = c.dataset.d7 != null ? c.dataset.d7 : c.dataset.d1; return v == null ? null : +v; }
  function by(s) {
    return function (a, b) {
      if (s === "hi" || s === "lo") {
        var x = +a.dataset.sell || 0, y = +b.dataset.sell || 0;
        if (!x || !y) return (x ? 0 : 1) - (y ? 0 : 1);
        return s === "hi" ? y - x : x - y;
      }
      var p = chg(a), q = chg(b);
      if (p == null || q == null) return (p == null ? 1 : 0) - (q == null ? 1 : 0);
      return s === "up" ? q - p : p - q;
    };
  }
  function show(li) {
    var g = li.dataset.g || li.closest(".cl-g").dataset.g;
    var on = !!mine[idOf(li)];
    return (!state.g || g === state.g) && (!state.f || (state.f === "have") === on);
  }
  function apply() {
    var n = 0;
    if (state.s === "no") {
      cards.forEach(function (c, i) { home[i].appendChild(c); });
      sorted.hidden = true;
      $$(".cl-g").forEach(function (sec) {
        var k = 0;
        $$('li[id^="c-"]', sec).forEach(function (li) { var v = show(li); li.hidden = !v; if (v) k++; });
        sec.hidden = !k; n += k;
      });
    } else {
      $$(".cl-g").forEach(function (sec) { sec.hidden = true; });
      var list = cards.filter(show);
      list.sort(by(state.s));
      if (state.s === "up" || state.s === "dn") list = list.filter(function (c) { return chg(c) != null; });
      cards.forEach(function (c) { c.hidden = true; });
      list.forEach(function (c) { c.hidden = false; sorted.appendChild(c); });
      sorted.hidden = !list.length; n = list.length;
    }
    empty.textContent = state.s !== "no" && state.g && !cards.some(function (c) { return c.dataset.g === state.g; })
      ? "名前だけのカードは「番号順」で見られます" : "この条件のカードはありません";
    empty.hidden = !!n;
  }
  function group(id, key) {
    var box = $(id);
    box.addEventListener("click", function (ev) {
      var b = ev.target.closest("button");
      if (!b) return;
      $$("button", box).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      state[key] = b.dataset[key] || "";
      track(key === "s" ? "sort" : "filter", state[key]);
      apply();
    });
  }
  group("#cl-sort", "s"); group("#cl-filter", "g"); group("#cl-ownf", "f");

  // ---------------------------------------------------------------- カードを大きく見る
  var lb = document.createElement("div");
  lb.className = "cl-lb"; lb.hidden = true;
  lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "カードを大きく見る");
  lb.innerHTML = '<button type="button" class="lb-x" aria-label="閉じる">×</button><button type="button" class="lb-prev" aria-label="前のカード">‹</button>'
    + '<button type="button" class="lb-next" aria-label="次のカード">›</button><figure><img alt=""><figcaption><b></b><small></small>'
    + '<div class="lb-p"></div><div class="lb-c"></div><div class="lb-shop"></div><button type="button" class="cl-own" aria-pressed="false">＋ 持ってる</button><div class="lb-n"></div></figcaption></figure>';
  document.body.appendChild(lb);
  var list = [], at = 0, pushed = false;
  function render() {
    var c = list[at], img = $("img", c), li = $("img", lb);
    li.hidden = !img;  // 画像が準備中のカードも、くわしく見る画面は開ける（2026-12-09）
    if (img) { li.src = img.dataset.big || img.src; li.alt = img.alt; } else { li.removeAttribute("src"); li.alt = ""; }
    $("b", lb).textContent = $("h3", c).textContent;
    $("small", lb).textContent = $(".no", c).textContent;
    var dd = $$("dd", c);
    $(".lb-p", lb).innerHTML = "相場 <em>" + dd[0].textContent + "</em>　買取 " + dd[1].textContent;
    var t = [];
    [["d1", "前日比"], ["d7", "1週間"]].forEach(function (k) {
      var v = c.dataset[k[0]];
      if (v != null && Math.abs(+v) >= 1) t.push('<span class="' + (+v > 0 ? "up" : "down") + '">' + k[1] + " " + (+v > 0 ? "↑" : "↓") + Math.abs(+v) + "%</span>");
    });
    $(".lb-c", lb).innerHTML = t.join("　");
    // ショップのリンクは一覧には出さず、カードの <template class="cl-shop-t"> から、この画面にだけ出す（2026-12-09 AdSense 再審査の対策）
    var tp = $("template.cl-shop-t", c), sh = tp ? tp.innerHTML : ($(".cl-shop", c) || {}).outerHTML || "", cp = $(".cl-copy", c);
    $(".lb-shop", lb).innerHTML = sh + (cp ? cp.outerHTML.replace(" done", "").replace("コピーしました ✓", "カード名をコピー") : "");
    var on = !!mine[idOf(c)], b = $(".cl-own", lb);
    b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "✓ 持ってる" : "＋ 持ってる";
    $(".lb-n", lb).textContent = (at + 1) + " / " + list.length;
    [list[at - 1], list[at + 1]].forEach(function (n) { if (n) { var i = $("img", n); if (i) (new Image()).src = i.dataset.big || i.src; } });
  }
  function open(card) {
    list = cards.filter(function (c) { return c.offsetParent !== null; });
    list.sort(function (a, b) { return a.compareDocumentPosition(b) & 2 ? 1 : -1; });
    at = Math.max(0, list.indexOf(card));
    if (!list.length) return;
    render(); lb.hidden = false; document.documentElement.style.overflow = "hidden";
    try { history.pushState({ clLb: 1 }, ""); pushed = true; } catch (e) { pushed = false; }
    $(".lb-x", lb).focus();
    track("zoom", code);
  }
  function hide() { lb.hidden = true; document.documentElement.style.overflow = ""; if (state.f) apply(); }
  function close() { if (pushed) { pushed = false; history.back(); } else hide(); }
  window.addEventListener("popstate", function () { if (!lb.hidden) { pushed = false; hide(); } });
  function step(d) { if (!list.length) return; at = (at + d + list.length) % list.length; render(); }
  document.addEventListener("click", function (ev) {
    var img = ev.target.closest(".cl-card img, .cl-card .cl-more-btn");
    if (img && !lb.contains(img)) open(img.closest(".cl-card"));
  });
  lb.addEventListener("click", function (ev) {
    if (ev.target.closest(".lb-x") || ev.target === lb) close();
    else if (ev.target.closest(".lb-prev")) step(-1);
    else if (ev.target.closest(".lb-next")) step(1);
    else if (ev.target.closest(".cl-own")) { toggle(list[at]); render(); }
  });
  document.addEventListener("keydown", function (ev) {
    if (lb.hidden) return;
    if (ev.key === "Escape") close();
    else if (ev.key === "ArrowLeft") step(-1);
    else if (ev.key === "ArrowRight") step(1);
  });
  var x0 = null, y0 = null;
  lb.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", function (ev) {
    if (x0 == null) return;
    var dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    x0 = null;
  }, { passive: true });
})();
