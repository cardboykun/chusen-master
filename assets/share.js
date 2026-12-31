// 画面右下の小さな「共有」ボタン（2026-11-21）。押すと画面の下に共有先の帯が出る。
// 共有するのはいま見ているページ（canonical の URL）とページの題名。外部のスクリプトは読み込まない（各サービスの共有用 URL を開くだけ）。
(() => {
  // 廃止した「ホーム画面に追加」の service worker が残っていたら取り除く
  if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister())).catch(() => {});

  const en = document.documentElement.lang === "en";
  const T = en ? { share: "Share", copy: "Copy link", copied: "Link copied", more: "More", close: "Close" }
               : { share: "共有", copy: "リンクをコピー", copied: "リンクをコピーしました", more: "その他", close: "閉じる" };
  const url = () => (document.querySelector('link[rel="canonical"]') || {}).href || location.href.split("#")[0];
  const title = () => document.title.replace(/｜じずじず情報局$/, "").replace(/\s*\|\s*Jizujizu Info$/, "");
  const enc = encodeURIComponent;
  const track = (method) => { try { window.gtag && gtag("event", "share", { method, content_type: "page", item_id: location.pathname }); } catch (e) { /* 計測できなくても動かす */ } };

  const SERVICES = [
    ["X", "x", () => `https://x.com/intent/post?text=${enc(title())}&url=${enc(url())}`],
    ["LINE", "line", () => `https://social-plugins.line.me/lineit/share?url=${enc(url())}`],
    ["Threads", "threads", () => `https://www.threads.net/intent/post?text=${enc(title() + "\n" + url())}`],
    ["Facebook", "facebook", () => `https://www.facebook.com/sharer/sharer.php?u=${enc(url())}`],
    ["はてブ", "hatena", () => `https://b.hatena.ne.jp/add?mode=confirm&url=${enc(url())}&title=${enc(title())}`],
  ];
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg>';

  function copy() {
    const done = () => { toast(T.copied); track("copy"); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url()).then(done, fallback);
    else fallback();
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = url(); ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { prompt(T.copy, url()); }
      ta.remove();
    }
  }

  function toast(msg) {
    if (window.CM && CM.toast) return CM.toast(msg);
    const t = document.createElement("div");
    t.className = "shr-toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function mount() {
    if (document.querySelector(".shr-fab")) return;
    const fab = document.createElement("button");
    fab.type = "button"; fab.className = "shr-fab"; fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "shr-bar");
    fab.innerHTML = `${ICON}<span>${T.share}</span>`;
    const bar = document.createElement("div");
    bar.id = "shr-bar"; bar.className = "shr-bar"; bar.hidden = true; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", T.share);
    bar.innerHTML = SERVICES.map(([label, key]) => `<a href="#" data-k="${key}" target="_blank" rel="noopener">${label}</a>`).join("")
      + `<button type="button" data-k="copy">${T.copy}</button>`
      + (navigator.share && matchMedia("(pointer:coarse)").matches ? `<button type="button" data-k="native">${T.more}</button>` : "")
      + `<button type="button" class="shr-x" data-k="close" aria-label="${T.close}">×</button>`;
    document.body.append(bar, fab);

    const open = (v) => { bar.hidden = !v; fab.setAttribute("aria-expanded", String(v)); fab.classList.toggle("on", v); };
    fab.addEventListener("click", () => open(bar.hidden));
    bar.addEventListener("click", (e) => {
      const el = e.target.closest("[data-k]");
      if (!el) return;
      const k = el.dataset.k;
      if (k === "close") return open(false);
      if (k === "copy") { copy(); return open(false); }
      if (k === "native") { navigator.share({ title: title(), url: url() }).then(() => track("native"), () => {}); return open(false); }
      const s = SERVICES.find((x) => x[1] === k);
      el.href = s[2]();  // クリックした瞬間の URL で開く（新しいタブ）
      track(k);
      setTimeout(() => open(false), 0);
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !bar.hidden) { open(false); fab.focus(); } });
    document.addEventListener("click", (e) => { if (!bar.hidden && !bar.contains(e.target) && !fab.contains(e.target)) open(false); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

/* 白ベースのデザインの動き（2026-12-03）：下にある区切り・カードがスクロールでふわっと出る。ヘッダーに影 */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var root=document.documentElement;
  var head=document.querySelector('.site-header');
  function onScroll(){if(head)head.classList.toggle('is-scrolled',scrollY>8)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(!('IntersectionObserver' in window))return;
  root.classList.add('cm-motion');
  var io=new IntersectionObserver(function(es){
    var n=0;
    es.forEach(function(e){if(!e.isIntersecting)return;
      e.target.style.setProperty('--d',Math.min(n++,6)*0.06+'s');
      var t=e.target;t.classList.add('is-in');io.unobserve(t);
      t.addEventListener('animationend',function(){t.classList.remove('cm-reveal','is-in');t.style.removeProperty('--d')},{once:true})});
  },{rootMargin:'0px 0px -8% 0px'});
  var SEL='main .section-head,.list>.card,.product-grid>li,.quick-card,.ac-pick>li,.ac-grid>li,.tp-themes>div,.x-cta,.faq details';
  function watch(scope){
    var els=[].slice.call((scope||document).querySelectorAll(SEL));
    if(scope&&scope.matches&&scope.matches(SEL))els.push(scope);
    els.forEach(function(el){
      if(el.dataset.cmr)return;el.dataset.cmr=1;
      if(el.getBoundingClientRect().top<innerHeight)return; /* 最初から見えているものは隠さない */
      el.classList.add('cm-reveal');io.observe(el)});
  }
  function start(){watch();
    /* 絞り込みなどで後から入るカードも拾う */
    var pend=[],raf=0;
    new MutationObserver(function(ms){
      ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)pend.push(n)})});
      if(!raf)raf=requestAnimationFrame(function(){raf=0;var p=pend;pend=[];p.forEach(function(n){if(n.isConnected)watch(n)})});
    }).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* i-mobile の固定広告（2026-12-29）：広いPCは左右に縦長（160×600）、スマホは下に固定（320×50）、幅768px以上のPCは下にも固定（728×90・閉じるボタンつき）。
   TAGS は管理画面で発行した広告タグそのまま（書き換えない）。本番のドメイン以外ではタグを読まず、位置を確かめる灰色の箱を出す。 */
