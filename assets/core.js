// 共通の部品：日付の表示、抽選の状態判定、抽選カードの描画、商品との対応づけ。
(() => {
  const TZ = "Asia/Tokyo";
  // サイトのトップのURL（このファイルの場所から求める。記事・店舗ページなど、どの階層から読んでも同じ）
  const BASE = new URL("../", document.currentScript ? document.currentScript.src : location.href).href;
  // build_articles.py が作る data/pages.js：お店の一覧など
  const PAGES = window.PAGES || { stores: [], products: [] };
  const storeOf = (l) => PAGES.stores.find((s) => s.match.some((m) => l.store.includes(m)));
  // お店の抽選の行き先：お店の記事があれば記事の中の一覧、無ければ抽選一覧をそのお店にしぼって開く（build_pages.store_url とそろえる）
  const storeUrl = (s) => (s.article ? `${BASE}articles/${s.article}.html#lottery` : `${BASE}lotteries.html?store=${s.slug}`);
  const storeHref = (l) => { const s = storeOf(l); return s ? storeUrl(s) : null; };
  const METHOD = { web: "Web", app: "アプリ", store: "店頭", x: "X", invite: "招待制" };
  const FORM = { box_shrink: "BOX（シュリンク付き）", box_noshrink: "BOX（シュリンクなし）", box_noperi: "BOX（ペリペリなし）", pack: "パック", set: "デッキ・セット商品" };
  // Amazon のアフィリエイトリンク（link.amazon の短いリンク）か。tools/build_pages.py の is_ad() と同じ
  const isAd = (u) => /^https:\/\/link\.amazon\//.test(u || "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dayKey = (d) => new Intl.DateTimeFormat("sv-SE", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const fmt = (iso) => {
    if (!iso) return null;
    const p = Object.fromEntries(new Intl.DateTimeFormat("ja-JP", { timeZone: TZ, month: "numeric", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return `${p.month}/${p.day}(${p.weekday}) ${p.hour}:${p.minute}`;
  };
  // 当選発表日：日付だけ（"2026-11-27"）なら「11/27(金)」、時刻つきなら「11/27(金) 18:00頃」（build_pages.fmt_result と同じ）
  const fmtResult = (r) => {
    if (!r) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(r)) {
      const [y, m, d] = r.split("-").map(Number);
      return `${m}/${d}(${"日月火水木金土"[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]})`;
    }
    return `${fmt(r)}頃`;
  };
  const fmtDate = (ymd) => { if (!ymd) return null; const [y, m, d] = ymd.split("-").map(Number); return `${y}年${m}月${d}日`; };
  const statusOf = (l, now = Date.now()) => {
    if (l.tentative && !l.start) return "upcoming";
    if (l.start && new Date(l.start) > now) return "upcoming";
    if (l.end && new Date(l.end) < now) return "closed";
    return "open";
  };
  const left = (iso, now = Date.now()) => {
    if (!iso) return "";
    const ms = new Date(iso) - now;
    if (ms <= 0) return "受付終了";
    const h = Math.floor(ms / 3600000);
    if (h < 1) return `あと${Math.max(1, Math.floor(ms / 60000))}分`;
    if (h < 24) return `あと${h}時間`;
    return `あと${Math.floor(h / 24)}日`;
  };
  const condMatch = {
    none: (c) => Array.isArray(c) && c.length === 0,
    member: (c) => Array.isArray(c) && c.every((x) => x === "会員登録"),
    nohistory: (c) => Array.isArray(c) && !c.includes("購入実績"),
  };

  function sortLotteries(list, now = Date.now()) {
    const t = (iso, fb) => (iso ? new Date(iso).getTime() : fb);
    const rank = { open: 0, upcoming: 1, closed: 2 };
    return list.sort((a, b) => {
      const sa = statusOf(a, now), sb = statusOf(b, now);
      if (sa !== sb) return rank[sa] - rank[sb];
      if (sa === "open") return t(a.end, Infinity) - t(b.end, Infinity);
      if (sa === "upcoming") return t(a.start, Infinity) - t(b.start, Infinity);
      return t(b.end, 0) - t(a.end, 0);
    });
  }

  // 「各店」の抽選の店舗ごとの応募先（build_pages.branches_html と同じ形）。締切の早い順、締切が過ぎた店は下に「終了」
  // 一覧は1分ごとに描き直すので、開いた一覧を覚えておいて開いたままにする
  const openBranches = new Set();
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement) || !d.classList.contains("branches") || !d.dataset.id) return;
    if (d.open) openBranches.add(d.dataset.id); else openBranches.delete(d.dataset.id);
  }, true);
  function branchesHtml(l, now = Date.now()) {
    const bs = l.branches || [];
    if (!bs.length) return "";
    const done = (b) => !!(b.end && new Date(b.end) < now);
    const key = (b) => [done(b) ? 1 : 0, b.end ? new Date(b.end).getTime() : 9e18];
    const rows = [...bs].sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || x[1] - y[1]; }).map((b) => {
      const nm = b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener nofollow">${esc(b.name)}</a>` : `<span>${esc(b.name)}</span>`;
      return `<li${done(b) ? ' class="is-done"' : ""}>${nm}${b.how ? `<span class="br-how">${esc(b.how)}</span>` : ""}`
        + `<span class="br-end">${done(b) ? "終了" : b.end ? `締切 ${fmt(b.end)}` : "締切は告知で確認"}</span></li>`;
    }).join("");
    const nOpen = bs.filter((b) => !done(b)).length;
    return `<details class="branches" data-id="${esc(l.id)}"${openBranches.has(l.id) ? " open" : ""}><summary>店舗ごとの応募先（${bs.length}店${nOpen !== bs.length ? `・受付中 ${nOpen}店` : ""}）</summary><ul>${rows}</ul>`
      + `<p class="br-note">店名を押すと、その店の公式の告知が開きます。</p></details>`;
  }

  // 相場のバッジ「相場 17,999円・定価の2.5倍」（build_pages.market_html と同じ形）。受付終了の抽選には出さない
  const MARKET = PAGES.market || {};
  const shortName = (n) => n.replace("30th CELEBRATION ", "30th ").replace("プレミアムデッキセット ", "プレミアムデッキ ");
  function marketHtml(l, st) {
    if (st === "closed") return "";
    const hits = l.products.filter((n) => MARKET[n]).slice(0, 2);
    return hits.map((n) => {
      const m = MARKET[n];
      const lab = hits.length > 1 ? `${shortName(n)} ` : "";
      const ratio = m.m ? `・定価の${(m.p / m.m).toFixed(1)}倍` : "";
      return `<a class="badge market" href="${BASE}premium.html" title="出品中の最低価格（${esc(m.d)}時点）。売買をすすめるものではありません">💰 ${esc(lab)}相場 ${m.p.toLocaleString("en-US")}円${ratio}</a>`;
    }).join("");
  }

  // 説明文：長いときは冒頭だけ見せて「詳細を見る」で開く（build_pages.req_html と両方そろえる）
  const REQ_MAX = 50, REQ_HEAD = 36;
  function reqHtml(t) {
    const s = Array.from(t || "");
    if (s.length <= REQ_MAX) return `<p class="req">${esc(t)}</p>`;
    return `<details class="req-more"><summary><span class="req-short">${esc(s.slice(0, REQ_HEAD).join(""))}…</span><span class="req-btn"></span></summary><p class="req">${esc(t)}</p></details>`;
  }

  // 「応募の前に確認」（build_pages.guide_html と両方そろえる。2026-12-09）。開いたものは描き直しでも開いたまま
  const HOW = { web: "Webの応募フォームから申し込む抽選", app: "お店のアプリから申し込む抽選",
    store: "お店で応募用紙・QRコードなどから申し込む抽選", x: "お店のXのフォロー・リポストなどで申し込む抽選",
    invite: "招待を申し込み、招待された人だけが買える販売" };
  const RE_DELIV = /配送|発送|郵送|宅配|お届け/;
  const RE_SHOP = /店頭で(?:購入|受け?取|お受け?取)|店舗で(?:購入|受け?取)|来店|店頭受け?取|店舗受け?取/;
  const receiveOf = (l) => {
    const t = l.requirement || "", d = RE_DELIV.test(t), s = RE_SHOP.test(t);
    if (d && s) return "店頭受け取り・配送のどちらか（告知で確認）";
    if (d || l.method === "invite") return "配送";
    if (s) return "お店で購入・受け取り";
    return "告知で確認";
  };
  const cautionsOf = (l) => {
    const c = l.conditions || [], out = [];
    if (c.includes("購入実績")) out.push("決まった期間の購入実績が要ります。対象の期間と金額を告知で確かめましょう");
    if (c.includes("本人確認")) out.push("購入のときに身分証などで本人確認があります。応募の名前と同じ身分証を用意しましょう");
    if (l.method === "app" || c.includes("アプリ")) out.push("アプリのログインと会員番号の登録を、受付が始まる前に済ませておくと安心です");
    if (l.method === "x" || c.includes("SNS")) out.push("フォローなどの条件と、当選の連絡（DM）を受け取れる設定かを確かめましょう");
    if (l.method === "store") out.push("応募できるのはお店の営業時間内のことが多いので、行ける日を先に決めておきましょう");
    if ((l.forms || []).includes("box_noshrink")) out.push("BOXはシュリンクを外して渡されます");
    out.push("同じ人の重複応募は無効になることが多いので、1人1回にしましょう");
    return out;
  };
  const HIST = PAGES.hist || {};
  const openGuides = new Set();
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement) || !d.classList.contains("guide-box") || !d.dataset.id) return;
    if (d.open) openGuides.add(d.dataset.id); else openGuides.delete(d.dataset.id);
  }, true);
  function guideHtml(l, st) {
    if (st === "closed") return "";
    const c = l.conditions;
    const member = c == null ? "告知で確認" : c.includes("会員登録") ? "必要" : c.length === 0 ? "不要（告知に記載なし）" : "告知に記載なし";
    const s = storeOf(l), n = s ? HIST[s.slug] || 0 : 0;
    const past = s && n ? `<a href="${storeUrl(s)}">この店の抽選の記録 ${n}回 →</a>` : "この店の抽選の記録はまだありません";
    const rows = [["会員登録", esc(member)], ["抽選の方式", esc(HOW[l.method] || l.method)], ["受け取り", esc(receiveOf(l))], ["過去の抽選", past]];
    return `<details class="guide-box" data-id="${esc(l.id)}"${openGuides.has(l.id) ? " open" : ""}><summary>応募の前に確認</summary>`
      + `<dl class="guide-dl">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl><p class="guide-h">応募のときの注意</p>`
      + `<ul class="guide-ul">${cautionsOf(l).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`;
  }

  // スマホ（幅600px以下）では抽選カードをたたんで「締切・店名・商品」だけ見せ、タップで中身を開く（2026-11-29 持ち主の希望）。
  // 開いたカードは OPEN に覚えておき、1分ごとの描き直しでも開いたままにする。見た目は style.css の「たたみ式カード」
  const OPEN = new Set();
  const FOLD_MQ = window.matchMedia ? window.matchMedia("(max-width:600px)") : { matches: false };
  document.addEventListener("click", (e) => {
    if (!FOLD_MQ.matches) return;
    const c = e.target.closest(".list:not(.my-list) > .card");
    if (!c || e.target.closest("a, button, summary, details, input, select")) return;
    const open = c.classList.toggle("is-open");
    if (c.dataset.lid) open ? OPEN.add(c.dataset.lid) : OPEN.delete(c.dataset.lid);
  });

  function card(l, now = Date.now(), opts = {}) {
    const st = statusOf(l, now);
    const stLabel = { open: "受付中", upcoming: l.tentative ? "予定" : "開始前", closed: "受付終了" }[st];
    const urgent = st === "open" && l.end && new Date(l.end) - now < 24 * 3600000;
    const dl = st === "upcoming"
      ? `<span class="label">受付開始</span><span class="date">${l.start ? fmt(l.start) : "日程未定"}</span>`
      : `<span class="label">締切</span><span class="date">${l.end ? fmt(l.end) : "未公表"}</span>${st === "open" && l.end ? `<span class="left">${left(l.end, now)}</span>` : ""}`;
    // 受付期間：受付中・終了は上の「締切」で足りるので出さない。開始前だけ締切を知るために出す（build_pages.card とそろえる）
    const period = st === "upcoming" && (l.start || l.end) ? `<span class="badge">${l.start ? fmt(l.start) : "?"} 〜 ${l.end ? fmt(l.end) : "未公表"}</span>` : "";
    const resultBadge = l.result ? `<span class="badge result">当選発表 ${esc(fmtResult(l.result))}</span>` : "";
    const c = l.conditions;
    const condBadge = c == null ? `<span class="badge muted">抽選条件：不明</span>`
      : c.length === 0 ? `<span class="badge cond-none">条件なし</span>`
      : `<span class="badge cond">条件：${c.map(esc).join("・")}</span>`;
    const forms = (l.forms || []).filter((f) => FORM[f]);
    const formBadge = forms.length ? forms.map((f) => `<span class="badge form">${FORM[f]}</span>`).join("") : `<span class="badge muted">販売形態：不明</span>`;
    return `<li class="card ${st === "closed" ? "is-closed" : ""} ${urgent ? "is-urgent" : ""}${OPEN.has(l.id) ? " is-open" : ""}" data-lid="${esc(l.id)}">
      <div class="card-main">
        <div class="card-top">${opts.isNew ? `<span class="badge new">NEW</span>` : ""}<span class="badge ${st}">${stLabel}</span><span class="badge method">${METHOD[l.method] || esc(l.method)}</span></div>
        <h3>${storeHref(l) ? `<a href="${storeHref(l)}">${esc(l.store)}</a>` : esc(l.store)}</h3>
        <p class="products">${l.products.map(esc).join(" / ")}</p>
        ${reqHtml(l.requirement)}${l.result_how ? `<p class="result-how">結果の確認：${esc(l.result_how)}</p>` : ""}        <div class="meta">${condBadge}${formBadge}${period}${resultBadge}${marketHtml(l, st)}</div>${branchesHtml(l, now)}${guideHtml(l, st)}
      </div>
      <div class="deadline">${dl}</div>
      <div class="card-foot">${l.url ? `<a class="go" href="${esc(l.url)}" target="_blank" rel="noopener nofollow${isAd(l.url) ? " sponsored" : ""}">${isAd(l.url) ? "Amazonの商品ページを見る（広告）→" : l.verified === false ? "お店のページを見る →" : "公式の応募ページ・告知を見る →"}</a>` : ""}${st !== "closed" ? myButton(l.id) : ""}</div>
    </li>`;
  }

  // 商品（PRODUCTS）と抽選の対応
  const PRODUCTS = window.PRODUCTS || [];
  const productOf = (name) => PRODUCTS.find((p) => p.keys.includes(name));
  const lotteriesFor = (p, data = window.LOTTERIES || []) => data.filter((l) => l.products.some((n) => p.keys.includes(n)));
  // 抽選の一覧がある記事があれば記事、無ければ抽選一覧をその商品にしぼって開く（build_pages.product_href とそろえる）
  const productHref = (p) => p.article && !(PAGES.off || []).includes(p.slug) ? `${BASE}articles/${p.article}.html`
    : `${BASE}lotteries.html?product=${p.slug || encodeURIComponent(p.keys[0])}`;

  // 商品ウォッチ：ウォッチした商品と「前回見た抽選」をこのブラウザの中だけに記録する（サーバーには送らない）
  const WATCH_KEY = "cm-watch-v1";
  const productKey = (p) => p.slug || `name:${p.keys[0]}`;
  const watchLoad = () => { try { return JSON.parse(localStorage.getItem(WATCH_KEY)) || {}; } catch (e) { return {}; } };
  const watchSave = (w) => { try { localStorage.setItem(WATCH_KEY, JSON.stringify(w)); } catch (e) { /* 保存できない環境では何もしない */ } };
  const activeIds = (p, now = Date.now()) => lotteriesFor(p).filter((l) => statusOf(l, now) !== "closed").map((l) => l.id);
  function watchToggle(p) {
    const w = watchLoad(), k = productKey(p);
    if (w[k]) delete w[k];
    else w[k] = { name: p.name, seen: activeIds(p) }; // ウォッチした時点の抽選は「新着」にしない
    watchSave(w);
    return !!w[k];
  }
  function syncWatchButtons(root = document) {
    const w = watchLoad();
    root.querySelectorAll("[data-watch]").forEach((b) => {
      const on = !!w[b.dataset.watch];
      b.setAttribute("aria-pressed", String(on));
      if (b.classList.contains("watch")) b.textContent = on ? "★" : "☆";
      else b.textContent = on ? "★ ウォッチ中" : "☆ この商品をウォッチ";
    });
  }

  // マイ抽選：応募の予定・結果を、このブラウザの中だけに記録する（サーバーには送らない）
  // 抽選データは締切の7日後に消えるので、店名・商品名・日程なども一緒に保存しておく
  const MY_KEY = "cm-my-v1";
  const MY_STATUS = { plan: "応募予定", applied: "結果待ち", won: "当選", lost: "落選" };
  const myLoad = () => { try { const d = JSON.parse(localStorage.getItem(MY_KEY)); return d && d.items ? d : { items: {} }; } catch (e) { return { items: {} }; } };
  const mySave = (d) => { try { localStorage.setItem(MY_KEY, JSON.stringify(d)); return true; } catch (e) { return false; } };
  const myButton = (id) => {
    const it = myLoad().items[id];
    return `<button type="button" class="my-btn" data-my="${esc(id)}" aria-pressed="${it ? "true" : "false"}">${it ? `✓ マイ抽選（${MY_STATUS[it.status]}）` : "＋ マイ抽選に追加"}</button>`;
  };
  const snapshot = (l) => {
    const s = storeOf(l);
    return { id: l.id, store: l.store, products: l.products, method: l.method, start: l.start || null, end: l.end || null, url: l.url || null, storeSlug: s ? s.slug : null };
  };
  const track = (name, params) => { try { if (window.gtag) window.gtag("event", name, params || {}); } catch (e) { /* 計測できなくても動く */ } };
  function myAdd(l) {
    const d = myLoad(), now = new Date().toISOString();
    d.items[l.id] = Object.assign(snapshot(l), { status: "plan", memo: "", added: now, updated: now });
    mySave(d);
  }
  function myRemove(id) { const d = myLoad(); const old = d.items[id]; delete d.items[id]; mySave(d); return old; }
  function syncMyButtons(root = document) {
    const items = myLoad().items;
    root.querySelectorAll("button[data-my]").forEach((b) => {
      const it = items[b.dataset.my];
      b.setAttribute("aria-pressed", it ? "true" : "false");
      b.textContent = it ? `✓ マイ抽選（${MY_STATUS[it.status]}）` : "＋ マイ抽選に追加";
    });
    syncMyNav();
  }
  // ヘッダーの「マイ抽選」に入っている件数を出す（2026-12-03 持ち主の希望。追加したあと、どこで見られるか分かるように）
  function syncMyNav(pop) {
    const n = Object.keys(myLoad().items).length;
    document.querySelectorAll('.header-nav a[href$="my.html"]').forEach((a) => {
      let c = a.querySelector(".my-nav-count");
      if (!n) { if (c) c.remove(); return; }
      if (!c) { c = document.createElement("span"); c.className = "my-nav-count"; a.appendChild(c); }
      c.textContent = n;
      c.setAttribute("aria-label", `${n}件`);
      if (pop) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
    });
  }
  let toastTimer;
  function toast(html, ms = 5000) {
    let el = document.getElementById("cm-toast");
    if (!el) { el = document.createElement("div"); el.id = "cm-toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.innerHTML = html; el.hidden = false; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.classList.remove("show"); }, ms);
    return el;
  }
  const myLink = `<a class="toast-cta" href="${BASE}my.html" data-my-open>マイ抽選を見る →</a>`;
  function removeWithUndo(id) {
    const old = myRemove(id);
    syncMyButtons();
    const t = toast(`マイ抽選から外しました <button type="button" class="toast-undo">元に戻す</button>`);
    t.querySelector(".toast-undo").onclick = () => { const d = myLoad(); d.items[id] = old; mySave(d); syncMyButtons(); t.classList.remove("show"); document.dispatchEvent(new CustomEvent("cm:my-change")); };
    track("my_list", { action: "remove" });
    document.dispatchEvent(new CustomEvent("cm:my-change"));
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("a[data-my-open]")) { track("my_list", { action: "toast_open" }); return; }
    const b = e.target.closest("button[data-my]");
    if (!b) return;
    const id = b.dataset.my, it = myLoad().items[id];
    if (it) {
      // 入っている抽選のボタンを押しても、すぐには外さない（2026-12-03。押しまちがい・押し直しで消えていたため）。
      // 「マイ抽選を見る」と「外す」を出して選んでもらう
      const t = toast(`この抽選はマイ抽選に入っています（${MY_STATUS[it.status]}）${myLink}<button type="button" class="toast-remove">外す</button>`, 8000);
      t.querySelector(".toast-remove").onclick = () => {
        if (it.status !== "plan" && !confirm(`マイ抽選から外しますか？（${MY_STATUS[it.status]}の記録も消えます）`)) return;
        removeWithUndo(id);
      };
      track("my_list", { action: "tap_added" });
      return;
    }
    const l = (window.LOTTERIES || []).find((x) => x.id === id);
    if (!l) return;
    myAdd(l);
    syncMyButtons();
    syncMyNav(true);
    const n = Object.keys(myLoad().items).length;
    toast(`✓ 「応募予定」に入れました（マイ抽選 ${n}件）${myLink}`, 8000);
    track("my_list", { action: "add" });
    document.dispatchEvent(new CustomEvent("cm:my-change"));
  });
  window.addEventListener("storage", (e) => { if (e.key === "cm-my-v1") syncMyButtons(); });
  // ビルド時に書き込まれたカード（記事・店舗ページなど）のボタンも、このブラウザの記録に合わせる
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => syncMyButtons());
  else syncMyButtons();

  window.CM = { TZ, METHOD, FORM, esc, dayKey, fmt, fmtDate, statusOf, left, condMatch, sortLotteries, card, PRODUCTS, productOf, lotteriesFor, productHref, storeOf, storeUrl, BASE, productKey, watchLoad, watchSave, watchToggle, syncWatchButtons, activeIds, MY_STATUS, myLoad, mySave, myAdd, myRemove, syncMyButtons, toast, track };
})();
