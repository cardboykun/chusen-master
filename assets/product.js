// 記事の「受付中の抽選」の表（build_articles.py が毎時作り直す）。開いている間に締切が過ぎた行を外し、件数を合わせる。
(() => {
  const sec = document.querySelector("#lottery");
  if (!sec) return;
  // 前に X などに載せたリンク（記事#l-<抽選のid>）は、抽選一覧のそのカードへ案内する
  const q = sec.dataset.product ? `product=${sec.dataset.product}` : `store=${sec.dataset.store}`;
  if (/^#l-/.test(location.hash)) { location.replace(`../lotteries.html?${q}${location.hash}`); return; }
  function tick() {
    let gone = 0;
    sec.querySelectorAll("tr[data-end]").forEach((tr) => {
      if (tr.dataset.end && new Date(tr.dataset.end) < new Date()) { tr.remove(); gone++; }
    });
    if (!gone) return;
    const el = sec.querySelector("[data-lottery-count]"), n = sec.querySelectorAll("tr[data-end]").length;
    if (/^受付中 /.test(el.textContent)) el.textContent = n ? `受付中 ${Math.max(0, parseInt(el.textContent.replace(/\D/g, ""), 10) - gone)}件` : "受付中の抽選なし";
  }
  tick();
  setInterval(tick, 60000);
})();
