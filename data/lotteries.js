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
window.SITE_UPDATED = "2026-11-29T22:55:00+09:00";
window.LOTTERIES = [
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
    "id": "tsutaya-stores-20260916-kitanarashino",
    "store": "TSUTAYA 北習志野駅前店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-26T23:59:00+09:00",
    "requirement": "千葉の店。LivePocketで応募する抽選で、申し込みには店頭で配るシリアルコードが必要。BOXはシュリンクとミシン目を開けた状態で販売。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink",
      "box_noperi"
    ],
    "url": "https://livepocket.jp/e/merhm",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-stores-20260916-shinmei",
    "store": "TSUTAYA 神明店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-27T23:59:00+09:00",
    "requirement": "福井の店。LivePocketで応募する購入券の抽選。Vポイントカードとマイナンバーカードが必要。BOXはビニールを破いた状態で販売。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/on7tx",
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
    "id": "tsutaya-stores-20260731-kitanarashino",
    "store": "TSUTAYA 北習志野駅前店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-26T23:59:00+09:00",
    "requirement": "千葉の店。LivePocketで応募する抽選で、申し込みには店頭で配るシリアルコードが必要。BOXはシュリンクを開けた状態で販売。応募方法・条件はお店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/merhm",
    "same_page": true,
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
    "id": "furuichi-himi-20261127-30th-box",
    "store": "ふるいちトップブックス氷見店（オープン記念）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-11-27T09:00:00+09:00",
    "end": "2026-11-27T21:00:00+09:00",
    "requirement": "11/27オープンの記念抽選。11/27 9時〜21時に店頭で抽選券を配り、11/28 13時ごろ発表・11/28に販売（1人1回）。ふるいちアプリ（本会員）と身分証が必要で、本人だけが購入できる。シュリンクを開け、箱は回収して販売",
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
    "result": "2026-11-28T13:00:00+09:00",
    "buy_start": "2026-11-28",
    "buy_end": "2026-11-28"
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
    "id": "dorasuta-20261125",
    "store": "ドラゴンスター",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-25T22:00:00+09:00",
    "end": "2026-11-27T23:59:00+09:00",
    "result": "2026-11-29",
    "requirement": "ドラゴンスター通販の抽選（会員ページから応募）・当選発表は11/29予定・当選者は11/29〜12/5に購入手続き",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false,
    "buy_start": "2026-11-29",
    "buy_end": "2026-12-05"
  },
  {
    "id": "dorasuta-20261129",
    "store": "ドラゴンスター",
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
    "id": "hobbystation-hadou-20261124",
    "store": "ホビーステーション 各店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-24T12:00:00+09:00",
    "end": "2026-11-26T23:59:00+09:00",
    "result": "2026-12-03",
    "requirement": "LivePocketで応募する再販の抽選（1BOX 6,000円、1人2BOXまで）。対象28店舗から1店舗だけ選んで応募し、12/7〜12/13に応募した店舗の店頭で受け取り（郵送なし）。本人確認はマイナンバーカードのみで、LivePocketの氏名と一致が必要。シュリンクは外して販売",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/d275s",
    "verified": true,
    "buy_start": "2026-12-07",
    "buy_end": "2026-12-13"
  },
  {
    "id": "hobbystation-munikis-20261124",
    "store": "ホビーステーション 各店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-11-24T12:00:00+09:00",
    "end": "2026-11-26T23:59:00+09:00",
    "result": "2026-12-04",
    "requirement": "LivePocketで応募する再販の抽選（1BOX 5,400円、1人2BOXまで）。対象28店舗から1店舗だけ選んで応募し、12/7〜12/13に応募した店舗の店頭で受け取り（郵送なし）。本人確認はマイナンバーカードのみで、LivePocketの氏名と一致が必要。シュリンクは外して販売。当選発表は12/4〜12/5の予定",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/e/x1x8-",
    "verified": true,
    "buy_start": "2026-12-07",
    "buy_end": "2026-12-13"
  },
  {
    "id": "bookoff-stores-20261127",
    "store": "ブックオフ 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-11-27T12:00:00+09:00",
    "requirement": "秋葉原駅前・横須賀中央・ヴィータモールせいせき・スーパーバザーショップス市川・池袋サンシャイン60通り・JR蒲田駅東口・武蔵小金井・東千葉祐光・大宮ラクーン・荒川沖・四日市日永・イオン桑名・那覇与儀ほか約55店で、店ごとに抽選を受付中。店の公式Xのフォロー・リポストで応募する店が多く、店頭やアプリで受け付ける店もある。締切は店ごとに違い、早い店は11/24 14時ごろ、遅い店は11/27 12時。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "batoloco-stores-20261127",
    "store": "バトロコ 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-26T18:00:00+09:00",
    "requirement": "吉祥寺駅前・渋谷センター街・池袋・柏駅前・沼津駅前・盛岡大通・札幌大通・仙台駅東口・新潟万代・金沢駅前ほか約25店（バトロコミニ・satelliteを含む）で、店ごとに抽選を受付中。会員向けのWeb応募で購入時に本人確認がある店が多く、店の公式Xのリポストや店頭で受け付ける店もある。締切は店ごとに違い、早い店は11/24 20時、遅い店は11/26 18時。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "surugaya-stores-20261127",
    "store": "駿河屋 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-11-26T23:59:00+09:00",
    "requirement": "横浜・秋葉原本館・千葉中央・大宮マルイ・高崎OPA・小山・札幌ノルベサ・博多マルイ・小倉あるあるCity・大垣・名古屋大須トレカ・ボードゲーム館ほか約16店（駿河屋の看板の提携店を含む）で、店ごとに抽選を受付中。店と駿河屋トレカの公式Xのフォロー・リポストで応募する店が多い（横浜店は当選発表日にDMを開けておく必要あり）。締切は店ごとに違い、早い店は11/24 23:59、多くは11/25 23:59、遅い店は11/26 23:59。応募方法・条件は各店の告知で確認してください（通販の抽選は終了）",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "mint-stores-20261127",
    "store": "MINT（ミント） 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-11-26T12:00:00+09:00",
    "requirement": "新宿・MINT GAMES 池袋・吉祥寺・渋谷・名古屋・仙台・沖縄の7店で、店ごとに抽選を受付中。店の公式Xで応募する店と、Webで応募する店がある。締切は店ごとに違い、早い店は11/24 20時、遅い店は11/26 12時。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "asobiva-stores-20261127",
    "store": "あそビバ 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-25T23:59:00+09:00",
    "requirement": "イオンモール岐阜各務原店・イオンモール草津店の2店で、店ごとに抽選を受付中（どちらも11/25締切）。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false,
    "branches": [
      {
        "name": "イオンモール岐阜各務原店",
        "end": "2026-11-25T23:59:00+09:00",
        "url": null
      },
      {
        "name": "イオンモール草津店",
        "end": "2026-11-25T23:59:00+09:00",
        "url": null
      }
    ]
  },
  {
    "id": "wondergoo-stores-20261127",
    "store": "WonderGOO 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": null,
    "end": "2026-11-25T23:59:00+09:00",
    "requirement": "全店での抽選（11/16締切）の対象外だった瑞江店・下瀬谷店で、店ごとに抽選を受付中。締切は下瀬谷店が11/24 23時、瑞江店が11/25 23:59。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false,
    "branches": [
      {
        "name": "下瀬谷店",
        "end": "2026-11-24T23:00:00+09:00",
        "url": null
      },
      {
        "name": "瑞江店",
        "end": "2026-11-25T23:59:00+09:00",
        "url": null
      }
    ]
  },
  {
    "id": "clabo-stores-20261127",
    "store": "カードラボ 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-24T23:59:00+09:00",
    "requirement": "秋葉原ラジオ会館本店・販売買取センターNAMBAで、店ごとに抽選を受付中（どちらも11/24 23:59締切）。マルイ海老名店などの抽選は終了。応募方法・条件は各店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false,
    "branches": [
      {
        "name": "販売買取センターNAMBA",
        "end": "2026-11-24T23:59:00+09:00",
        "how": "X（フォロー＋リポスト）・1BOX・シュリンクなし",
        "url": "https://www.c-labo.jp/shop/namba2nd/blog/625078/"
      },
      {
        "name": "秋葉原ラジオ会館本店",
        "end": "2026-11-24T23:59:00+09:00",
        "url": null
      }
    ]
  },
  {
    "id": "yamada-20261123",
    "store": "ヤマダデンキ（ヤマダデジタル会員アプリ）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "app",
    "start": null,
    "end": "2026-11-25T23:59:00+09:00",
    "result": "2026-12-09T12:00:00+09:00",
    "requirement": "ヤマダデジタル会員アプリから応募する抽選（一部の店舗だけ）。9種まとめての販売。当選発表は12/9 12時ごろ、購入は12/12〜12/18の予定。応募できる店舗・条件はアプリ内の案内で確認してください",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "set"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "joshin-app-20261123",
    "store": "Joshin キッズランド（店頭・アプリのクーポン）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "store",
    "start": "2026-11-23T00:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "requirement": "抽選ではなく、ジョーシンアプリのクーポン（キッズランドの欄）に出る購入券で店頭で買える販売（11/23の1日だけ）。1人10パックまで・売り切れ次第終了・扱いのない店舗もあり。詳しくはアプリ内のお店の案内で確認してください",
    "conditions": [
      "アプリ",
      "会員登録"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "joshin-store-20261124",
    "store": "Joshin（店頭・アプリ必須）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-24T00:00:00+09:00",
    "end": "2026-11-26T19:00:00+09:00",
    "result": "2026-11-27",
    "requirement": "ジョーシンの店頭で応募する抽選で、ジョーシンアプリが必要（11/24 10時〜11/26 19時）。応募した店舗が受け取りの店舗になる。当選発表は11/27から、購入は11/27〜11/29の予定。対象店舗・受付時間はお店の案内で確認してください",
    "conditions": [
      "アプリ",
      "会員登録"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": null,
    "verified": false,
    "result_how": "店頭で発表"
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
    "id": "biccamera-okayama-20261122",
    "store": "ビックカメラ 岡山駅前店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-11-22T00:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-12-04",
    "requirement": "岡山駅前店の店頭抽選（11/22〜11/23）。ポイントカード会員が対象で、マイナンバーカードが必要。1人1BOX（20パック）まで。当選発表は12/4、購入は12/5〜12/6の予定。受付時間はお店の案内で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "biccamera-kanagawa-20261123",
    "store": "ビックカメラ 各店（藤沢・相模大野駅・新横浜・ラゾーナ川崎）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "store",
    "start": "2026-11-23T00:00:00+09:00",
    "end": "2026-11-24T20:00:00+09:00",
    "result": "2026-11-28T13:00:00+09:00",
    "requirement": "藤沢店・相模大野駅店・新横浜店・ラゾーナ川崎店の店頭抽選（11/23〜11/24。受付時間は店舗ごとに違う）。ビックカメラSuicaカード会員が対象で、マイナンバーカードが必要。1人1点・1店舗1回。当選発表は11/28 13時から、購入は11/29〜11/30の予定。詳しくはお店の案内で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "toycomp-20261120",
    "store": "トイコンプ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-24",
    "requirement": "トイコンプの会員サイトから応募。当選発表は11/24の予定、購入は11/27〜11/29",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://toycomp.membercard.jp/",
    "verified": false
  },
  {
    "id": "seagull-20261121",
    "store": "シーガル（アプリ抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": null,
    "end": "2026-11-23T20:00:00+09:00",
    "requirement": "シーガルのアプリから応募する抽選。応募できる店舗・応募条件・受け取り方法は、アプリ内のお店の案内で確認してください",
    "conditions": [
      "アプリ"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "kiddyland-fujimi-20261121-storm-emeralda",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-21T10:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-27T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "requirement": "LivePocket（無料の会員登録）で商品ごとに1人1回応募。当選発表は11月27日18時ごろメールで、購入は11月28日〜30日に店頭レジで。受け取り時に本人確認書類が必要で、代理購入は不可。ストームエメラルダと30thは1BOX限定でシュリンクを外して販売。スペシャルデッキセットMEGA、スターターセットex（イーブイ／ゾロア＆ゾロアーク／ニャオハ＆マスカーニャ）は各1点まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/p/hpmzs",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261121-30th-box",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-21T10:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-27T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "requirement": "LivePocket（無料の会員登録）で商品ごとに1人1回応募。当選発表は11月27日18時ごろメールで、購入は11月28日〜30日に店頭レジで。受け取り時に本人確認書類が必要で、代理購入は不可。ストームエメラルダと30thは1BOX限定でシュリンクを外して販売。スペシャルデッキセットMEGA、スターターセットex（イーブイ／ゾロア＆ゾロアーク／ニャオハ＆マスカーニャ）は各1点まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://livepocket.jp/p/hpmzs",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261121-special-deck-mega",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-11-21T10:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-27T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "requirement": "LivePocket（無料の会員登録）で商品ごとに1人1回応募。当選発表は11月27日18時ごろメールで、購入は11月28日〜30日に店頭レジで。受け取り時に本人確認書類が必要で、代理購入は不可。ストームエメラルダと30thは1BOX限定でシュリンクを外して販売。スペシャルデッキセットMEGA、スターターセットex（イーブイ／ゾロア＆ゾロアーク／ニャオハ＆マスカーニャ）は各1点まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/p/hpmzs",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261121-starter-set-ex",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターセットex"
    ],
    "method": "web",
    "start": "2026-11-21T10:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-27T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "requirement": "LivePocket（無料の会員登録）で商品ごとに1人1回応募。当選発表は11月27日18時ごろメールで、購入は11月28日〜30日に店頭レジで。受け取り時に本人確認書類が必要で、代理購入は不可。ストームエメラルダと30thは1BOX限定でシュリンクを外して販売。スペシャルデッキセットMEGA、スターターセットex（イーブイ／ゾロア＆ゾロアーク／ニャオハ＆マスカーニャ）は各1点まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/p/hpmzs",
    "verified": true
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
    "id": "shibuyatsutaya-20261120",
    "store": "SHIBUYA TSUTAYA（POKÉMON CARD LOUNGE）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-11-20T10:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "result": "2026-12-01T18:00:00+09:00",
    "requirement": "CLOUD PASSから受取日と数量（1〜2BOX）を選んで応募。当選発表は12/1 18時以降、受け取りは12/8〜12/13に5階のカードラウンジで。顔写真付き本人確認書類が必要、支払いはキャッシュレスのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://cloud-pass.jp/pr/d5111f868ba8f555add7ef4d8c943ffd19273ae3a622a02861f04cf1c0db1e55",
    "verified": true
  },
  {
    "id": "fullcomp-20261120",
    "store": "フルコンプ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-20T10:30:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "result": "2026-11-24",
    "result_how": "当選者だけにLivePocketからメールで連絡（11/24〜11/25）",
    "requirement": "LivePocketで応募（無料の会員登録とプレイヤーズクラブのプレイヤーID入力が必要）。対象は八王子本店・新宿南口店・大阪日本橋店など9店舗から1店を選んで1人1回。1人1BOXまで。購入時はマイナンバーカードが必要で、当選した店舗で11/27〜11/29に受け取り。",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://livepocket.jp/e/xovyf",
    "verified": true
  },
  {
    "id": "trecapi-toyota-20261120",
    "store": "トレカキャピタル豊田本店",
    "products": [
      "オープン記念抽選（全35種）"
    ],
    "method": "web",
    "start": "2026-11-20T10:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "requirement": "オープン記念の抽選販売で、対象は全35種。エディオンの各種会員（クレジットカード・あんしん保証・ID・アプリ）限定で、携帯電話番号にSMSで届く受付コードを使って応募。1人1回・電話番号1つにつき1回。当選者だけに12/3にSMSで連絡、購入は12/4〜12/7に本人が来店（会員証と当選SMSを提示、身分証の確認あり）。ポケカのBOXはシュリンクを外して販売",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://edion-cp.com/trecapiopen1204",
    "verified": true
  },
  {
    "id": "girafull-20261120",
    "store": "GIRAFULL 各店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-20T12:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "requirement": "なんば・オタロード・京都・広島・名古屋大須の5店舗で、LivePocketの会員登録が必要。応募は1人1回まで、当選すると1BOX（6,000円）を11/27〜11/29に応募した店の店頭で購入。購入時に顔写真付きの身分証が必要。結果は11/24までに通知。",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "url": "https://livepocket.jp/p/puf0p",
    "verified": true
  },
  {
    "id": "itoyokado-20261120",
    "store": "イトーヨーカドー・アリオ（一部店舗・店頭QR）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-11-20T00:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "requirement": "対象店舗の店頭に掲示されたQRコードから応募（LivePocket）。結果はLivePocketで確認（店頭での問い合わせ不可）。販売は12/11〜12/13の予定。対象店舗・対象商品は各店の掲示で確認",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": null,
    "verified": false
  },
  {
    "id": "hmv-20261120",
    "store": "HMV トレカショップ各店（店頭QR）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-20T13:00:00+09:00",
    "end": "2026-11-22T20:59:00+09:00",
    "result": "2026-11-25",
    "requirement": "対象店舗の店頭に掲示されたQRコードから応募。当選発表は11/25の予定。対象店舗や購入の条件は各店の掲示で確認",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "gameark-takarajima-20261120",
    "store": "ゲームアーク・宝島 各店（モバイル会員限定）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-20T10:00:00+09:00",
    "end": "2026-11-24T23:59:00+09:00",
    "result": "2026-11-25",
    "requirement": "モバイル会員ページのメニュー「抽選申込み」から応募。当選発表は11/25、購入は11/27〜11/28",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "trecachampion-20261116",
    "store": "トレカチャンピオン 各店（X・DM抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": "2026-11-16T00:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "result": "2026-11-25",
    "result_how": "当選者だけに各店のXのDMで連絡",
    "requirement": "店舗会員限定。各店の公式XにDMで会員番号・氏名・希望商品を送って応募。当選者のみ11/25に連絡、1人1BOX・店頭で現金払い",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "gangi-20261119",
    "store": "ガンギ HOBBY SHOP（通販）",
    "products": [
      "VSTARユニバース"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-25T23:59:00+09:00",
    "result_how": "締切後、当選者だけにメールで連絡",
    "requirement": "ガンギ HOBBY SHOPの会員限定。公式X（@MS_GANGI）のフォローと指定ポストのリポストが必要。1人1BOXまで（5,500円＋送料）。結果は当選者にのみメール",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.gangi.co.jp/blog/drawsale-720",
    "verified": true
  },
  {
    "id": "pokecen-stores-20261119",
    "store": "ポケモンセンター各店（店頭・購入時間帯抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-11-19T14:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-25T12:00:00+09:00",
    "result_how": "当選者だけにLINEミニアプリのお知らせで連絡",
    "requirement": "LINEミニアプリで、店舗ごとの申し込みページから来店する時間枠を選んで応募・1人20パックまで・応募は1人1回（複数の店舗・日程に申し込まない）・当選者だけに11/25 12時以降LINEで連絡・当選した時間枠（11/27〜28）に本人が来店して購入。申し込みページは各店舗のお知らせに載っています（リンク先はトウキョーDXの例）",
    "conditions": [
      "アプリ"
    ],
    "forms": [
      "pack"
    ],
    "url": "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-tokyodx/news/202611/000718.html",
    "verified": true
  },
  {
    "id": "otakarasouko-20261119",
    "store": "お宝創庫グループ（おじゃま館・メディオ！・プレイズ含む一部店舗）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-11-19T12:00:00+09:00",
    "end": "2026-11-22T23:45:00+09:00",
    "result": "2026-11-25",
    "result_how": "お宝創庫グループアプリ内で確認",
    "requirement": "お宝創庫グループアプリ会員・2025/11/18〜2026/11/18に店頭で会員証を出して買い物か買取の履歴が必要（通販は対象外）・1商品1応募・当選発表は11/25頃（アプリ内）・当選者は選んだ店舗で11/27〜29に購入",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績"
    ],
    "forms": [],
    "url": "https://www.otakarasouko.com/information/109459977/",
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
    "id": "trecaplaza55-20261118",
    "store": "トレカプラザ55通販",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-18T20:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "requirement": "店舗の会員登録が必要（Googleフォームで応募）",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSeNdQItGyUMs7dhwBfG_MXHz3ytkmwhOmev9BPbJHIjDAjnBQ/viewform",
    "verified": true
  },
  {
    "id": "hareruya2-20261118",
    "store": "晴れる屋2 各店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-18T16:15:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-11-24",
    "requirement": "LivePocketと晴れる屋2 LINE会員（会員コード）が必要・応募は1人1店舗・購入時に本人確認書類",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://livepocket.jp/e/wfku9",
    "verified": true
  },
  {
    "id": "furuichi-20261117",
    "store": "古本市場（ふるいち）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-17T23:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "ふるいちアプリ会員（ゲスト不可）・1人（1家族）1回・購入時に写真付き本人確認書類",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "url": "https://www.furu1.net/news/news_information/pkop20261127sl",
    "verified": true
  },
  {
    "id": "shimamura-20261117-hadou-seeker",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "shimamura-20261117-30th-box",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "shimamura-20261117-30th-cardset",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "shimamura-20261117-storm-emeralda",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "shimamura-20261117-starter-set-ex",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "スターターセットex"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "shimamura-20261117-special-deck-mega",
    "store": "しまむら（しまむらパーク）",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "app",
    "start": "2026-11-17T13:00:00+09:00",
    "end": "2026-11-22T23:00:00+09:00",
    "requirement": "しまむらパークアプリから応募",
    "conditions": [
      "会員登録",
      "アプリ"
    ],
    "forms": [
      "set"
    ],
    "url": "https://www.shop-shimamura.com/disp/itemlist/?pre_rsv_icon=1",
    "verified": true
  },
  {
    "id": "surugaya-20261105",
    "store": "駿河屋",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-05T12:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "result": "2026-11-23",
    "result_how": "マイページとメールでお知らせ",
    "requirement": "駿河屋マイページ登録・公式Xのフォローと指定ポストのリポスト",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.suruga-ya.jp/blog/?q=pokeka_chusen261105.html",
    "verified": true
  },
  {
    "id": "hobbyoff-20261116",
    "store": "ホビーオフ（一部店舗）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-16T11:00:00+09:00",
    "end": "2026-11-22T19:30:00+09:00",
    "result": "2026-11-25T15:00:00+09:00",
    "requirement": "対象店舗の店頭のQRコードから応募・1人1回・当選発表は11/25 15時以降・当選者は11/27〜28に本人確認書類を持って来店（リンク先は甲府国母店の告知）",
    "conditions": null,
    "forms": [],
    "url": "https://x.com/Hbkokubotoreca/status/2122151320077676920",
    "verified": true
  },
  {
    "id": "7net-20261119",
    "store": "セブンネットショッピング",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-11-19T17:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "requirement": "2025/11/1〜2026/11/16 に1円以上の商品を注文・受取済み。過去の当選者は対象外・当選者のみ12/8 19時までにメール・支払いはセブン-イレブン店頭",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "set"
    ],
    "url": "https://x.com/7_netshopping/status/2122570434755633464",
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
    "id": "nojima-20261115",
    "store": "ノジマオンライン（シークレット販売会）",
    "products": [
      "ポケモンカード各種"
    ],
    "method": "invite",
    "start": "2026-11-15T00:00:00+09:00",
    "end": null,
    "requirement": "ノジマオンライン会員ID（0から始まる16桁）でエントリー。購入履歴（目安：税込5,000円以上）などから選ばれた人に購入URLがメールで届く（抽選ではなく招待制）。締切は予告なく終了",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://docs.google.com/forms/d/e/1FAIpQLScmxaZTyfeXhYnHVW4L9ZuqAgTeLoycN0Nk2XSHDn_tXDrwPA/viewform",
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
    "id": "lawson-20261127",
    "store": "ローソン（店頭・先着販売）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-27T07:00:00+09:00",
    "end": null,
    "requirement": "抽選ではなく店頭での先着販売（なくなり次第終了）。1人1会計10パックまで・予約や取り置きなし・扱いのない店舗もあり",
    "conditions": [],
    "forms": [
      "pack"
    ],
    "url": "https://www.lawson.co.jp/lab/entertainment/art/20261117_toypokemon.html",
    "verified": true
  },
  {
    "id": "corocoro-20261113",
    "store": "コロコロプレミア（小学館）",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-11-13T00:00:00+09:00",
    "end": "2026-11-23T23:59:00+09:00",
    "result": "2026-12-09",
    "requirement": "LIFETUNES MALL（小学館ID）にログインして応募フォームから・当選発表は12/9以降・当選者は通販で購入",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://lifetunes-mall.jp/shop/form/form.aspx?questionnaire=c3060_pokemoncard100_lot",
    "verified": false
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
    "id": "trecastation-20261116",
    "store": "トレカステーション（一部店舗）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "store",
    "start": "2026-11-16T18:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "result": "2026-11-24",
    "requirement": "店頭に貼ってあるQRコードから応募・1人1個・当選発表は11/24予定・当選した店舗で11/27〜29に購入",
    "conditions": null,
    "forms": [],
    "url": null,
    "verified": false
  },
  {
    "id": "oretan-20261110",
    "store": "オレタン（岡山本店・福岡天神店・松山店）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-11-10T20:00:00+09:00",
    "end": "2026-11-22T23:59:00+09:00",
    "requirement": "オレタンのモバイル会員（オレモバ）に登録して店舗ごとの抽選ページから応募・当選者は11/27〜29に店頭で購入",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "url": "https://oretan.membercard.jp/lottery",
    "verified": false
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
    "id": "shibuyatsutaya-20261127",
    "store": "SHIBUYA TSUTAYA（POKÉMON CARD LOUNGE）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-11-27T10:00:00+09:00",
    "end": "2026-11-29T23:59:00+09:00",
    "result": "2026-12-08T18:00:00+09:00",
    "result_how": "CLOUD PASSからメールで連絡（マイページでも確認できる）",
    "buy_start": "2026-12-15",
    "buy_end": "2026-12-20",
    "requirement": "CLOUD PASSで受取日を選んで応募（1人1BOX・1回まで）。申込時に顔写真付き本人確認書類の登録が必要。受け取りは12/15〜12/20に5階のカードラウンジで、支払いはキャッシュレスのみ",
    "note": "配送なし・指定日に来店して受け取り",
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
    "id": "kanabell-20261127",
    "store": "カーナベル（通販・まとめ買取の申込者向け）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-11-27T23:59:00+09:00",
    "result": "2026-11-30",
    "result_how": "メールとXで発表",
    "requirement": "カーナベルの会員が、ポケカのまとめ買取（1,000枚以上）に「事前見積りを希望する」で申し込み、カードを実際に送ると応募になる抽選（1BOX 6,000円・1人1申込）。11/27 23:59の申込分まで、先着100件に達したら終了。購入方法・発送は当選メールで案内",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "url": "https://www.ka-nabell.com/ec/sell/pokemon/topics/rv4711onx",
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
    "end": "2026-11-28T22:00:00+09:00",
    "result": "2026-11-29",
    "buy_start": "2026-12-05",
    "buy_end": "2026-12-07",
    "requirement": "野口店（兵庫）でLivePocketの抽選を受付中（9種それぞれ1,200円・各1回まで）。本人確認は現住所が書かれた顔写真付きの身分証など決められた書類だけで、登録情報と一致が必要。当選発表は11/29〜12/2、当選者は12/5〜12/7に店頭で購入（代理購入不可）。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "url": "https://livepocket.jp/e/limnc",
    "verified": true,
    "branches": [
      {
        "name": "野口店",
        "end": "2026-11-28T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/limnc"
      }
    ]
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
  }
];