(function(){
  var TAGS={
    left:`<div id="im-b0c8a41ae32244afa0e4ce696668aa9c">
  <script async src="https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104"></script>
  <script>(window.adsbyimobile=window.adsbyimobile||[]).push({pid:85994,mid:600046,asid:1959817,type:"banner",display:"inline",elementid:"im-b0c8a41ae32244afa0e4ce696668aa9c"})</script>
</div>`,
    right:`<div id="im-b9f8b43f49304a1a8ddf2c3ea25bf504">
  <script async src="https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104"></script>
  <script>(window.adsbyimobile=window.adsbyimobile||[]).push({pid:85994,mid:600046,asid:1959818,type:"banner",display:"inline",elementid:"im-b9f8b43f49304a1a8ddf2c3ea25bf504"})</script>
</div>`,
    bottom:`<div style="position:fixed; bottom:0;left:0;right:0;width:100%;background: rgba(0, 0, 0, 0.7); z-index:99998;text-align:center;transform:translate3d(0, 0, 0);"><div style="margin:auto;z-index:99999;" >
<div id="im-a9fa603909264a27bd87ac785e8eee15">
  <script async src="https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104"></script>
  <script>(window.adsbyimobile=window.adsbyimobile||[]).push({pid:85994,mid:600047,asid:1959816,type:"banner",display:"inline",elementid:"im-a9fa603909264a27bd87ac785e8eee15"})</script>
</div>
</div></div>`,
    pcbottom:`<div id="im-2ca3255c62e048f6b36aaa650fd19a39">
  <script async src="https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104"></script>
  <script>(window.adsbyimobile=window.adsbyimobile||[]).push({pid:85994,mid:600046,asid:1959876,type:"banner",display:"inline",elementid:"im-2ca3255c62e048f6b36aaa650fd19a39"})</script>
</div>`
  };
  var live=location.hostname==='chusen-master.com';
  function put(box,key){
    if(live){box.appendChild(document.createRange().createContextualFragment(TAGS[key]));return;}
    var d=document.createElement('div');
    d.style.cssText=key==='bottom'?'position:fixed;left:0;right:0;bottom:0;height:50px;z-index:99998;background:#999':key==='pcbottom'?'width:728px;height:90px;background:#999':'width:160px;height:600px;background:#999';
    d.textContent='広告';box.appendChild(d);
  }
  function side(key){
    var box=document.createElement('aside');
    box.className='im-side im-side-'+key;document.body.appendChild(box);put(box,key);
  }
  function bottom(){
    var box=document.createElement('div');
    box.className='im-bottom';document.body.appendChild(box);put(box,'bottom');
    var bar=box.firstElementChild;
    if(!bar||!window.ResizeObserver)return;
    /* 広告の高さの分だけ、ページの下と右下のボタンを上にずらす（広告が無ければ0） */
    new ResizeObserver(function(){document.documentElement.style.setProperty('--ad-bottom',bar.offsetHeight+'px')}).observe(bar);
  }
  /* PCの下固定。タグは中身だけなので、固定する帯と閉じるボタンはこちらで付ける */
  function pcBottom(){
    var box=document.createElement('div');
    box.className='im-bottom im-pcbottom';
    var x=document.createElement('button');
    x.type='button';x.className='im-close';x.textContent='× 閉じる';x.hidden=true;
    var ad=document.createElement('div');ad.className='im-pcad';
    box.appendChild(x);box.appendChild(ad);document.body.appendChild(box);put(ad,'pcbottom');
    function height(h){document.documentElement.style.setProperty('--ad-bottom',h+'px')}
    var ro=window.ResizeObserver&&new ResizeObserver(function(){var h=ad.offsetHeight;x.hidden=!h;height(h)});
    if(ro)ro.observe(ad);
    x.addEventListener('click',function(){if(ro)ro.disconnect();box.remove();height(0)});
  }
  function start(){
    if(matchMedia('(max-width:767px)').matches){bottom();return;}
    var sides=matchMedia('(min-width:1420px) and (min-height:680px)').matches;
    if(sides){side('left');side('right');}
    /* 広いPCで高さが足りないときは、左右と重なるので下は出さない（左右の2枠を残す） */
    if(!sides||matchMedia('(min-height:762px)').matches)pcBottom();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
