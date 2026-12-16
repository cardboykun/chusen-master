// 抽選一覧ページ：すべての抽選を絞り込みながら表示する。
// ?store=<お店> / ?product=<商品> で開くと、そのお店・商品だけにしぼり、下にこれまでの抽選の記録も出す
// （2026-12-16。前の店舗ページ・商品ページの代わり。X の速報のリンクの行き先）。
(() => {
  const { METHOD, condMatch, statusOf, sortLotteries, card, dayKey, fmt, fmtDate, productOf, storeOf, esc, PRODUCTS, BASE } = window.CM;
  const STORES = (window.PAGES && window.PAGES.stores) || [];
  // 同じ商品の別名（例「30th CELEBRATION」と「30th CELEBRATION BOX」）を、products.js の商品名1つにまとめる
  const labelOf = (name) => { const p = productOf(name); return p ? p.name : name; };
  const DATA = (window.LOTTERIES || []).slice();
  const $ = (s) => document.querySelector(s);
  const state = { status: "open", methods: new Set(Object.keys(METHOD)), q: "", store: "", product: "", cond: "", form: "" };
  const slugOf = (l) => (storeOf(l) || {}).slug || "";
  const picked = (l) => (!state.store || slugOf(l) === state.store) && (!state.product || l.products.some((p) => labelOf(p) === state.product));
  // X の速報のリンク（…#l-<抽選のid>）の抽選
  const target = decodeURIComponent((location.hash.match(/^#l-(.+)$/) || [])[1] || "");

  function render() {
    const now = Date.now();
    const q = state.q.trim().toLowerCase();
    const list = sortLotteries(DATA.filter((l) => {
      if (state.status !== "all" && statusOf(l, now) !== state.status) return false;
      if (!state.methods.has(l.method) || !picked(l)) return false;
      if (state.cond && !condMatch[state.cond](l.conditions)) return false;
      if (state.form && !(l.forms || []).includes(state.form)) return false;
      if (q && !(l.store + " " + l.products.join(" ") + " " + l.requirement).toLowerCase().includes(q)) return false;
      return true;
    }), now);
    const hint = state.form || state.cond ? "<br>抽選条件・販売形態は、公式の告知や当サイトの調べで分かったものだけを表示しています。「不明」の抽選は絞り込みに含まれません。" : "";
    $("#list").innerHTML = list.length ? list.map((l) => card(l, now)).join("") : `<li class="empty">条件に合う抽選はありません。${hint}</li>`;
    $("#count").textContent = `${list.length}件`;
    const el = target && [...document.querySelectorAll("#list .card[data-lid]")].find((c) => c.dataset.lid === target);
    if (el) el.classList.add("is-target");
    return el;
  }

  // お店・商品のプルダウン：終了していない抽選に出てくるものを件数順に
  function fill(sel, names) {
    const n = {};
    DATA.filter((l) => statusOf(l) !== "closed").forEach((l) => new Set(names(l)).forEach((p) => { if (p) n[p] = (n[p] || 0) + 1; }));
    const label = (k) => sel === "#store" ? (STORES.find((s) => s.slug === k) || { name: k }).name : k;
    Object.entries(n).sort((a, b) => b[1] - a[1] || label(a[0]).localeCompare(label(b[0]), "ja")).forEach(([k, c]) => option(sel, k, `${label(k)}（${c}件）`));
  }
  function option(sel, value, text) {
    const o = document.createElement("option");
    o.value = value; o.textContent = text; $(sel).append(o);
  }
  function choose(sel, value, text) { // いま抽選が無いお店・商品は、えらんだときだけプルダウンに足す
    if (![...$(sel).options].some((o) => o.value === value)) option(sel, value, text);
    $(sel).value = value;
  }
  fill("#store", (l) => [slugOf(l)]);
  fill("#product", (l) => l.products.map(labelOf));

  // お店か商品をえらんだとき：見出しと、これまでの抽選の記録（data/history.js はこのときだけ読みこむ）
  let history;
  const loadHistory = () => history || (history = new Promise((ok) => {
    const s = document.createElement("script");
    s.src = `${BASE}data/history.js?d=${dayKey(new Date())}`;
    s.onload = () => ok(window.HISTORY || []); s.onerror = () => ok([]);
    document.head.append(s);
  }));
  function renderPick() {
    const s = STORES.find((x) => x.slug === state.store), p = PRODUCTS.find((x) => x.name === state.product);
    const name = [s && s.name, state.product].filter(Boolean).join("・");
    $("#pick").hidden = !name; $("#past").hidden = true;
    if (!name) return;
    const links = [];
    if (s && s.article) links.push(`<a href="${BASE}articles/${s.article}.html">${esc(s.name)}の記事を読む →</a>`);
    if (p && p.article) links.push(`<a href="${BASE}articles/${p.article}.html">${esc(p.name)}の記事を読む →</a>`);
    const facts = p ? [p.kind, p.release && `${fmtDate(p.release)}発売`, p.price].filter(Boolean).map(esc).join("・") : "";
    $("#pick").innerHTML = `<h2>${esc(name)}の抽選</h2>${facts ? `<p>${facts}</p>` : ""}<p>${links.join("　")}${links.length ? "　" : ""}<button type="button" id="pick-clear">すべての抽選を見る</button></p>`;
    $("#pick-clear").addEventListener("click", reset);
    const key = state.store + "|" + state.product;
    loadHistory().then((rows) => {
      if (key !== state.store + "|" + state.product) return;
      const ids = new Set(DATA.map((l) => l.id)), now = Date.now();
      const past = rows.filter((l) => picked(l) && !ids.has(l.id)).concat(DATA.filter((l) => picked(l) && statusOf(l, now) === "closed"));
      if (!past.length) return;
      const shown = sortLotteries(past, now).slice(0, 30);
      $("#past").innerHTML = `<summary>${esc(name)}のこれまでの抽選の記録（${past.length}件${past.length > 30 ? "・新しい30件を表示" : ""}）</summary><ol class="list">${shown.map((l) => card(l, now)).join("")}</ol>`;
      $("#past").hidden = false;
    });
  }

  const setStatus = (v) => { state.status = v; document.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.status === v))); };
  document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => { setStatus(b.dataset.status); render(); }));
  document.querySelectorAll(".chips input").forEach((c) => c.addEventListener("change", () => { c.checked ? state.methods.add(c.value) : state.methods.delete(c.value); render(); }));
  $("#q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  [["#store", "store"], ["#product", "product"], ["#cond", "cond"], ["#form", "form"]].forEach(([id, key]) => $(id).addEventListener("change", (e) => {
    state[key] = e.target.value; render();
    if (key === "store" || key === "product") renderPick();
  }));
  function reset() {
    Object.assign(state, { q: "", store: "", product: "", cond: "", form: "" });
    ["#q", "#store", "#product", "#cond", "#form"].forEach((id) => { $(id).value = ""; });
    document.querySelectorAll(".chips input").forEach((c) => { c.checked = true; state.methods.add(c.value); });
    render(); renderPick();
  }
  $("#reset").addEventListener("click", reset);

  const params = new URLSearchParams(location.search);
  if (params.get("q")) { state.q = params.get("q"); $("#q").value = state.q; }
  const st = STORES.find((s) => s.slug === params.get("store"));
  if (st) { state.store = st.slug; choose("#store", st.slug, st.name); }
  const pr = params.get("product"), pp = pr && PRODUCTS.find((p) => p.slug === pr);
  const pq = pp ? pp.name : pr && labelOf(pr);
  if (pq && (pp || productOf(pr) || DATA.some((l) => l.products.includes(pr)))) { state.product = pq; choose("#product", pq, pq); }
  if (params.get("form") && [...$("#form").options].some((o) => o.value === params.get("form"))) { state.form = params.get("form"); $("#form").value = state.form; }
  if (st || state.product) setStatus("all"); // 開始前の抽選も見えるように
  const up = (window.PAGES && window.PAGES.built) || window.SITE_UPDATED; // サイトを作り直した時刻
  if (up) $("#updated").textContent = `${dayKey(new Date(up)).replace(/-/g, "/")} ${fmt(up).split(" ")[1]}`;
  const first = render();
  renderPick();
  // お店・商品にしぼって開いた人には、その抽選を先に見せる（今週の分析と Amazon の欄は下へ）
  if (st || state.product) ["#tiles", "#watch", "#today", "#amazon-mini", "#weekly"].forEach((id) => { if ($(id)) $("#past").after($(id)); });
  if (first) requestAnimationFrame(() => first.scrollIntoView({ block: "start" }));
  else if (st || state.product) requestAnimationFrame(() => $("#pick").scrollIntoView({ block: "start" }));
  setInterval(render, 60000);
})();
