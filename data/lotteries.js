// 抽選データ。自動更新はこのファイルの配列だけを書き換える。
// method: web | app | store | x | invite
// start/end: JST の ISO 8601（不明なら null）
// verified: お店の公式ページで日程を確認済みなら true（中の記録用。2026-11-26 から「公式未確認」の表示は出さない）
// buy_start / buy_end: 購入期間（任意）。日付か時刻つきの ISO。決まった日付で書けないときは buy_text（例「当選者にメールで案内」）
// note: メモ（任意）。速報の Discord の「📝 メモ」に応募条件と一緒に出る
// conditions: 応募条件。[] = 条件なし、null = 不明。値は 会員登録 / アプリ / 購入実績 / 本人確認 / SNS / その他
// result: 当選発表日（任意）。日付だけなら "2026-11-27"、時刻もわかれば "2026-11-27T18:00:00+09:00"。不明なら書かない
// result_how: 結果の確認方法（任意）。例「当選者だけにメールで連絡」。不明なら書かない
// receive: 当選後の受け取り（任意）。A = 郵送・配送（郵送と店舗を選べる／全国チェーン・複数地域の店から選ぶ／コンビニ受け取りも含む）、B = 関東の店舗だけ（東京・神奈川・埼玉・千葉・茨城）、C = それ以外の地域の店舗だけ。分からなければ書かない
// forms: 販売形態。[] = 不明。値は box_shrink / box_noshrink / box_noperi / pack / set
window.SITE_UPDATED = "2026-12-14T10:45:00+09:00";
window.LOTTERIES = [
  {
    "id": "bookoff-lalaporttokyobay-20261213-start-deck-100",
    "store": "ブックオフ ららぽーとTOKYO-BAY店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "X のDMで連絡",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "ららぽーとTOKYO-BAY店（千葉）の公式Xの抽選告知から応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/bookoff_LaLa/status/2131728352411324697",
    "verified": false
  },
  {
    "id": "furuichi-stores-20260916-30th-box",
    "store": "古本市場 各店（店ごとの抽選）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-14T22:00:00+09:00",
    "requirement": "ふるいち・古本市場の店ごとのLivePocketの抽選で、どれも1BOX（税込7,200円）・1人1回。受付中は京都のイオンモール京都桂川店・石川のイオンモール新小松店・大阪のトレカパーク日本橋店・群馬のイオンモール太田店・岐阜のイオンモール土岐店（どれも12/13 21時まで）、岡山の京山店・埼玉の八潮中央店（12/13 22時まで）、埼玉のららぽーと富士見店（12/14 20時まで）、兵庫のイオンモール神戸北店（12/14 21:01まで）、千葉の市川鬼高店（12/14 22時まで）。本人確認は顔写真付きの決められた書類の現物だけで、代理購入はできません。受け取りは店頭のみで、BOXはシュリンクを外して渡されます（トレカパーク日本橋店・土岐店・神戸北店は箱から出して渡す。トレカパーク日本橋店はふるいちアプリ、土岐店はふるいちLINEアプリの本会員が必要。太田店は店頭のQRコードから応募）。締切は店ごとに違い、早い店は12/13 21時。応募方法・条件は各店の告知で確認してください",
    "note": "どの店も1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://livepocket.jp/e/vm6ru",
    "verified": true,
    "branches": [
      {
        "name": "名谷店（兵庫）",
        "end": "2026-12-11T22:00:00+09:00",
        "how": "LivePocket（当選発表12/15〜12/16）",
        "url": "https://livepocket.jp/e/qfjql"
      },
      {
        "name": "イオンモール船橋店（千葉）",
        "end": "2026-12-11T21:00:00+09:00",
        "how": "LivePocket（当選発表12/12〜12/14）",
        "url": "https://livepocket.jp/e/dniyj"
      },
      {
        "name": "イオンモール京都桂川店（京都）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（当選発表12/15）",
        "url": "https://livepocket.jp/e/vm6ru"
      },
      {
        "name": "イオンモール新小松店（石川）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（当選発表12/14〜12/18）",
        "url": "https://livepocket.jp/e/ms4wl"
      },
      {
        "name": "トレカパーク日本橋店（大阪）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（ふるいちアプリの本会員が必要・パックで渡す・当選発表12/14〜12/15）",
        "url": "https://livepocket.jp/e/d0c13"
      },
      {
        "name": "京山店（岡山）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（当選発表12/15〜12/18）",
        "url": "https://livepocket.jp/e/9_hpa"
      },
      {
        "name": "イオンモール太田店（群馬）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（店頭のQRコードから応募・当選発表12/14〜12/15）",
        "url": "https://livepocket.jp/e/79fgh"
      },
      {
        "name": "イオンモール土岐店（岐阜）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（ふるいちLINEアプリの本会員が必要・パックで渡す・当選発表12/14〜12/17）",
        "url": "https://livepocket.jp/e/aez-7"
      },
      {
        "name": "八潮中央店（埼玉）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（当選発表12/14〜12/15）",
        "url": "https://livepocket.jp/e/vuh12"
      },
      {
        "name": "ららぽーと富士見店（埼玉）",
        "end": "2026-12-14T20:00:00+09:00",
        "how": "LivePocket（当選発表12/15〜12/16）",
        "url": "https://livepocket.jp/e/zjr39"
      },
      {
        "name": "イオンモール神戸北店（兵庫）",
        "end": "2026-12-14T21:01:00+09:00",
        "how": "LivePocket（箱から出して渡す・当選発表12/15〜12/17）",
        "url": "https://livepocket.jp/e/ekgnc"
      },
      {
        "name": "市川鬼高店（千葉）",
        "end": "2026-12-14T22:00:00+09:00",
        "how": "LivePocket（当選発表12/15〜12/18）",
        "url": "https://livepocket.jp/e/18de11m"
      }
    ]
  },
  {
    "id": "furuichi-katsuragawa-20261210-30th-premium-deck",
    "store": "ふるいち イオンモール京都桂川店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": "2026-12-10T08:45:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-15",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "京都の店。LivePocketで応募する1個（税込6,200円）の抽選。購入のときに住所の書かれた本人確認書類（決められた6種類）が必要で、代理購入はできない。受け取りは店頭のみ",
    "note": "1人1回・1個まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/dlalg",
    "verified": true
  },
  {
    "id": "tsutaya-cocoadvanceomura-20260916",
    "store": "TSUTAYA ココアドバンス大村店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-10T09:00:00+09:00",
    "end": "2026-12-12T22:00:00+09:00",
    "result": "2026-12-13T18:00:00+09:00",
    "result_how": "当選者にメールで連絡",
    "buy_start": "2026-12-16T09:00:00+09:00",
    "buy_end": "2026-12-18T22:00:00+09:00",
    "requirement": "長崎の店。LivePocketで応募する1BOX（税込7,200円）の抽選。受け取りは店頭のみで、QRチケットと本人確認書類（運転免許証・健康保険証・マイナンバーカード・在留カードのどれか。氏名・生年月日・住所が登録と一致）が必要。代理の受け取りはできず、受け取り期間の延長もない",
    "note": "1人1回まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://livepocket.jp/e/267f0",
    "verified": true
  },
  {
    "id": "oretan-20261210-30th-premium-deck",
    "store": "オレタン（西日本）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "requirement": "オレタンの抽選ページから応募。当選発表は12/22、当選者の購入期間は12/23〜12/27",
    "conditions": null,
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://oretan.membercard.jp/lottery",
    "verified": false,
    "result": "2026-12-22",
    "buy_start": "2026-12-23",
    "buy_end": "2026-12-27"
  },
  {
    "id": "cardbox-stores-20261208-storm-emeralda",
    "store": "カードボックス 各店（店ごとの抽選）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "requirement": "カードボックスの店ごとの抽選。船橋駅前店（千葉。お店の会員カードが必要）とブックスジュピター店が受付中。どちらも1BOXを買う権利の抽選で、お店が出しているほかの商品とあわせて1つだけ応募できる。受け取りは店頭のみ。締切は店ごとに違い、早い店は12/11 23:59。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K",
    "verified": true,
    "same_page": true,
    "branches": [
      {
        "name": "船橋駅前店",
        "end": "2026-12-11T23:59:00+09:00",
        "how": "抽選フォーム（会員カードが必要・当選発表12/12 18時）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=lkbKN1mOeu"
      },
      {
        "name": "ブックスジュピター店",
        "end": "2026-12-14T23:59:00+09:00",
        "how": "抽選フォーム（当選発表12/16）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K"
      }
    ]
  },
  {
    "id": "cardbox-stores-20261208-munikis-zero",
    "store": "カードボックス 各店（店ごとの抽選）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-08T00:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "requirement": "カードボックスの店ごとの抽選。船橋駅前店（千葉。お店の会員カードが必要）とブックスジュピター店が受付中。どちらも1BOXを買う権利の抽選で、お店が出しているほかの商品とあわせて1つだけ応募できる。受け取りは店頭のみ。締切は店ごとに違い、早い店は12/11 23:59。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K",
    "verified": true,
    "same_page": true,
    "branches": [
      {
        "name": "船橋駅前店",
        "end": "2026-12-11T23:59:00+09:00",
        "how": "抽選フォーム（会員カードが必要・当選発表12/12 18時）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=lkbKN1mOeu"
      },
      {
        "name": "ブックスジュピター店",
        "end": "2026-12-14T23:59:00+09:00",
        "how": "抽選フォーム（当選発表12/16）",
        "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K"
      }
    ]
  },
  {
    "id": "cardbox-jupiter-20261209-30th-box",
    "store": "カードボックス ブックスジュピター店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-09T20:30:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "応募結果の確認ページで生年月日と電話番号を入れて確認（お店からの連絡はなし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "1BOXを買う権利の抽選。応募はムニキスゼロ・ストームエメラルダ・30th CELEBRATION・ハドウシーカーのうち1つだけで、電話番号1つにつき1回。購入のときは生年月日の分かる本人確認書類と当選の確認画面（スクリーンショットは不可）が必要。代理購入はできない。受け取りは店頭のみで、購入期間はいつもより短め",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K",
    "same_page": true,
    "verified": true
  },
  {
    "id": "cardbox-jupiter-20261209-hadou-seeker",
    "store": "カードボックス ブックスジュピター店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-09T20:30:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "応募結果の確認ページで生年月日と電話番号を入れて確認（お店からの連絡はなし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "1BOXを買う権利の抽選。応募はムニキスゼロ・ストームエメラルダ・30th CELEBRATION・ハドウシーカーのうち1つだけで、電話番号1つにつき1回。購入のときは生年月日の分かる本人確認書類と当選の確認画面（スクリーンショットは不可）が必要。代理購入はできない。受け取りは店頭のみで、購入期間はいつもより短め",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=kjnH8RUJ6K",
    "same_page": true,
    "verified": true
  },
  {
    "id": "bazooka-stores-20261127",
    "store": "トレカショップバズーカ 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-11T23:59:00+09:00",
    "requirement": "愛知の名古屋店・豊田店の定価販売の抽選（数は少なめ）。各店のXの抽選の投稿をリポストし、名古屋店と豊田店の両方のアカウントをフォローすると応募になる。締切はどちらも12/11 23:59。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/bazuka_nagoya/status/2113583740110909888",
    "verified": true,
    "branches": [
      {
        "name": "名古屋店",
        "end": "2026-12-11T23:59:00+09:00",
        "how": "X（リポスト＋2店のフォロー）",
        "url": "https://x.com/bazuka_nagoya/status/2113583740110909888"
      },
      {
        "name": "豊田店",
        "end": "2026-12-11T23:59:00+09:00",
        "how": "X（リポスト＋2店のフォロー）",
        "url": "https://x.com/bazuka_toyota/status/2113582334935208321"
      }
    ]
  },
  {
    "id": "tsutaya-kinshicho-20260916",
    "store": "TSUTAYA Trading Card 錦糸町",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-10T10:30:00+09:00",
    "end": "2026-12-12T21:00:00+09:00",
    "result": "2026-12-14",
    "buy_start": "2026-12-17T10:30:00+09:00",
    "buy_end": "2026-12-20T21:00:00+09:00",
    "requirement": "東京の店。LivePocketで応募する再入荷分の1BOX（20パック・7,200円）の抽選。購入のときは運転免許証かマイナンバーカードだけで本人確認し、マイページの2次元バーコードを見せる。代理購入はできない。受け取りは店頭のみで発送なし。シュリンクを外し、箱を開けて渡される。当選して買わないと、この先の抽選に参加できなくなることがある",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noperi"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/1ls4v",
    "verified": true
  },
  {
    "id": "cardstadium-shuri-20261210",
    "store": "カードスタジアム 首里店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-09T16:18:00+09:00",
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-15",
    "requirement": "LivePocketの抽選受付ページから応募。12/18再販売分。購入は店舗で",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://livepocket.jp/e/1hktw",
    "verified": true,
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-21"
  },
  {
    "id": "tsutaya-fuchu-ekimae-20261209",
    "store": "TSUTAYA 府中駅前店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-12",
    "result_how": "DMで連絡",
    "requirement": "東京・府中駅前のお店の抽選販売。お店のXの投稿から応募。12/11まで受付、当選連絡は12/12にDM、購入は当選発表から12/18まで",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/ttc_fuchu/status/2130518686838685725",
    "verified": true,
    "buy_start": "2026-12-12",
    "buy_end": "2026-12-18"
  },
  {
    "id": "hokkokushorin-tatsunokuchi-20261206",
    "store": "北国書林 辰口店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-06T00:00:00+09:00",
    "end": "2026-12-10T00:00:00+09:00",
    "result": "2026-12-11T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（お店からの連絡はなし）",
    "buy_end": "2026-12-14",
    "requirement": "石川の店。再販分の1BOX（6,000円）の購入権の抽選で、このお店で買える人だけが応募できる。来店時に顔写真付きの本人確認書類が必要で、代理購入はできない。重複応募は全部キャンセル。取り置きは12/14の閉店まで",
    "note": "1人1BOXまで",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=ERQsOczV45",
    "verified": true
  },
  {
    "id": "trecaace-shimodate-20261207",
    "store": "トレカエース 下館店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-12T22:00:00+09:00",
    "result": "2026-12-15",
    "result_how": "メールで当落を連絡",
    "buy_start": "2026-12-17",
    "buy_end": "2026-12-18",
    "requirement": "茨城・筑西の店。LivePocketで応募する再販分（1個891円）の抽選。購入のときに本人確認（運転免許証かマイナンバーカードだけ）とマイページの2次元バーコードが必要。受け取りは店頭のみ",
    "note": "1人1個まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/o41nd",
    "verified": true
  },
  {
    "id": "furuichi-hiroshimafuchu-20261209",
    "store": "ふるいち イオンモール広島府中店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-09T10:00:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-14",
    "result_how": "LivePocketのマイページで確認",
    "buy_start": "2026-12-17",
    "buy_end": "2026-12-20",
    "requirement": "広島の店。LivePocketで応募する1BOX（6,000円）の抽選。購入のときにマイページの2次元バーコードと、住所の書かれた顔写真付きの本人確認書類（決められた6種類）が必要。代理購入はできない。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/fujv2",
    "verified": true
  },
  {
    "id": "tsutaya-kitaurawa-20260916",
    "store": "TSUTAYA 17号北浦和店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-09T10:00:00+09:00",
    "end": "2026-12-11T22:00:00+09:00",
    "result": "2026-12-12",
    "result_how": "LivePocketのマイページ（申し込みNo.）で確認",
    "buy_start": "2026-12-15",
    "buy_end": "2026-12-17",
    "requirement": "埼玉の店。店頭でスタッフから受け取るシリアルコードを使ってLivePocketで応募する1BOX（7,200円）の抽選。購入のときに運転免許証・マイナンバーカードなどで本人確認。受け取りは店頭のみで発送なし",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://livepocket.jp/e/ckra2",
    "verified": true
  },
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
    "receive": "A",
    "url": "https://books.rakuten.co.jp/rb/18664603/",
    "verified": false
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
    "receive": "B",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
    "url": "https://books.rakuten.co.jp/rb/18401985/",
    "verified": true
  },
  {
    "id": "biccamera-kagoshima-20261208-30th-box",
    "store": "ビックカメラ 鹿児島中央駅店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "C",
    "url": "https://x.com/bic_kagoshima/status/2129742690996600974",
    "verified": true
  },
  {
    "id": "tsutaya-moka-20260916",
    "store": "TSUTAYA 真岡店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "C",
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
    "receive": "B",
    "url": "https://x.com/TSUTAYA_Card_ks/status/2125128930457973244",
    "verified": true
  },
  {
    "id": "tsutaya-kitasenju-20261212-30th-box",
    "store": "TSUTAYA Trading Card 北千住",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-13T20:00:00+09:00",
    "result": "2026-12-16",
    "result_how": "LivePocketのマイページで確認",
    "buy_start": "2026-12-21",
    "buy_end": "2026-12-25",
    "requirement": "東京の店。LivePocketで応募する1BOXの購入権の抽選（再販）。会員登録が必要で、受け取りは店頭のみ・顔写真付きの身分証（運転免許証かマイナンバーカード、氏名が一致）が必要。代理不可。お店の公式Xのフォローも求められる",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/l8e--",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "B",
    "url": "https://x.com/hobbyoffaikawa/status/2129395403540099203",
    "verified": true
  },
  {
    "id": "cardlabo-kyoto-20261206-30th-box",
    "store": "カードラボ アバンティ京都店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
    "url": "https://www.shop-shimamura.com/item/0162100011271/",
    "verified": true,
    "result_how": "当選者だけにメールで連絡（アプリの応募済み会員特典一覧でも確認）",
    "note": "当選は1人1回・1点まで"
  },
  {
    "id": "bunkyodo-minamiosawa-20261207-30th-box",
    "store": "文教堂書店 南大沢店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
    "url": "https://x.com/bookoff_20381/status/2129386857163358528",
    "verified": false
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
    "receive": "B",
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
    "receive": "B",
    "url": "https://livepocket.jp/e/3snwc",
    "verified": true
  },
  {
    "id": "joshin-20261208",
    "store": "Joshin（アプリ必須）",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "A",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    ],
    "receive": "A"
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
    ],
    "receive": "A"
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
    ],
    "receive": "A"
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
    ],
    "receive": "A"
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
    ],
    "receive": "A"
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
    ],
    "receive": "A"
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
    "url": null,
    "verified": false
  },
  {
    "id": "cherumo-akiba-20261202-30th-box",
    "store": "秋葉原チェルモ（BOX＋デッキのセット）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-23",
    "requirement": "東京・秋葉原のお店の抽選。30th CELEBRATION BOXとプレミアムデッキセット エーフィ・ブラッキーを1箱ずつのセット（合計13,400円）で20名。お店のXアカウントをフォローして告知の画面をリポストすると応募できる。受け取りは店頭か国内発送（送料着払い）で12/20〜12/23",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://x.com/cherumo2010/status/2127960685862924673",
    "verified": true
  },
  {
    "id": "cherumo-akiba-20261211-30th-box",
    "store": "秋葉原チェルモ（追加抽選・店頭購入）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "東京・秋葉原のお店の追加抽選（店頭購入専用）。30th CELEBRATION 1箱（7,200円）を12名。12/2のセットの抽選に応募して外れた人の中から選ばれ、12/2の告知とこの追加の告知の両方をリポストして待つ形。受け取りは12/25〜12/27に店頭で",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/cherumo2010/status/2131195733265281154",
    "verified": true
  },
  {
    "id": "cherumo-akiba-20261202-30th-premium-deck",
    "store": "秋葉原チェルモ（BOX＋デッキのセット）",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-23",
    "requirement": "東京・秋葉原のお店の抽選。30th CELEBRATION BOXとプレミアムデッキセット エーフィ・ブラッキーを1箱ずつのセット（合計13,400円）で20名。お店のXアカウントをフォローして告知の画面をリポストすると応募できる。受け取りは店頭か国内発送（送料着払い）で12/20〜12/23",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://x.com/cherumo2010/status/2127960685862924673",
    "verified": true
  },
  {
    "id": "bookoff-nanbaebisubashi-20261202",
    "store": "ブックオフ なんば戎橋店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "C",
    "url": null,
    "verified": false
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
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSc-qIPwCa4LC1dm1SUfc2oj4_O7t5fF5XVX2DBNLhvuMNZdaw/viewform",
    "verified": true,
    "buy_start": "2026-12-10",
    "buy_end": "2026-12-14",
    "note": "フォームに入れる名前・住所は身分証と同じに。gmail.com からのメールを受け取れるようにしておく"
  },
  {
    "id": "tsutaya-nishigotanda-20261205",
    "store": "TSUTAYA 西五反田店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "B",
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
    "receive": "B",
    "url": "https://x.com/nishigotsutaya/status/2130105087230124292",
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
    "receive": "A",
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
    "receive": "A",
    "note": "購入は12/15（火）の閉店まで。同じレシートは同じ期間のほかの抽選にも使える",
    "url": null,
    "verified": false
  },
  {
    "id": "dorasuta-20261209",
    "store": "ドラゴンスター（通販）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-11T23:59:00+09:00",
    "result": "2026-12-13",
    "requirement": "ドラゴンスター通販の抽選応募ページから応募",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false,
    "buy_start": "2026-12-13",
    "buy_end": "2026-12-19"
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
    "receive": "A",
    "url": "https://edion-cp.com/edionnet01031",
    "verified": true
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
    "url": "https://www.pokemoncenter-online.com/news/?id=20261127",
    "verified": true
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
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
    "receive": "A",
    "url": "https://link.amazon/B0hvqrSv1",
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
    "receive": "B",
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
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています",
    "url": "https://livepocket.jp/e/c6g_k",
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
    "end": "2026-12-14T22:00:00+09:00",
    "requirement": "ふるいち・古本市場の店ごとのLivePocketの抽選。受付中はどれも9種セット（税込10,800円・1人1回）で、岡山の高島店（12/13 22時まで、当選発表12/14〜12/17、購入12/18〜12/20）、埼玉の蓮田店（12/13 22時まで、当選発表12/14〜12/16、購入12/19〜12/20）、大阪の久宝寺店（12/13 22時まで、当選発表12/14〜12/16、購入12/19〜12/20）、千葉の市川鬼高店の2回目（12/14 22時まで、当選発表12/15〜12/21、購入12/24〜12/26）。本人確認は顔写真付きの決められた書類の現物だけで、代理購入はできません。締切・応募方法は店ごとに違うので、各店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "A",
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
      },
      {
        "name": "蓮田店（埼玉）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（9種セット・当選発表12/14〜12/16）",
        "url": "https://livepocket.jp/e/oiaub"
      },
      {
        "name": "久宝寺店（大阪）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（9種セット・当選発表12/14〜12/16）",
        "url": "https://livepocket.jp/e/eyh7x"
      },
      {
        "name": "市川鬼高店（千葉・2回目）",
        "end": "2026-12-14T22:00:00+09:00",
        "how": "LivePocket（9種セット・当選発表12/15〜12/21・購入12/24〜12/26）",
        "url": "https://livepocket.jp/e/26decsat11"
      }
    ],
    "same_page": true
  },
  {
    "id": "fukufukutoreka-20261130",
    "store": "福福トレカ 通販店",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "A",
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
    "receive": "A",
    "url": "https://pokemon.fukufukutoreka.com/lottery/34",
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
    "receive": "B",
    "url": "https://livepocket.jp/e/z9ek8a",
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
    "receive": "A",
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
    "receive": "C",
    "url": "https://livepocket.jp/e/147_a",
    "verified": true,
    "buy_start": "2026-12-11",
    "buy_end": "2026-12-14"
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "C",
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
    "receive": "A",
    "url": "https://www.gangi.co.jp/blog/drawsale-726",
    "verified": true
  },
  {
    "id": "dmmmyca-20261203",
    "store": "DMMマイカ",
    "products": [
      "30th CELEBRATION BOX"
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
    "receive": "A",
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
    "receive": "A",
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
    ],
    "receive": "C"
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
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
    "receive": "B",
    "url": "https://livepocket.jp/e/7tg7_",
    "same_page": true,
    "verified": true
  },
  {
    "id": "bookoffplus-tatomi-20261209-terastal-fes-ex",
    "store": "ブックオフプラス 田富昭和通り店",
    "products": [
      "テラスタルフェスex"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-17T23:59:00+09:00",
    "requirement": "山梨のお店の再販抽選。お店の公式X（@BO_TATOMI_HOBBY）をフォローして対象の投稿をリポスト。受け取りは店頭のみで郵送なし",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://x.com/BO_TATOMI_HOBBY/status/2130469567776595986",
    "verified": true,
    "result": "2026-12-18",
    "result_how": "当選者にXのDMで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "note": "当選1通知につき1BOX。シュリンクを外して販売。複数アカウントでの当選は無効"
  },
  {
    "id": "gangi-20261210",
    "store": "ガンギ HOBBY SHOP（通販）",
    "products": [
      "テラスタルフェスex"
    ],
    "method": "web",
    "start": "2026-12-10T00:00:00+09:00",
    "end": "2026-12-16T23:59:00+09:00",
    "result_how": "締切後、当選者だけにメールで連絡",
    "requirement": "ガンギ HOBBY SHOPの会員限定。公式X（@MS_GANGI）のフォローと対象ポストのリポストをして、ページ内のエントリーフォームから応募。1人1BOXまで（5,500円＋送料）",
    "note": "当選メールの専用ページから期日内に注文しないとキャンセル",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://www.gangi.co.jp/blog/drawsale-729",
    "verified": true
  },
  {
    "id": "cardlabo-mito-20261210-30th-box",
    "store": "カードラボ 水戸店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-14",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-25T20:00:00+09:00",
    "requirement": "茨城の水戸店の抽選。お店のXアカウントをフォローして告知の投稿をリポストすると応募できる（1人1回）。購入は店頭で本人だけ・顔写真付きの身分証が必要。シュリンクと箱を外し、パック（最大20パック）で渡される",
    "note": "当選発表は12月14日〜17日にDMで連絡",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "receive": "B",
    "url": "https://x.com/mito_labo/status/2130947664527388720",
    "verified": true,
    "result_how": "当選者だけにXのチャット（DM）で連絡（12/14〜12/17）"
  },
  {
    "id": "cardlabo-utsunomiya-20261212-30th-box",
    "store": "カードラボ 宇都宮店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-14",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-25",
    "requirement": "お店のXの告知投稿から応募。栃木県の宇都宮店での抽選販売",
    "note": "当選発表は12月14日〜17日にDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/utsunomiya_labo/status/2131563060209062268",
    "verified": false
  },
  {
    "id": "cardlabo-koriyama-20261212-30th-box",
    "store": "カードラボ 郡山店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-14",
    "result_how": "12月14日〜17日にDMで連絡",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-25",
    "requirement": "お店のXの告知投稿から応募。福島県の郡山店での抽選販売。1人20パック（シュリンク・外箱なし）",
    "note": "当選発表は12月14日〜17日にDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "pack"
    ],
    "receive": "C",
    "url": "https://x.com/koriyama_labo/status/2131595205577216005",
    "verified": true
  },
  {
    "id": "cardlabo-niigata-20261213-30th-box",
    "store": "カードラボ 新潟店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "result": "2026-12-19",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "お店のXの告知投稿から応募。新潟県の新潟店での抽選販売",
    "note": "当選発表は12月19日〜24日にDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/niigata_labo/status/2131327993092170217",
    "verified": true
  },
  {
    "id": "pokemoncardlounge-20261211-storm-emeralda",
    "store": "ポケモンカードラウンジ（SHIBUYA TSUTAYA）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-19T18:00:00+09:00",
    "result_how": "当選発表は12/19 18時以降に順次",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-30",
    "requirement": "CLOUD PASSから受取日と数量（1〜2BOX）を選んで応募。1BOX 6,000円。受け取りはSHIBUYA TSUTAYA 5階のラウンジ店頭のみで配送なし。顔写真付き本人確認書類が必要、支払いはキャッシュレスのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "B",
    "url": "https://cloud-pass.jp/pr/79f1fb952d2c4140d78bcd116acbf3790826c9c67ef4b5d88afc50082fd67a02",
    "verified": true
  },
  {
    "id": "pokemoncardlounge-20261211-hadou-seeker",
    "store": "ポケモンカードラウンジ（SHIBUYA TSUTAYA）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-19T18:00:00+09:00",
    "result_how": "当選発表は12/19 18時以降に順次",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-30",
    "requirement": "CLOUD PASSから受取日と数量（1〜2BOX）を選んで応募。1BOX 6,000円。受け取りはSHIBUYA TSUTAYA 5階のラウンジ店頭のみで配送なし。顔写真付き本人確認書類が必要、支払いはキャッシュレスのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "B",
    "url": "https://cloud-pass.jp/pr/79f1fb952d2c4140d78bcd116acbf3790826c9c67ef4b5d88afc50082fd67a02",
    "verified": true
  },
  {
    "id": "sanyodo-hozu-20261212-hadou-seeker",
    "store": "三洋堂トレカ館 穂積店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "X のDMで連絡（12/16〜12/17）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "穂積店（岐阜）の公式Xの抽選告知から応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://x.com/sanyodoTCG_hozu/status/2131328150328189302",
    "verified": true
  },
  {
    "id": "sanyodo-hozu-20261212-start-deck-100",
    "store": "三洋堂トレカ館 穂積店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "X のDMで連絡（12/16〜12/17）",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "穂積店（岐阜）の公式Xの抽選告知から応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/sanyodoTCG_hozu/status/2131328150328189302",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261211-hadou-seeker",
    "store": "キデイランド 浦和美園店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-17T18:00:00+09:00",
    "result_how": "当選者にLivePocketの登録アドレスへメールで連絡（12/17 18時ごろまで）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "埼玉の店。LivePocket（無料の会員登録が必要）で1人1回応募する抽選で、当選すると1BOX（30パック・1パック200円）を購入できる。受け取りは12/18〜12/20に店頭で、顔写真付きの本人確認書類と当選のQRコードが必要。本人以外への受け渡しはなし。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています",
    "url": "https://livepocket.jp/e/c9xgg",
    "verified": true
  },
  {
    "id": "kiddyland-urawamisono-20261211-storm-emeralda",
    "store": "キデイランド 浦和美園店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-11T10:00:00+09:00",
    "end": "2026-12-13T23:59:00+09:00",
    "result": "2026-12-17T18:00:00+09:00",
    "result_how": "当選者にLivePocketの登録アドレスへメールで連絡（12/17 18時ごろまで）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "埼玉の店。LivePocket（無料の会員登録が必要）で1人1回応募する抽選で、当選すると1BOX（30パック・1パック200円）を購入できる。受け取りは12/18〜12/20に店頭で、顔写真付きの本人確認書類と当選のQRコードが必要。本人以外への受け渡しはなし。BOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています",
    "url": "https://livepocket.jp/e/ajik6",
    "verified": true
  },
  {
    "id": "tsutaya-sakura-20260916",
    "store": "ビッグワンTSUTAYA さくら店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-11T09:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-14",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "栃木の店。トレカ売場のカウンターで1人1枚配るシリアルコードを使ってLivePocketで応募する1BOXの抽選。購入のときにVポイントカードと顔写真付きの本人確認書類が必要。受け取りは店頭のみで発送なし。BOXはシュリンクなし・開封した状態で渡される",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/ajvfo",
    "verified": true
  },
  {
    "id": "trecaace-stores-20260916",
    "store": "トレカエース・ブックエース 各店（店ごとの抽選）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-08T09:00:00+09:00",
    "end": "2026-12-13T23:00:00+09:00",
    "result_how": "メールで当落を連絡",
    "requirement": "トレカエース・ブックエースの店ごとのLivePocketの抽選で、どれも1BOX（税込7,200円）・1人1BOX。受付中は福島の植田店（12/13 21時まで）・小名浜住吉店・上荒川店、茨城のTSUTAYAデイズタウンつくば（どれも12/13 22時まで）、埼玉の春日部店（12/13 23時まで）。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される。締切は店ごとに違い、早い店は12/13 21時。応募方法・条件は各店の告知で確認してください",
    "note": "どの店も1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/vbaf0",
    "verified": true,
    "branches": [
      {
        "name": "植田店（福島）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（当選発表12/14・購入12/18〜12/20）",
        "url": "https://livepocket.jp/e/6vqsw"
      },
      {
        "name": "小名浜住吉店（ブックエース・福島）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（当選発表12/16ごろ・購入12/18〜12/20）",
        "url": "https://livepocket.jp/e/pevgw"
      },
      {
        "name": "上荒川店（ブックエース・福島）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（Vポイントカードも必要・当選発表12/16・購入12/19〜12/20）",
        "url": "https://livepocket.jp/e/jgn_g"
      },
      {
        "name": "TSUTAYAデイズタウンつくば（茨城）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（当選発表12/16・購入12/19〜12/20）",
        "url": "https://livepocket.jp/e/g76ar"
      },
      {
        "name": "春日部店（埼玉）",
        "end": "2026-12-13T23:00:00+09:00",
        "how": "LivePocket（当選発表12/14・購入12/17〜12/18）",
        "url": "https://livepocket.jp/e/vbaf0"
      }
    ]
  },
  {
    "id": "trecaace-stores-20261127",
    "store": "トレカエース・ブックエース 各店（店ごとの抽選）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-16",
    "result_how": "メールで当落を連絡",
    "requirement": "トレカエース・ブックエースの店ごとのLivePocketの抽選で、どれも1BOX（税込6,000円）・1人1BOX。受付中は茨城の坂東店（ヨークタウン坂東内・12/13 21時まで）と新取手店（12/13 22時まで）。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される。締切は店ごとに違い、早い店は12/13 21時。応募方法・条件は各店の告知で確認してください",
    "note": "どの店も1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/yd6es",
    "verified": true,
    "branches": [
      {
        "name": "坂東店（ブックエース・茨城）",
        "end": "2026-12-13T21:00:00+09:00",
        "how": "LivePocket（Vポイントカードも必要・当選発表12/16・購入12/18〜12/20）",
        "url": "https://livepocket.jp/e/yd6es"
      },
      {
        "name": "新取手店（茨城）",
        "end": "2026-12-13T22:00:00+09:00",
        "how": "LivePocket（ほかの3商品とあわせて1つだけ選ぶ・当選発表12/16夜・購入12/18〜12/20）",
        "url": "https://livepocket.jp/e/uy4h8"
      }
    ]
  },
  {
    "id": "trecaace-shintoride-20261207-storm-emeralda",
    "store": "トレカエース 新取手店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-16",
    "result_how": "メールで当落を連絡（12/16夜の予定）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "茨城・取手の店。LivePocketで応募する1BOX（税込6,000円）の抽選で、ハドウシーカー・ストームエメラルダ・メガシンフォニア・ムニキスゼロの中から1つだけ選んで応募する。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される",
    "note": "1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/uy4h8",
    "verified": true,
    "same_page": true
  },
  {
    "id": "trecaace-shintoride-20261207-mega-symphonia",
    "store": "トレカエース 新取手店",
    "products": [
      "メガシンフォニア"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-16",
    "result_how": "メールで当落を連絡（12/16夜の予定）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "茨城・取手の店。LivePocketで応募する1BOX（税込5,400円）の抽選で、ハドウシーカー・ストームエメラルダ・メガシンフォニア・ムニキスゼロの中から1つだけ選んで応募する。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される",
    "note": "1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/uy4h8",
    "verified": true,
    "same_page": true
  },
  {
    "id": "trecaace-shintoride-20261207-munikis-zero",
    "store": "トレカエース 新取手店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-07T10:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "result": "2026-12-16",
    "result_how": "メールで当落を連絡（12/16夜の予定）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "茨城・取手の店。LivePocketで応募する1BOX（税込5,400円）の抽選で、ハドウシーカー・ストームエメラルダ・メガシンフォニア・ムニキスゼロの中から1つだけ選んで応募する。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される",
    "note": "1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/uy4h8",
    "verified": true,
    "same_page": true
  },
  {
    "id": "tsutaya-kagohara-20260916",
    "store": "TSUTAYA 籠原店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-11T09:00:00+09:00",
    "end": "2026-12-13T21:00:00+09:00",
    "result": "2026-12-14",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20T21:00:00+09:00",
    "requirement": "埼玉の店（熊谷市）。店頭で配るシリアルコードを使ってLivePocketで応募する1BOX（税込7,200円）の抽選。購入のときに顔写真付きの本人確認書類が必要で、受け取りは店頭のみ。BOXはシュリンクを外して渡される（パックだけで渡すこともある）",
    "note": "1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/k26v4",
    "verified": true
  },
  {
    "id": "tsutaya-utsunomiyaipv-20251219",
    "store": "TSUTAYA Trading Card 宇都宮インターパークビレッジ",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-11T08:00:00+09:00",
    "end": "2026-12-14T19:30:00+09:00",
    "result": "2026-12-15",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "栃木の店。カウンターで受け取るシリアルコードを使ってLivePocketで応募する1個（税込891円）の抽選。Vポイントカードと顔写真付きの本人確認書類が必要で、受け取りは店頭のみ",
    "note": "1人1個まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/dmed6",
    "verified": true
  },
  {
    "id": "tsutaya-tatsumidai-20260916",
    "store": "TSUTAYA 辰巳台店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-12T09:00:00+09:00",
    "end": "2026-12-13T22:00:00+09:00",
    "requirement": "千葉の店（市原市）。入荷分の週末の抽選。応募方法と条件はお店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": "https://x.com/TSUTAYA74558903/status/2131009263728521430",
    "verified": false
  },
  {
    "id": "tsutaya-terafukuoka-20260916",
    "store": "フタバ図書TSUTAYA TERAイオンモール福岡店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-12T15:00:00+09:00",
    "end": "2026-12-15T21:00:00+09:00",
    "result": "2026-12-16",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "福岡の店（イオンモール福岡内）。店頭のQRコードからLivePocketで応募する再入荷分の抽選。受付は12/15の閉店まで、当選発表は12/16の営業時間中",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/ftb_fukuoka_tcg/status/2131574851840475378",
    "verified": true
  },
  {
    "id": "cardlabo-sendai-20261212-30th-box",
    "store": "カードラボ 仙台店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-13T23:59:00+09:00",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-25",
    "requirement": "宮城の仙台店の再販分の抽選。お店のXアカウントをフォローして告知の投稿をリポストすると応募できる。注意事項はお店の告知の画像で確認してください",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/sendai_labo/status/2131675081885769809",
    "verified": true
  },
  {
    "id": "gameplaza-genki-20261212",
    "store": "ゲームプラザ元気",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-12T13:00:00+09:00",
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16",
    "result_how": "当選者だけにメールで連絡（12/16以降）",
    "requirement": "滋賀県大津市のお店の抽選で、応募フォームから申し込む。1BOX（税込6,000円）・1人（1家族）1回・1BOXまで。お店での受け取りのみで、代理の購入はできない。受け取りには顔写真つきの身分証が必要で、当選メールはスクリーンショット不可。BOX はシュリンクを外して渡される",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://forms.gle/BFuV4yjVkQehGAuQ8",
    "verified": true,
    "buy_start": "2026-12-17",
    "buy_end": "2026-12-21",
    "note": "フォームに入れる名前・住所は身分証と同じに。gmail.com からのメールを受け取れるようにしておく"
  },
  {
    "id": "kiddyland-fujimi-20261212-ninja-spinner",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/3sunn",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-storm-emeralda",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/yhm-b",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-hadou-seeker",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/r6zl_",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-special-deck-mega",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/rrp0t",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-build-miraidon",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターデッキ＆ビルドセット 未来のミライドンex"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/zetgk",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-build-koraidon",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターデッキ＆ビルドセット 古代のコライドンex"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/ttlu3",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261212-starter-set-ex-eevee",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "スターターセットex イーブイ"
    ],
    "method": "web",
    "start": "2026-12-12T10:00:00+09:00",
    "end": "2026-12-14T23:59:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "LivePocket（無料の会員登録、本名・正しい生年月日で）で商品ごとに1人1回応募。当選すると拡張パックは各30パック（1BOX）まで、デッキ・セット商品は各1点まで購入できる。受け取りは12/19〜12/21に店頭レジで、本人確認書類（免許証・マイナンバーカード・在留カード）と当選のQRコードが必要。代理・同伴者の購入は不可。拡張パックのBOXはシュリンクを外して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "note": "応募ページは商品ごとに分かれています（店の案内から商品を選んで応募）",
    "url": "https://livepocket.jp/e/omb3c",
    "verified": true
  },
  {
    "id": "fewmany-shinjuku-20261213-30th-cardset",
    "store": "FEWMANY 新宿マルイアネックス店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-13T11:00:00+09:00",
    "end": "2026-12-13T20:00:00+09:00",
    "result": "2026-12-15",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-20",
    "requirement": "東京・新宿の店。LivePocketで応募するカードセットの抽選で、対象はフシギダネ・ヒトカゲ・ゼニガメ／チコリータ・ヒノアラシ・ワニノコ／キモリ・アチャモ・ミズゴロウの3種（商品ごとに1人1点）。受け取りは12/20に店頭のみで、支払いも店頭。本人確認はマイナンバーカードだけ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/kzwga",
    "verified": true
  },
  {
    "id": "maxgame-hamamatsucho-20261208",
    "store": "マックスゲーム 浜松町店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-21T20:00:00+09:00",
    "requirement": "東京・浜松町の店。12月下旬〜2027年1月中旬に入荷予定の分の予約販売の抽選。応募方法と注意事項はお店の告知で確認してください",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": "https://x.com/maxgame8888/status/2130255991832969663",
    "verified": false
  },
  {
    "id": "redzone-ikebukuro-20261213",
    "store": "レッドゾーン 池袋店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-12-13T14:37:00+09:00",
    "end": "2026-12-23T17:00:00+09:00",
    "result": "2026-12-25",
    "result_how": "当選者のみX（Twitter）のDMで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2027-01-31",
    "requirement": "東京・池袋の店。お店のXアカウントをフォローして、告知の投稿をリポストして応募する未開封BOXの定価抽選販売。当選者にだけDMで連絡が来る",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/Redzone_Ike/status/2131964841263018183",
    "verified": true
  },
  {
    "id": "tsutaya-matsudo-20261213",
    "store": "TSUTAYA 松戸店",
    "products": [
      "ホワイトフレア"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "requirement": "千葉・松戸のお店の抽選販売。応募はお店の X の案内の投稿から。応募期間は12月20日(日)まで",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": "https://x.com/TSUTAYA_CMTD/status/2132083512916443554",
    "verified": false
  },
  {
    "id": "cardlabo-takasaki-20261213",
    "store": "カードラボ 高崎店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-18T23:59:00+09:00",
    "result": "2026-12-19",
    "result_how": "当選者にDMで連絡（12月19日〜24日）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "群馬・高崎のお店の抽選販売。応募はお店のXの告知の投稿から。応募期間は12月18日(金)まで",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/takasaki_labo/status/2132066737860608229",
    "verified": false
  },
  {
    "id": "aeon-20261215-30th-box",
    "store": "イオンスタイルオンライン",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-15T11:00:00+09:00",
    "end": "2026-12-16T23:59:00+09:00",
    "result": "2026-12-23T12:00:00+09:00",
    "buy_start": "2026-12-23T12:00:00+09:00",
    "buy_end": "2026-12-24T23:59:00+09:00",
    "requirement": "イオンスタイルオンライン会員限定で、支払いは本人名義のイオンカードのみ。2027年1月15日以降に順次出荷予定",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://aeonretail.com/Page/k-lottery_cardgame.aspx",
    "same_page": true,
    "verified": false
  },
  {
    "id": "aeon-20261215-special-deck-mega",
    "store": "イオンスタイルオンライン",
    "products": [
      "スペシャルデッキセットMEGA"
    ],
    "method": "web",
    "start": "2026-12-15T11:00:00+09:00",
    "end": "2026-12-16T23:59:00+09:00",
    "result": "2026-12-23T12:00:00+09:00",
    "buy_start": "2026-12-23T12:00:00+09:00",
    "buy_end": "2026-12-24T23:59:00+09:00",
    "requirement": "イオンスタイルオンライン会員限定で、支払いは本人名義のイオンカードのみ。再販分で、2027年1月15日以降に順次出荷予定",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://aeonretail.com/Page/k-lottery_cardgame.aspx",
    "same_page": true,
    "verified": false
  },
  {
    "id": "tsutaya-hiratsuka-20261214-30th-box",
    "store": "TSUTAYA Trading Card 平塚",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "x",
    "start": null,
    "end": "2027-01-04T23:59:00+09:00",
    "requirement": "神奈川・平塚のお店の抽選販売。応募はお店の公式X（@TTChiratsuka）の告知投稿から",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/TTChiratsuka/status/2132273788528328707",
    "verified": true
  },
  {
    "id": "tsutaya-hiratsuka-20261214-30th-premium-deck",
    "store": "TSUTAYA Trading Card 平塚",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": null,
    "end": "2027-01-04T23:59:00+09:00",
    "requirement": "神奈川・平塚のお店の抽選販売。応募はお店の公式X（@TTChiratsuka）の告知投稿から",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/TTChiratsuka/status/2132273788528328707",
    "verified": true
  }
];
