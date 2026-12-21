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
window.SITE_UPDATED = "2026-12-21T10:55:00+09:00";
window.LOTTERIES = [
  {
    "id": "ganryu-akihabara-20261219-mega-symphonia",
    "store": "Ganryu秋葉原店",
    "products": [
      "メガシンフォニア"
    ],
    "method": "store",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-22T20:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選者のみ応募時のメールアドレスに連絡（12月23日12時以降に抽選）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "秋葉原店の店頭に掲示される二次元コードから応募。お1人様1回・対象6アイテムの中から1アイテムのみ。メールで当選連絡（当選者のみ）。くわしい条件はお店で確認",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": null,
    "verified": false
  },
  {
    "id": "ganryu-akihabara-20261219-mega-brave",
    "store": "Ganryu秋葉原店",
    "products": [
      "メガブレイブ"
    ],
    "method": "store",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-22T20:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選者のみ応募時のメールアドレスに連絡（12月23日12時以降に抽選）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "秋葉原店の店頭に掲示される二次元コードから応募。お1人様1回・対象6アイテムの中から1アイテムのみ。メールで当選連絡（当選者のみ）。くわしい条件はお店で確認",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": null,
    "verified": false
  },
  {
    "id": "ganryu-akihabara-20261219-mega-dream-ex",
    "store": "Ganryu秋葉原店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "store",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-22T20:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選者のみ応募時のメールアドレスに連絡（12月23日12時以降に抽選）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "秋葉原店の店頭に掲示される二次元コードから応募。お1人様1回・対象6アイテムの中から1アイテムのみ。メールで当選連絡（当選者のみ）。くわしい条件はお店で確認",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": null,
    "verified": false
  },
  {
    "id": "ganryu-akihabara-20261219-30th",
    "store": "Ganryu秋葉原店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-22T20:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選者のみ応募時のメールアドレスに連絡（12月23日12時以降に抽選）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "秋葉原店の店頭に掲示される二次元コードから応募。お1人様1回・対象6アイテムの中から1アイテムのみ。メールで当選連絡（当選者のみ）。くわしい条件はお店で確認",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": null,
    "verified": false
  },
  {
    "id": "mintgames-shinsaibashi-20261218-30th-box",
    "store": "MINT GAMES 心斎橋アメリカ村店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T19:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "メールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "Googleフォームから応募。店舗のXアカウント（@mint_g_shinsaib）のフォローが必要。MINTメンバーズ会員番号は任意（アプリ会員でなくても応募可）。複数回・重複応募は対象外。",
    "note": "1BOXまで・重複応募は対象外",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSdhM3Ro0kBa9Pf_Me_UzXmx0wSKn8CD4OdEtt6mEWfZSKRd9w/viewform",
    "verified": true
  },
  {
    "id": "fullcomp-20261218-30th-box",
    "store": "フルコンプ 一部店舗（八王子・立川南口・町田・吉祥寺・新宿南口・仙台駅前・福岡天神・札幌駅前）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-18T13:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "LivePocketの当選通知メール（12/22〜12/23予定）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-28",
    "requirement": "LivePocketアカウントとポケモンカードゲーム プレイヤーズクラブのプレイヤーIDが必要。1BOX 7,200円（税込）・1人1BOXまで、1店舗に1回だけ応募可。購入時はマイナンバーカードで本人確認、当選した店舗で本人のみ購入。店舗によってはシュリンクや外箱を外して渡す場合あり。",
    "note": "1店舗に1回・1人1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://livepocket.jp/e/leuru",
    "verified": true
  },
  {
    "id": "otakarasouko-20261217-30th-box",
    "store": "お宝創庫グループ（おじゃま館・メディオ！・プレイズ含む一部店舗）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "app",
    "start": "2026-12-17T12:00:00+09:00",
    "end": "2026-12-20T23:45:00+09:00",
    "result": "2026-12-23",
    "result_how": "お宝創庫グループアプリ内で確認（メール通知なし）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "SMS認証済みのお宝創庫グループアプリ会員で、2025/12/16〜2026/12/16に店頭で会員証を出して買い物か買取の履歴がある人が対象（オンラインストアは対象外）。1BOX 7,200円（税込）・1人1応募。当選者は応募時に選んだ店舗で、顔写真付き本人確認書類を持って本人が購入（郵送・代理不可）",
    "note": "1人1応募まで",
    "conditions": [
      "会員登録",
      "アプリ",
      "購入実績",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "receive": "C",
    "url": "https://www.otakarasouko.com/information/114300327/",
    "verified": true
  },
  {
    "id": "eightman-20261216-30th-box",
    "store": "カードショップ エイトマン通販部",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-26T23:59:00+09:00",
    "result": "2026-12-27T13:59:00+09:00",
    "result_how": "メールで連絡",
    "buy_text": "当選後の案内に従う（郵送）",
    "requirement": "通販部BASEで2026年11月15日以降に1注文2,999円以上を購入・決済済みの人が対象。注文IDを入力して応募。1BOX 7,200円（税込）、送料900円、1人1回。",
    "note": "1人1回・1BOXまで",
    "conditions": [
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSfBc_04bWO_VdA5BiHnrg0lzModOmA8GNrLjg40yHcbuAUF2w/viewform",
    "verified": true
  },
  {
    "id": "tsutaya-totsuka-20261216-30th-box",
    "store": "TSUTAYA 戸塚店（X抽選）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "DMで連絡（予定）",
    "requirement": "神奈川の店。来店したことがある人が対象で、店の公式Xをフォローして告知の投稿をリポストして応募（定価で2名）。シュリンクは剥がして販売。受け取りは12月27日まで。",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://x.com/TSUTAYA_Card_tk/status/2133072400002822295",
    "verified": true,
    "buy_text": "12/27まで"
  },
  {
    "id": "ganryu-honatsugi-20261216-30th-box",
    "store": "Ganryu本厚木店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-12-16T00:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "当選者にDMで連絡",
    "buy_start": "2026-12-26T00:00:00+09:00",
    "buy_end": "2026-12-27T23:59:00+09:00",
    "requirement": "お店のXをフォローして告知投稿をリポスト（神奈川・本厚木店）。1BOXが対象。当選確認はマイナンバーカードのみ対応。",
    "note": "販売期間を過ぎた商品はキャンセル扱い",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/Ganryu_6805/status/2133049477384568864",
    "verified": false
  },
  {
    "id": "bookoff-kawasaki-moazu-20261216-30th-box",
    "store": "ブックオフ川崎モアーズ店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-12-16T00:00:00+09:00",
    "end": "2026-12-27T23:59:00+09:00",
    "result": "2026-12-31",
    "result_how": "当選者にだけXのDMで連絡",
    "buy_start": "2027-01-01T00:00:00+09:00",
    "buy_end": "2027-01-11T22:00:00+09:00",
    "requirement": "店のXをフォローして、この告知の投稿をリポスト。拡張パック1BOX。購入は店頭のトレカレジで当選DMとXのIDを見せる（画面写真・代理受け取りは不可）。",
    "note": "1人1アカウント。開封・テープカットされる場合あり",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/bomoazutoreka/status/2133039892011892888",
    "verified": true
  },
  {
    "id": "bookoff-kawasaki-moazu-20261216-30th-premium-deck",
    "store": "ブックオフ川崎モアーズ店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": "2026-12-16T00:00:00+09:00",
    "end": "2026-12-27T23:59:00+09:00",
    "result": "2026-12-31",
    "result_how": "当選者にだけXのDMで連絡",
    "buy_start": "2027-01-01T00:00:00+09:00",
    "buy_end": "2027-01-11T22:00:00+09:00",
    "requirement": "店のXをフォローして、この告知の投稿をリポスト。1BOX。購入は店頭のトレカレジで当選DMとXのIDを見せる（画面写真・代理受け取りは不可）。",
    "note": "1人1アカウント。開封・テープカットされる場合あり",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/bomoazutoreka/status/2133040209738838475",
    "verified": true
  },
  {
    "id": "bookoff-kawasaki-moazu-20261216-30th-cardset",
    "store": "ブックオフ川崎モアーズ店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "x",
    "start": "2026-12-16T00:00:00+09:00",
    "end": "2026-12-27T23:59:00+09:00",
    "result": "2026-12-31",
    "result_how": "当選者にだけXのDMで連絡",
    "buy_start": "2027-01-01T00:00:00+09:00",
    "buy_end": "2027-01-11T22:00:00+09:00",
    "requirement": "9種セット（各1BOX・計9BOX）での販売で、一部だけの購入は不可。店のXをフォローして、この告知の投稿をリポスト。購入は店頭のトレカレジで当選DMとXのIDを見せる。",
    "note": "1人1アカウント。開封・テープカットされる場合あり",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/bomoazutoreka/status/2133040642360271048",
    "verified": true
  },
  {
    "id": "cardbox-fukuyama-20261214-30th-premium-deck",
    "store": "カードボックス 福山店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-18T22:00:00+09:00",
    "result": "2026-12-19T10:00:00+09:00",
    "result_how": "応募結果の確認ページで確認（別の連絡はなし）",
    "buy_start": "2026-12-19T13:00:00+09:00",
    "buy_end": "2026-12-22T22:00:00+09:00",
    "requirement": "広島の店の第2回の購入権の抽選で、1個（税込6,200円）・12名。12月13日までに会員登録した9歳以上の人が対象で、12月14日〜18日22時に会員カードを見せて1回1,000円以上買い、店のポケモンの進化クイズに答えると応募のQRコードがもらえます。購入のときは顔写真付きの本人確認書類と会員カードが必要。",
    "note": "1人1回。商品は店員が箱から選んで渡す。受け取りは店頭のみ",
    "conditions": [
      "会員登録",
      "購入実績",
      "本人確認",
      "その他"
    ],
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://cardbox.online/news/detail/?id=1911",
    "verified": true
  },
  {
    "id": "cardbox-fukuyama-20261214-30th-box",
    "store": "カードボックス 福山店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-18T22:00:00+09:00",
    "result": "2026-12-19T10:00:00+09:00",
    "result_how": "応募結果の確認ページで確認（別の連絡はなし）",
    "buy_start": "2026-12-19T13:00:00+09:00",
    "buy_end": "2026-12-22T22:00:00+09:00",
    "requirement": "広島の店の第2回の購入権の抽選で、1BOX（税込7,200円）・36名。12月13日までに会員登録した9歳以上の人が対象で、12月14日〜18日22時に会員カードを見せて1回1,000円以上買い、店のポケモンの進化クイズに答えると応募のQRコードがもらえます。購入のときは顔写真付きの本人確認書類と会員カードが必要。",
    "note": "1人1回。商品は店員が箱から選んで渡す。受け取りは店頭のみ",
    "conditions": [
      "会員登録",
      "購入実績",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://cardbox.online/news/detail/?id=1911",
    "verified": true
  },
  {
    "id": "trecaocean-20261215",
    "store": "トレカオーシャン",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-15T15:45:00+09:00",
    "end": "2026-12-19T23:59:00+09:00",
    "result": "2026-12-20",
    "result_how": "LivePocketのメールで連絡",
    "buy_start": "2026-12-23",
    "buy_end": "2026-12-27",
    "requirement": "千葉・行徳の店。LivePocketで受け付ける定価BOX（30パック・税込6,000円）の抽選で、1人1回。応募には店が案内するシリアルコードが必要で、店の X（@TorecaOcean）のフォローと抽選の投稿のリポストも条件。購入のときはマイナンバーカードの表面で本人確認があり、シュリンクとテープは外して渡されます。",
    "note": "受け取りは店頭のみ（郵送なし）。支払いは現金か電子マネー",
    "conditions": [
      "会員登録",
      "本人確認",
      "SNS",
      "その他"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/b7mmi",
    "verified": true
  },
  {
    "id": "tsutaya-beppukamihamagahama-20261214-mega-dream-ex",
    "store": "TSUTAYA 別府上人ヶ浜店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "web",
    "start": "2026-12-14T16:00:00+09:00",
    "end": "2026-12-20T22:59:00+09:00",
    "result": "2026-12-23",
    "buy_start": "2027-01-01",
    "buy_end": "2027-01-03",
    "requirement": "大分の店。LivePocketで受け付ける新春の初売りの抽選で、1人1BOX。シュリンクは切って渡されます。購入は1月1日〜3日に店頭で、顔写真付きの本人確認書類が必要。代理購入・譲渡はできません。",
    "note": "当選発表は12/23の夕方以降の予定。受け取りは店頭のみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/dy1f4",
    "verified": true
  },
  {
    "id": "tsutaya-beppukamihamagahama-20261214-30th-box",
    "store": "TSUTAYA 別府上人ヶ浜店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-14T16:00:00+09:00",
    "end": "2026-12-20T22:59:00+09:00",
    "result": "2026-12-23",
    "buy_start": "2027-01-01",
    "buy_end": "2027-01-03",
    "requirement": "大分の店。LivePocketで受け付ける新春の初売りの抽選で、1人1BOX。シュリンクは切って渡されます。購入は1月1日〜3日に店頭で、顔写真付きの本人確認書類が必要。代理購入・譲渡はできません。",
    "note": "当選発表は12/23の夕方以降の予定。受け取りは店頭のみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/w23e6",
    "verified": true
  },
  {
    "id": "tsutaya-kashima-20260916",
    "store": "TSUTAYA 積文館書店鹿島店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-13T09:02:00+09:00",
    "end": "2026-12-19T21:45:00+09:00",
    "result": "2026-12-20",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27T21:45:00+09:00",
    "requirement": "佐賀の店。LivePocketで受け付ける抽選で、1BOX（20パック・税込7,200円）・1人1回。シュリンクは購入のときに目の前で外して渡されます。顔写真付きの公的な本人確認書類が必要で、代理購入はできません。",
    "note": "受け取りは店頭のみ（郵送なし）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/45ds0",
    "verified": true
  },
  {
    "id": "tsutaya-irumabushi-20260916",
    "store": "TSUTAYA 入間仏子店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-10T09:00:00+09:00",
    "end": "2026-12-18T21:45:00+09:00",
    "result": "2026-12-21",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "埼玉の店。LivePocketで受け付ける再販分の抽選で、1BOX（20パック・税込7,200円）。当選した本人だけが店頭で購入でき、顔写真付きの公的な本人確認書類が必要。代理購入・譲渡はできません。",
    "note": "受け取りは店頭のみ（郵送なし）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://livepocket.jp/e/xo5nm",
    "verified": true
  },
  {
    "id": "carderia-ikebukuro-20261215",
    "store": "カーデリア池袋店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-22T23:59:00+09:00",
    "requirement": "店舗の X 投稿から応募する抽選販売。応募は12月22日(火)まで。",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/carderia_ikb/status/2132750004419018811",
    "verified": false
  },
  {
    "id": "bookoff-takamatsushinyashima-20261215-30th-premium-deck",
    "store": "ブックオフ 高松新屋島店",
    "products": [
      "30th CELEBRATION プレミアムデッキセット エーフィ・ブラッキー"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "X のDMで連絡（12月21日〜22日）",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-27",
    "requirement": "店の X の抽選投稿から応募します。12月20日(日)まで受付。当選者にはDMで連絡があり、12月24日〜27日に購入できます。",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/BOshinyashima/status/2132707892419817492",
    "verified": true
  },
  {
    "id": "hobbystation-20261218-hadou-seeker",
    "store": "ホビーステーション",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-18T12:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-25",
    "buy_start": "2026-12-28",
    "buy_end": "2027-01-07",
    "requirement": "LivePocketでの抽選で、対象店舗の中から1店舗だけ応募できます（複数店舗に応募すると無効）。拡張パック1BOX 6,000円（税込）で、当選者は2BOXまで購入できます。本人確認はマイナンバーカードのみで、シュリンクを外しての販売です。LivePocketの会員登録が必要で、購入は応募した店舗の店頭のみです。",
    "note": "当選者は2BOXまで・1人1店舗のみ応募可",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/xelyi",
    "verified": true
  },
  {
    "id": "hobbystation-20261215",
    "store": "ホビーステーション",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-17T23:59:00+09:00",
    "result": "2026-12-24",
    "buy_start": "2026-12-28",
    "buy_end": "2027-01-07",
    "requirement": "LivePocketでの抽選で、対象店舗の中から1店舗だけ応募できます（複数店舗に応募すると無効）。1BOX 7,200円（税込）で、当選者は2BOXまで購入できます。本人確認はマイナンバーカードのみで、BOXはシュリンクを外して渡されます。LivePocketの会員登録が必要で、受け取りは応募した店舗の店頭のみ（郵送なし）です。",
    "note": "当選者は2BOXまで・1人1店舗のみ応募可",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/4b2ri",
    "verified": true
  },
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
    "end": "2026-12-21T22:00:00+09:00",
    "requirement": "ふるいち・古本市場の店ごとのLivePocketの抽選（再販分）で、どれも1BOX（税込7,200円）・1人1回。12/20の締切は、茨城のイオンモールつくば店（20:59）、愛知のイオンモール東浦店・豊川店・福岡のイオンモール福津店・奈良のイオンモール大和郡山店（21時）、茨城のイオンモール土浦店・富山のイオンモール高岡店（21:01）、岡山の花の街店・高島店・埼玉の蓮田店・与野本町店・志木店・上尾店・大阪の生野店・香里園店・西淀川店・広島の福山曙店（22時）、兵庫の三田店（22:01）、京都のイオンモール高の原店・大阪の東住吉店（23:59）。いちばん遅いのは岡山の倉敷中島店（12/21 22時）。購入のときは当選の二次元バーコードと顔写真付きの本人確認書類の現物が必要で、代理購入はできません。受け取りは店頭のみで、BOXはシュリンクを外して渡されます（イオンモール東浦店・高岡店などはパックだけで渡す。上尾店・三田店・東住吉店・高岡店などはふるいちのアプリ会員だけ）。応募方法・条件は各店の告知で確認してください",
    "note": "どの店も1人1回・1BOXまで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/ox4rm",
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
      },
      {
        "name": "名古屋大須店（愛知）",
        "end": "2026-12-16T21:01:00+09:00",
        "how": "LivePocket（ふるいちポイントアプリの会員番号が必要・当選発表12/19〜12/20・購入12/23〜12/27）",
        "url": "https://livepocket.jp/e/cdszu"
      },
      {
        "name": "鶴見店（大阪）",
        "end": "2026-12-16T22:00:00+09:00",
        "how": "LivePocket（当選発表12/18〜12/19・購入12/21〜12/27）",
        "url": "https://livepocket.jp/e/pswt5"
      },
      {
        "name": "富田林店（大阪）",
        "end": "2026-12-16T22:00:00+09:00",
        "how": "LivePocket（当選発表12/17・購入12/20〜12/21）",
        "url": "https://livepocket.jp/e/a4zk1"
      },
      {
        "name": "魚住店（兵庫）",
        "end": "2026-12-16T22:00:00+09:00",
        "how": "LivePocket（アプリ会員だけ・当選発表12/19以降・購入12/26〜12/29）",
        "url": "https://livepocket.jp/e/gr7xk"
      },
      {
        "name": "松戸店（千葉）",
        "end": "2026-12-16T23:59:00+09:00",
        "how": "LivePocket（当選発表12/17〜12/22・購入12/23〜12/25）",
        "url": "https://livepocket.jp/e/z5k4d"
      },
      {
        "name": "イオンモール大和店（神奈川）",
        "end": "2026-12-17T21:00:00+09:00",
        "how": "LivePocket（当選発表12/18・購入12/21〜12/22）",
        "url": "https://livepocket.jp/e/cktkt"
      },
      {
        "name": "トップブックス上田大屋店（長野）",
        "end": "2026-12-17T21:00:00+09:00",
        "how": "LivePocket（当選発表12/18〜12/20・購入12/23〜12/26）",
        "url": "https://livepocket.jp/e/2io8v"
      },
      {
        "name": "門真店（大阪）",
        "end": "2026-12-17T21:59:00+09:00",
        "how": "LivePocket（当選発表12/18〜12/20・購入12/21〜12/23）",
        "url": "https://livepocket.jp/e/osv7k"
      },
      {
        "name": "トップブックス長岡古正寺店（新潟）",
        "end": "2026-12-17T22:00:00+09:00",
        "how": "LivePocket（当選発表12/19〜12/20・購入12/22〜12/24）",
        "url": "https://livepocket.jp/e/ekj6j"
      },
      {
        "name": "東大阪店（大阪）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket（当選発表12/20・購入12/23〜12/27）",
        "url": "https://livepocket.jp/e/ox4rm"
      },
      {
        "name": "川口伊刈店（埼玉）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket（当選発表12/20・購入12/23〜12/24）",
        "url": "https://livepocket.jp/e/hjpoo"
      },
      {
        "name": "トップブックスイオンタウン仙台泉大沢店（宮城）",
        "end": "2026-12-17T21:59:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/18〜12/20・購入12/21）",
        "url": "https://livepocket.jp/e/3duco"
      },
      {
        "name": "豊浜店（岡山）",
        "end": "2026-12-18T21:59:00+09:00",
        "how": "LivePocket（ふるいちアプリの会員だけ・パックで渡す・当選発表12/19〜12/21・購入12/22〜12/29）",
        "url": "https://livepocket.jp/e/zrx2w"
      },
      {
        "name": "中仙道店（岡山）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/20〜12/21・購入12/25〜12/27）",
        "url": "https://livepocket.jp/e/yb7ia"
      },
      {
        "name": "南茨木店（大阪）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket（ポイントアプリが必要・シュリンクを外して渡す・当選発表12/20〜12/22・購入12/23〜12/25）",
        "url": "https://livepocket.jp/e/ad6fd"
      },
      {
        "name": "イオンモール東浦店（愛知）",
        "end": "2026-12-20T21:00:00+09:00",
        "how": "LivePocket（ふるいちポイントアプリの会員番号が必要・パックで渡す・当選発表12/21〜12/22・購入12/24〜12/27）",
        "url": "https://livepocket.jp/e/b51f_"
      },
      {
        "name": "花の街店（岡山）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21・購入12/25〜12/27）",
        "url": "https://livepocket.jp/e/joiqa"
      },
      {
        "name": "倉敷中島店（岡山）",
        "end": "2026-12-21T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/22・購入12/25〜12/27）",
        "url": "https://livepocket.jp/e/eyiy0"
      },
      {
        "name": "宝塚店（兵庫）",
        "end": "2026-12-18T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/65oyv"
      },
      {
        "name": "猪名寺店（兵庫）",
        "end": "2026-12-18T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/xeyuf"
      },
      {
        "name": "竹の塚店（東京）",
        "end": "2026-12-18T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/w2q98"
      },
      {
        "name": "トレカパーク三宮店（兵庫）",
        "end": "2026-12-19T20:01:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/t720i"
      },
      {
        "name": "パークプレイス大分店（大分）",
        "end": "2026-12-19T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/hm5g2"
      },
      {
        "name": "イオンモール広島府中店（広島）",
        "end": "2026-12-19T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/ccwyw"
      },
      {
        "name": "箕面店（大阪）",
        "end": "2026-12-19T21:59:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/v55lm"
      },
      {
        "name": "トップブックス高田西店（新潟）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/846x8"
      },
      {
        "name": "野口店（兵庫）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/0cyqt"
      },
      {
        "name": "庄内店（大阪）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/uelav"
      },
      {
        "name": "イオンモール福津店（福岡）",
        "end": "2026-12-20T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/uprnw"
      },
      {
        "name": "蓮田店（埼玉）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/38jof"
      },
      {
        "name": "西大島駅前店（東京）",
        "end": "2026-12-19T20:05:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/ob4te"
      },
      {
        "name": "イオンモール倉敷店（岡山）",
        "end": "2026-12-19T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/0s0ge"
      },
      {
        "name": "新小岩店（東京）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/b8-bc"
      },
      {
        "name": "イオンモール豊川店（愛知）",
        "end": "2026-12-20T21:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/vvce2"
      },
      {
        "name": "与野本町店（埼玉）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/6yzcy"
      },
      {
        "name": "志木店（埼玉）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/ilcg6"
      },
      {
        "name": "高島店（岡山）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/ecl4u"
      },
      {
        "name": "イオンモール高の原店（京都）",
        "end": "2026-12-20T23:59:00+09:00",
        "how": "LivePocket",
        "url": "https://livepocket.jp/e/e4_v7"
      },
      {
        "name": "イオンモールつくば店（茨城）",
        "end": "2026-12-20T20:59:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21〜12/22・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/92wo-"
      },
      {
        "name": "イオンモール大和郡山店（奈良）",
        "end": "2026-12-20T21:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21〜12/23・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/33q-r"
      },
      {
        "name": "イオンモール土浦店（茨城）",
        "end": "2026-12-20T21:01:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21〜12/22・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/gw6de"
      },
      {
        "name": "イオンモール高岡店（富山）",
        "end": "2026-12-20T21:01:00+09:00",
        "how": "LivePocket（ふるいちポイントアプリの会員だけ・パックで渡す・当選発表12/21〜12/23・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/ecmga"
      },
      {
        "name": "生野店（大阪）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21〜12/23・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/08g--"
      },
      {
        "name": "香里園店（大阪）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/23）",
        "url": "https://livepocket.jp/e/ioofz"
      },
      {
        "name": "西淀川店（大阪）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/21・購入12/24〜12/27）",
        "url": "https://livepocket.jp/e/2m6bv"
      },
      {
        "name": "上尾店（埼玉）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シリアルコードが必要・ふるいちアプリの会員だけ・シュリンクを外して渡す・当選発表12/21〜12/23・購入12/26〜12/30）",
        "url": "https://livepocket.jp/e/l_n-m"
      },
      {
        "name": "福山曙店（広島）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "LivePocket（シュリンクを外して渡す・当選発表12/22〜12/23・購入12/27〜12/28）",
        "url": "https://livepocket.jp/e/6vx16"
      },
      {
        "name": "三田店（兵庫）",
        "end": "2026-12-20T22:01:00+09:00",
        "how": "LivePocket（ふるいちのLINEアプリの会員だけ・箱を開けて中身だけ渡す・当選発表12/21〜12/23・購入12/26〜12/28）",
        "url": "https://livepocket.jp/e/evd36"
      },
      {
        "name": "東住吉店（大阪）",
        "end": "2026-12-20T23:59:00+09:00",
        "how": "LivePocket（ふるいちアプリの会員だけ・シュリンクを外して渡す・当選発表12/21〜12/23・購入12/26〜12/30）",
        "url": "https://livepocket.jp/e/uzucj"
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
    "id": "dorasuta-20261214-30th-box",
    "store": "ドラゴンスター（通販）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-14T22:00:00+09:00",
    "end": "2026-12-16T23:59:00+09:00",
    "result": "2026-12-17",
    "requirement": "ドラゴンスター通販の抽選応募ページから応募（再販分）。準備ができ次第順次発送",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false,
    "buy_start": "2026-12-17",
    "buy_end": "2026-12-23"
  },
  {
    "id": "dmmmyca-20261218-fukubukuro",
    "store": "DMMマイカ",
    "products": [
      "2027 新春 ポケモンカード福袋"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-24T23:59:00+09:00",
    "result": "2026-12-25",
    "result_how": "当選者にだけ登録のメールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27T23:59:00+09:00",
    "requirement": "DMMマイカの福袋の抽選販売（30名限定・税込13,000円）。中身は30th CELEBRATION BOX・ストームエメラルダBOX・逆鱗シールド3つ。DMMマイカの会員で、2026/1/1〜12/24にDMMマイカモールで税込5,000円以上買った人が対象。受け取りは郵送",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://myca.dmm.com/campaign/fukubukuro-pokemon2026",
    "verified": false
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
    "id": "fukufukutoreka-20261214",
    "store": "福福トレカ 通販店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "web",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "buy_end": "2026-12-24T23:59:00+09:00",
    "requirement": "通販店の会員ログインが必要で、購入履歴が1回以上ある人が対象（初めての人は最初の注文の発送後から参加可）。ほかの商品との同時購入は不可。送料は別。同じ住所・同じ名義の重複注文はキャンセル。当選後は12/24 23:59までに購入",
    "conditions": [
      "会員登録",
      "購入実績"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://pokemon.fukufukutoreka.com/lottery/35",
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
    "id": "dmmmyca-20261217-30th-box",
    "store": "DMMマイカ",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "requirement": "DMMマイカの抽選販売。応募期限が12/20まで延長。受け取りは郵送",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://myca.dmm.com/campaign/30thbox-dec03",
    "verified": false
  },
  {
    "id": "dmmmyca-20261217-151",
    "store": "DMMマイカ",
    "products": [
      "ポケモンカード151"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "requirement": "DMMマイカの抽選販売。応募期限が12/20まで延長。受け取りは郵送",
    "conditions": null,
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://myca.dmm.com/campaign/pokeca151box-1yen",
    "verified": false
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
    "id": "gangi-20261217",
    "store": "ガンギ HOBBY SHOP（通販）",
    "products": [
      "黒炎の支配者"
    ],
    "method": "web",
    "start": "2026-12-17T00:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "result_how": "当選者だけにメールで連絡",
    "requirement": "ガンギ HOBBY SHOPの会員限定。公式X（@MS_GANGI）のフォローと対象ポストのリポストをして、ページ内のエントリーフォームから応募。1人1BOXまで（5,400円＋送料）",
    "note": "当選メールの専用ページから期日内に注文しないとキャンセル",
    "conditions": [
      "会員登録",
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://www.gangi.co.jp/blog/drawsale-732",
    "verified": true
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
    "id": "sanyodo-nagahama-20261214-hadou-seeker",
    "store": "三洋堂トレカ館 長浜店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "x",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-16T23:59:00+09:00",
    "result": "2026-12-17",
    "result_how": "X のDMで連絡（12/17頃）",
    "buy_start": "2026-12-18",
    "buy_end": "2026-12-20",
    "requirement": "長浜店（滋賀）の公式Xをフォローし、抽選告知の投稿をリポスト。DMを受け取れる設定が必要。当選枠12名、1BOX定価6,000円。来店時に本人確認書類とDM画面を提示",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://x.com/sanyodoTCG_naga/status/2132372783804088374",
    "verified": true
  },
  {
    "id": "sanyodo-ssek-20261215",
    "store": "三洋堂トレカ館 新関店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "X のDMで連絡（12/21頃）",
    "buy_start": "2026-12-21",
    "buy_end": "2026-12-27",
    "requirement": "新関店（岐阜）の公式Xの抽選告知から応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://x.com/sanyodoTCG_ssek/status/2132641803895820609",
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
    "id": "gameplaza-genki-20261219",
    "store": "ゲームプラザ元気",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T12:00:00+09:00",
    "end": "2026-12-22T23:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選者だけにメールで連絡（12/23以降）",
    "requirement": "滋賀県大津市のお店の抽選で、応募フォームから申し込む。1BOX（20パック・税込7,200円）・1人（1家族）1回・1BOXまで。お店での受け取りのみ。受け取りには顔写真つきの身分証が必要で、BOX はシュリンクを外して渡される",
    "conditions": [
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSc2RQot1oBKDr97z_2wDn8PpUTzNpyCom6-3jDbaatqc9OAIw/viewform",
    "verified": true,
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-28",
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
      "30th CELEBRATION BOX"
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
  },
  {
    "id": "hokkokushorin-tatsunokuchi-20261214-munikis-zero",
    "store": "北国書林 辰口店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-17T00:00:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（お店からの連絡はなし）",
    "buy_end": "2026-12-21",
    "requirement": "石川の店。ムニキスゼロ・ニンジャスピナー・ストームエメラルダのうち1BOXの購入権の抽選で、このお店で買える人だけが応募できる（1人1口）。来店時に顔写真付きの本人確認書類が必要で、代理購入はできない。取り置きは12/21の閉店まで",
    "note": "3商品あわせて1人1口",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=mvSQHBsfFw",
    "same_page": true,
    "verified": true
  },
  {
    "id": "hokkokushorin-tatsunokuchi-20261214-ninja-spinner",
    "store": "北国書林 辰口店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-17T00:00:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（お店からの連絡はなし）",
    "buy_end": "2026-12-21",
    "requirement": "石川の店。ムニキスゼロ・ニンジャスピナー・ストームエメラルダのうち1BOXの購入権の抽選で、このお店で買える人だけが応募できる（1人1口）。来店時に顔写真付きの本人確認書類が必要で、代理購入はできない。取り置きは12/21の閉店まで",
    "note": "3商品あわせて1人1口",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=mvSQHBsfFw",
    "same_page": true,
    "verified": true
  },
  {
    "id": "hokkokushorin-tatsunokuchi-20261214-storm-emeralda",
    "store": "北国書林 辰口店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-17T00:00:00+09:00",
    "result": "2026-12-18T18:00:00+09:00",
    "result_how": "応募結果の確認ページで自分で確認（お店からの連絡はなし）",
    "buy_end": "2026-12-21",
    "requirement": "石川の店。ムニキスゼロ・ニンジャスピナー・ストームエメラルダのうち1BOXの購入権の抽選で、このお店で買える人だけが応募できる（1人1口）。来店時に顔写真付きの本人確認書類が必要で、代理購入はできない。取り置きは12/21の閉店まで",
    "note": "3商品あわせて1人1口",
    "conditions": [
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=mvSQHBsfFw",
    "same_page": true,
    "verified": true
  },
  {
    "id": "keibunsha-corefukuyamanishi-20261212-30th-box",
    "store": "啓文社 コア福山西店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-12T16:52:00+09:00",
    "end": "2026-12-20T21:59:00+09:00",
    "result": "2026-12-21",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-27",
    "requirement": "広島・福山の店。LivePocketでの1BOX（税込7,200円）の抽選で、1人1BOX。受け取りは店頭のみで本人だけが来店でき、本人確認書類が必要。BOXはシュリンクか上のテープを切って渡される",
    "note": "1人1BOXまで・郵送なし",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/al4pv",
    "verified": true
  },
  {
    "id": "sanyodo-ikuwa-20261214",
    "store": "三洋堂 生桑店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-19T23:59:00+09:00",
    "result": "2026-12-20",
    "result_how": "X のDMで連絡",
    "buy_start": "2026-12-20",
    "buy_end": "2026-12-27",
    "requirement": "生桑店（三重）の公式Xの抽選告知から応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "C",
    "url": "https://x.com/sanyodoikuwa/status/2132309625974178031",
    "verified": true
  },
  {
    "id": "supportchance-nipponbashi-20261218",
    "store": "サポートチャンス 大阪日本橋本店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-25T20:00:00+09:00",
    "result": "2026-12-26T19:00:00+09:00",
    "result_how": "店舗の公式Xで発表",
    "requirement": "店舗の公式X（@supportchance_）をフォローし、告知投稿をリポスト、リプ欄に「サポチャン」とコメントして応募。定価販売の抽選",
    "note": "受け取りは店舗か郵送",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://x.com/supportchance_/status/2133884779800285316",
    "verified": true
  },
  {
    "id": "supportchance-otaroad-20261214",
    "store": "サポートチャンス オタロード店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-25T20:00:00+09:00",
    "result": "2026-12-26T19:00:00+09:00",
    "result_how": "店舗の公式Xで発表",
    "buy_start": null,
    "buy_end": null,
    "requirement": "公式X（@supportchance2）をフォローし、告知投稿をリポスト、コメント欄に「サポチャン」と書いて応募。定価での購入権の抽選。支払いは銀行振込、郵送対応も可",
    "note": "受け取りは店舗か郵送",
    "conditions": [
      "SNS"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://x.com/supportchance2/status/2132420033297150150",
    "verified": true
  },
  {
    "id": "cardlabo-namba-20261214-inferno-x",
    "store": "カードラボ 販売買取センターNAMBA店",
    "products": [
      "インフェルノX"
    ],
    "method": "x",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-18T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "DMで連絡（12/21〜12/24）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "店舗の X アカウントをフォローし、告知の投稿をリポストして応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/nanba2_labo/status/2132440254951088336",
    "verified": true
  },
  {
    "id": "cardlabo-namba-20261214-mega-dream-ex",
    "store": "カードラボ 販売買取センターNAMBA店",
    "products": [
      "MEGAドリームex"
    ],
    "method": "x",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-18T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "DMで連絡（12/21〜12/24）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "店舗の X アカウントをフォローし、告知の投稿をリポストして応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/nanba2_labo/status/2132438516701569177",
    "verified": true
  },
  {
    "id": "furuichi-zama-20261215",
    "store": "ふるいち座間店（神奈川）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-15T10:00:00+09:00",
    "end": "2026-12-15T21:01:00+09:00",
    "result": "2026-12-16",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-25",
    "requirement": "ふるいちイオンモール座間店がLivePocketで受け付ける1BOX（税込7,200円）の抽選で、1人1回。当選した本人だけが店頭で購入でき、当選の二次元バーコードと現住所入りの顔写真付き本人確認書類が必要。お店のポイントアプリへの登録も案内されています。",
    "conditions": [
      "会員登録",
      "本人確認",
      "アプリ"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/9xjhk",
    "verified": true
  },
  {
    "id": "furuichi-okayama-20261215",
    "store": "ふるいち イオンモール岡山店（岡山）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-15T10:00:00+09:00",
    "end": "2026-12-15T21:00:00+09:00",
    "result": "2026-12-16",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-21",
    "requirement": "ふるいちイオンモール岡山店がLivePocketで受け付ける抽選。箱なしの20パック（税込7,200円）で、1人1回、シュリンクは外して渡されます。当選した本人だけが店頭で購入でき、当選の二次元バーコードと現住所入りの顔写真付き本人確認書類の現物が必要。代理購入はできません。",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "pack"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/8vxjs",
    "verified": true
  },
  {
    "id": "furuichi-harayamadai-20261215-30th-box",
    "store": "古本市場 原山台店（大阪）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T22:00:00+09:00",
    "result": "2026-12-16",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "古本市場原山台店がLivePocketで受け付ける1BOX（税込7,200円）の抽選で、1人1回。シュリンクは外して渡されます。当選した本人だけが店頭で購入でき、当選の二次元バーコード・現住所入りの顔写真付き本人確認書類・ふるいちアプリの提示が必要です。",
    "conditions": [
      "会員登録",
      "本人確認",
      "アプリ"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/lnmv4",
    "same_page": true,
    "verified": true
  },
  {
    "id": "furuichi-harayamadai-20261215-cardset",
    "store": "古本市場 原山台店（大阪）",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T22:00:00+09:00",
    "result": "2026-12-16",
    "buy_start": "2026-12-19",
    "buy_end": "2026-12-20",
    "requirement": "古本市場原山台店がLivePocketで受け付ける9種セット（税込10,800円）の抽選で、1人1回。当選した本人だけが店頭で購入でき、当選の二次元バーコード・現住所入りの顔写真付き本人確認書類・ふるいちアプリの提示が必要です。",
    "conditions": [
      "会員登録",
      "本人確認",
      "アプリ"
    ],
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/lnmv4",
    "same_page": true,
    "verified": true
  },
  {
    "id": "tsutaya-fukuitakayanagi-20260916",
    "store": "TSUTAYA 福井高柳店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-16T16:00:00+09:00",
    "result_how": "当選はXで発表（申し込みのときの「あいことば」で確認。メールは届かない）",
    "requirement": "福井の店。店頭のQRコードからGoogleフォームで応募する抽選。1人1回まで、未就学児は応募できない。購入のときにV会員証と顔写真付きの本人確認書類が必要で、受け取りは店頭のみ（郵送なし）。シュリンクを外し、テープを切って渡される",
    "note": "1人1回まで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noperi"
    ],
    "receive": "C",
    "url": "https://x.com/TSUTAYA3512TCG/status/2131620134343319844",
    "verified": true
  },
  {
    "id": "tsutaya-chichibu-20260916",
    "store": "TSUTAYA 秩父店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-16T20:00:00+09:00",
    "result": "2026-12-18",
    "result_how": "LivePocketで発表（店頭の掲示はなし）",
    "buy_start": "2026-12-21T10:00:00+09:00",
    "buy_end": "2026-12-23T20:00:00+09:00",
    "requirement": "埼玉の店。スタッフに声をかけて、LivePocketで1BOXの購入権の抽選に応募する。本人確認書類と同じ名前で申し込み、購入のときに顔写真付きの公的な本人確認書類が必要。シュリンクと箱を開けて渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noperi"
    ],
    "receive": "B",
    "url": "https://x.com/TSUTAYA1410/status/2132293441577210293",
    "verified": true
  },
  {
    "id": "tsutaya-morimachi-20260916",
    "store": "TSUTAYA 森町店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-13T10:30:00+09:00",
    "end": "2026-12-20T12:00:00+09:00",
    "result": "2026-12-21T12:00:00+09:00",
    "buy_start": "2027-01-01T10:00:00+09:00",
    "buy_end": "2027-01-03",
    "buy_text": "1/1 10:00〜1/3 閉店まで",
    "requirement": "大分の店（大分市）。店頭に貼ってあるLivePocketのQRコードからだけ応募できる抽選（再販分）。1人1回まで、同じ人の複数の申し込みはすべて無効。発売日の店頭販売はなし。シュリンクを外して渡される",
    "note": "1人1回まで",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://x.com/t_morimachi_tc/status/2131931771680047115",
    "verified": true
  },
  {
    "id": "tsutaya-tosu-20260916",
    "store": "TSUTAYA 鳥栖店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-14T10:00:00+09:00",
    "end": "2026-12-20T22:00:00+09:00",
    "result": "2026-12-23T18:00:00+09:00",
    "buy_start": "2026-12-24T10:00:00+09:00",
    "buy_end": "2026-12-27T22:00:00+09:00",
    "requirement": "佐賀の店。店内のトレカコーナーに貼ってあるQRコードからLivePocketで応募する1BOX（税込7,200円）の抽選。当選発表は12/23 18時ごろまで。シュリンクをはがして渡される",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://x.com/7710tosu/status/2132303502261330325",
    "verified": true
  },
  {
    "id": "tsutaya-altifukuyama-20261218-30th-box",
    "store": "フタバ図書TSUTAYA アルティ福山店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T21:00:00+09:00",
    "result": "2026-12-22",
    "result_how": "メールで知らせる（12/22の営業中）",
    "buy_start": "2026-12-25T10:00:00+09:00",
    "buy_end": "2026-12-27T21:00:00+09:00",
    "requirement": "広島の店（福山市）。LivePocketで受け付ける1BOXの抽選（再販分）。LivePocketの会員登録が必要で、受付方法は店頭で確認する",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/ftb_alfk_card/status/2132279410673713437",
    "verified": true
  },
  {
    "id": "trecaace-stores-20261214-30th-box",
    "store": "トレカエース・ブックエース 各店（店ごとの抽選）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-14T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result_how": "メールで当落を連絡",
    "requirement": "トレカエースの店ごとのLivePocketの抽選（再販分）。受付中は茨城の水戸南店（12/18 21時まで）・下館店（12/19 22時まで）・新取手店（12/20 22時まで。ニンジャスピナーとどちらか1つを選んで応募）・日立鮎川店（12/20 23:59まで）。当選発表は下館店が12/22、ほかの店は12/23の予定。購入のときに本人確認（運転免許証かマイナンバーカード）が必要で、受け取りは店頭のみ。締切は店ごとに違い、早い店は12/18 21時。応募方法・条件は各店の告知で確認してください",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://livepocket.jp/e/87icg",
    "verified": true,
    "branches": [
      {
        "name": "イオンタウン水戸南店（ブックエースTSUTAYA・茨城）",
        "end": "2026-12-18T21:00:00+09:00",
        "how": "LivePocket（1人1BOX・税込7,200円・シュリンクを外しテープを切って渡す・購入12/26〜12/27）",
        "url": "https://livepocket.jp/e/87icg"
      },
      {
        "name": "新取手店（茨城）",
        "end": "2026-12-20T22:00:00+09:00",
        "how": "店頭のQRコードからLivePocket（12/20まで・結果は12/23夜からメール）",
        "url": "https://livepocket.jp/e/i8s5g"
      },
      {
        "name": "日立鮎川店（茨城）",
        "end": "2026-12-20T23:59:00+09:00",
        "how": "店頭のQRコードからLivePocket（12/20まで・結果は12/23にメール）",
        "url": "https://x.com/ayukawa027/status/2132282564341907688"
      },
      {
        "name": "下館店（茨城）",
        "end": "2026-12-19T22:00:00+09:00",
        "how": "LivePocket（1人1BOX・税込7,200円・シュリンクを外して渡す・当選発表12/22・購入12/24〜12/25）",
        "url": "https://livepocket.jp/e/ab7s4"
      }
    ]
  },
  {
    "id": "trecaace-shintoride-20261214-ninja-spinner",
    "store": "トレカエース 新取手店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当落をメールで連絡（12/23夜から）",
    "requirement": "茨城の店（取手市）。店頭のQRコードを読み込んでLivePocketで応募する抽選。購入のときに本人確認があり、使えるのはマイナンバーカードか運転免許証だけ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/BA_torideTA/status/2132279409096708113",
    "verified": true
  },
  {
    "id": "trecaace-ayukawa-20261214-start-deck-100",
    "store": "トレカエース 日立鮎川店",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "store",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-23",
    "result_how": "当落をメールで連絡",
    "requirement": "茨城の店（日立市）。店頭のQRコードを読み込んでLivePocketで応募する抽選。くわしい条件はLivePocketの注意事項で確認する",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "url": "https://x.com/ayukawa027/status/2132282564341907688",
    "verified": true
  },
  {
    "id": "teez-utazu-20261215-storm-emeralda",
    "store": "ティーズ イオンタウン宇多津（香川）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16T13:00:00+09:00",
    "result_how": "応募結果確認ページで確認（通知なし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "再販分の1BOX（6,000円）の購入権の抽選。4商品のうち1人1商品だけ応募できる。12/14までに会員登録した人だけが有効。当選したら本人確認証・会員カード・当選画面を持って来店。支払いは現金かPayPayのみ。お渡しのときにシュリンクは外される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "note": "1人1商品まで",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0d3NZqHKj8",
    "verified": true
  },
  {
    "id": "teez-utazu-20261215-hadou-seeker",
    "store": "ティーズ イオンタウン宇多津（香川）",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16T13:00:00+09:00",
    "result_how": "応募結果確認ページで確認（通知なし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "再販分の1BOX（6,000円）の購入権の抽選。4商品のうち1人1商品だけ応募できる。12/14までに会員登録した人だけが有効。当選したら本人確認証・会員カード・当選画面を持って来店。支払いは現金かPayPayのみ。お渡しのときにシュリンクは外される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "note": "1人1商品まで",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0d3NZqHKj8",
    "verified": true
  },
  {
    "id": "teez-utazu-20261215-munikis-zero",
    "store": "ティーズ イオンタウン宇多津（香川）",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16T13:00:00+09:00",
    "result_how": "応募結果確認ページで確認（通知なし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "再販分の1BOX（6,000円）の購入権の抽選。4商品のうち1人1商品だけ応募できる。12/14までに会員登録した人だけが有効。当選したら本人確認証・会員カード・当選画面を持って来店。支払いは現金かPayPayのみ。お渡しのときにシュリンクは外される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "note": "1人1商品まで",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0d3NZqHKj8",
    "verified": true
  },
  {
    "id": "teez-utazu-20261215-ninja-spinner",
    "store": "ティーズ イオンタウン宇多津（香川）",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": "2026-12-15T12:00:00+09:00",
    "end": "2026-12-15T23:59:00+09:00",
    "result": "2026-12-16T13:00:00+09:00",
    "result_how": "応募結果確認ページで確認（通知なし）",
    "buy_start": "2026-12-16",
    "buy_end": "2026-12-20",
    "requirement": "再販分の1BOX（6,000円）の購入権の抽選。4商品のうち1人1商品だけ応募できる。12/14までに会員登録した人だけが有効。当選したら本人確認証・会員カード・当選画面を持って来店。支払いは現金かPayPayのみ。お渡しのときにシュリンクは外される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "note": "1人1商品まで",
    "url": "https://shoplottery.e-starbox.com/lottery/entry?code=0d3NZqHKj8",
    "verified": true
  },
  {
    "id": "cardlabo-akiba-gamers-b1-20261216-30th-box",
    "store": "カードラボ AKIHABARAゲーマーズB1店（東京）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-12-16T16:46:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "result": "2026-12-24T18:00:00+09:00",
    "result_how": "X で画像発表",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-29",
    "requirement": "店舗に来店できる人だけが応募できる。BOX はレジで開封し、パックのみ渡し。購入ルールを守れる人のみ",
    "conditions": [],
    "forms": [
      "pack"
    ],
    "receive": "B",
    "url": "https://x.com/gm_b1xxx/status/2133102728109027512",
    "verified": true
  },
  {
    "id": "furuichi-higashiura-20261217-start-deck-100",
    "store": "ふるいち イオンモール東浦店（愛知）",
    "products": [
      "スタートデッキ100 バトルコレクション"
    ],
    "method": "web",
    "start": "2026-12-17T09:00:00+09:00",
    "end": "2026-12-20T21:00:00+09:00",
    "result": "2026-12-21",
    "result_how": "LivePocketのマイページで確認（12/21〜12/22）",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-27",
    "requirement": "愛知の店。LivePocketの抽選で、1人1回・1点（税込891円）。ふるいちポイントアプリの会員番号が必要で、ゲスト会員は応募できない。購入のときは当選の二次元バーコード・アプリの会員番号の画面・顔写真付きの本人確認書類が必要で、代理購入はできない",
    "conditions": [
      "会員登録",
      "アプリ",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/anyo3",
    "verified": true
  },
  {
    "id": "kiddyland-shonanhiratsuka-20261218-30th-cardset",
    "store": "キデイランド ららぽーと湘南平塚店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "web",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "当選者にLivePocketの登録メールアドレスへ連絡（12/21〜12/25 18時ごろまで）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-28",
    "requirement": "神奈川の店。カードセット9種（再販・各税込1,200円）の購入券のLivePocketの抽選で、1人1回。当選すると9種を各1点まで買える。LivePocketの無料会員登録（本名・正しい生年月日）が必要で、受け取りは12/26 10時〜12/28 21時に店頭で、顔写真付きの本人確認書類が必要。代理・名義の入れ替えは不可",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/l2cl3",
    "verified": true
  },
  {
    "id": "trecalounge-akiba-20261217-storm-emeralda",
    "store": "トレカラウンジ 秋葉原（グループ4店）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-17T10:00:00+09:00",
    "end": "2026-12-19T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "当選者に登録メールアドレスへ連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "東京・秋葉原のトレカラウンジ本店・別館買取センター・ホビーラウンジ・ポケタウン秋葉原の購入券のLivePocketの抽選。4店のうち1店だけ応募でき、1人1BOX（税込6,000円）。本人確認はマイナンバーカードだけで、氏名はカードの表記どおりに登録する。引き換えは12/25〜12/27の13時〜20時に当選した店で。代理購入・譲渡は不可",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://livepocket.jp/e/klc-f",
    "verified": true
  },
  {
    "id": "cardlabo-toyohashi-20261217",
    "store": "カードラボ 豊橋店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "12/21〜12/23にDMで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "愛知県のカードラボ豊橋店の抽選販売。応募は店の公式Xの告知投稿から。当選者にはDMで連絡",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/toyohashi_labo/status/2133543610755043661",
    "verified": false
  },
  {
    "id": "cardlabo-nagoyaekimae-20261220",
    "store": "カードラボ 名古屋駅前店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "12/22〜12/23にDMで連絡",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-30",
    "requirement": "愛知県のカードラボ名古屋駅前店の抽選販売。応募は店の公式Xの告知投稿から。当選者にはDMで連絡。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/meieki9f_labo/status/2134629129035383105",
    "verified": false
  },
  {
    "id": "pokemoncardlounge-20261218-30th-box",
    "store": "ポケモンカードラウンジ（SHIBUYA TSUTAYA）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-28T18:00:00+09:00",
    "result_how": "12/28(月) 18時以降、順次お知らせ",
    "buy_start": "2027-01-07",
    "buy_end": "2027-01-14",
    "requirement": "CLOUD PASSから応募（1人1回・1BOXまで）。受け取りは1/7〜1/14にSHIBUYA TSUTAYA 5FのPOKÉMON CARD LOUNGEで、登録した顔写真つきの本人確認書類が必要。支払いはキャッシュレスのみ・配送なし",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "B",
    "url": "https://cloud-pass.jp/pr/7d2368001cf6752cf8f21a441fbba013534eb7b1cb67dbabeccf35bc14f63b5a",
    "verified": true
  },
  {
    "id": "trecacapital-yokohama-20261218-shinshun-a",
    "store": "トレカキャピタル 横浜西口本店",
    "products": [
      "新春セット Aセット（トレカキャピタル）"
    ],
    "method": "web",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-29",
    "result_how": "当選者のみSMSで連絡",
    "buy_start": "2027-01-01",
    "buy_end": "2027-01-11",
    "requirement": "横浜西口本店限定の新春セット（22,300円）。エディオンの各種会員（クレジット機能付エディオンカード・あんしん保証・アプリ・ID会員）限定で、おひとり様1回。AセットとBセットの同時申込OK。シュリンク外しでのお渡し。中身：ハイクラスパック MEGAドリームex・拡張パック インフェルノX・アビスアイ・メガシンフォニア 各1BOX",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "url": "https://edion-cp.com/yoko0101",
    "verified": false
  },
  {
    "id": "trecacapital-yokohama-20261218-shinshun-b",
    "store": "トレカキャピタル 横浜西口本店",
    "products": [
      "新春セット Bセット（トレカキャピタル）"
    ],
    "method": "web",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-29",
    "result_how": "当選者のみSMSで連絡",
    "buy_start": "2027-01-01",
    "buy_end": "2027-01-11",
    "requirement": "横浜西口本店限定の新春セット（22,300円）。エディオンの各種会員（クレジット機能付エディオンカード・あんしん保証・アプリ・ID会員）限定で、おひとり様1回。AセットとBセットの同時申込OK。シュリンク外しでのお渡し。中身：ハイクラスパック MEGAドリームex・拡張パック ストームエメラルダ・ニンジャスピナー・メガブレイブ 各1BOX",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "set"
    ],
    "receive": "B",
    "same_page": true,
    "url": "https://edion-cp.com/yoko0101",
    "verified": false
  },
  {
    "id": "tsutaya-fujihachimancho-20260916",
    "store": "TSUTAYA 富士八幡町店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-18T00:00:00+09:00",
    "end": "2026-12-19T22:00:00+09:00",
    "requirement": "静岡の店。店頭のQRコードからLivePocketの応募画面に進み、レジで受け取ったシリアルコードを入れて申し込む抽選",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/TSUTAYAhachiman/status/2133726438268493975",
    "verified": true
  },
  {
    "id": "tsutaya-kanazawa-20260916",
    "store": "TSUTAYA 金沢店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-18T00:00:00+09:00",
    "end": "2026-12-20T22:00:00+09:00",
    "requirement": "石川の店。店頭のQRコードを読み取ってLivePocketで応募する1BOXの抽選。QRコード・URLの撮影や拡散は禁止",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/tsutakanaTCG/status/2133539062334279906",
    "verified": true
  },
  {
    "id": "tsutaya-nakatsu-20260916",
    "store": "TSUTAYA 中津店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-14T00:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-22",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-27",
    "requirement": "大分の店の補充抽選。応募用のQRコードはトレカコーナーの柱に貼ってある。当落発表は12/22、販売は12/24〜12/27",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/T_Nakatsu_TCG/status/2132409490456948774",
    "verified": true
  },
  {
    "id": "tsutaya-karatsu-20260916",
    "store": "TSUTAYA 唐津店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-18T00:00:00+09:00",
    "end": "2026-12-21T22:00:00+09:00",
    "requirement": "佐賀の店。店頭に貼ってある応募用のQRコードからLivePocketで申し込む抽選",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/7704karatsu/status/2133715468418715768",
    "verified": true
  },
  {
    "id": "tsutaya-tsukidate-20260916",
    "store": "TSUTAYA 築館店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-14T09:00:00+09:00",
    "end": "2026-12-20T21:00:00+09:00",
    "result": "2026-12-22",
    "result_how": "LivePocketからメールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "宮城の店。店頭のQRコードからだけ申し込めるLivePocketの抽選で、1人1BOXまで。受け取りには会員情報が一致するVポイントカードと本人確認書類（運転免許証かマイナンバーカード）が必要。開封して渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/zmjah",
    "verified": true
  },
  {
    "id": "tsutaya-mitsuyoshi-20260916",
    "store": "TSUTAYA 光吉店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-16T10:00:00+09:00",
    "end": "2026-12-22T22:59:00+09:00",
    "result": "2026-12-25T10:00:00+09:00",
    "buy_start": "2027-01-01T12:00:00+09:00",
    "buy_end": "2027-01-05T22:59:00+09:00",
    "requirement": "大分の店の新春初売りの抽選（LivePocket）。1BOX（20パック・税込7,200円）で1人1回。購入は2027/1/1 12時〜1/5 22:59に店頭で、Vポイントカードの提示が必要。配送はなし",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://livepocket.jp/e/xa2l1",
    "verified": true
  },
  {
    "id": "itoyokado-20261218-30th-box",
    "store": "イトーヨーカドー・アリオ（一部店舗）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-18T10:00:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "buy_start": "2027-01-08",
    "buy_end": "2027-01-10",
    "requirement": "大和鶴間店・アリオ蘇我店・アリオ亀有店・ららぽーと横浜店・アリオ西新井店・アリオ北砂店・アリオ橋本店・あべの店・グランツリー武蔵小杉店のおもちゃ文具売り場で受け取るLivePocketの抽選。1パック税込360円で1人20パックまで・1人1回。顔写真付きの本人確認書類が必要で、LivePocketの登録名と一字でも違うと無効。結果発表は12月下旬にメールで",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/n2fb2izzyk",
    "verified": true
  },
  {
    "id": "yamashiroya-20261218-hadou-seeker",
    "store": "ヤマシロヤ オンラインショップ",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-18T22:00:00+09:00",
    "end": "2026-12-20T22:00:00+09:00",
    "result": "2026-12-24",
    "result_how": "当選者にだけ、会員登録のメールアドレスへメールが届く（落選の連絡はなし）",
    "buy_end": "2026-12-30T13:00:00+09:00",
    "requirement": "拡張パック ハドウシーカー（BOX）の通販抽選。オンラインショップの会員No.とメールアドレスが必要で、Googleアカウント1つにつき1応募まで。支払いは銀行振込のみ、入金期限は12/30 13:00。送料は別途かかり、配送先の変更は不可",
    "conditions": [
      "会員登録"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSc5bkjpEUuMUVV03mqMS9jRtgCO2gnkCoYHKhdpt1LKqEXWqg/viewform",
    "verified": true
  },
  {
    "id": "mintgames-shinsaibashi-20261219-munikis-zero",
    "store": "MINT GAMES 心斎橋アメリカ村店",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T19:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "当選者のみメールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "Googleフォームから応募。ムニキスゼロ・ニンジャスピナー・ストームエメラルダの3種セットの抽選販売。店舗Xアカウント（@mint_g_shinsaib）のフォローが必要。受け取り時に本人確認書類が必要。",
    "note": "お1人様1回まで・重複応募は対象外",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSemsBrVzrApfrHK6BNZtBRiHu0tEAykRlzKZ9xOGiRLB4x9_w/viewform",
    "verified": true
  },
  {
    "id": "mintgames-shinsaibashi-20261219-ninja-spinner",
    "store": "MINT GAMES 心斎橋アメリカ村店",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T19:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "当選者のみメールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "Googleフォームから応募。ムニキスゼロ・ニンジャスピナー・ストームエメラルダの3種セットの抽選販売。店舗Xアカウント（@mint_g_shinsaib）のフォローが必要。受け取り時に本人確認書類が必要。",
    "note": "お1人様1回まで・重複応募は対象外",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSemsBrVzrApfrHK6BNZtBRiHu0tEAykRlzKZ9xOGiRLB4x9_w/viewform",
    "verified": true
  },
  {
    "id": "mintgames-shinsaibashi-20261219-storm-emeralda",
    "store": "MINT GAMES 心斎橋アメリカ村店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-20T19:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "当選者のみメールで連絡",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "Googleフォームから応募。ムニキスゼロ・ニンジャスピナー・ストームエメラルダの3種セットの抽選販売。店舗Xアカウント（@mint_g_shinsaib）のフォローが必要。受け取り時に本人確認書類が必要。",
    "note": "お1人様1回まで・重複応募は対象外",
    "conditions": [
      "SNS",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSemsBrVzrApfrHK6BNZtBRiHu0tEAykRlzKZ9xOGiRLB4x9_w/viewform",
    "verified": true
  },
  {
    "id": "cardlabo-shizuoka-20261219",
    "store": "カードラボ 静岡店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-21",
    "result_how": "DMで連絡（12月21日〜23日）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "お店のX投稿から応募する抽選。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/shizuoka_labo/status/2133823260030849297",
    "verified": false
  },
  {
    "id": "cardlabo-hamamatsu-20261219",
    "store": "カードラボ 浜松店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "DMで連絡（12月22日〜24日）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "お店のX投稿から応募する抽選。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "C",
    "url": "https://x.com/hamamatsu_clabo/status/2134163302754467947",
    "verified": false
  },
  {
    "id": "pao-20261219",
    "store": "PAO・竜星のPAO 各店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T11:50:00+09:00",
    "end": "2026-12-20T23:59:00+09:00",
    "result": "2026-12-24",
    "result_how": "LivePocketから当落の通知（12/24以降の予定）",
    "buy_start": "2026-12-27",
    "buy_end": "2026-12-29",
    "requirement": "再販分の抽選。PAO青梅・堀之内、竜星のPAO八王子・立川・町田・中野・大宮・千葉中央・横浜・多摩境・池袋・秋葉原ロケット無線の12店舗から1店舗だけ選んでLivePocketで応募（1BOX 7,200円・1人1回。重複応募は全部無効）。応募が上限に達すると早めに締め切られます。当選者は12/27の開店から12/29の閉店までに選んだ店舗で、身分証を持って本人が購入（発送なし・代理不可）",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/zbxfr",
    "verified": true
  },
  {
    "id": "cardlabo-namba-20261219-30th",
    "store": "カードラボ 販売買取センターNAMBA店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": "2026-12-19T00:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "DMで連絡（12/22〜12/24）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "店舗の X アカウントをフォローし、告知の投稿をリポストして応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/nanba2_labo/status/2134249353292435758",
    "verified": true
  },
  {
    "id": "cardlabo-namba-20261219-terastal-fes-ex",
    "store": "カードラボ 販売買取センターNAMBA店",
    "products": [
      "テラスタルフェスex"
    ],
    "method": "x",
    "start": "2026-12-19T00:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "result_how": "DMで連絡（12/22〜12/24）",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-31",
    "requirement": "店舗の X アカウントをフォローし、告知の投稿をリポストして応募。当選者にはDMで連絡",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/nanba2_labo/status/2134249149403214194",
    "verified": true
  },
  {
    "id": "yellowsubmarine-20261220",
    "store": "イエローサブマリン",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-20T09:00:00+09:00",
    "end": "2026-12-23T20:05:00+09:00",
    "result": "2026-12-28",
    "buy_start": "2026-12-28",
    "buy_end": "2026-12-31",
    "note": "1人1回まで・購入は1人2BOXまで",
    "requirement": "LivePocketから応募・1人1回まで。過去に購入権に当選して購入済みの方は応募不可。当選後はマイナンバーカードの提示が必要。新規の方は300円以上のレシートが必要",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [
      "box_shrink"
    ],
    "receive": "A",
    "url": "https://livepocket.jp/e/5znwl",
    "verified": true,
    "result_how": "当選者に案内メールで連絡"
  },
  {
    "id": "kiddyland-fujimi-20261219-30th-box",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-25T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡（12/25 18時ごろまで）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-28",
    "requirement": "埼玉の店。LivePocket（無料の会員登録、本名・正しい生年月日で）で1人1回応募。1枚の当選で20パック（1BOX）まで、1パック360円（税込）。受け取りは12/26〜12/28に店頭レジで、顔写真付きの本人確認書類と当選のチケットが必要。同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "note": "1人1回・店頭受け取りのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/xf16u",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261219-hadou-seeker",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ハドウシーカー"
    ],
    "method": "web",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-25T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡（12/25 18時ごろまで）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-28",
    "requirement": "埼玉の店。LivePocket（無料の会員登録、本名・正しい生年月日で）で1人1回応募。1枚の当選で30パック（1BOX）まで、1パック200円（税込）。受け取りは12/26〜12/28に店頭レジで、顔写真付きの本人確認書類と当選のチケットが必要。同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "note": "1人1回・店頭受け取りのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/kxfhe",
    "verified": true
  },
  {
    "id": "kiddyland-fujimi-20261219-storm-emeralda",
    "store": "キデイランド ららぽーと富士見店",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-25T18:00:00+09:00",
    "result_how": "LivePocketからメールで連絡（12/25 18時ごろまで）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-28",
    "requirement": "埼玉の店。LivePocket（無料の会員登録、本名・正しい生年月日で）で1人1回応募。1枚の当選で30パック（1BOX）まで、1パック200円（税込）。受け取りは12/26〜12/28に店頭レジで、顔写真付きの本人確認書類と当選のチケットが必要。同伴者の購入は不可。BOXはシュリンクを外して渡される",
    "note": "1人1回・店頭受け取りのみ",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "B",
    "url": "https://livepocket.jp/e/4m1mf",
    "verified": true
  },
  {
    "id": "tsutaya-kannami-20260916",
    "store": "TSUTAYA 函南店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T09:00:00+09:00",
    "end": "2026-12-20T22:00:00+09:00",
    "result": "2026-12-21",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "静岡の店。LivePocketの抽選で、応募にはシリアルコードの入力が必要・1人1回。当選したら12/25〜12/27の閉店までに来店して購入（期間内に来店しないと無効）",
    "conditions": [
      "会員登録",
      "その他"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://livepocket.jp/e/zkgtx",
    "verified": true
  },
  {
    "id": "tsutaya-nankoku-20260916",
    "store": "TSUTAYA 南国店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T09:00:00+09:00",
    "end": "2026-12-20T22:00:00+09:00",
    "result": "2026-12-21",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "高知の店。高知県に住んでいる人だけが対象。LivePocketの抽選で1人1回、1BOX（税込7,200円）。購入にはVカードと、運転免許証かマイナンバーカードが必要。店頭受け取りのみで、本人以外は購入できない",
    "note": "高知県在住の人だけ・Vカードが必要",
    "conditions": [
      "会員登録",
      "本人確認",
      "その他"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://livepocket.jp/e/wbvi3",
    "verified": true
  },
  {
    "id": "tsutaya-higashisendai-20260916",
    "store": "TSUTAYA ヤマト屋書店 東仙台店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-19T17:00:00+09:00",
    "end": "2026-12-21T22:00:00+09:00",
    "result": "2026-12-23",
    "result_how": "LivePocketで発表（12/23〜12/24）",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-29",
    "requirement": "宮城の店。LivePocketの抽選で1人1回、1BOX（税込7,200円）。購入のときは氏名・生年月日が登録と同じ公的な本人確認書類が必要。店頭のみで期間中1回だけ購入でき、シュリンクは開けて販売",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/ftzh4",
    "verified": true
  },
  {
    "id": "tsutaya-totsuka-20261219-30th-box",
    "store": "TSUTAYA 戸塚店（店頭QRの抽選）",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-19T10:30:00+09:00",
    "end": "2026-12-22T21:00:00+09:00",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-30",
    "requirement": "神奈川の店。店頭カウンターのQRコードからLivePocketで申し込む抽選（QRの撮影は禁止）。商品は開封口を開けて渡される",
    "conditions": [
      "会員登録"
    ],
    "forms": [],
    "receive": "B",
    "url": "https://x.com/TSUTAYA_Card_tk/status/2134098893470060770",
    "verified": true
  },
  {
    "id": "yajimaya-iwata-20261219",
    "store": "谷島屋 磐田店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "store",
    "start": "2026-12-19T10:00:00+09:00",
    "end": "2026-12-20T21:00:00+09:00",
    "result": "2026-12-23",
    "result_how": "当選のお知らせメールかLivePocketのマイチケットで確認",
    "buy_start": "2026-12-26",
    "buy_end": "2026-12-27",
    "requirement": "静岡の店。店頭で案内されるLivePocketから申し込む抽選（店頭以外からの応募は無効）で1人1回、1BOX（7,200円）。購入には運転免許証かマイナンバーカードが必要。箱を開けて渡される",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [
      "box_noshrink"
    ],
    "receive": "C",
    "url": "https://livepocket.jp/e/dire-",
    "verified": true
  },
  {
    "id": "lepton-20261218-storm-emeralda",
    "store": "レプトン（会員アプリ）",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "app",
    "start": null,
    "end": "2026-12-20T20:00:00+09:00",
    "result": "2026-12-24",
    "buy_start": "2026-12-25",
    "buy_end": "2026-12-27",
    "requirement": "レプトン会員アプリの中から応募する抽選（店頭・電話では受け付けない）。アプリのトップのバナーから注意事項を確認して応募。受け取りの時間帯は店によって違う",
    "conditions": [
      "アプリ"
    ],
    "forms": [],
    "url": "https://x.com/lepton_sunmall/status/2133732571213348959",
    "verified": true
  },
  {
    "id": "dorasuta-20261220-30th-box",
    "store": "ドラゴンスター",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "web",
    "start": "2026-12-20T22:00:00+09:00",
    "end": "2026-12-23T23:59:00+09:00",
    "result": "2026-12-25",
    "buy_start": "2026-12-27",
    "buy_end": "2026-12-29",
    "requirement": "ドラゴンスターのモバイル会員限定。メンバーサービスの抽選申込ページから応募。1人1アカウントまで、1BOX 7,200円（税込）。店頭販売のみで発送なし。購入時に身分証明書で本人確認",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "A",
    "url": "https://dorasuta.membercard.jp/lottery",
    "verified": false
  },
  {
    "id": "tierone-20261220-30th",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "30th CELEBRATION"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-inferno-x",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "インフェルノX"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-storm-emeralda",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "ストームエメラルダ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-mega-symphonia",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "メガシンフォニア"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-mega-brave",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "メガブレイブ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-munikis-zero",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "ムニキスゼロ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-ninja-spinner",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "ニンジャスピナー"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tierone-20261220-abyss-eye",
    "store": "ティアワン 渋谷・浜松",
    "products": [
      "アビスアイ"
    ],
    "method": "web",
    "start": null,
    "end": "2026-12-31T23:59:00+09:00",
    "result": "2027-01-02",
    "buy_start": "2027-01-03",
    "buy_end": "2027-01-05",
    "requirement": "東京（渋谷）・静岡（浜松）の店舗の抽選販売。応募はGoogleフォームから。当選連絡はDMで1月2日まで。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "A",
    "url": "https://docs.google.com/forms/d/e/1FAIpQLSchvIoqP3iAQK2HBqQBO8X3KhLKhgXVkCNrlXcdCT_K3DJ0wQ/viewform",
    "verified": false
  },
  {
    "id": "tsutaya-kinshicho-20261220-inferno-x",
    "store": "TSUTAYA Trading Card 錦糸町",
    "products": [
      "インフェルノX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-27T23:59:00+09:00",
    "requirement": "東京・錦糸町の店の抽選販売。応募はお店のXの投稿から。くわしい条件はお店のページで確認",
    "conditions": null,
    "forms": [],
    "receive": "B",
    "url": "https://x.com/t_kinshi71624/status/2134600832041771092",
    "verified": false
  },
  {
    "id": "cardlabo-gifu-20261220-30th-box",
    "store": "カードラボ 岐阜店",
    "products": [
      "30th CELEBRATION BOX"
    ],
    "method": "x",
    "start": null,
    "end": "2026-12-21T23:59:00+09:00",
    "result": "2026-12-22",
    "buy_start": "2026-12-24",
    "buy_end": "2026-12-30",
    "requirement": "お店のXの告知投稿から応募。岐阜県の岐阜店での抽選販売",
    "note": "当選発表は12月22日〜23日にDMで連絡。購入は12月30日20時まで",
    "conditions": [
      "SNS"
    ],
    "forms": [],
    "receive": "C",
    "url": "https://x.com/gifu_labo/status/2134636458006950146",
    "verified": true
  },
  {
    "id": "biccamera-kagoshimachuo-20261222-30th-cardset",
    "store": "ビックカメラ 鹿児島中央駅店",
    "products": [
      "30th CELEBRATION カードセット"
    ],
    "method": "store",
    "start": "2026-12-22T00:00:00+09:00",
    "end": "2026-12-24T19:00:00+09:00",
    "result": "2026-12-25",
    "result_how": "1F店頭の掲示、またはお店のX",
    "buy_start": "2026-12-26T00:00:00+09:00",
    "buy_end": "2026-12-27T23:59:00+09:00",
    "requirement": "1F中央レジで受付。ビックカメラのポイントカード会員向けで、受付時にマイナンバーカード（実物）の提示が必要。9種セットの各1点まで。くわしい条件はお店のページで確認",
    "note": "おひとり様各1点まで。購入期限内に引き換えない場合は当選無効",
    "conditions": [
      "会員登録",
      "本人確認"
    ],
    "forms": [],
    "receive": "C",
    "url": null,
    "verified": false
  }
];
