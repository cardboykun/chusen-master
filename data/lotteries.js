// 抽選データ。自動更新はこのファイルの配列だけを書き換える。
// method: web | app | store | x | invite
// start/end: JST の ISO 8601（不明なら null）
// verified: お店の公式ページで日程を確認済みなら true（中の記録用。2026-11-26 から「公式未確認」の表示は出さない）
// buy_start / buy_end: 購入期間（任意）。日付か時刻つきの ISO。決まった日付で書けないときは buy_text（例「当選者にメールで案内」）
// note: メモ（任意）。速報の Discord の「📝 メモ」に応募条件と一緒に出る
// conditions: 応募条件。[] = 条件なし、null = 不明。値は 会員登録 / アプリ / 購入実績 / 本人確認 / SNS / その他
// result: 当選発表日（任意）。日付だけなら "2026-11-27"、時刻もわかれば "2026-11-27T18:00:00+09:00"。不明なら書かない
// result_how: 結果の確認方法（任意）。例「当選者だけにメールで連絡」。不明なら書かない
// forms: 販売形態。[] = 不明。値は box_shrink / box_noshrink / box_noperi / pack / set
window.SITE_UPDATED = "2026-12-08T22:50:00+09:00";
window.LOTTERIES = [
  {
    "id": "rakutenbooks-20261211-hadou-seeker",
    "store": "楽天ブックス",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "12月25日までにメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・商品は郵送で受け取り",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://books.rakuten.co.jp/rb/18664603/",
    "verified": false
  },
  {
    "id": "cardbox-funabashi-20261208-storm-emeralda",
    "store": "カードボックス 船橋駅前店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-12T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（個別の連絡はなし）",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-16",
    "requirement": "千葉・船橋のカードショップ。1BOXの購入権利の抽選で、応募は3商品のうち1つだけ。会員番号が220で始まるお店の会員カードが必要。当選番号・本人確認書類・会員カードを持って店頭で購入。支払いは現金のみ。受け渡し時にシュリンクは外される。当選して買わないと今後の抽選に応募できなくなる",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=lkbKN1mOeu",
    "same_page": true,
    "verified": true
  },
  {
    "id": "cardbox-funabashi-20261208-munikis-zero",
    "store": "カードボックス 船橋駅前店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-12T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（個別の連絡はなし）",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-16",
    "requirement": "千葉・船橋のカードショップ。1BOXの購入権利の抽選で、応募は3商品のうち1つだけ。会員番号が220で始まるお店の会員カードが必要。当選番号・本人確認書類・会員カードを持って店頭で購入。支払いは現金のみ。受け渡し時にシュリンクは外される。当選して買わないと今後の抽選に応募できなくなる",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=lkbKN1mOeu",
    "same_page": true,
    "verified": true
  },
  {
    "id": "cardbox-funabashi-20261208-ninja-spinner",
    "store": "カードボックス 船橋駅前店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-12T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（個別の連絡はなし）",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-16",
    "requirement": "千葉・船橋のカードショップ。1BOXの購入権利の抽選で、応募は3商品のうち1つだけ。会員番号が220で始まるお店の会員カードが必要。当選番号・本人確認書類・会員カードを持って店頭で購入。支払いは現金のみ。受け渡し時にシュリンクは外される。当選して買わないと今後の抽選に応募できなくなる",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=lkbKN1mOeu",
    "same_page": true,
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-special-deck-mega",
    "store": "楽天ブックス",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://books.rakuten.co.jp/rb/18664602/",
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-30th-cardset",
    "store": "楽天ブックス",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・9種セットの再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://books.rakuten.co.jp/rb/18595457/",
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-30th-box",
    "store": "楽天ブックス",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://books.rakuten.co.jp/rb/18595282/",
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-storm-emeralda",
    "store": "楽天ブックス",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://books.rakuten.co.jp/rb/18537078/",
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-ninja-spinner",
    "store": "楽天ブックス",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://books.rakuten.co.jp/rb/18460920/",
    "verified": true
  },
  {
    "id": "rakutenbooks-20261211-munikis-zero",
    "store": "楽天ブックス",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-14T09:59:00+09:00",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-29T23:59:00+09:00",
    "result_how": "販売開始日までに当落をメールで連絡",
    "requirement": "楽天ブックスの商品ページから応募・楽天会員限定（住所登録が必要）・1人1個まで・対象商品を過去に楽天ブックスで買った人は無効・当選はいずれか1商品のみ・支払いはクレジットカードのみ・再販",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://books.rakuten.co.jp/rb/18401985/",
    "verified": true
  },
  {
    "id": "biccamera-kagoshima-20261208-30th-box",
    "store": "ビックカメラ 鹿児島中央駅店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "store",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-10T19:00:00+09:00",
    "result": "2026-12-11",
    "requirement": "鹿児島のお店の1階レジで受け付ける抽選（先着順ではありません）。マイナンバーカードが必要。受付の時刻・条件はお店の告知で確認してください",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://x.com/bic_kagoshima/status/2129742690996600974",
    "verified": true
  },
  {
    "id": "tsutaya-moka-20260916",
    "store": "TSUTAYA 真岡店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "web",
    "start": "2026-12-05T08:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-15",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "栃木の店。トレカカウンターで受け取るシリアルコード（1人1枚）を使ってLivePocketで応募する1BOX（7,200円）の抽選。Vポイントカードと顔写真付きの身分証（氏名が一致）が必要で、受け取りは店頭のみ・代理不可",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/7ei0d",
    "verified": true
  },
  {
    "id": "tsutaya-kitasenju-20261124-30th-cardset",
    "store": "TSUTAYA Trading Card 北千住",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "x",
    "start": "2026-11-24T16:26:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result_how": "当選者だけにXのDMで連絡",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-22",
    "requirement": "東京の店。お店の公式Xをフォローして抽選の投稿をリポストすると応募できる9種セットの抽選（5名）。定価での販売で、購入は店頭のみ（発送なし）。締切の時刻はお店の告知で確認してください",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "set"
    ],
    "url": "https://x.com/TSUTAYA_Card_ks/status/2125128930457973244",
    "verified": true
  },
  {
    "id": "tsutaya-altifukuyama-20261211-inferno-x",
    "store": "フタバ図書TSUTAYA アルティ福山店",
    "products": [
      "インフェルノX"
    ],
    "method": "store",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-15",
    "buy_start": "2026-12-18T10:00:00+09:00",
    "buy_end": "2026-12-20T21:00:00+09:00",
    "requirement": "広島の店。再販分の抽選で、店頭で案内される方法でLivePocketから応募（LivePocketの会員登録が必要）。当選発表はお店の営業時間中",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://x.com/ftb_alfk_card/status/2129742698433405057",
    "verified": true
  },
  {
    "id": "tsutaya-fukuitakayanagi-20261205",
    "store": "TSUTAYA 福井高柳店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-12-05T18:41:00+09:00",
    "end": "2026-12-09T16:00:00+09:00",
    "result_how": "お店の公式Xで発表",
    "requirement": "福井の店。キャンセル分の抽選で、店頭のQRコードを読み取ってGoogleフォームから応募",
    "conditions": null,
    "forms": [],
    "url": "https://x.com/TSUTAYA3512TCG/status/2129149077476741357",
    "verified": true
  },
  {
    "id": "hobbyoff-aikawa-20261206-30th-cardset",
    "store": "ホビーオフ 愛川店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "store",
    "start": "2026-12-06T00:00:00+09:00",
    "end": "2026-12-11T23:59:00+09:00",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-18",
    "requirement": "神奈川のお店の再入荷分の抽選で、店頭で応募して抽選券を受け取る形。愛川町・厚木市・相模原市に住んでいる人が対象で、同じ住所から1回まで。受け渡しは12/18のみ（テープを切って渡されます）。受付の時刻はお店の告知で確認してください",
    "conditions": [
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://x.com/hobbyoffaikawa/status/2129395403540099203",
    "verified": true
  },
  {
    "id": "cardlabo-kyoto-20261206-30th-box",
    "store": "カードラボ アバンティ京都店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": "2026-12-06T00:00:00+09:00",
    "end": "2026-12-08T23:59:00+09:00",
    "result": "2026-12-09",
    "result_how": "当選者だけにXのDMで連絡",
    "buy_start": "2026-12-10",
    "buy_end": "2026-12-16",
    "requirement": "京都のお店の公式Xをフォローして抽選の投稿をリポストすると応募。1人20パック（7,200円）で、購入は店頭のみ。顔写真付きの身分証を確認されることがあります",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://www.c-labo.jp/shop/kyoto/blog/628572/",
    "verified": true
  },
  {
    "id": "cardlabo-kyoto-20261206-30th-premium-deck",
    "store": "カードラボ アバンティ京都店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": "2026-12-06T00:00:00+09:00",
    "end": "2026-12-08T23:59:00+09:00",
    "result": "2026-12-09",
    "result_how": "当選者だけにXのDMで連絡",
    "buy_start": "2026-12-10",
    "buy_end": "2026-12-16",
    "requirement": "京都のお店の公式Xをフォローして抽選の投稿をリポストすると応募。1人1点（6,200円）で、購入は店頭のみ。顔写真付きの身分証を確認されることがあります",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.c-labo.jp/shop/kyoto/blog/627917/",
    "verified": true
  },
  {
    "id": "shimamura-20261208-30th-box",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "app",
    "start": "2026-12-08T13:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募する抽選で、当選者はしまむらのオンラインストアで注文（1BOX 6,500円＋税）。自宅への配送のみ（店舗受け取り不可）で、ほかの商品との同時注文はできません。発送は12月下旬〜1月中旬",
    "result": "2026-12-14",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-19T23:00:00+09:00",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/item/0162100011071/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "shimamura-20261208-hadou-seeker",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-12-08T13:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募する抽選で、当選者はしまむらのオンラインストアで注文（1BOX 5,200円＋税）。自宅への配送のみ（店舗受け取り不可）で、ほかの商品との同時注文はできません。発送は12月下旬〜1月中旬",
    "result": "2026-12-14",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-19T23:00:00+09:00",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/item/0162100011160/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "shimamura-20261208-storm-emeralda",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "app",
    "start": "2026-12-08T13:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募する抽選で、当選者はしまむらのオンラインストアで注文（1BOX 5,200円＋税）。自宅への配送のみ（店舗受け取り不可）で、ほかの商品との同時注文はできません。発送は12月下旬〜1月中旬",
    "result": "2026-12-14",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-19T23:00:00+09:00",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/item/0162100011070/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "shimamura-20261208-ninja-spinner",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "app",
    "start": "2026-12-08T13:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募する抽選で、当選者はしまむらのオンラインストアで注文（1BOX 4,800円＋税）。自宅への配送のみ（店舗受け取り不可）で、ほかの商品との同時注文はできません。発送は12月下旬〜1月中旬",
    "result": "2026-12-14",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-19T23:00:00+09:00",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/item/0162100011272/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "shimamura-20261208-munikis-zero",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "app",
    "start": "2026-12-08T13:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募する抽選で、当選者はしまむらのオンラインストアで注文（1BOX 4,800円＋税）。自宅への配送のみ（店舗受け取り不可）で、ほかの商品との同時注文はできません。発送は12月下旬〜1月中旬",
    "result": "2026-12-14",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-19T23:00:00+09:00",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/item/0162100011271/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "bunkyodo-minamiosawa-20261207-30th-box",
    "store": "文教堂書店 南大沢店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "web",
    "start": "2026-12-07T14:00:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-14",
    "result_how": "12月14日〜16日に発表予定",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "LivePocketで応募。店頭で配るシリアルコードが必要（1人1枚）。受取は東京都八王子市の南大沢店で本人のみ（本人確認あり・代理不可）。販売時にシュリンクを外して渡される",
    "note": "1人1回まで・1BOX",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/ghwur",
    "verified": true
  },
  {
    "id": "bunkyodo-minamiosawa-20261207-start-deck-100",
    "store": "文教堂書店 南大沢店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-07T14:00:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-14",
    "result_how": "12月14日〜16日に発表予定",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "LivePocketで応募。店頭で配るシリアルコードが必要（1人1枚）。受取は東京都八王子市の南大沢店で本人のみ（本人確認あり・代理不可）。販売時にシュリンクやテープを外して渡される",
    "note": "1人1回まで・1個",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/my4kc",
    "verified": true
  },
  {
    "id": "aeon-20261208-munikis-zero",
    "store": "イオンスタイルオンライン",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-08T11:00:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-14T12:00:00+09:00",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-15T23:59:00+09:00",
    "requirement": "イオンスタイルオンラインの抽選ページから応募。再販分で、12月28日以降に順次出荷予定",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://aeonretail.com/Page/k-lottery_pokemon_set.aspx",
    "same_page": true,
    "verified": false
  },
  {
    "id": "aeon-20261208-ninja-spinner",
    "store": "イオンスタイルオンライン",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-08T11:00:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-14T12:00:00+09:00",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-15T23:59:00+09:00",
    "requirement": "イオンスタイルオンラインの抽選ページから応募。再販分で、12月28日以降に順次出荷予定",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://aeonretail.com/Page/k-lottery_pokemon_set.aspx",
    "same_page": true,
    "verified": false
  },
  {
    "id": "aeon-20261208-hadou-seeker",
    "store": "イオンスタイルオンライン",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-08T11:00:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-14T12:00:00+09:00",
    "buy_start": "2026-12-14T12:00:00+09:00",
    "buy_end": "2026-12-15T23:59:00+09:00",
    "requirement": "イオンスタイルオンラインの抽選ページから応募。再販分で、12月28日以降に順次出荷予定",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://aeonretail.com/Page/k-lottery_pokemon_set.aspx",
    "same_page": true,
    "verified": false
  },
  {
    "id": "trecaocean-20261206",
    "store": "トレカオーシャン",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-06T00:00:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選者だけにLivePocketからメールで連絡",
    "buy_start": "2026-12-13",
    "buy_end": "2026-12-13",
    "requirement": "LivePocketで応募。千葉県のお店での店頭受取のみ（郵送不可）。1BOX 6,000円、受取は12:00〜19:00",
    "note": "1人1回まで",
    "conditions": null,
    "forms": [],
    "url": "https://livepocket.jp/e/w942r",
    "verified": true
  },
  {
    "id": "bookoff-ikebukurosunshine60-20261208-30th-premium-deck",
    "store": "ブックオフ 池袋サンシャイン60通り店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-17T23:59:00+09:00",
    "result": "2026-12-18",
    "result_how": "当選者に X の DM で連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "お店の公式 X をフォローして抽選の投稿をリポストすると応募。購入は店頭のみで、レジで X の ID と当選の DM を提示（スクリーンショット・印刷は不可）。購入期限を過ぎるとキャンセル扱い",
    "note": "1人1つまで。重複の申し込みは無効",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "url": "https://x.com/SS60_ikebukuo/status/2130264464905970023",
    "verified": true
  },
  {
    "id": "bookoff-aeonmallnarita-20261206",
    "store": "BOOKOFF イオンモール成田店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-10T23:59:00+09:00",
    "result": "2026-12-11",
    "result_how": "当選者だけに X の DM で連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-15",
    "requirement": "お店の X の抽選の投稿から応募する。千葉県のイオンモール成田店での店頭販売",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "url": "https://x.com/bookoff_20381/status/2129386857163358528",
    "verified": false
  },
  {
    "id": "cardlabo-ikebukuro-20261205-30th-box",
    "store": "カードラボ池袋店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-05T23:59:00+09:00",
    "buy_start": "2026-12-08",
    "buy_end": "2026-12-13",
    "requirement": "お店のXの告知投稿から応募",
    "note": "当選発表は12月6日〜7日",
    "conditions": null,
    "forms": [],
    "url": "https://x.com/ikebukuro_labo/status/2128424524756709527",
    "verified": true
  },
  {
    "id": "fewmany-shinjuku-20261206-hadou-seeker",
    "store": "FEWMANY 新宿マルイアネックス店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-06T11:00:00+09:00",
    "end": "2026-12-06T20:00:00+09:00",
    "result": "2026-12-08",
    "buy_start": "2026-12-13T10:30:00+09:00",
    "buy_end": "2026-12-13T20:00:00+09:00",
    "requirement": "LivePocketで応募。受取は店頭のみ。マイナンバーカードでの本人確認が必須（代理購入不可）。9歳以上",
    "note": "1人1BOXまで・応募は1商品につき1回",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/btqiy",
    "verified": true
  },
  {
    "id": "fewmany-shinjuku-20261206-storm-emeralda",
    "store": "FEWMANY 新宿マルイアネックス店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-06T11:00:00+09:00",
    "end": "2026-12-06T20:00:00+09:00",
    "result": "2026-12-08",
    "buy_start": "2026-12-13T10:30:00+09:00",
    "buy_end": "2026-12-13T20:00:00+09:00",
    "requirement": "LivePocketで応募。受取は店頭のみ。マイナンバーカードでの本人確認が必須（代理購入不可）。9歳以上",
    "note": "1人1BOXまで・応募は1商品につき1回",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/3snwc",
    "verified": true
  },
  {
    "id": "joshin-20261208",
    "store": "Joshin（アプリ必須）",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "app",
    "start": "2026-12-08T10:00:00+09:00",
    "end": "2026-12-10T20:00:00+09:00",
    "result": "2026-12-12",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "ゴールドスマイルランク以上が対象で、ジョーシンアプリのインストールが必要。1人20パックまで・シュリンクを外して販売",
    "conditions": [
      "アプリ",
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-mega-brave",
    "store": "平和堂（アプリ）",
    "products": [
      "メガブレイブ"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-mega-symphonia",
    "store": "平和堂（アプリ）",
    "products": [
      "メガシンフォニア"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-inferno-x",
    "store": "平和堂（アプリ）",
    "products": [
      "インフェルノX"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-mega-dream-ex",
    "store": "平和堂（アプリ）",
    "products": [
      "MEGAドリームex"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-start-deck-100",
    "store": "平和堂（アプリ）",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-munikis-zero",
    "store": "平和堂（アプリ）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-ninja-spinner",
    "store": "平和堂（アプリ）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-abyss-eye",
    "store": "平和堂（アプリ）",
    "products": [
      "アビスアイ"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-storm-emeralda",
    "store": "平和堂（アプリ）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-30th-box",
    "store": "平和堂（アプリ）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-30th-premium-deck",
    "store": "平和堂（アプリ）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "heiwado-20261205-hadou-seeker",
    "store": "平和堂（アプリ）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-12-05T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "平和堂のHOPアプリのお知らせから応募（受付開始は0時ではなく12月5日の午前中）。10月21日〜11月20日に平和堂直営レジでHOPカードかアプリ会員証を提示して買い物をし、12月6日時点でHOPアプリに会員登録していることが条件。キッズフェストのアスピア明石・モレラ岐阜は、買い物の条件がショップLINEの会員登録に変わる。受け取りは対象店舗の店頭で、応募確認画面のスクリーンショット・HOPアプリ会員証・顔写真付き本人確認書類が必要。",
    "note": "再販予定の商品が対象で、すべての再販は約束されていない。落選した場合は約2か月間の再販抽選に引き継がれる。",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "amiami-20261204-30th-box",
    "store": "あみあみ",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ]
  },
  {
    "id": "amiami-20261204-storm-emeralda",
    "store": "あみあみ",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ]
  },
  {
    "id": "amiami-20261204-ninja-spinner",
    "store": "あみあみ",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ]
  },
  {
    "id": "amiami-20261204-mega-symphonia",
    "store": "あみあみ",
    "products": [
      "メガシンフォニア"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ]
  },
  {
    "id": "amiami-20261204-mega-brave",
    "store": "あみあみ",
    "products": [
      "メガブレイブ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ]
  },
  {
    "id": "amiami-20261204-30th-cardset",
    "store": "あみあみ",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-08T13:59:00+09:00",
    "requirement": "amiami.jp（あみあみ通販本店）のアカウントとメールマガジンの購読設定が必要。2025年12月4日〜2026年12月3日に受け取った商品が合計5,000円（税込）以上の人は優先。再販分の抽選で、同じ住所につき1商品1個まで。送料は別",
    "url": "https://form.amiami.jp/draw20261204",
    "verified": true,
    "result": "2026-12-10",
    "result_how": "当選者にだけメールで連絡",
    "note": "複数の商品に同時に応募できる",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "set"
    ]
  },
  {
    "id": "edion-20261204-hadou-seeker",
    "store": "エディオン",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-30th-box",
    "store": "エディオン",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-30th-cardset",
    "store": "エディオン",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は9種セットで1セットまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-storm-emeralda",
    "store": "エディオン",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-starter-set-ex",
    "store": "エディオン",
    "products": [
      "スターターセットex"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は3種（ニャオハ&マスカーニャex・イーブイex・ゾロア&ゾロアークex）各1個まで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-ninja-spinner",
    "store": "エディオン",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "edion-20261204-munikis-zero",
    "store": "エディオン",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。受取先はトレカ取扱い店かネットショップを選択（ネットショップは12/18〜12/20に事前決済）。トレカ・キャピタル店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122501",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-hadou-seeker",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は2BOXまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-30th-box",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は1BOXまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-30th-cardset",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は9種セットで2セットまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-storm-emeralda",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は2BOXまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-starter-set-ex",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "スターターセットex"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は3種（ニャオハ&マスカーニャex・イーブイex・ゾロア&ゾロアークex）各2個まで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-ninja-spinner",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は2BOXまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "trecapital-20261204-munikis-zero",
    "store": "トレカ・キャピタル（エディオン）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）限定。購入は2BOXまで。申込時に指定したトレカ・キャピタルの店舗で購入。ほかのエディオン店舗の抽選との重複応募は無効。BOXはシュリンクを外して販売",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "pack"
    ],
    "url": "https://edion-cp.com/poke122502",
    "verified": true,
    "result": "2026-12-24",
    "result_how": "当選者だけにSMSで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-28",
    "note": "応募は1人1回（複数の商品を同時に申込可）。当選者だけにSMSで連絡"
  },
  {
    "id": "tsutaya-hiratsuka-20261204-terastal-fes-ex",
    "store": "TSUTAYA Trading Card 平塚",
    "products": [
      "テラスタルフェスex"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-14T23:59:00+09:00",
    "requirement": "神奈川・平塚のお店の抽選販売。応募の手順や条件はお店の公式X（@TTChiratsuka）の告知で確認",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "tsutaya-hiratsuka-20261204-hakunetsu-arcana",
    "store": "TSUTAYA Trading Card 平塚",
    "products": [
      "白熱のアルカナ"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-14T23:59:00+09:00",
    "requirement": "神奈川・平塚のお店の抽選販売。応募の手順や条件はお店の公式X（@TTChiratsuka）の告知で確認",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "tsutaya-hiratsuka-20261204-mega-dream-ex",
    "store": "TSUTAYA Trading Card 平塚",
    "products": [
      "MEGAドリームex"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-14T23:59:00+09:00",
    "requirement": "神奈川・平塚のお店の抽選販売。応募の手順や条件はお店の公式X（@TTChiratsuka）の告知で確認",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "bookoff-14gochibamakuhari-20261203",
    "store": "BOOKOFF SUPER BAZAAR 14号千葉幕張店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": "2026-12-03T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "result_how": "当選者だけに X の DM で連絡",
    "buy_end": "2026-12-13T21:00:00+09:00",
    "requirement": "お店の公式 X をフォローして抽選の投稿をリポストすると応募。BOOKOFFアプリ会員で、来店できる人が対象。購入時はレジで当選の DM を提示。購入期限を過ぎると当選は無効",
    "conditions": [
      "アプリ",
      "会員登録",
      "SNS"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "cherumo-akiba-20261202-30th-box",
    "store": "秋葉原チェルモ",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-23",
    "requirement": "東京・秋葉原のお店の抽選。当選した場合は店頭か郵送で受け取り。応募方法と条件はお店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "cherumo-akiba-20261202-30th-premium-deck",
    "store": "秋葉原チェルモ",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-23",
    "requirement": "東京・秋葉原のお店の抽選。当選した場合は店頭か郵送で受け取り。応募方法と条件はお店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "bookoff-nanbaebisubashi-20261202",
    "store": "ブックオフ なんば戎橋店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選者だけに X の DM で連絡",
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-14",
    "requirement": "ブックオフ公式アプリを入れ、お店の公式 X をフォローして抽選の投稿をリポストすると応募。購入は店頭のみ（配送なし）で1BOX。購入時に X のアカウントID・当選の DM・会員登録済みのアプリの画面を提示（スクリーンショットや印刷は不可）",
    "conditions": [
      "アプリ",
      "会員登録",
      "SNS"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "tsutaya-fuchu-ekimae-20261201",
    "store": "TSUTAYA 府中駅前店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-03",
    "result_how": "DMで連絡",
    "requirement": "東京・府中駅前のお店の抽選販売。当選の連絡は12/3にDMで届き、購入期間は当選発表から12/8まで",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false,
    "buy_start": "2026-12-03",
    "buy_end": "2026-12-08"
  },
  {
    "id": "hobbystation-storm-emeralda-20261201",
    "store": "ホビーステーション 各店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-01T12:00:00+09:00",
    "end": "2026-12-03T23:59:00+09:00",
    "result": "2026-12-10",
    "requirement": "LivePocketで応募する再販の抽選（1BOX 6,000円、1人2BOXまで）。対象28店舗から1店舗だけ選んで応募し、当選したら店頭で購入（郵送なし）。本人確認はマイナンバーカードのみで、LivePocketの氏名と一致が必要。シュリンクは外して販売",
    "note": "応募は1人1回・1店舗のみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/e9sf9",
    "verified": true,
    "buy_start": "2026-12-14",
    "buy_end": "2026-12-20"
  },
  {
    "id": "hobbystation-ninja-spinner-20261201",
    "store": "ホビーステーション 各店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-01T12:00:00+09:00",
    "end": "2026-12-03T23:59:00+09:00",
    "result": "2026-12-11",
    "requirement": "LivePocketで応募する再販の抽選（1BOX 5,400円、1人2BOXまで）。対象28店舗から1店舗だけ選んで応募し、当選したら店頭で購入（郵送なし）。本人確認はマイナンバーカードのみで、LivePocketの氏名と一致が必要。シュリンクは外して販売",
    "note": "応募は1人1回・1店舗のみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/65_8b",
    "verified": true,
    "buy_start": "2026-12-14",
    "buy_end": "2026-12-20"
  },
  {
    "id": "furuichi-zama-20261130",
    "store": "ふるいち座間店（神奈川）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-30T10:00:00+09:00",
    "end": "2026-11-30T21:01:00+09:00",
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-08",
    "requirement": "ふるいちイオンモール座間店がLivePocketで受け付ける1BOX（6,000円）の抽選で、1人1回。当選した本人だけが店頭で買えます。購入のときは当選の二次元バーコードと、現住所の入った顔写真付きの決められた本人確認書類が必要で、お店のポイントアプリにも登録します。BOXはシュリンクを外して渡されます",
    "conditions": [
      "会員登録",
      "本人確認",
      "アプリ"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/rukl9",
    "verified": true
  },
  {
    "id": "gameplaza-genki-20261128",
    "store": "ゲームプラザ元気",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-28T12:00:00+09:00",
    "end": "2026-12-01T23:59:00+09:00",
    "result": "2026-12-02",
    "result_how": "当選者だけにメールで連絡（12/2以降）",
    "requirement": "滋賀県大津市のお店の抽選で、応募フォームから申し込む。1BOX（税込6,000円）・1人（1家族）1回・1BOXまで。お店での受け取りのみで、代理の購入はできない。受け取りのときに当選メールの画面（スクリーンショット不可）と顔写真つきの身分証を見せる。BOX はシュリンクを外して渡される",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLScw7TpOlPcVxH54gVaWCgTKHBr9MMpgKbnF9H94mFM8IbAxBA/viewform",
    "verified": true,
    "buy_start": "2026-12-03",
    "buy_end": "2026-12-07",
    "note": "フォームに入れる名前・住所は身分証と同じに。gmail.com からのメールを受け取れるようにしておく"
  },
  {
    "id": "gameplaza-genki-20261205",
    "store": "ゲームプラザ元気",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-05T12:00:00+09:00",
    "end": "2026-12-08T23:59:00+09:00",
    "result": "2026-12-09",
    "result_how": "当選者だけにメールで連絡（12/9以降）",
    "requirement": "滋賀県大津市のお店の抽選で、応募フォームから申し込む。1BOX（税込6,000円）・1人（1家族）1回・1BOXまで。お店での受け取りのみで、代理の購入はできない。受け取りには顔写真つきの身分証が必要で、当選メールはスクリーンショット不可。BOX はシュリンクを外して渡される",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSc-qIPwCa4LC1dm1SUfc2oj4_O7t5fF5XVX2DBNLhvuMNZdaw/viewform",
    "verified": true,
    "buy_start": "2026-12-10",
    "buy_end": "2026-12-14",
    "note": "フォームに入れる名前・住所は身分証と同じに。gmail.com からのメールを受け取れるようにしておく"
  },
  {
    "id": "tsutaya-nishigotanda-20261129",
    "store": "TSUTAYA 西五反田店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": "2026-11-29T10:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-01",
    "result_how": "当選者だけに X のチャット（DM）で連絡",
    "requirement": "東京・西五反田のお店の抽選で、当選は1名・1BOX（税込6,000円）。お店で受け取れる人が対象。お店の X をフォローして、抽選の案内の投稿をリポストすると応募になる。BOX はシュリンクとペリペリを外して渡される",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_noperi"
    ],
    "url": "https://x.com/nishigotsutaya/status/2126843587849859142",
    "verified": true
  },
  {
    "id": "tsutaya-nishigotanda-20261205",
    "store": "TSUTAYA 西五反田店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-06T23:59:00+09:00",
    "result": "2026-12-07",
    "result_how": "X の DM で連絡",
    "requirement": "東京・西五反田のお店の抽選で、当たると1BOXを買える。お店の X をフォローして、抽選の案内の投稿をリポストすると応募になる。BOX はシュリンクとペリペリを外して販売される",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_noperi"
    ],
    "url": "https://x.com/nishigotsutaya/status/2129132894782370297",
    "verified": true
  },
  {
    "id": "tsutaya-nishigotanda-20261208",
    "store": "TSUTAYA 西五反田店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-10T23:59:00+09:00",
    "result": "2026-12-11",
    "result_how": "X の DM で連絡",
    "requirement": "東京・西五反田のお店の抽選で、当たると1BOXを買える。お店の X をフォローして、抽選の案内の投稿をリポストすると応募になる。BOX はシュリンクとペリペリを外して販売される",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_noperi"
    ],
    "url": "https://x.com/nishigotsutaya/status/2130105087230124292",
    "verified": true
  },
  {
    "id": "tcg193-20261129",
    "store": "TCGショップ193",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-03T23:59:00+09:00",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "椿店・名駅店・大須店・ザザシティ浜松店・秋葉原店・日本橋店の6店で受付。2026年10月30日までに店頭で入会した193会員が対象（通販「193NET」の会員は対象外）。当選するとカードセット9種を各1個まとめて購入（9種セットで10,800円・税込）。お店での受け取りのみで、買う店はあとから変えられない。応募はお店の応募フォームから。当選者だけにメールで連絡",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSdgHDHH6OS9j3QHDgYkPsdIGHIN9FCza9WF2AojVD_t8m_woA/viewform",
    "verified": true
  },
  {
    "id": "cardbox-tsu-20261129",
    "store": "カードボックス 津店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-28T13:00:00+09:00",
    "end": "2026-11-29T22:00:00+09:00",
    "result": "2026-11-30",
    "result_how": "応募結果の確認ページで自分で確認（お店からの連絡はなし）",
    "buy_start": "2026-11-30",
    "buy_end": "2026-12-06",
    "requirement": "三重・津市のカードショップ。1BOXの購入権利の抽選で、応募は1人1口。お店の中のフリーWi-Fiにつないだときだけ応募できる（来店が必要）。カードボックス各店の会員カードの会員番号が必要。当選したら11/30〜12/6に、本人確認書類・会員カード・当選の画面（スクリーンショット不可）を持って店頭で購入。代理購入はできない",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=LrjfuvWI53",
    "verified": true
  },
  {
    "id": "pokemoncardlounge-20261129",
    "store": "ポケモンカードラウンジ",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-08T18:00:00+09:00",
    "result_how": "当選メールか、応募サイトのマイページで確認",
    "buy_start": "2026-12-15",
    "buy_end": "2026-12-20",
    "requirement": "東京・渋谷（SHIBUYA TSUTAYA 5階）のお店。1BOX 7,200円・1人1BOX・応募は1人1回。応募サイト（CLOUD PASS）で受け取り日を選んで申し込む。当選したら、選んだ受け取り日（12/15〜12/20、10時〜22時30分）に来店し、チケットの画面と登録した顔写真つきの本人確認書類を見せて購入。支払いはキャッシュレスのみ。配送はなし",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://cloud-pass.jp/pr/98e6a804c482ebeb4e329c49224a346767bc80eb5e4ca4372d5960292993347b",
    "verified": true
  },
  {
    "id": "kirin-otaroad-20261129",
    "store": "KIRIN オタロード店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-26T00:00:00+09:00",
    "end": "2026-11-29T23:58:00+09:00",
    "result": "2026-12-01",
    "result_how": "12/1以降に発表（前後することがある）",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-07",
    "requirement": "大阪・日本橋オタロードのカードショップ。1BOX 6,000円の抽選で、応募は1人1回。LivePocketの会員登録が必要。当選したら12/4〜12/7の営業時間中に、本人が店頭で購入（郵送・代理購入はなし）。購入のときに身分証明書とQRコードで本人確認があり、応募した名前と違うと無効になる",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/gufw7",
    "verified": true
  },
  {
    "id": "ryubundo-okayama-20261129",
    "store": "隆文堂書店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-11-30",
    "requirement": "岡山の書店の抽選。お店のXをフォローして、抽選の案内の投稿に「いいね」とリポストをすると応募になる。受付は11/27〜11/29。くわしい条件はお店の投稿で確認してください",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "url": "https://x.com/RyubunOkayama/status/2126175926132277439",
    "verified": true
  },
  {
    "id": "pitin-nishikasai-20261129",
    "store": "ピットイン 西葛西店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-11-29T15:40:00+09:00",
    "end": "2026-12-02T22:00:00+09:00",
    "result_how": "当選者だけにXのDMで連絡",
    "buy_start": "2026-12-03",
    "buy_end": "2026-12-04",
    "requirement": "東京・江戸川区西葛西のおもちゃ・カードのお店。お店のX（@ToyPitin）をフォローして、抽選の案内の投稿をリポストすると応募になる。当選すると1BOX買える。くわしい条件はお店の投稿で確認してください",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "url": "https://x.com/ToyPitin/status/2126929357822431612",
    "verified": true
  },
  {
    "id": "yellowsubmarine-20261206-ninja-spinner",
    "store": "イエローサブマリン（店頭）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "store",
    "start": "2026-12-06T10:00:00+09:00",
    "end": "2026-12-09T20:00:00+09:00",
    "result": "2026-12-12",
    "buy_start": "2026-12-13",
    "buy_end": "2026-12-15",
    "requirement": "12月再販分の購入権の抽選。各店に掲示された案内のQRコードから応募する。LivePocketのアカウントと、12/6〜12/9に発行された300円以上の購入レシート（予約の控えは不可）が必要。当選時はマイナンバーカードで本人確認",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "note": "購入は12/15（火）の閉店まで。同じレシートは同じ期間のほかの抽選にも使える",
    "url": null,
    "verified": false
  },
  {
    "id": "yellowsubmarine-20261206-storm-emeralda",
    "store": "イエローサブマリン（店頭）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "store",
    "start": "2026-12-06T10:00:00+09:00",
    "end": "2026-12-09T20:00:00+09:00",
    "result": "2026-12-12",
    "buy_start": "2026-12-13",
    "buy_end": "2026-12-15",
    "requirement": "12月再販分の購入権の抽選。各店に掲示された案内のQRコードから応募する。LivePocketのアカウントと、12/6〜12/9に発行された300円以上の購入レシート（予約の控えは不可）が必要。当選時はマイナンバーカードで本人確認",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "note": "購入は12/15（火）の閉店まで。同じレシートは同じ期間のほかの抽選にも使える",
    "url": null,
    "verified": false
  },
  {
    "id": "yellowsubmarine-20261129-munikis-zero",
    "store": "イエローサブマリン（店頭）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "store",
    "start": "2026-11-29T10:00:00+09:00",
    "end": "2026-12-02T20:00:00+09:00",
    "result": "2026-12-05",
    "buy_start": "2026-12-06",
    "buy_end": "2026-12-08",
    "requirement": "12月入荷分の購入権の抽選。各店に掲示された案内から応募する",
    "conditions": [
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "note": "購入は12/8（火）の閉店まで。応募の条件は各店の掲示で確認してください",
    "url": null,
    "verified": false
  },
  {
    "id": "yellowsubmarine-20261129-hadou-seeker",
    "store": "イエローサブマリン（店頭）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-29T10:00:00+09:00",
    "end": "2026-12-02T20:00:00+09:00",
    "result": "2026-12-05",
    "buy_start": "2026-12-06",
    "buy_end": "2026-12-08",
    "requirement": "12月入荷分の購入権の抽選。各店に掲示された案内から応募する。応募期間中に発行された300円以上のレシートが必要で、過去に当選した人は応募できない",
    "conditions": [
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "note": "購入は12/8（火）の閉店まで。応募の条件は各店の掲示で確認してください",
    "url": null,
    "verified": false
  },
  {
    "id": "tsutaya-stores-20261127-imaichi",
    "store": "TSUTAYA 今市店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-26T08:00:00+09:00",
    "end": "2026-11-29T20:00:00+09:00",
    "result": "2026-12-01",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "栃木の店。LivePocketで応募する抽選（1BOX 6,000円・1人1BOX）。店頭のカウンターで受け取るシリアルコードが必要。購入時にVポイントカードと顔写真付きの公的な身分証が必要で、LivePocketの名前と一致させる。当選者は12/5〜12/7に店頭で購入（郵送なし・シュリンクとミシン目は外して渡し）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink",
      "box_noperi"
    ],
    "url": "https://livepocket.jp/e/r9smj",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260916-sano",
    "store": "TSUTAYA 佐野店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-24T10:00:00+09:00",
    "end": "2026-11-29T23:00:00+09:00",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "栃木の店。LivePocketで応募する抽選（1人1BOX）。申し込みには店頭で配るシリアルコードが必要。当落メールは12/1〜12/20、当選者は12/26〜12/27に店頭で購入。シュリンク・テープ・ペリペリは外して販売。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink",
      "box_noperi"
    ],
    "url": "https://livepocket.jp/e/777p3",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260731-tosadoro",
    "store": "TSUTAYA 土佐道路店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-24T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-11-30",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "高知の店。LivePocketで応募する抽選（1BOX 6,000円・1人1回・高知県に住んでいる人だけ）。Vカードと、運転免許証かマイナンバーカードでの本人確認が必要。当選者は12/5〜12/6に店頭で購入（発送なし）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7xufw",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20261113-irumabushi",
    "store": "TSUTAYA 入間仏子店",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-11-23T07:00:00+09:00",
    "end": "2026-11-29T21:45:00+09:00",
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "埼玉の店。LivePocketで応募する抽選（5,500円・1家族1個まで）。LivePocketの名前と身分証の名前を同じにする必要あり。当選者は12/4〜12/6に店頭で購入（郵送なし）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/c4pkq",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260916-cardset-shuroa",
    "store": "TSUTAYA 積文館書店シュロアモール店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-11-24T10:00:00+09:00",
    "end": "2026-11-29T21:45:00+09:00",
    "result": "2026-12-02",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "福岡の店。LivePocketで応募する抽選（9種それぞれ1,200円・各1個まで）。LivePocketの名前は身分証と同じ本名にする必要あり。当選者は12/5〜12/6に店頭で購入（郵送なし）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/yq573",
    "verified": true
  },
  {
    "id": "fukudaya-20261125-hadou-seeker",
    "store": "福田屋百貨店（宇都宮店・インターパーク店）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-11-25T19:00:00+09:00",
    "end": "2026-12-01T15:00:00+09:00",
    "result": "2026-12-11T13:00:00+09:00",
    "result_how": "当選者だけにLINEのメッセージで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-18",
    "requirement": "福田屋百貨店のLINE公式アカウントを友だち登録して応募する抽選。ハドウシーカー1BOX（6,600円）かスペシャルデッキセットMEGA（5,500円）のどちらか1点だけ（1アカウント1点・店舗をまたいだ重複応募は不可）。当選者は12/12〜12/18に宇都宮店かインターパーク店の2階玩具売場で、身分証を持って受け取り・支払い（郵送なし）",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [],
    "url": "https://www.fukudaya.net/event/6925",
    "verified": true
  },
  {
    "id": "fukudaya-20261125-special-deck-mega",
    "store": "福田屋百貨店（宇都宮店・インターパーク店）",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "app",
    "start": "2026-11-25T19:00:00+09:00",
    "end": "2026-12-01T15:00:00+09:00",
    "result": "2026-12-11T13:00:00+09:00",
    "result_how": "当選者だけにLINEのメッセージで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-18",
    "requirement": "福田屋百貨店のLINE公式アカウントを友だち登録して応募する抽選。ハドウシーカー1BOX（6,600円）かスペシャルデッキセットMEGA（5,500円）のどちらか1点だけ（1アカウント1点・店舗をまたいだ重複応募は不可）。当選者は12/12〜12/18に宇都宮店かインターパーク店の2階玩具売場で、身分証を持って受け取り・支払い（郵送なし）",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.fukudaya.net/event/6925",
    "verified": true
  },
  {
    "id": "furuichi-himi-20261127-30th-premium-deck",
    "store": "ふるいちトップブックス氷見店（オープン記念）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "store",
    "start": "2026-11-27T09:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "11/27オープンの記念抽選。11/27〜11/29に店頭に出るQRコードからLivePocketで応募し、12/1までに発表・12/4〜12/6に販売。ふるいちアプリ（本会員）と身分証が必要で、本人だけが購入できる。受付時間は店頭の案内で確認してください",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.furu1.net/news/news_campaign/news_opensale_himi",
    "verified": true,
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06"
  },
  {
    "id": "furuichi-himi-20261127-mega-dream-ex",
    "store": "ふるいちトップブックス氷見店（オープン記念）",
    "products": [
      "MEGAドリームex"
    ],
    "method": "store",
    "start": "2026-11-27T09:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "11/27オープンの記念抽選。11/27〜11/29に店頭に出るQRコードからLivePocketで応募し、12/1までに発表・12/4〜12/6に販売。ふるいちアプリ（本会員）と身分証が必要で、本人だけが購入できる。シュリンクを開け、箱は回収して販売。受付時間は店頭の案内で確認してください",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://www.furu1.net/news/news_campaign/news_opensale_himi",
    "verified": true,
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06"
  },
  {
    "id": "hobbysearch-20261127-30th-box",
    "store": "ホビーサーチ",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-30th-premium-deck",
    "store": "ホビーサーチ",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "set"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-special-deck-mega",
    "store": "ホビーサーチ",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "set"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-storm-emeralda",
    "store": "ホビーサーチ",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-abyss-eye",
    "store": "ホビーサーチ",
    "products": [
      "アビスアイ"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-mega-brave",
    "store": "ホビーサーチ",
    "products": [
      "メガブレイブ"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-20261127-mega-symphonia",
    "store": "ホビーサーチ",
    "products": [
      "メガシンフォニア"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。各商品のページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、各商品ページで確認を。購入は1世帯1点まで（スペシャルデッキセットMEGAは11点まで）",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11371442",
    "verified": true
  },
  {
    "id": "hobbysearch-hadou-20261127",
    "store": "ホビーサーチ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-27T17:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "ホビーサーチ通販の抽選販売。商品ページから11/27 17時に応募開始、11/29まで受付（締切の時刻は掲載なし）。参加条件ありと案内されているので、商品ページで確認を",
    "note": "1世帯（同じ住所）12点まで。1BOX 6,000円",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.1999.co.jp/11412157",
    "verified": true
  },
  {
    "id": "aeon-20261126",
    "store": "イオンスタイルオンライン",
    "products": [
      "スターターセットex"
    ],
    "method": "web",
    "start": "2026-11-26T11:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "イオンスタイルオンラインの「トレーディングカードゲーム」事前エントリー（抽選）で、スターターセットex 3種（イーブイex・ゾロア＆ゾロアークex・ニャオハ＆マスカーニャex）が対象。会員登録が必要",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://aeonretail.com/Page/k-lottery_sale_02.aspx",
    "verified": false,
    "result_how": "当選者だけにメールで連絡"
  },
  {
    "id": "dorasuta-20261129",
    "store": "ドラゴンスター（店頭受け取り）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-04",
    "requirement": "ドラゴンスター メンバーサービス（モバイル会員）の抽選申し込みページから応募・店頭での販売のみ（発送なし）・1人1BOXまで、1BOX 6,000円（税込）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false,
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "note": "会員アカウントは1人1つまで。当選したら、買うときに身分証で本人確認があります"
  },
  {
    "id": "dorasuta-20261202",
    "store": "ドラゴンスター（通販）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-04T23:59:00+09:00",
    "requirement": "ドラゴンスター通販の抽選に応募",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false,
    "result": "2026-12-06",
    "buy_start": "2026-12-06",
    "buy_end": "2026-12-12"
  },
  {
    "id": "oretan-20261125",
    "store": "オレタン（岡山本店・福岡天神店・松山店）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-25T21:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-01",
    "requirement": "再販分の抽選。岡山本店・福岡天神店・松山店の店舗ごとの抽選ページ（モバイル会員向け）から応募・当選発表は12/1予定・当選者は12/5〜12/7に店頭で購入（シュリンクとペリペリは外して渡し）",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink",
      "box_noperi"
    ],
    "url": "https://oretan.membercard.jp/lottery",
    "verified": false,
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07"
  },
  {
    "id": "edionnet-fukubukuro-20261125",
    "store": "エディオンネットショップ",
    "products": [
      "福袋 スペシャルセット（エディオン）"
    ],
    "method": "web",
    "start": "2026-11-25T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-25",
    "result_how": "当選者だけに申込時の携帯電話番号へSMSで連絡",
    "requirement": "エディオンネットショップの福袋（スペシャルセット1・2）の抽選。エディオンの各種会員（クレジット機能付きエディオンカード・あんしん保証・ID・アプリ）で、2026/1/1〜12/20にネットショップで税込5,000円以上買った人が対象。携帯電話番号にSMSで届く受付コードを使って応募し、1つの福袋につき1人1回。当選したら12/25〜12/27にネットショップで事前決済して購入。セットの中身は公式ページでご確認ください",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "set"
    ],
    "url": "https://edion-cp.com/edionnet01031",
    "verified": true
  },
  {
    "id": "itoyokado-20261127-ninja-spinner",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "store",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "一部の店舗で行う抽選。店頭に貼られたQRコードを読み込み、LivePocketから応募する（結果もLivePocketで確認）。販売は12/18〜12/20の予定。対象店舗・受付時間・購入できる数は各店の掲示で確認してください",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "itoyokado-20261127-munikis-zero",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "store",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "requirement": "一部の店舗で行う抽選。店頭に貼られたQRコードを読み込み、LivePocketから応募する（結果もLivePocketで確認）。販売は12/18〜12/20の予定。対象店舗・受付時間・購入できる数は各店の掲示で確認してください",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "itoyokado-20261211-30th-box",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-11T00:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "requirement": "店頭に掲示されたQRコードを読み込み、LivePocketから応募する抽選。対象店舗と実際の受付時間は各店の掲示で確認してください",
    "buy_start": "2027-01-02",
    "buy_end": "2027-01-04",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "itoyokado-20261211-storm-emeralda",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "store",
    "start": "2026-12-11T00:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "requirement": "店頭に掲示されたQRコードを読み込み、LivePocketから応募する抽選。対象店舗と実際の受付時間は各店の掲示で確認してください",
    "buy_start": "2027-01-02",
    "buy_end": "2027-01-04",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "itoyokado-20261204-30th-box",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "イトーヨーカドー（TOYLO）の大和鶴間・アリオ蘇我・アリオ亀有・ららぽーと横浜・アリオ西新井・アリオ北砂・アリオ橋本・あべの・グランツリー武蔵小杉の9店で、店ごとにLivePocketから応募する抽選（1人1回）。1パック360円で20パックまでのパック販売です。購入は12/25〜12/27の11時〜19時に店頭で、LivePocketの登録名と同じ名前の身分証（原本）が必要。代理受け取りはできません",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://livepocket.jp/e/k-9vsb8dgc",
    "verified": true,
    "result_how": "LivePocketに登録したメールに結果が届く（12月下旬）",
    "same_page": true
  },
  {
    "id": "itoyokado-20261204-hadou-seeker",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "イトーヨーカドー（TOYLO）の大和鶴間・アリオ蘇我・アリオ亀有・ららぽーと横浜・アリオ西新井・アリオ北砂・アリオ橋本・あべの・グランツリー武蔵小杉の9店で、店ごとにLivePocketから応募する抽選（1人1回）。1パック200円で30パックまでのパック販売です。購入は12/25〜12/27の11時〜19時に店頭で、LivePocketの登録名と同じ名前の身分証（原本）が必要。代理受け取りはできません",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://livepocket.jp/e/k-9vsb8dgc",
    "verified": true,
    "result_how": "LivePocketに登録したメールに結果が届く（12月下旬）",
    "same_page": true
  },
  {
    "id": "itoyokado-20261204-ninja-spinner",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "store",
    "start": "2026-12-04T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "requirement": "店頭に掲示されたQRコードを読み込んで応募する抽選。対象店舗と実際の受付時間は各店の掲示で確認してください",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-30th-box",
    "store": "ビックカメラ なんば店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-mega-dream-ex",
    "store": "ビックカメラ なんば店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-ninja-spinner",
    "store": "ビックカメラ なんば店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-storm-emeralda",
    "store": "ビックカメラ なんば店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-mega-brave",
    "store": "ビックカメラ なんば店",
    "products": [
      "メガブレイブ"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-namba-20261127-mega-symphonia",
    "store": "ビックカメラ なんば店",
    "products": [
      "メガシンフォニア"
    ],
    "method": "store",
    "start": "2026-11-27T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-04",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "なんば店の店頭で受け付ける抽選（11/27〜11/29）。受付時間・応募の条件・購入できる数はお店の案内で確認してください",
    "conditions": null,
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-akiba-20261201",
    "store": "ビックカメラ AKIBA",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-01T13:00:00+09:00",
    "end": "2026-12-02T19:00:00+09:00",
    "result": "2026-12-04",
    "result_how": "7Fおもちゃコーナーとビックカメラ AKIBAのXで発表",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-06",
    "requirement": "AKIBA店7Fおもちゃコーナーのレジで受付（12/1・12/2の各日13時〜19時）。ビックカメラSuicaカード（本カード）の会員が対象で、マイナンバーカードの現物が必要。11/1〜11/30にビックカメラ各店で同じ商品を買った人は対象外。1人20パックまで（外箱は回収）。応募時のレシートが抽選の控えになります。受付は早めに終了する場合があります",
    "note": "1人1回まで。代理での受付・購入は不可",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-shinjuku-nishiguchi-20261201",
    "store": "ビックカメラ 新宿西口店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-01T13:00:00+09:00",
    "end": "2026-12-02T19:00:00+09:00",
    "result": "2026-12-04",
    "result_how": "6Fおもちゃコーナーと店舗の公式Xで発表",
    "buy_start": "2026-12-06T13:00:00+09:00",
    "buy_end": "2026-12-07",
    "requirement": "6Fおもちゃコーナーのレジで受付（12/1・12/2の各日13時〜19時）。ビックカメラSuicaカード（仮カードは不可）で2024/11/29〜2026/11/29に1回以上の購入履歴がある人が対象。受付時と購入時にマイナンバーカードの原本が必要。1人20パックまで（BOXで買う場合はシュリンクと箱を回収）。応募時のレシートが抽選の控えになります。受付は途中で終了する場合があります",
    "note": "1人1回まで。同時に抽選をしている店舗があっても応募できるのは1店舗だけ",
    "conditions": [
      "会員登録",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-shinjuku-higashiguchi-20261201",
    "store": "ビックカメラ 新宿東口店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-01T13:00:00+09:00",
    "end": "2026-12-02T19:00:00+09:00",
    "result": "2026-12-04",
    "result_how": "6Fおもちゃコーナーと店舗の公式Xで発表",
    "buy_start": "2026-12-06T13:00:00+09:00",
    "buy_end": "2026-12-07T19:00:00+09:00",
    "requirement": "6Fおもちゃコーナーのレジで受付（12/1・12/2の各日13時〜19時）。ビックカメラSuicaカード（仮カードは不可）で2024/11/29〜2026/11/29に1回以上の購入履歴がある人が対象。受付時と購入時にマイナンバーカードの原本が必要。購入は12/6・12/7の各日13時〜19時で、1人20パックまで。応募時のレシートが抽選の控えになります。受付は途中で終了する場合があります",
    "note": "1人1回まで。同時に抽選をしている店舗があっても応募できるのは1店舗だけ",
    "conditions": [
      "会員登録",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "pokecen-online-20261201-30th-box",
    "store": "ポケモンセンターオンライン",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-01T14:00:00+09:00",
    "end": "2026-12-07T16:59:00+09:00",
    "result": "2026-12-16T15:00:00+09:00",
    "result_how": "マイページの抽選履歴一覧かメールで確認",
    "buy_text": "12/16 15時〜12/21 16:59",
    "requirement": "ポケモンセンターオンラインの会員が応募できる30周年記念商品の抽選。プレイヤーズクラブで本人認証（マイナンバーカード）を済ませた人の枠と、未認証の人の枠（クレジットカード払いのみ）から1つを選ぶ。1つの抽選につき1人1回",
    "note": "本人認証済み枠は、ポケモンセンターオンラインとプレイヤーズクラブの登録メールアドレスがそろっている必要あり。応募期間中はキャンセルできる",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.pokemoncenter-online.com/news/?id=20261127",
    "verified": true
  },
  {
    "id": "pokecen-online-20261201-30th-premium-deck",
    "store": "ポケモンセンターオンライン",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-12-01T14:00:00+09:00",
    "end": "2026-12-07T16:59:00+09:00",
    "result": "2026-12-16T17:00:00+09:00",
    "result_how": "マイページの抽選履歴一覧かメールで確認",
    "buy_text": "12/16 17時〜12/21 16:59",
    "requirement": "ポケモンセンターオンラインの会員が応募できる30周年記念商品の抽選。プレイヤーズクラブで本人認証（マイナンバーカード）を済ませた人の枠と、未認証の人の枠（クレジットカード払いのみ）から1つを選ぶ。1つの抽選につき1人1回",
    "note": "本人認証済み枠は、ポケモンセンターオンラインとプレイヤーズクラブの登録メールアドレスがそろっている必要あり。応募期間中はキャンセルできる",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.pokemoncenter-online.com/news/?id=20261127",
    "verified": true
  },
  {
    "id": "pokecen-online-20261201-30th-futuristic",
    "store": "ポケモンセンターオンライン",
    "products": [
      "30th CELEBRATION FUTURISTIC BOX"
    ],
    "method": "web",
    "start": "2026-12-01T14:00:00+09:00",
    "end": "2026-12-07T16:59:00+09:00",
    "result": "2026-12-17T15:00:00+09:00",
    "result_how": "マイページの抽選履歴一覧かメールで確認",
    "buy_text": "12/17 15時〜12/22 16:59",
    "requirement": "ポケモンセンターオンラインの会員が応募できる30周年記念商品の抽選。プレイヤーズクラブで本人認証（マイナンバーカード）を済ませた人の枠と、未認証の人の枠（クレジットカード払いのみ）から1つを選ぶ。1つの抽選につき1人1回",
    "note": "本人認証済み枠は、ポケモンセンターオンラインとプレイヤーズクラブの登録メールアドレスがそろっている必要あり。応募期間中はキャンセルできる",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.pokemoncenter-online.com/news/?id=20261127",
    "verified": true
  },
  {
    "id": "pokecen-online-20261127",
    "store": "ポケモンセンターオンライン",
    "products": [
      "カードイラストフィギュアコレクション 30th CELEBRATION"
    ],
    "method": "web",
    "start": "2026-11-27T16:00:00+09:00",
    "end": "2026-11-30T16:59:00+09:00",
    "result": "2026-12-04T15:00:00+09:00",
    "requirement": "会員登録が必要。プレイヤーズクラブでマイナンバーカードの本人認証を済ませた人の枠が当選の大半（未認証の人は電話番号認証で別枠に応募可）。1人1回。当選発表は12月4日15時以降、購入は12月4日15時〜12月8日16時59分",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://www.pokemoncenter-online.com/news/?id=20261120",
    "verified": true
  },
  {
    "id": "geo-20261130-hadou-seeker",
    "store": "ゲオ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-30T11:00:00+09:00",
    "end": "2026-12-03T17:59:00+09:00",
    "requirement": "ゲオ抽選販売専用サイトからGEO IDでログインして応募。レンタル機能付きPontaカードとゲオアプリの連携が必要で、購入時に本人確認書類の提示あり。1人1点1回まで。BOXは回収され、パックだけのお渡し",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://geo-online.co.jp/news/792",
    "verified": true
  },
  {
    "id": "geo-20261130-30th-cardset",
    "store": "ゲオ",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-11-30T11:00:00+09:00",
    "end": "2026-12-03T17:59:00+09:00",
    "requirement": "ゲオ抽選販売専用サイトからGEO IDでログインして応募。レンタル機能付きPontaカードとゲオアプリの連携が必要で、購入時に本人確認書類の提示あり。1人1点1回まで。カードセットは9種まとめての販売",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://geo-online.co.jp/news/792",
    "verified": true
  },
  {
    "id": "trecaplaza55-20261123-30th-cardset",
    "store": "トレカプラザ55通販",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-11-23T20:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "requirement": "再入荷・キャンセル分の抽選。通販店の会員登録（会員番号の入力）が必要・1人1回・カードセット9種とスターターセットex3種から選んで応募・当選者だけ12/1〜12/2にメール連絡・12/4 23:59までに支払い",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSfMYEQnQHZIXlZXRSR5pLb7glqN5fz9uBp-pVcEjKiMC4VfHg/viewform",
    "verified": true
  },
  {
    "id": "trecaplaza55-20261123-starter-set-ex",
    "store": "トレカプラザ55通販",
    "products": [
      "スターターセットex"
    ],
    "method": "web",
    "start": "2026-11-23T20:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "requirement": "再入荷・キャンセル分の抽選。通販店の会員登録（会員番号の入力）が必要・1人1回・カードセット9種とスターターセットex3種から選んで応募・当選者だけ12/1〜12/2にメール連絡・12/4 23:59までに支払い",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSfMYEQnQHZIXlZXRSR5pLb7glqN5fz9uBp-pVcEjKiMC4VfHg/viewform",
    "verified": true
  },
  {
    "id": "dmmmyca-20261127",
    "store": "DMMマイカ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-27T07:00:00+09:00",
    "end": "2026-12-03T23:59:00+09:00",
    "result": "2026-12-07",
    "result_how": "メールで確認",
    "buy_end": "2026-12-14T23:59:00+09:00",
    "requirement": "会員登録が必要。10/27〜11/26のDMMマイカでの購入金額5,000円ごとに1口（口数は自動で集計）。BOX 6,000円",
    "note": "応募は1人1回・当選しても購入は1人1点まで。入金確認後、12/7以降に順次発送",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://myca.dmm.com/campaign/k29-4t-8r",
    "verified": true
  },
  {
    "id": "lawsonloppi-20261125",
    "store": "ローソン（Loppi抽選）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-11-25T10:00:00+09:00",
    "end": "2026-11-29T23:30:00+09:00",
    "result": "2026-12-04T18:00:00+09:00",
    "result_how": "当選者だけにメールで連絡",
    "requirement": "Loppiの抽選販売（9月発売分の再販）。11/25 10:00までにローソンWEB会員へ登録済みの人が対象。税込6,860円（送料込み）、当選後の購入は12/4 18:00〜12/8 23:30、受け取りは12/18以降",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.lawson.co.jp/lab/entertainment/art/20260623_giftpokemon.html",
    "verified": true
  },
  {
    "id": "trecastation-20261123",
    "store": "トレカステーション（一部店舗）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "store",
    "start": "2026-11-23T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-01",
    "requirement": "豊橋・とよかわ・荒尾・領家・中島新町・佐鳴台・蒲郡三谷の7店舗から1店舗を選んでLivePocketで応募する再入荷分の抽選（9種セット・1セット10,800円・1人1セット・1人1回）。LivePocketの名前と顔写真付きの身分証の名前を一致させる必要あり。当選発表は12/1予定・当選した店舗で12/4〜12/6に店頭で購入（郵送なし・代理購入不可）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/gw9ru",
    "verified": true,
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06"
  },
  {
    "id": "amazon-invite-hadou-seeker",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はハドウシーカーの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B02Dn5LT0",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-box",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION BOXの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0dly6e7a",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-premium-deck",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキーの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0eHMaYp0",
    "verified": true
  },
  {
    "id": "amazon-invite-start-deck-100",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はスタートデッキ100 バトルコレクションの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B00Hmcg5r",
    "verified": true
  },
  {
    "id": "amazon-invite-mega-dream-ex",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "MEGAドリームex"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はMEGAドリームexの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0fDRxsCp",
    "verified": true
  },
  {
    "id": "amazon-invite-storm-emeralda",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はストームエメラルダの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0dlHmFjh",
    "verified": true
  },
  {
    "id": "amazon-invite-abyss-eye",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "アビスアイ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はアビスアイの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0c5p0bnY",
    "verified": true
  },
  {
    "id": "amazon-invite-ninja-spinner",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はニンジャスピナーの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0gotrBGm",
    "verified": true
  },
  {
    "id": "amazon-invite-munikis-zero",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はムニキスゼロの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B001NVDTE",
    "verified": true
  },
  {
    "id": "amazon-invite-inferno-x",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "インフェルノX"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はインフェルノXの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B0bJxFspZ",
    "verified": true
  },
  {
    "id": "amazon-invite-mega-brave",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "メガブレイブ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はメガブレイブの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B04f4CUvm",
    "verified": true
  },
  {
    "id": "amazon-invite-mega-symphonia",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "メガシンフォニア"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先はメガシンフォニアの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://link.amazon/B09eGzfDp",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-kanto",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット フシギダネ・ヒトカゲ・ゼニガメ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット フシギダネ・ヒトカゲ・ゼニガメの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0gwjFdTh",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-johto",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット チコリータ・ヒノアラシ・ワニノコ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット チコリータ・ヒノアラシ・ワニノコの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B05HT3qKo",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-hoenn",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット キモリ・アチャモ・ミズゴロウ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット キモリ・アチャモ・ミズゴロウの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B05VMh21T",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-sinnoh",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット ナエトル・ヒコザル・ポッチャマ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット ナエトル・ヒコザル・ポッチャマの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0gFxOFXb",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-unova",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット ツタージャ・ポカブ・ミジュマル"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット ツタージャ・ポカブ・ミジュマルの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0hqEwckv",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-kalos",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット ハリマロン・フォッコ・ケロマツ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット ハリマロン・フォッコ・ケロマツの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B02hO0K23",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-alola",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット モクロー・ニャビー・アシマリ"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット モクロー・ニャビー・アシマリの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B004HFjk7",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-galar",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット サルノリ・ヒバニー・メッソン"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット サルノリ・ヒバニー・メッソンの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0egC2Y7p",
    "verified": true
  },
  {
    "id": "amazon-invite-30th-cardset-paldea",
    "store": "Amazon（招待リクエスト）",
    "products": [
      "30th CELEBRATION カードセット ニャオハ・ホゲータ・クワッス"
    ],
    "method": "invite",
    "start": null,
    "end": null,
    "requirement": "各商品ページの「招待をリクエストする」から申し込み。選ばれた人に招待メールが届く（リクエストは12か月有効・締切なし）。リンク先は30th CELEBRATION カードセット ニャオハ・ホゲータ・クワッスの商品ページ",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://link.amazon/B0hvqrSv1",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261128-build-miraidon",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターデッキ＆ビルドセット 未来のミライドンex"
    ],
    "method": "web",
    "start": "2026-11-28T10:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-04T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選するとデッキ＆ビルドセットは各1点、30th カードセットは9種を各1点、ストームエメラルダは1BOX（30パック）まで購入できる。受け取りは12/5〜12/7に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/89sfp",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261128-build-koraidon",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターデッキ＆ビルドセット 古代のコライドンex"
    ],
    "method": "web",
    "start": "2026-11-28T10:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-04T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選するとデッキ＆ビルドセットは各1点、30th カードセットは9種を各1点、ストームエメラルダは1BOX（30パック）まで購入できる。受け取りは12/5〜12/7に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/s2_au",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261128-30th-cardset",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-11-28T10:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-04T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選するとデッキ＆ビルドセットは各1点、30th カードセットは9種を各1点、ストームエメラルダは1BOX（30パック）まで購入できる。受け取りは12/5〜12/7に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/799qg",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261128-storm-emeralda",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-28T10:00:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-04T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選するとデッキ＆ビルドセットは各1点、30th カードセットは9種を各1点、ストームエメラルダは1BOX（30パック）まで購入できる。受け取りは12/5〜12/7に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/3e_xj",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261127-hadou-seeker",
    "store": "キデイランド 浦和美園店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-03T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると1BOX（30パック）を購入でき、受け取りは12/4〜12/6に店頭レジで。本人確認書類が必要で、代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/gfal2",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261127-storm-emeralda",
    "store": "キデイランド 浦和美園店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-03T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると1BOX（30パック）を購入でき、受け取りは12/4〜12/6に店頭レジで。本人確認書類が必要で、代理・同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/ebj96",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261204-30th-cardset",
    "store": "キデイランド 浦和美園店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "result": "2026-12-10T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-13",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で1人1回応募。当選すると9種を各1点まで購入できる。受け取りは12/11〜12/13に店頭レジで、顔写真付きの本人確認書類と当選のQRコードが必要。代理の来店は不可",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています",
    "url": "https://livepocket.jp/e/5ac26",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261204-hadou-seeker",
    "store": "キデイランド 浦和美園店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T10:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "result": "2026-12-10T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-13",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で1人1回応募。当選すると1BOX（30パック）を購入でき、受け取りは12/11〜12/13に店頭レジで。顔写真付きの本人確認書類と当選のQRコードが必要。代理の来店は不可。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "note": "応募ページは商品ごとに分かれています",
    "url": "https://livepocket.jp/e/c6g_k",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260919-premiumdeck-matsudo",
    "store": "TSUTAYA Trading Card 松戸",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "千葉・テラスモール松戸の店。LivePocketで応募する抽選（1人1回）。店の公式Xのフォローが必要な場合あり。購入時に顔写真付きの身分証で本人確認があり、当選者は12/4〜12/6に店頭で購入（発送なし）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "SNS",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/zr53_",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260919-premiumdeck-kanazawa",
    "store": "TSUTAYA 金沢店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T22:00:00+09:00",
    "result": "2026-11-30",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "石川の店。LivePocketで応募する抽選（1人1回）。購入時に顔写真付きの身分証で本人確認があり、当選者は12/4〜12/6に店頭で購入（発送なし）。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/o0-mw",
    "verified": true
  },
  {
    "id": "furuichi-stores-20260916-cardset",
    "store": "古本市場 各店（店ごとの抽選）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-11-26T10:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "requirement": "ふるいち・古本市場の店ごとのLivePocketの抽選。受付中は船橋（12/4 21時まで）・潮芦屋（12/5 21時まで）・熱田（12/5 21:01まで）の9種セット（税込10,800円）と、野口店の1種ずつの抽選（各1,200円・12/5 22時まで）。12/7からは岡山の高島店（9種セット税込10,800円・12/13 22時まで、当選発表12/14〜12/17、購入12/18〜12/20）も受付中。すでに市川鬼高・今治新都市なども受け付けていました。本人確認は顔写真付きの決められた書類の現物だけで、熱田店はふるいちポイントアプリの会員番号もいります。代理購入はできません。締切・応募方法は店ごとに違うので、各店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/yu8t5il",
    "verified": true,
    "branches": [
      {
        "name": "野口店",
        "end": "2026-11-28T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/limnc"
      },
      {
        "name": "市川鬼高店",
        "end": "2026-12-01T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/yu8t5il"
      },
      {
        "name": "イオンモール今治新都市店",
        "end": "2026-12-03T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/x6dsx"
      },
      {
        "name": "イオンモール船橋店（千葉）",
        "end": "2026-12-04T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/tuew2"
      },
      {
        "name": "潮芦屋店（兵庫）",
        "end": "2026-12-05T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/jxi9p"
      },
      {
        "name": "イオンモール熱田店（愛知）",
        "end": "2026-12-05T21:01:00+09:00",
        "how": "LivePocket（アプリの会員番号が必要）",
        "url": "https://livepocket.jp/e/andrn"
      },
      {
        "name": "野口店（兵庫・2回目）",
        "end": "2026-12-05T22:00:00+09:00",
        "how": "LivePocket（9種を1種ずつ、各1,200円）",
        "url": "https://livepocket.jp/e/g0hj4"
      },
      {
        "name": "高島店",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/3xp-q"
      }
    ],
    "same_page": true
  },
  {
    "id": "fukufukutoreka-20261123",
    "store": "福福トレカ 通販店",
    "products": [
      "ロケット団の栄光"
    ],
    "method": "web",
    "start": "2026-11-23T00:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-11-30",
    "buy_end": "2026-12-03T23:59:00+09:00",
    "requirement": "通販店の会員ログインが必要で、購入履歴が1回以上ある人が対象（初めての人は最初の注文の発送後から参加可）。1BOXの抽選販売で、ほかの商品との同時購入は不可。同じ住所・同じ名義の重複注文はキャンセル。当選後は12/3 23:59までに購入",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://pokemon.fukufukutoreka.com/lottery/31",
    "verified": true
  },
  {
    "id": "fukufukutoreka-20261130",
    "store": "福福トレカ 通販店",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "web",
    "start": "2026-11-30T00:00:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "result": "2026-12-07",
    "buy_end": "2026-12-10T23:59:00+09:00",
    "requirement": "通販店の会員ログインが必要で、購入履歴が1回以上ある人が対象（初めての人は最初の注文の発送後から参加可）。1BOXの抽選販売で、ほかの商品との同時購入は不可。送料は別。同じ住所・同じ名義の重複注文はキャンセル。当選後は12/10 23:59までに購入",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://pokemon.fukufukutoreka.com/lottery/33",
    "verified": true
  },
  {
    "id": "fukufukutoreka-20261207",
    "store": "福福トレカ 通販店",
    "products": [
      "ブラックボルト"
    ],
    "method": "web",
    "start": "2026-12-07T00:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-14",
    "buy_end": "2026-12-17T23:59:00+09:00",
    "requirement": "通販店の会員ログインが必要で、購入履歴が1回以上ある人が対象（初めての人は最初の注文の発送後から参加可）。ほかの商品との同時購入は不可。送料は別。同じ住所・同じ名義の重複注文はキャンセル。当選後は12/17 23:59までに購入",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://pokemon.fukufukutoreka.com/lottery/34",
    "verified": true
  },
  {
    "id": "pao-20261128",
    "store": "PAO・竜星のPAO 各店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-28T11:50:00+09:00",
    "end": "2026-11-30T23:59:00+09:00",
    "result": "2026-12-08",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "PAO青梅・堀之内、竜星のPAO八王子・立川・町田・中野・大宮・千葉中央・横浜・多摩境・池袋・秋葉原ロケット無線の12店舗から1店舗だけ選んでLivePocketで応募する抽選（1BOX 6,000円・1人1回。2店舗以上に応募すると全部無効）。応募が上限に達すると早めに締め切られることがあります。当選者は12/12〜12/14に選んだ店舗で、顔写真付きの身分証を持って本人が購入（発送なし・代理不可）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://livepocket.jp/e/pdrhv",
    "verified": true
  },
  {
    "id": "pao-20261205",
    "store": "PAO・竜星のPAO 各店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-05T11:50:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "LivePocketから当落の通知（12/16以降随時の予定）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "再販分の抽選。PAO青梅・堀之内、竜星のPAO八王子・立川・町田・中野・大宮・千葉中央・横浜・多摩境・池袋・秋葉原ロケット無線の12店舗から1店舗だけ選んでLivePocketで応募（1BOX 5,400円・1人1回。重複応募は全部無効）。応募が上限に達すると早めに締め切られます。当選者は12/19の開店から12/21の閉店までに選んだ店舗で、身分証を持って本人が購入（発送なし・代理不可）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://livepocket.jp/e/z9ek8a",
    "verified": true
  },
  {
    "id": "tsutaya-stores-20261127-megasymphonia-iseoka",
    "store": "TSUTAYA Trading Card 伊勢丘",
    "products": [
      "メガシンフォニア"
    ],
    "method": "store",
    "start": "2026-11-27T08:00:00+09:00",
    "end": "2026-11-29T23:00:00+09:00",
    "result": "2026-12-01",
    "buy_start": "2026-12-04",
    "buy_end": "2026-12-06",
    "requirement": "広島の店。店頭でスタッフに声をかけ、その場でQRコードからLivePocketに応募して抽選券を受け取る形（1箱30パック 5,400円・1人1箱）。LivePocketは本名で登録が必要で、購入時に顔写真付きの身分証と抽選券が必要。シュリンクとペリペリははがして販売。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink",
      "box_noperi"
    ],
    "url": "https://livepocket.jp/e/icdne",
    "verified": true
  },
  {
    "id": "furuichi-stores-20261127",
    "store": "古本市場 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-28T10:00:00+09:00",
    "end": "2026-12-08T20:00:00+09:00",
    "requirement": "ふるいち・古本市場の神戸北・川西・新発田・志木・熱田・名古屋大須・今治新都市・野口・東浦・花の街・南茨木・新小岩の12店がLivePocketで1BOX（6,000円）の抽選（1人1回）。締切は店ごとに違い、受付中の店は野口店が12/5 22時、東浦店が12/6 21:05、花の街店・南茨木店・新小岩店が12/6 22時まで。本人確認は顔写真付きの決められた書類の現物が必要で、熱田・名古屋大須・東浦はふるいちポイントアプリの会員番号もいります。BOXはシュリンクを外して（東浦店はパックだけで）渡されます。ららぽーと富士見店は店頭のQRコードからLivePocketで応募（12/8 20時まで）。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/myrva",
    "verified": true,
    "branches": [
      {
        "name": "イオンモール神戸北店",
        "end": "2026-11-30T21:01:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/5wx32"
      },
      {
        "name": "川西店",
        "end": "2026-11-30T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/seyjb"
      },
      {
        "name": "トップブックス新発田店",
        "end": "2026-12-01T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/02xkc"
      },
      {
        "name": "イオンモール熱田店",
        "end": "2026-12-02T21:01:00+09:00",
        "how": "LivePocket（アプリの会員番号が必要）",
        "url": "https://livepocket.jp/e/myrva"
      },
      {
        "name": "名古屋大須店",
        "end": "2026-12-02T21:01:00+09:00",
        "how": "LivePocket（アプリの会員番号が必要）",
        "url": "https://livepocket.jp/e/y9mrw"
      },
      {
        "name": "志木店",
        "end": "2026-12-01T23:59:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/w8dsp"
      },
      {
        "name": "イオンモール今治新都市店",
        "end": "2026-12-03T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/x6dsx"
      },
      {
        "name": "野口店（兵庫）",
        "end": "2026-12-05T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/a2ii4"
      },
      {
        "name": "イオンモール東浦店（愛知）",
        "end": "2026-12-06T21:05:00+09:00",
        "how": "LivePocket（アプリの会員番号が必要）",
        "url": "https://livepocket.jp/e/f37io"
      },
      {
        "name": "花の街店（岡山）",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/8f-az"
      },
      {
        "name": "南茨木店（大阪）",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/xy-if"
      },
      {
        "name": "新小岩店（東京）",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/hnn8n"
      },
      {
        "name": "ららぽーと富士見店",
        "end": "2026-12-08T20:00:00+09:00",
        "how": "店頭QR→LivePocket",
        "url": "https://x.com/furu1_LPfujimi/status/2129063406334611666"
      }
    ],
    "same_page": true
  },
  {
    "id": "furuichi-higashiura-20261130-storm-emeralda",
    "store": "ふるいち イオンモール東浦店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-30T10:00:00+09:00",
    "end": "2026-12-06T21:05:00+09:00",
    "requirement": "愛知の店。LivePocketで1BOX分（6,000円）の抽選、1人1回。ふるいちポイントアプリの一般会員・VIP会員の会員番号が必要（ゲスト会員は対象外）。外箱を外してパックだけで渡されます。購入は12/11〜12/14に店頭で、アプリの会員番号と顔写真付きの本人確認書類が必要",
    "conditions": [
      "アプリ",
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://livepocket.jp/e/147_a",
    "verified": true,
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-14"
  },
  {
    "id": "tsutaya-shinmei-20261127",
    "store": "TSUTAYA 神明店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-02T19:33:00+09:00",
    "end": "2026-12-04T23:59:00+09:00",
    "result": "2026-12-05",
    "result_how": "当選者に登録したメールで連絡",
    "requirement": "福井の店。LivePocketで1BOX（6,000円）の購入券の抽選、1人1回。本名と正しい生年月日で登録します。来店のときは登録済みのVポイントカード（モバイル可）、マイナンバーカード（カードの実物）、当選のQRチケット（印刷・スクショ不可）が必要。BOXはビニールを破いて販売",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/47brg",
    "verified": true,
    "buy_start": "2026-12-08",
    "buy_end": "2026-12-10"
  },
  {
    "id": "tsutaya-nakatsu-20261127",
    "store": "TSUTAYA 中津店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-01T15:18:00+09:00",
    "end": "2026-12-06T23:59:00+09:00",
    "result": "2026-12-08",
    "requirement": "大分の店。LivePocketで受け付ける2回目の抽選、1人1回。販売は12/10の朝9時からで、取り置きは12/13まで。店頭での受け取りだけで、顔写真付きの本人確認書類が必要。代理購入はできません",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/6543w",
    "verified": true,
    "buy_start": "2026-12-10",
    "buy_end": "2026-12-13"
  },
  {
    "id": "tsutaya-tsukidate-20261127",
    "store": "TSUTAYA 築館店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T09:00:00+09:00",
    "end": "2026-12-08T21:30:00+09:00",
    "result": "2026-12-10",
    "requirement": "宮城の店。店頭のQRコードからLivePocketで応募する1BOXの抽選（店頭での受付はなし）、1人1回・1BOXまで。モバイルVカードと、運転免許証かマイナンバーカードが必要。販売日は抽選ページで確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/e/81q_0",
    "verified": true
  },
  {
    "id": "furuichi-himi-20261204",
    "store": "ふるいち トップブックス氷見店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-04T09:00:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-08",
    "requirement": "富山の店。LivePocketで1個（891円）の抽選、1人1回。購入は12/11〜12/13に店頭で、顔写真付きの本人確認書類が必要",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/bnvs6",
    "verified": true,
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-13"
  },
  {
    "id": "tsutaya-kanuma-20260919-premiumdeck",
    "store": "TSUTAYA 鹿沼店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-12-03T09:00:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-08",
    "requirement": "栃木の店。LivePocketで1点（6,200円）の抽選、1人1回。氏名は本人確認書類どおりに登録します。購入は12/11〜12/13に店頭で、運転免許証・マイナンバーカードなどの本人確認書類を持っていきます。発送はなし",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/4hrzo",
    "verified": true,
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-13"
  },
  {
    "id": "superkabos-stores-20261212-hadou-seeker",
    "store": "SuperKaBoS 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-30T09:30:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result_how": "抽選ページの結果確認で見る（発表は12/9〜12/11で店ごとに違う）",
    "buy_text": "12/12(土)の再販日から店頭で購入（受け取りの期限は店ごとに違う）",
    "requirement": "二の宮本店・武生店・敦賀店・三国店・wasse店・鯖江店の再販分（12/12発売）の抽選で、1BOX 6,000円。その店で買える人だけ応募でき、1つの抽選に1人1口（電話番号の重複は無効）。締切は店ごとに違い、早い店は12/6 22時、いちばん遅い鯖江店は12/9まで。名前は本人確認書類と同じにして、受け取りのときに顔写真付きの身分証を持っていきます。応募方法・条件は各店の告知で確認してください",
    "note": "1つの抽選ページで商品を1つだけ選んで応募します",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp",
    "verified": true,
    "branches": [
      {
        "name": "SuperKaBoS＋ゲオ二の宮本店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=yuZJsCL3TG"
      },
      {
        "name": "SuperKaBoS＋GEO武生店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp"
      },
      {
        "name": "SuperKaBoS敦賀店",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0zJYoAZGl7"
      },
      {
        "name": "KaBoS＋GEO三国店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=i4rDdO0myN"
      },
      {
        "name": "SuperKaBoS＋ゲオwasse店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=u4eDyl9NOm"
      },
      {
        "name": "SuperKaBoS＋GEO鯖江店",
        "end": "2026-12-09T23:59:00+09:00",
        "how": "Web（抽選ページ・発表12/11）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=z5dyqUfA9K"
      }
    ]
  },
  {
    "id": "superkabos-stores-20261212-munikis-zero",
    "store": "SuperKaBoS 各店（店ごとの抽選）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-11-30T09:30:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result_how": "抽選ページの結果確認で見る（発表は12/9〜12/11で店ごとに違う）",
    "buy_text": "12/12(土)の再販日から店頭で購入（受け取りの期限は店ごとに違う）",
    "requirement": "二の宮本店・武生店・敦賀店・三国店・wasse店・鯖江店の再販分（12/12発売）の抽選で、1BOX 5,400円。その店で買える人だけ応募でき、1つの抽選に1人1口（電話番号の重複は無効）。締切は店ごとに違い、早い店は12/6 22時、いちばん遅い鯖江店は12/9まで。名前は本人確認書類と同じにして、受け取りのときに顔写真付きの身分証を持っていきます。応募方法・条件は各店の告知で確認してください",
    "note": "1つの抽選ページで商品を1つだけ選んで応募します",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp",
    "verified": true,
    "branches": [
      {
        "name": "SuperKaBoS＋ゲオ二の宮本店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=yuZJsCL3TG"
      },
      {
        "name": "SuperKaBoS＋GEO武生店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp"
      },
      {
        "name": "SuperKaBoS敦賀店",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0zJYoAZGl7"
      },
      {
        "name": "KaBoS＋GEO三国店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=i4rDdO0myN"
      },
      {
        "name": "SuperKaBoS＋ゲオwasse店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=u4eDyl9NOm"
      },
      {
        "name": "SuperKaBoS＋GEO鯖江店",
        "end": "2026-12-09T23:59:00+09:00",
        "how": "Web（抽選ページ・発表12/11）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=z5dyqUfA9K"
      }
    ]
  },
  {
    "id": "superkabos-stores-20261212-ninja-spinner",
    "store": "SuperKaBoS 各店（店ごとの抽選）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-11-30T09:30:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result_how": "抽選ページの結果確認で見る（発表は12/9〜12/11で店ごとに違う）",
    "buy_text": "12/12(土)の再販日から店頭で購入（受け取りの期限は店ごとに違う）",
    "requirement": "武生店・敦賀店・三国店・wasse店・鯖江店の再販分（12/12発売）の抽選で、1BOX 5,400円。その店で買える人だけ応募でき、1つの抽選に1人1口（電話番号の重複は無効）。締切は店ごとに違い、早い店は12/6 22時、いちばん遅い鯖江店は12/9まで。名前は本人確認書類と同じにして、受け取りのときに顔写真付きの身分証を持っていきます。応募方法・条件は各店の告知で確認してください",
    "note": "1つの抽選ページで商品を1つだけ選んで応募します",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp",
    "verified": true,
    "branches": [
      {
        "name": "SuperKaBoS＋GEO武生店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp"
      },
      {
        "name": "SuperKaBoS敦賀店",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0zJYoAZGl7"
      },
      {
        "name": "KaBoS＋GEO三国店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=i4rDdO0myN"
      },
      {
        "name": "SuperKaBoS＋ゲオwasse店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=u4eDyl9NOm"
      },
      {
        "name": "SuperKaBoS＋GEO鯖江店",
        "end": "2026-12-09T23:59:00+09:00",
        "how": "Web（抽選ページ・発表12/11）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=z5dyqUfA9K"
      }
    ]
  },
  {
    "id": "superkabos-stores-20261212-storm-emeralda",
    "store": "SuperKaBoS 各店（店ごとの抽選）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-30T09:30:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result_how": "抽選ページの結果確認で見る（発表は12/9〜12/11で店ごとに違う）",
    "buy_text": "12/12(土)の再販日から店頭で購入（受け取りの期限は店ごとに違う）",
    "requirement": "武生店・敦賀店・三国店・wasse店・鯖江店の再販分（12/12発売）の抽選で、1BOX 6,000円。その店で買える人だけ応募でき、1つの抽選に1人1口（電話番号の重複は無効）。締切は店ごとに違い、早い店は12/6 22時、いちばん遅い鯖江店は12/9まで。名前は本人確認書類と同じにして、受け取りのときに顔写真付きの身分証を持っていきます。応募方法・条件は各店の告知で確認してください",
    "note": "1つの抽選ページで商品を1つだけ選んで応募します",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp",
    "verified": true,
    "branches": [
      {
        "name": "SuperKaBoS＋GEO武生店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=DdSb7uhrcp"
      },
      {
        "name": "SuperKaBoS敦賀店",
        "end": "2026-12-06T22:00:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0zJYoAZGl7"
      },
      {
        "name": "KaBoS＋GEO三国店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=i4rDdO0myN"
      },
      {
        "name": "SuperKaBoS＋ゲオwasse店",
        "end": "2026-12-06T23:59:00+09:00",
        "how": "Web（抽選ページ）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=u4eDyl9NOm"
      },
      {
        "name": "SuperKaBoS＋GEO鯖江店",
        "end": "2026-12-09T23:59:00+09:00",
        "how": "Web（抽選ページ・発表12/11）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=z5dyqUfA9K"
      }
    ]
  },
  {
    "id": "yamada-20261130-munikis-zero",
    "store": "ヤマダデンキ（ヤマダデジタル会員アプリ）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "app",
    "start": "2026-11-30T23:00:00+09:00",
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-16T12:00:00+09:00",
    "result_how": "アプリのマイページ「抽選販売申込履歴」で確認（メールは届きません）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-25",
    "requirement": "ヤマダデジタル会員アプリから応募（おもちゃを扱う指定店舗だけ）。再販分のBOX抽選で、対象4種からいずれか1種を1人1BOXまで。受け取りは申込時に選んだ店舗",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "yamada-20261130-ninja-spinner",
    "store": "ヤマダデンキ（ヤマダデジタル会員アプリ）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "app",
    "start": "2026-11-30T23:00:00+09:00",
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-16T12:00:00+09:00",
    "result_how": "アプリのマイページ「抽選販売申込履歴」で確認（メールは届きません）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-25",
    "requirement": "ヤマダデジタル会員アプリから応募（おもちゃを扱う指定店舗だけ）。再販分のBOX抽選で、対象4種からいずれか1種を1人1BOXまで。受け取りは申込時に選んだ店舗",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "yamada-20261130-storm-emeralda",
    "store": "ヤマダデンキ（ヤマダデジタル会員アプリ）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "app",
    "start": "2026-11-30T23:00:00+09:00",
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-16T12:00:00+09:00",
    "result_how": "アプリのマイページ「抽選販売申込履歴」で確認（メールは届きません）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-25",
    "requirement": "ヤマダデジタル会員アプリから応募（おもちゃを扱う指定店舗だけ）。再販分のBOX抽選で、対象4種からいずれか1種を1人1BOXまで。受け取りは申込時に選んだ店舗",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "yamada-20261130-hadou-seeker",
    "store": "ヤマダデンキ（ヤマダデジタル会員アプリ）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-11-30T23:00:00+09:00",
    "end": "2026-12-02T23:59:00+09:00",
    "result": "2026-12-16T12:00:00+09:00",
    "result_how": "アプリのマイページ「抽選販売申込履歴」で確認（メールは届きません）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-25",
    "requirement": "ヤマダデジタル会員アプリから応募（おもちゃを扱う指定店舗だけ）。再販分のBOX抽選で、対象4種からいずれか1種を1人1BOXまで。受け取りは申込時に選んだ店舗",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-hiroshimaekimae-20261203-mega-brave",
    "store": "ビックカメラ 広島駅前店",
    "products": [
      "メガブレイブ"
    ],
    "method": "store",
    "start": "2026-12-03T00:00:00+09:00",
    "end": "2026-12-05T23:59:00+09:00",
    "result": "2026-12-12",
    "result_how": "3Fトイズコーナーの掲示、または広島駅前店の公式Xで発表",
    "buy_start": "2026-12-13",
    "buy_end": "2026-12-15",
    "requirement": "広島駅前店3Fトイズコーナーで受け付ける抽選。マイナンバーカード（実物）の提示と、12/1までに発行したポイント機能付きカードまたは公式アプリ、2024/12/1〜2026/12/1の購入履歴が必要。1人1BOXまで",
    "note": "1人1回まで。1BOX（30パック入り）",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "gangi-20261203",
    "store": "ガンギ HOBBY SHOP（通販）",
    "products": [
      "デッキビルドBOX ステラミラクル"
    ],
    "method": "web",
    "start": "2026-12-03T00:00:00+09:00",
    "end": "2026-12-09T23:59:00+09:00",
    "result_how": "締切後、当選者だけにメールで連絡",
    "requirement": "ガンギ HOBBY SHOPの会員限定。公式X（@MS_GANGI）のフォローと対象ポストのリポストをして、ページ内のエントリーフォームから応募。1人1BOXまで（4,200円＋送料）",
    "note": "当選メールの専用ページから期日内に注文しないとキャンセル",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.gangi.co.jp/blog/drawsale-726",
    "verified": true
  },
  {
    "id": "dmmmyca-20261203",
    "store": "DMMマイカ",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-09T23:59:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選者にのみプッシュ通知とメールで連絡",
    "buy_text": "当選通知後に抽選ページから手続き",
    "requirement": "DMMマイカの会員登録が必要。12/3から受付。新品未開封BOXを定価で販売",
    "note": "購入は1人1BOXまで",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://myca.dmm.com/campaign/30thbox-dec03",
    "verified": false
  },
  {
    "id": "dmmmyca-20261204-151",
    "store": "DMMマイカ",
    "products": [
      "ポケモンカード151"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-14",
    "requirement": "DMMマイカの抽選販売。当選発表は12/14以降順次、受け取りは郵送",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "url": "https://myca.dmm.com/campaign/pokeca151box-1yen",
    "verified": false
  },
  {
    "id": "mintgames-shinsaibashi-20261205-30th-cardset",
    "store": "MINT GAMES 心斎橋アメリカ村店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-06T19:59:00+09:00",
    "requirement": "応募フォームから申し込み、X の @mint_g_shinsaib をフォロー。受け取りは大阪の店頭で、当選メールの画面（スクリーンショット不可）と公的な身分証の提示が必要。アプリは、今回は会員でなくてよいとする記載と事前登録が必須とする記載の両方があるので、フォームで確認を",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSdquxpKJJRzt8liPLlpaXQJKw5hRHK4JkzeCGHVD5J9hdfPSg/viewform",
    "verified": true,
    "result": "2026-12-08",
    "result_how": "当選者にだけメールで連絡",
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-13",
    "note": "1人1回まで",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [
      "set"
    ]
  },
  {
    "id": "kiddyland-fujimi-20261205-hadou-seeker",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/3z17o",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-storm-emeralda",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/q0enl",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-munikis-zero",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/wygwu",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-starter-set-ex-zoroark",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターセットex ゾロア＆ゾロアーク"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/km-yx",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-starter-set-ex-eevee",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターセットex イーブイ"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/pbr4s",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-starter-set-ex-nyaoha",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターセットex ニャオハ＆マスカーニャ"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/tbkuf",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261205-special-deck-mega",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-07T23:59:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-14",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、スターターセットとスペシャルデッキセットは各1点まで購入できる。受け取りは12/12〜12/14に店頭レジで、本人確認書類と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/va12o",
    "verified": true
  },
  {
    "id": "tokiwashobo-motoyawata-20261205",
    "store": "ときわ書房本八幡スクエア店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-05T10:00:00+09:00",
    "end": "2026-12-08T23:59:00+09:00",
    "result": "2026-12-09T20:00:00+09:00",
    "result_how": "応募結果の確認ページで会員番号と電話番号を入力して自分で確認（お店からの連絡はなし）",
    "buy_start": "2026-12-09",
    "buy_end": "2026-12-13",
    "requirement": "千葉・市川市の本八幡の書店。1BOX（税込7,200円）の購入権の抽選で、応募は1人1口。この店の会員カードが必要。当選したら本人確認書類・会員カード・当選番号の画面を持ってトレカレジで購入。支払いは現金のみ。シュリンクは全部外して渡される。当選して買わないと、以後の抽選に応募できなくなる",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=OwgZU1abqI",
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-hadou-seeker",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-30th-box",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-storm-emeralda",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-mega-brave",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "メガブレイブ"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-mega-symphonia",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "メガシンフォニア"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-munikis-zero",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。BOXはシュリンクを外して渡されます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-start-deck-100",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-starter-set-ex-eevee",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "スターターセットex イーブイ"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-starter-set-ex-zoroark",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "スターターセットex ゾロア＆ゾロアーク"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-soyoranarita-20261204-starter-set-ex-nyaoha",
    "store": "TSUTAYA BOOKSTORE そよら成田ニュータウン",
    "products": [
      "スターターセットex ニャオハ＆マスカーニャ"
    ],
    "method": "web",
    "start": "2026-12-04T21:31:00+09:00",
    "end": "2026-12-06T22:00:00+09:00",
    "result": "2026-12-10",
    "result_how": "当選・落選をメールで連絡",
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-13",
    "requirement": "千葉の店。店内に掲示されたQRコードからLivePocketで応募し、応募時にQRコードの隣に掲示された数字の入力が必要です。商品ごとに1回ずつ応募できます。購入は12/12〜12/13に店頭で、運転免許証かマイナンバーカードで本人確認があります",
    "note": "店頭での受け取りのみ（発送なし）",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  }
];
