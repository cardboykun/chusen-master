// トップ（件数・マイ抽選の状況・Amazon の欄）と抽選一覧（今日締切・ウォッチ・商品タイル）。そのページにある欄だけ動かす（2026-12-16）。
(() => {
  const { PRODUCTS, lotteriesFor, productHref, statusOf, sortLotteries, card, dayKey, fmt, fmtDate, left, esc, productKey, watchLoad, watchSave, watchToggle, syncWatchButtons } = window.CM;
  const DATA = window.LOTTERIES || [];
  const $ = (s) => document.querySelector(s);

  // 登録済みの商品に当てはまらない商品名は、自動でタイルを作る
  function allProducts(now) {
    const known = new Set(PRODUCTS.flatMap((p) => p.keys));
    const extra = [];
    DATA.filter((l) => statusOf(l, now) !== "closed").forEach((l) => l.products.forEach((n) => {
      if (!known.has(n) && !n.includes("各種")) { known.add(n); extra.push({ slug: null, name: n, kind: "商品", release: null, price: null, keys: [n], article: null, colors: ["#334155", "#94a3b8"] }); }
    }));
    return [...PRODUCTS, ...extra];
  }

  // 商品画像（images/products/<slug>.jpg がある商品だけ。2026-12-04 持ち主の希望で図形を画像に。build_pages.tile_photo と**両方そろえる**）
  const PHOTOS = new Set((window.PAGES && window.PAGES.photos) || []);
  const photoHtml = (p) => p.slug && PHOTOS.has(p.slug)
    ? `<img class="pt-photo" src="images/products/${esc(p.slug)}.jpg" alt="" width="400" height="400" loading="lazy" decoding="async">` : "";

  function tile(p, now) {
    const ls = lotteriesFor(p, DATA);
    const open = ls.filter((l) => statusOf(l, now) === "open");
    const upcoming = ls.filter((l) => statusOf(l, now) === "upcoming");
    const soonest = open.filter((l) => l.end).sort((a, b) => new Date(a.end) - new Date(b.end))[0];
    const href = productHref(p);
    const count = open.length ? `<span class="pt-count is-open">受付中 ${open.length}件</span>`
      : upcoming.length ? `<span class="pt-count is-upcoming">開始前 ${upcoming.length}件</span>`
      : `<span class="pt-count">受付中の抽選なし</span>`;
    const next = soonest ? `<span class="pt-next">最短締切 ${fmt(soonest.end)}（${left(soonest.end, now)}）</span>` : "";
    return {
      active: open.length + upcoming.length,
      html: `<li><a class="ptile${photoHtml(p) ? " has-photo" : ""}" href="${href}" style="--c1:${p.colors[0]};--c2:${p.colors[1]}">
        <span class="pt-crimp" aria-hidden="true"></span>
        <span class="pt-kind">${esc(p.kind)}</span>${photoHtml(p)}
        <strong class="pt-name">${esc(p.name)}</strong>
        <span class="pt-meta">${p.release ? `${fmtDate(p.release)}発売` : ""}${p.price ? `<br>${esc(p.price)}` : ""}</span>
        <span class="pt-foot">${count}</span>
        <span class="pt-crimp is-bottom" aria-hidden="true"></span>
      </a><button type="button" class="watch" data-watch="${esc(productKey(p))}" aria-pressed="false" aria-label="${esc(p.name)}をウォッチ" title="ウォッチ">☆</button></li>`,
    };
  }

  // 今日締切：同じ店は1行にまとめ、押すと商品ごとのボタンが開く。6店目からは「ほか○店舗」の中。
  // 店名の（オープン記念）（Loppi抽選）など店と関係ないカッコ書きは出さない（2026-11-29 持ち主の希望）。
  // tools/build_pages.py の today_html と**両方そろえる**。
  const TODAY_SHOW = 5;
  const TODAY_DROP = /記念|抽選|一部|QR|応募|先着|予約|招待|販売|第\s*\d+\s*回|限定/;
  const todayStore = (name) => name.replace(/[（(]([^）)]*)[）)]/g, (m, x) => (TODAY_DROP.test(x) ? "" : m)).trim();
  function todayHtml(today, now) {
    const groups = new Map();
    today.forEach((l) => { const k = todayStore(l.store); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(l); });
    const rows = [...groups].map(([name, ls]) => {
      const first = fmt(ls[0].end).split(" ")[1];
      const seen = new Set(), btns = [];
      ls.forEach((l) => {
        const href = l.url || "lotteries.html", tm = fmt(l.end).split(" ")[1];
        l.products.forEach((p) => {
          const key = p + "\n" + href;
          if (seen.has(key)) return;
          seen.add(key);
          const ext = l.url ? ` target="_blank" rel="noopener nofollow"` : "";
          btns.push(`<li><a href="${esc(href)}"${ext}>${esc(p)}${tm !== first ? `<small>${tm} まで</small>` : ""}</a></li>`);
        });
      });
      const n = btns.length > 1 ? `<span class="tl-n">${btns.length}商品</span>` : "";
      return `<details class="tl-store" data-k="${esc(name)}"><summary><span class="tl-name">${esc(name)}</span><span class="tl-time">${first} まで</span>${n}<b>${left(ls[0].end, now)}</b></summary><ul class="tl-prods">${btns.join("")}</ul></details>`;
    });
    const head = rows.slice(0, TODAY_SHOW), rest = rows.slice(TODAY_SHOW);
    const more = rest.length ? `<details class="today-more" data-k="__more"><summary><span class="when-closed">ほか ${rest.length}店舗を見る ▾</span><span class="when-open">とじる ▴</span></summary>${rest.join("")}</details>` : "";
    return head.join("") + more;
  }

  function render() {
    const now = Date.now();
    const open = DATA.filter((l) => statusOf(l, now) === "open");
    const today = open.filter((l) => l.end && dayKey(new Date(l.end)) === dayKey(new Date(now))).sort((a, b) => new Date(a.end) - new Date(b.end));
    if ($("#stat-open")) {
      $("#stat-open").textContent = open.length;
      $("#stat-today").textContent = today.length;
    }
    renderMy(now);
    const box = $("#today-list");
    if (!box) return;
    $("#today").hidden = !today.length;
    const opened = new Set([...box.querySelectorAll("details[open]")].map((d) => d.dataset.k)); // 1分ごとの作り直しで、開いた行を閉じない
    box.innerHTML = todayHtml(today, now);
    box.querySelectorAll("details").forEach((d) => { if (opened.has(d.dataset.k)) d.open = true; });

    // デッキ・セット商品・福袋はトップに出さない（2026-12-08 持ち主の希望。build_pages.on_top と**両方そろえる**）
    const onTop = (p) => p.top !== false && !["福袋"].some((w) => (p.name || "").includes(w));
    const tiles = allProducts(now).filter(onTop).map((p) => tile(p, now));
    tiles.sort((a, b) => (b.active > 0) - (a.active > 0));
    $("#product-grid").innerHTML = tiles.map((t) => t.html).join("");
    syncWatchButtons();
    renderWatch(now);
  }

  // マイ抽選の状況（記録があるときだけ出す）
  function renderMy(now) {
    const el = $("#my-home");
    if (!el) return;
    const items = Object.values(window.CM.myLoad().items);
    if (!items.length) { el.hidden = true; return; }
    const plan = items.filter((it) => it.status === "plan");
    const soon = plan.filter((it) => statusOf(it, now) === "open" && it.end && new Date(it.end) - now < 24 * 3600000).length;
    const waiting = items.filter((it) => it.status === "applied").length;
    el.innerHTML = `<p style="margin:0"><strong>マイ抽選</strong>　応募予定 ${plan.length}件${soon ? `（<span class="is-hot">24時間以内に締切 ${soon}件</span>）` : ""}・結果待ち ${waiting}件</p><a href="my.html">マイ抽選を開く →</a>`;
    el.hidden = false;
  }
  document.addEventListener("cm:my-change", () => renderMy(Date.now()));

  // ウォッチ中の商品の抽選。前回このページを見たときに無かった抽選に NEW を付ける
  let fresh = null; // このページを開いている間は、開いた時点の NEW をそのまま表示する
  function renderWatch(now) {
    const w = watchLoad();
    const keys = Object.keys(w);
    const sec = $("#watch");
    if (!sec) return;
    if (!keys.length) { sec.hidden = true; return; }
    const prods = allProducts(now).filter((p) => w[productKey(p)]);
    const list = sortLotteries([...new Map(prods.flatMap((p) => lotteriesFor(p, DATA)).map((l) => [l.id, l])).values()]
      .filter((l) => statusOf(l, now) !== "closed"), now);
    if (!fresh) {
      fresh = new Set();
      prods.forEach((p) => {
        const k = productKey(p), seen = new Set(w[k].seen || []);
        const ids = lotteriesFor(p, DATA).filter((l) => statusOf(l, now) !== "closed").map((l) => l.id);
        ids.forEach((id) => { if (!seen.has(id)) fresh.add(id); });
        w[k].seen = ids; // 次に開いたときは、今回の分は NEW にしない
      });
      watchSave(w);
    }
    const names = prods.map((p) => p.name).join("・");
    const n = list.filter((l) => fresh.has(l.id)).length;
    $("#watch-note").textContent = `${names}${n ? `｜前回から新しい抽選が${n}件` : ""}`;
    $("#watch-list").innerHTML = list.length ? list.map((l) => card(l, now, { isNew: fresh.has(l.id) })).join("")
      : `<li class="empty">ウォッチ中の商品に、受付中・開始前の抽選はありません。</li>`;
    sec.hidden = false;
  }

  if ($("#product-grid")) $("#product-grid").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-watch]");
    if (!b) return;
    e.preventDefault();
    const p = allProducts(Date.now()).find((x) => productKey(x) === b.dataset.watch);
    if (!p) return;
    watchToggle(p);
    render();
  });

  const up = (window.PAGES && window.PAGES.built) || window.SITE_UPDATED; // サイトを作り直した時刻
  if (up) { const el = $("#updated"); el.textContent = `${dayKey(new Date(up)).replace(/-/g, "/")} ${fmt(up).split(" ")[1]}`; el.dateTime = up; }
  // Amazon の招待リクエスト（スマホは横スワイプ。2026-12-02 持ち主の希望）：画面に入ったら1回だけカードを少し動かしてスワイプの合図、
  // スワイプしたら「何件目／全部」を更新して指のアニメーションを止める
  const amzTrack = document.getElementById("amz-track");
  if (amzTrack) {
    const sec = amzTrack.closest(".amz-invite"), pos = document.getElementById("amz-pos");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { amzTrack.classList.add("amz-peek"); io.disconnect(); }
      }, { threshold: 0.6 });
      io.observe(amzTrack);
    }
    amzTrack.addEventListener("scroll", () => {
      const li = amzTrack.firstElementChild;
      if (!li) return;
      const step = li.getBoundingClientRect().width + 10;
      const n = amzTrack.children.length, atEnd = amzTrack.scrollLeft + amzTrack.clientWidth >= amzTrack.scrollWidth - 4;
      if (pos) pos.textContent = atEnd ? n : Math.min(n, Math.round(amzTrack.scrollLeft / step) + 1);
      if (amzTrack.scrollLeft > 8) { sec.classList.add("is-swiped"); amzTrack.classList.remove("amz-peek"); }
    }, { passive: true });
  }

  render();
  setInterval(render, 60000);
})();
