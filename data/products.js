/* 空調服シミュレーター — 製品データ（Phase 1 プロトタイプ）
 *
 * これは「データのみ」のファイル。ロジックを書かないこと（計画書 2-1 の設計制約:
 * 年次更新は JSON 編集のみで完結する）。file:// で開けるよう JS で包んでいるだけで、
 * HTTP 配信に移す段階で products.json + fetch() に置き換える。
 *
 * discontinued: true … メーカーが販売を終了した型番・色に付ける（省略可）。
 *   型番に付けるとその全色、色に付けるとその色だけが対象。共有 colorways の色に
 *   付けると、それを参照する全型番に反映される。
 *
 * colorCodeOnly: true … 色名を公表していないウェアの型番に付ける（省略可）。各色の name は公式の色記号。
 *
 * colorIdIsSlug: true … ファンの色の id が公式の色番ではなく、こちらで付けた英字の名前のときに付ける（省略可）。
 *   ファン色一覧はこの印のある機種に「色番」を出さない（内部の名前を公式の色番のように見せない）。
 *
 * hexStatus:
 *   "provisional" … 仮置き。公式・販売店ともに HEX 非公表のため未確定（計画書 6-2）
 *   "sampled"     … アフィリエイト API 画像からサンプリング済（未着手）
 *   null          … 柄物などで単色 HEX に落ちないもの
 *
 * fanMount: "back" | "side" | "highback" | null  … ファン取付位置（計画書 2-1-2）
 *   袖丈（type）と直交する別軸。type に混ぜると組み合わせが爆発する。
 *   **null は「未取得」であって back の意味ではない**（6-5: 推測値を入れない）。
 *   描画は null のとき既定位置に落とすが、それは絵の都合であって主張ではない
 *   （ファン位置が実物と一致しないことは 8-3 の形の免責に明記済み）。
 *
 * ⚠️ **価格は持たない**（計画書 2-4-2 ⑥）。楽天の規約上、価格・在庫を表示すると
 * 「1週間に1回の刷新」「更新時刻の隣接表示＋所定の免責文」の義務が付く。
 * 表示しなければ義務ごと消える。価格は店ごとの幅が大きく判断材料にもならないため、
 * このファイルに price / 在庫系のフィールドを足さないこと（tools/deploy_web.py が機械検査する）。
 */
window.PRODUCTS = {
  meta: {
    updatedAt: "2026-12-11",
    note: "色は販売店の商品画像から採取した参考値。実物の生地色・成型色とは異なる。" +
          " hexStatus が provisional のものは未採取の仮置き。"
  },

  /* officialUrl は「楽天に出品が無い色」の逃がし先（2-4-2 ④ の3段目）。
     ⚠️ **型番単位の公式ページは存在しない。**burtle.jp の sitemap に商品ページが1本も無く、
     会社案内とコンセプトだけ（2026-08-11 実測）。9-1-2 の「公式サイトの構造的欠陥」そのもの。
     したがってサイトのトップにしか飛ばせない。これは手抜きではなく公式側の状態。 */
  makers: [
    { id: "burtle", name: "バートル", series: "AIRCRAFT", officialUrl: "https://www.burtle.jp/" },
    /* 2026-08-12 追加。取り扱いメーカーは楽天の実売で決めた（計画書 6-2 ④-3）。
       コーコスは公式サイトの商品ページに色番・公式カラー名・ファン位置が載っている。 */
    { id: "cocos", name: "コーコス信岡", series: "VOLTCOOL", officialUrl: "https://www.co-cos.co.jp/" },
    /* 自重堂は公式ショップ（MakeShop）の HTML から取得（6-2 ⑦）。
       コーポレートサイトには型番単位の商品ページが無いので、逃がし先はショップにする。 */
    { id: "jichodo", name: "自重堂", series: "Z-DRAGON / Jawin / JICHODO",
      officialUrl: "https://jichodo-shop.co.jp/" },
    /* ⚠️ **ウェアのメーカーではない。**ファン・バッテリーのブランド（6-2 ⑧）。
       自重堂の公式ショップで売られているファンが、楽天ではジーベックの出品として先頭に出る。
       同じショップにサンエス系の RD9261 も並ぶ。**デバイスは各社で共通化されている。**
       ウェア側の maker とは別軸なので、独立した maker として置く。 */
    /* searchName … 楽天検索に使う名前。表示名の「(R)」を入れるとヒットが激減する
       （実測: `自重堂 FA25112` 5件 / `空調服 FA25112` 82件）。tools/build_links.py が使う。 */
    { id: "kuchofuku", name: "空調服(R)", searchName: "空調服", series: "空調服(R)",
      officialUrl: "https://9229.co.jp/" },
    /* 2026-12-11 追加。型番・色番・公式カラー名・サイズは公式オンラインショップ（Shopify JSON）の
       一次情報（計画書 6-2 ⑨）。 */
    { id: "sunes", name: "サンエス", series: "空調風神服", officialUrl: "https://sun-s.work/" },
    /* 2026-12-11 追加。G.B.Z（g-b-z.co.jp）の EC ブランド（計画書 6-2 ⑩）。
       ⚠️ **公式カラー名が存在しない。**ウェアの色は記号（P002-1 等）をそのまま name に入れている。 */
    { id: "covell", name: "COVELL", series: "COVELL", officialUrl: "https://covell.jp/" }
  ],

  /* カラーウェイはシリーズ単位で共通（AC1191 / AC1194 / AC1196 が同一6色であることを
     2026-08-11 に確認）。型番ごとに色を重複定義すると、色追加のたびに3箇所直すことになる。 */
  /* hex は tools/build_color_picker.py が生成するピッカーで、商品画像から
     人が身頃をクリックして採取した値（2026-08-11）。実物の生地色ではないため
     2-2 の免責（参考表示・公式カラー名併記・実物確認へ誘導）は必須。
     accentHex（肩ヨークの配色切替）は未採取 → null で身頃色を流用する。 */
  colorways: {
    "burtle-ac119x": [
      /* accentHex（肩ヨーク）は全色共通。cocoterrace の単品画像から採取。
     手採取値 #040605 はほぼ純黒で影を拾っていたため、暗部の中央値 #161C1C と
     上位30% #2F3437 の中間を採った。黒でも真っ黒には見えないのが実物。 */
      { id: "3",  name: "ネイビー",         hex: "#152437", accentHex: "#22282A", hexStatus: "sampled", from: "design-works" },
      { id: "5",  name: "シルバー",         hex: "#C2CBD0", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      { id: "42", name: "ロイヤルブルー",   hex: "#006FB7", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      /* 🆕 2026-08-12: **単色ではなく迷彩だった**（採取時に実物画像で確認）。
         前回の単色値 #304A41 は柄の平らな部分を1点で採ったもので、下の階調の範囲内に収まる。
         誤りというより情報が足りていなかった。色名から単色だと決めていたのが原因。
         ⚠️ 楽天に AC1194 アーミーグリーンの出品は0件で、集めた画像14枚にも写っていない。
         確認できるのは手元に落とした画像だけ（refs/ に残す運用は 6-2 ⑦ の注記どおり）。 */
      { id: "63", name: "アーミーグリーン", hex: null, accentHex: "#22282A", hexStatus: "sampled",
        from: "手元の画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#3D584F", ratio: 0.410 },
          { hex: "#607E69", ratio: 0.338 },
          { hex: "#192825", ratio: 0.252 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "98", name: "カーディナル",     hex: "#B91828", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      /* 柄物。配色は実物画像から採取（地71.7% / 線10.0% / 中間18.4%）、形はテンプレート近似。
         「ホワイトカモ」だが地は黒。名前から色を推測すると真逆になる実例。 */
      { id: "58", name: "ホワイトカモ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "design-works",
        pattern: { template: "outline-camo", ground: "#1C2028", ink: "#F3F4F4", inkRatio: 0.10 },
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],

    /* --- コーコス VOLTCOOL（色番・公式カラー名は公式サイトの一次情報。計画書 6-2 ⑤）---
       HEX は 2026-08-12 にピッカーで採取。accentHex は配色切替が確認できていないため null。 */
    "cocos-g403x": [
      { id: "1",  name: "ネイビー",       hex: "#353C4F", accentHex: null, hexStatus: "sampled", from: "a-price" },
      { id: "3",  name: "シルバー",       hex: "#B2B6C1", accentHex: null, hexStatus: "sampled", from: "premoa" },
      { id: "45", name: "スモークアッシュ", hex: "#3E414A", accentHex: null, hexStatus: "sampled", from: "a-price" },
      { id: "63", name: "スモークグレー",   hex: "#545460", accentHex: null, hexStatus: "sampled", from: "a-price" }
    ],
    /* ⚠️ **ディアゴ系3色はカモ柄**（2026-08-12 に実物画像で確定）。6-2 ⑤ で「ディアゴナル＝
       斜めライン」と読んでいたが外れ。**色名からの推測は「柄か単色か」「どんな柄か」の
       2段階とも当たらなかった。**
       accentHex は5色共通の黒。肩ヨークと脇が無地の黒で、これは柄物でも柄にならない。
       商品画像のヨーク部分の中央値を5色ぶん測って決めた（#242424 / #38373A / #1E1E1E /
       #1F2223 / #212224。ローレルだけ明るいのは撮影差と見て中央側を採った）。 */
    "cocos-g404x": [
      { id: "1",  name: "ネイビー", hex: "#283142", accentHex: "#202123", hexStatus: "sampled", from: "daiyu8" },
      { id: "19", name: "ローレル", hex: "#878378", accentHex: "#202123", hexStatus: "sampled", from: "daiyu8" },
      /* 迷彩のコントラストが極端に低い。3色とも明度差 10 以内だが、**これが実物どおり**
         （商品画像でも柄はごく淡い）。採取のミスではない。 */
      { id: "60", name: "ディアゴホワイト", hex: null, accentHex: "#202123", hexStatus: "sampled",
        from: "fansfactory",
        pattern: { template: "blob-camo", colors: [
          { hex: "#D4D4D4", ratio: 0.471 }, { hex: "#C7C7C7", ratio: 0.372 }, { hex: "#BBBBBB", ratio: 0.157 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "63", name: "ディアゴブラック", hex: null, accentHex: "#202123", hexStatus: "sampled",
        from: "daiyu8",
        pattern: { template: "blob-camo", colors: [
          { hex: "#202223", ratio: 0.412 }, { hex: "#3B3D40", ratio: 0.319 }, { hex: "#55585C", ratio: 0.269 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "69", name: "ディアゴグリーン", hex: null, accentHex: "#202123", hexStatus: "sampled",
        from: "daiyu8",
        pattern: { template: "blob-camo", colors: [
          { hex: "#395935", ratio: 0.420 }, { hex: "#5D844E", ratio: 0.332 }, { hex: "#81AB67", ratio: 0.248 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],

    /* --- 自重堂（公式カラー名は公式ショップの一次情報。計画書 6-2 ⑦）---
       ⚠️ **公式に色番の掲載が無い**ため id は英字スラッグ。販売店には色番が出ているが、
       そこから補うと一次情報でなくなる（6-5）。
       ⚠️ **ブランドを跨いだ同名色を同じ色と見なしていない。**「ネービー」は Z-DRAGON /
       Jawin / JICHODO の3ブランドに出るが、実際に採ると全部違う値になった
       （#07203E / #222A3D / #162836）。統合していたら消えていた差。 */
    "jichodo-74070": [
      { id: "navy",       name: "ネービー",     hex: "#07203E", accentHex: null, hexStatus: "sampled", from: "hpserve" },
      { id: "silver",     name: "シルバー",     hex: "#BBC0C6", accentHex: null, hexStatus: "sampled", from: "b-side" },
      { id: "army-green", name: "アーミーグリーン", hex: "#4C4D3B", accentHex: null, hexStatus: "sampled", from: "hpserve" },
      { id: "chic-black", name: "シックブラック",   hex: "#2E3336", accentHex: null, hexStatus: "sampled", from: "kaigo-hps" },
      { id: "silver-camo", name: "シルバーカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "hpserve",
        pattern: { template: "blob-camo", colors: [
          { hex: "#B1B5AD", ratio: 0.368 }, { hex: "#EEF1ED", ratio: 0.322 }, { hex: "#D1D4CF", ratio: 0.310 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "black-camo", name: "ブラックカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "kaigo-hps",
        pattern: { template: "blob-camo", colors: [
          { hex: "#232632", ratio: 0.423 }, { hex: "#3B4350", ratio: 0.293 }, { hex: "#62717D", ratio: 0.285 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],
    /* 74060 は 74070 と同じ Z-DRAGON・同年式。**共通の4色は 74070 の採取値を使う**
       （ブランドと年式が同じ範囲でだけ共有する。跨ぐと上のとおり値が変わる）。 */
    "jichodo-74060": [
      { id: "navy",        name: "ネービー",       hex: "#07203E", accentHex: null, hexStatus: "sampled", from: "hpserve（74070 と共通）" },
      { id: "silver",      name: "シルバー",       hex: "#BBC0C6", accentHex: null, hexStatus: "sampled", from: "b-side（74070 と共通）" },
      { id: "black",       name: "ブラック",       hex: "#191514", accentHex: null, hexStatus: "sampled", from: "outletusa" },
      /* 「シルバー×ブラック」は柄ではなく2色の配色切替。採取した3色のうち
         49% がシルバー・30% が黒で、身頃と切替の関係そのもの。**blob-camo を当てない。** */
      { id: "silver-x-black", name: "シルバー×ブラック", hex: "#BFBEC7", accentHex: "#1D1D1B",
        hexStatus: "sampled", from: "shopdeclinic",
        note: "配色切替（身頃シルバー×切替ブラック）。切替の位置は実物と異なる" },
      { id: "silver-camo", name: "シルバーカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "hpserve（74070 と共通）",
        pattern: { template: "blob-camo", colors: [
          { hex: "#B1B5AD", ratio: 0.368 }, { hex: "#EEF1ED", ratio: 0.322 }, { hex: "#D1D4CF", ratio: 0.310 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "black-camo", name: "ブラックカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "kaigo-hps（74070 と共通）",
        pattern: { template: "blob-camo", colors: [
          { hex: "#232632", ratio: 0.423 }, { hex: "#3B4350", ratio: 0.293 }, { hex: "#62717D", ratio: 0.285 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],
    /* Jawin 54110 / 54140 はカラー構成が完全に一致（公式ショップで確認）。1つにまとめる。 */
    "jichodo-jawin-541x": [
      { id: "navy",   name: "ネービー", hex: "#222A3D", accentHex: null, hexStatus: "sampled", from: "hpserve" },
      { id: "silver", name: "シルバー", hex: "#CFD0D5", accentHex: null, hexStatus: "sampled", from: "shopdeclinic" },
      { id: "khaki",  name: "カーキ",   hex: "#717459", accentHex: null, hexStatus: "sampled", from: "albic" },
      /* ⚠️ 生地が黒く、白背景に露出を合わせた商品画像ではボディ全体が RGB 一桁で写る。
         採取ミスではなく画像の限界。実物はここまで沈まない。 */
      { id: "black",  name: "ブラック", hex: "#04020F", accentHex: null, hexStatus: "sampled", from: "shopdeclinic",
        note: "商品画像の黒つぶれによる値。実物の生地はここまで暗くない" }
    ],
    "jichodo-87070": [
      { id: "navy",           name: "ネービー",       hex: "#162836", accentHex: null, hexStatus: "sampled", from: "shopdeclinic" },
      { id: "silver",         name: "シルバー",       hex: "#D7D7E3", accentHex: null, hexStatus: "sampled", from: "prolabshop" },
      { id: "light-blue",     name: "ライトブルー",   hex: "#0073BC", accentHex: null, hexStatus: "sampled", from: "shopdeclinic" },
      { id: "red",            name: "レッド",         hex: "#BD0C3A", accentHex: null, hexStatus: "sampled", from: "shopdeclinic" },
      { id: "black",          name: "ブラック",       hex: "#060B0E", accentHex: null, hexStatus: "sampled", from: "shopdeclinic",
        note: "商品画像の黒つぶれによる値。実物の生地はここまで暗くない" },
      { id: "charcoal-gray",  name: "チャコールグレー", hex: "#373B46", accentHex: null, hexStatus: "sampled", from: "shopdeclinic" },
      { id: "silver-camo", name: "シルバーカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "shopdeclinic",
        pattern: { template: "blob-camo", colors: [
          { hex: "#B5B7BA", ratio: 0.440 }, { hex: "#989A9E", ratio: 0.325 }, { hex: "#D3D4D9", ratio: 0.235 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "black-camo", name: "ブラックカモフラ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "shopdeclinic",
        pattern: { template: "blob-camo", colors: [
          { hex: "#252A37", ratio: 0.422 }, { hex: "#3D4453", ratio: 0.314 }, { hex: "#5E6775", ratio: 0.264 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],

    /* --- サンエス 空調風神服（色番・公式カラー名は公式ショップの SKU。計画書 6-2 ⑨）---
       HEX は 2026-12-11 にピッカーで採取。accentHex は配色切替を採っていないため null。
       ⚠️ 色番はメーカー共通だが**系統をまたいで色を共有しない**（6 が 914xx では「シルバー」、
       KF10x では「シルバーグレー」）。 */
    "sunes-kf914xx": [
      { id: "6",  name: "シルバー",   hex: "#C7C8CC", accentHex: null, hexStatus: "sampled", from: "orangetool" },
      { id: "20", name: "キャメル",   hex: "#A2805D", accentHex: null, hexStatus: "sampled", from: "sendai-meiban" },
      { id: "69", name: "チャコール", hex: "#36505D", accentHex: null, hexStatus: "sampled", from: "sakura-elec" }
    ],
    "sunes-kf9047x": [
      { id: "3", name: "ネイビー", hex: "#164068", accentHex: null, hexStatus: "sampled", from: "tetsusizai" },
      { id: "4", name: "ブルー",   hex: "#01539D", accentHex: null, hexStatus: "sampled", from: "pro-uni" },
      { id: "6", name: "シルバー", hex: "#CAD2D4", accentHex: null, hexStatus: "sampled", from: "orangetool" }
    ],
    "sunes-kf959xx": [
      { id: "3",  name: "ネイビー", hex: "#293A4E", accentHex: null, hexStatus: "sampled", from: "tetsusizai" },
      { id: "8",  name: "レッド",   hex: "#7D363C", accentHex: null, hexStatus: "sampled", from: "arde" },
      { id: "89", name: "グレー",   hex: "#3F535C", accentHex: null, hexStatus: "sampled", from: "arde" }
    ],
    /* ベストの KF95990 だけはネイビーとグレーの2色（公式ショップ）。値は 959xx と共通。 */
    "sunes-kf95990": [
      { id: "3",  name: "ネイビー", hex: "#293A4E", accentHex: null, hexStatus: "sampled", from: "tetsusizai（959xx と共通）" },
      { id: "89", name: "グレー",   hex: "#3F535C", accentHex: null, hexStatus: "sampled", from: "arde（959xx と共通）" }
    ],
    /* 公式は 3 ネイビー / 6 シルバーグレー / 11 カモフラホワイト の3色。
       ⚠️ カモフラホワイトは**柄を確認できていない**。採取元（zaou のカラー展開図・600px）では
       淡い水色の無地に見え、柄の形も配色も取れない。地色を単色で採って note で断る（6-5）。 */
    "sunes-kf10x": [
      { id: "3",  name: "ネイビー",         hex: "#072942", accentHex: null, hexStatus: "sampled", from: "pro-uni" },
      { id: "6",  name: "シルバーグレー",   hex: "#C8CECE", accentHex: null, hexStatus: "sampled", from: "sigoto" },
      { id: "11", name: "カモフラホワイト", hex: "#C1D3E9", accentHex: null, hexStatus: "sampled", from: "zaou",
        note: "柄物の可能性がありますが、画像で柄を確認できず地色のみ表示しています" }
    ],

    /* --- COVELL（色は公式ショップの variant。計画書 6-2 ⑩）---
       HEX は 2026-12-11 に色ごとの公式画像から採取（画像は手元の参照用のみ。配信しない）。
       ⚠️ **公式カラー名が無いので name は記号そのもの。**販売店の呼び名で補わない（6-5）。
       記号が数字・B/C 付きの色はすべてカモ柄（公式画像で確認）。脇の黒い切替は未採取で accentHex は null。 */
    "covell-p003": [
      { id: "P003-Blue",  name: "P003-Blue",  hex: "#1A253B", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P003-Gray",  name: "P003-Gray",  hex: "#C3C9D7", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P003-Black", name: "P003-Black", hex: "#242527", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P003-Green", name: "P003-Green", hex: "#33342F", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P003-DK-GY", name: "P003-DK-GY", hex: "#26272C", accentHex: null, hexStatus: "sampled", from: "公式画像" }
    ],
    "covell-g1": [
      { id: "G1-Black", name: "G1-Black", hex: "#262628", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "G1-Green", name: "G1-Green", hex: "#464938", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "G1-Gray",  name: "G1-Gray",  hex: "#C5C6CA", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "G1-Blue",  name: "G1-Blue",  hex: "#253046", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "G1-LT-GY", name: "G1-LT-GY", hex: "#98A2A4", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "G1-1", name: "G1-1", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#E5E4ED", ratio: 0.409 }, { hex: "#858991", ratio: 0.321 }, { hex: "#C6C7CF", ratio: 0.271 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "G1-4", name: "G1-4", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#232A39", ratio: 0.655 }, { hex: "#2F4057", ratio: 0.244 }, { hex: "#47617D", ratio: 0.101 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "G1-6", name: "G1-6", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#29292F", ratio: 0.484 }, { hex: "#DFE1E5", ratio: 0.341 }, { hex: "#828489", ratio: 0.175 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ],
    "covell-p002": [
      { id: "P002-1", name: "P002-1", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#E8E8EE", ratio: 0.477 }, { hex: "#90939B", ratio: 0.305 }, { hex: "#CBCCD3", ratio: 0.218 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "P002-4", name: "P002-4", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#262C39", ratio: 0.630 }, { hex: "#314259", ratio: 0.275 }, { hex: "#4B6686", ratio: 0.095 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "P002-6", name: "P002-6", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#303034", ratio: 0.523 }, { hex: "#DBDDE0", ratio: 0.321 }, { hex: "#838488", ratio: 0.157 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "P002-B1", name: "P002-B1", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#D1D6E1", ratio: 0.637 }, { hex: "#90B3CB", ratio: 0.285 }, { hex: "#657790", ratio: 0.078 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      /* 黒地に白の飛沫。カモではないが、配色3色の近似として blob-camo を当てている */
      { id: "P002-B2", name: "P002-B2", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#202026", ratio: 0.775 }, { hex: "#686773", ratio: 0.124 }, { hex: "#CACAD2", ratio: 0.102 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "P002-B3", name: "P002-B3", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#31343A", ratio: 0.628 }, { hex: "#DADBE0", ratio: 0.197 }, { hex: "#768084", ratio: 0.175 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
      { id: "P002-Black", name: "P002-Black", hex: "#313133", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P002-Blue",  name: "P002-Blue",  hex: "#262D47", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P002-Gray",  name: "P002-Gray",  hex: "#C2C3C7", accentHex: null, hexStatus: "sampled", from: "公式画像" },
      { id: "P002-C10", name: "P002-C10", hex: null, accentHex: null, hexStatus: "sampled", from: "公式画像",
        pattern: { template: "blob-camo", colors: [
          { hex: "#1F3256", ratio: 0.864 }, { hex: "#597092", ratio: 0.079 }, { hex: "#C1D1E5", ratio: 0.057 }
        ]},
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ]
  },

  wears: [
    {
      id: "burtle-ac1194",
      maker: "burtle",
      displayName: "AC1194 フーディベスト",
      type: "vest",
      /* 「背中ファン取り付け口 左右に1つずつ」= back。2026-08-11 に2ソースで突き合わせた
         （uniformnext の仕様欄 ／ 楽天の商品説明「背ファン取付口」）。
         公式には型番単位のページが無いため一次情報は取れない（2-4-2 ④）。
         **1店舗だけで判定しない**のは 6-2 のカラー展開と同じ扱い。 */
      fanMount: "back",
      generation: 2026,
      fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
      source: "uniformnext.com/work-uniform/product/03-ac1194/",
      colorsRef: "burtle-ac119x"
    },
    {
      id: "burtle-ac1196",
      maker: "burtle",
      displayName: "AC1196 フーディ半袖ジャケット",
      type: "short",
      fanMount: "back",   /* 同上（uniformnext 03-ac1196 / 楽天の商品説明で一致） */
      generation: 2026,
      fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
      source: "uniformnext.com/work-uniform/product/03-ac1196/",
      colorsRef: "burtle-ac119x"
    },
    {
      id: "burtle-ac1191",
      maker: "burtle",
      displayName: "AC1191 フーディジャケット（長袖）",
      type: "long",
      fanMount: "back",   /* 同上（uniformnext 03-ac1191 / 楽天の商品説明で一致） */
      generation: 2026,
      fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
      source: "uniformnext.com/work-uniform/product/03-ac1191/",
      colorsRef: "burtle-ac119x"
    },

    /* --- コーコス VOLTCOOL（2026-08-12 追加。計画書 6-2 ⑤）---
       ⚠️ `sizes` は null。公式サイトは「S〜4XL」「XS〜4XL」の**範囲表記**でしか書いておらず、
       個別のサイズ名を列挙していない。中間の呼称（XXL か 2XL か等）を補うのは推測になる（6-5）。 */
    {
      id: "cocos-g4039", maker: "cocos", displayName: "G-4039 VOLTCOOL シャネツベスト",
      type: "vest",
      /* 公式の特徴欄に「サイドファン仕様」と明記。**一次情報で fanMount が入る初めての例。** */
      fanMount: "side", generation: null, fanHoleDiameterMm: null,
      sizes: null, sizeRange: "S〜4XL",
      source: "co-cos.co.jp/product/", colorsRef: "cocos-g403x"
    },
    {
      id: "cocos-g4030", maker: "cocos", displayName: "G-4030 VOLTCOOL シャネツ半袖",
      type: "short",
      fanMount: "side", generation: null, fanHoleDiameterMm: null,
      sizes: null, sizeRange: "S〜4XL",
      source: "co-cos.co.jp/product/", colorsRef: "cocos-g403x"
    },
    {
      id: "cocos-g4049", maker: "cocos", displayName: "G-4049 日傘遮熱ベスト",
      type: "vest",
      fanMount: "side", generation: null, fanHoleDiameterMm: null,
      sizes: null, sizeRange: "XS〜4XL",
      source: "co-cos.co.jp/product/", colorsRef: "cocos-g404x"
    },
    {
      id: "cocos-g4040", maker: "cocos", displayName: "G-4040 日傘遮熱 半袖ブルゾン",
      type: "short",
      fanMount: "side", generation: null, fanHoleDiameterMm: null,
      sizes: null, sizeRange: "XS〜4XL",
      source: "co-cos.co.jp/product/", colorsRef: "cocos-g404x"
    },

    /* --- 自重堂（2026-08-12 追加。計画書 6-2 ⑦）---
       採取対象は51型番のうち楽天レビュー質量の上位5型番（全体の 56%）。
       ⚠️ `fanMount` は全件 null。**公式ショップの商品ページに取り付け位置の記載が無く**、
       コーコスのような特徴欄が存在しない。null は「未取得」であって back の意味ではない。
       ⚠️ `generation` も null。カテゴリは「春夏」表記のみで、発売年が書かれていない。 */
    {
      id: "jichodo-74070", maker: "jichodo", displayName: "74070 空調服(R)ベスト",
      type: "vest", brand: "Z-DRAGON",
      fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["SS", "S", "M", "L", "LL", "EL", "4L", "5L"],
      source: "jichodo-shop.co.jp/view/item/000000000171", colorsRef: "jichodo-74070"
    },
    {
      id: "jichodo-74060", maker: "jichodo", displayName: "74060 空調服(R)ベスト",
      type: "vest", brand: "Z-DRAGON",
      fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["SS", "S", "M", "L", "LL", "EL", "4L", "5L"],
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-VEST", colorsRef: "jichodo-74060"
    },
    {
      id: "jichodo-54110", maker: "jichodo", displayName: "54110 空調服(R)ベスト（フード付）",
      type: "vest", brand: "Jawin",
      fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["SS", "S", "M", "L", "LL", "EL", "4L", "5L"],
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-VEST", colorsRef: "jichodo-jawin-541x"
    },
    {
      id: "jichodo-54140", maker: "jichodo", displayName: "54140 空調服(R)ベスト",
      type: "vest", brand: "Jawin",
      fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["SS", "S", "M", "L", "LL", "EL", "4L", "5L"],
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-VEST", colorsRef: "jichodo-jawin-541x"
    },
    {
      id: "jichodo-87070", maker: "jichodo", displayName: "87070 空調服(R)半袖ジャケット",
      type: "short", brand: "JICHODO",
      fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["SS", "S", "M", "L", "LL", "EL", "4L", "5L"],
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-S", colorsRef: "jichodo-87070"
    },

    /* --- サンエス 空調風神服（2026-12-11 追加。計画書 6-2 ⑨）---
       型番・袖丈・サイズは公式ショップの SKU とタグ。
       ⚠️ `fanMount` は全件 null。この10型番には `サイド` / `バック` のタグが無い（無い＝背面ではない）。
       ⚠️ `generation` も null。年式タグ（2023SS〜）が付いていない。 */
    {
      id: "sunes-kf91400", maker: "sunes", displayName: "KF91400 長袖ワークブルゾン",
      type: "long", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf91400", colorsRef: "sunes-kf914xx"
    },
    {
      id: "sunes-kf91450", maker: "sunes", displayName: "KF91450 半袖ワークブルゾン",
      type: "short", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf91450", colorsRef: "sunes-kf914xx"
    },
    {
      id: "sunes-kf91490", maker: "sunes", displayName: "KF91490 ベスト",
      type: "vest", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf91490", colorsRef: "sunes-kf914xx"
    },
    {
      id: "sunes-kf90470", maker: "sunes", displayName: "KF90470 長袖ワークブルゾン",
      type: "long", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf90470", colorsRef: "sunes-kf9047x"
    },
    {
      id: "sunes-kf95950", maker: "sunes", displayName: "KF95950 半袖ブルゾン",
      type: "short", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf95950", colorsRef: "sunes-kf959xx"
    },
    {
      id: "sunes-kf95900", maker: "sunes", displayName: "KF95900 長袖ブルゾン",
      type: "long", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf95900", colorsRef: "sunes-kf959xx"
    },
    {
      id: "sunes-kf95990", maker: "sunes", displayName: "KF95990 ベスト",
      type: "vest", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf95990", colorsRef: "sunes-kf95990"
    },
    {
      id: "sunes-kf100", maker: "sunes", displayName: "KF100 チタン加工半袖ブルゾン",
      type: "short", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf100", colorsRef: "sunes-kf10x"
    },
    {
      id: "sunes-kf101", maker: "sunes", displayName: "KF101 チタン加工長袖ブルゾン",
      type: "long", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["M", "L", "LL", "3L", "4L", "5L"],
      source: "sun-s.work/products/kf101", colorsRef: "sunes-kf10x"
    },
    {
      id: "sunes-kf102", maker: "sunes", displayName: "KF102 チタン加工ベスト",
      type: "vest", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "LL", "3L", "4L", "5L", "6L", "8L"],
      source: "sun-s.work/products/kf102", colorsRef: "sunes-kf10x"
    },

    /* --- COVELL（2026-12-11 追加。計画書 6-2 ⑩）---
       色を共有する型番（G2 / CX-G3 / P004 など）は採取した代表の3型番だけ載せる。
       fanMount・generation は公式に記載が無く null。 */
    {
      id: "covell-p003", maker: "covell", displayName: "P003 半袖（綿100%）",
      type: "short", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "LL", "3L", "4L", "5L", "6L", "7L"],
      source: "g-b-z.co.jp/products/空調服-服のみ-半袖-綿100", colorsRef: "covell-p003", colorCodeOnly: true
    },
    {
      id: "covell-g1", maker: "covell", displayName: "G1 フード付きベスト",
      type: "vest", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "LL", "3L", "4L", "5L", "6L", "7L"],
      source: "g-b-z.co.jp/products/空調服-g1フード付きベスト", colorsRef: "covell-g1", colorCodeOnly: true
    },
    {
      id: "covell-p002", maker: "covell", displayName: "P002 ベスト",
      type: "vest", fanMount: null, generation: null, fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "LL", "3L", "4L", "5L", "6L", "7L"],
      source: "g-b-z.co.jp/products/covell-空調服ベスト", colorsRef: "covell-p002", colorCodeOnly: true
    }
  ],

  fans: [
    {
      id: "burtle-ac10-1",
      maker: "burtle",
      displayName: "AC10-1 ファンユニット",
      generation: 2026,
      colors: [
        { id: "35", name: "ブラック", hex: "#2B2F30", guardHex: null, hexStatus: "sampled", from: "iwaki-uni" }
      ]
    },
    {
      id: "burtle-ac10-2",
      maker: "burtle",
      displayName: "AC10-2 カラーファンユニット",
      generation: 2026,
      /* AC10-2 は全色が単色（2026-08-11 に実物画像で確認）。
         ファンガードの黒い AIRCRAFT 文字と黄色ロゴを柄と読み違えていたのを訂正。 */
      colors: [
        { id: "64", name: "アーバンブラック",   hex: "#343338", guardHex: null, hexStatus: "sampled", from: "outletusa" },
        { id: "67", name: "マーリン",           hex: "#29C0D1", guardHex: null, hexStatus: "sampled", from: "warabiueda1968" },
        { id: "70", name: "スパイダーレッド",   hex: "#9D202E", guardHex: null, hexStatus: "sampled", from: "kougushop" },
        /* メタリックゴールドは「黒いリング + 金色の BURTLE 文字」で、金色の面が存在しない。
           色名が指しているのは本体色ではなくレタリング。本体 #303133 は正しい採取値で、
           金は文字の芯からサンプリングした。単色 HEX 1つでは表現できない色の実例。 */
        { id: "72", name: "メタリックゴールド", hex: "#322826", guardHex: null,
          letteringHex: "#B2956D", hexStatus: "sampled", from: "amazon 1500px",
          note: "本体は黒のラメ入り。金色はリングの BURTLE 文字部分のみ" },
        { id: "90", name: "ハニーピンク",       hex: "#E84272", guardHex: null, hexStatus: "sampled", from: "takahashihonsha" },
        { id: "99", name: "オーシャンブルー",   hex: "#21406C", guardHex: null, hexStatus: "sampled", from: "design-works" }
      ]
    },
    /* 旧世代ファン。色データがある機種のみ載せる（推測で埋めない）。
       これを入れないと 🔴 判定と ※2 の経路が一度も画面に出ない。 */
    {
      id: "burtle-ac09-2",
      maker: "burtle",
      displayName: "AC09-2 カラーファンユニット",
      generation: 2025,
      source: "uniformnext 03-ac092 / michioshop 305accf",
      /* 5色とも occ-netshop / vivahome から採取（撮影条件が揃っているぶん色の関係が安定） */
      colors: [
        { id: "64", name: "アーバンブラック",   hex: "#232429", guardHex: null, hexStatus: "sampled", from: "vivahome" },
        { id: "72", name: "メタリックゴールド", hex: "#AE8C2B", guardHex: null, hexStatus: "sampled", from: "occ-netshop" },
        { id: "86", name: "レッド",             hex: "#B11314", guardHex: null, hexStatus: "sampled", from: "occ-netshop" },
        { id: "56", name: "ミドルグレー",       hex: "#606F74", guardHex: null, hexStatus: "sampled", from: "occ-netshop" },
        { id: "19", name: "ザック",             hex: "#688B6D", guardHex: null, hexStatus: "sampled", from: "occ-netshop" }
      ]
    },
    {
      id: "burtle-ac08-2",
      maker: "burtle",
      displayName: "AC08-2 カラーファンユニット",
      generation: 2024,
      source: "uniformnext 03-ac082",
      /* 2024年モデルは市場からほぼ消えており、単品画像が残っていない色がある。
         アーバンブラックとジェットパープルは楽天に画像が無く未採取。 */
      /* 4色とも採取済み。楽天に画像が無かった 64 / 76 は Amazon のカラー別ページから
         落とした画像（refs/）で採った。 */
      colors: [
        { id: "64", name: "アーバンブラック",   hex: "#2E2A27", guardHex: null, hexStatus: "sampled", from: "amazon(refs)" },
        /* 同じ「マーリン」でも AC10-2（2026）は単色のターコイズ、
           AC08-2（2024）はオリーブのカモフラ。色名は年式をまたいで同一を意味しない。
           また AC08-2 のメタリックゴールドは実際に金色のリングで、AC10-2 の
           「黒地に金文字」とは別物。年式で中身が変わる例が同じ機種内に2つある。 */
        { id: "67", name: "マーリン", hex: null, guardHex: null, hexStatus: "sampled",
          from: "happyandhappy",
          pattern: { template: "blob-camo", colors: [
            { hex: "#49423D", ratio: 0.514 },
            { hex: "#797163", ratio: 0.258 },
            { hex: "#D9CEBA", ratio: 0.228 }
          ]},
          patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" },
        { id: "72", name: "メタリックゴールド", hex: "#C28B4B", guardHex: null, hexStatus: "sampled", from: "happyandhappy" },
        { id: "76", name: "ジェットパープル",   hex: "#644F9E", guardHex: null, hexStatus: "sampled", from: "amazon(refs)" }
      ]
    },

    /* --- 空調服(R) ブランドのファン（2026-08-12 追加。計画書 6-2 ⑧）---
       自重堂の公式ショップ PRD-AIR-ACC から色番・公式カラー名を取得。**ウェアには色番が無いのに
       デバイスにはある。**同じ会社の中でもウェアとデバイスで色データの持ち方が違う。

       ⚠️ **互換表は未取得。**バッテリー側（BT25211 / BT23211 / BT23231 など）も、公式の
       対応表を入手していないので `batteries` と `compatibility` には入れていない。電圧は
       商品名に書かれているが、そこから対応関係を組み立てるのは 6-3' の第1層（公表マトリクスの
       転記）ではなく本サイトの推論になる。**推論を一次情報の上に置かない。**
       結果としてこのファンは判定が常に 🟡（不明）になる。沈黙を OK と読ませないための仕様どおり。 */
    {
      id: "kuchofuku-fa25112",
      maker: "kuchofuku",
      displayName: "FA25112 ワンタッチファン（25V）",
      generation: null,
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-ACC",
      colors: [
        { id: "K50", name: "グレー",   hex: "#D8D8D0", guardHex: null, hexStatus: "sampled", from: "mirai100" },
        { id: "K90", name: "ブラック", hex: "#19181E", guardHex: null, hexStatus: "sampled", from: "cocodecow" },
        { id: "N50", name: "ブルー",   hex: "#2B2D78", guardHex: null, hexStatus: "sampled", from: "mirai100" }
      ]
    },
    {
      id: "kuchofuku-fa01012",
      maker: "kuchofuku",
      displayName: "FA01012 ワンタッチファン（14.4V）",
      generation: null,
      source: "jichodo-shop.co.jp/view/category/PRD-AIR-ACC",
      /* この型番は公式ショップ上は K50 / K90 / K70 / R70 の4色。**採取したのは K70 と R70 の2色**
         （K50 / K90 は FA25112 で採ってある）。色番が同じでも別世代の成型色が同じとは限らないので、
         **実測していない2色はここに載せない**（6-5: 空欄を空欄のまま出す）。 */
      colors: [
        { id: "K70", name: "チャコールグレー", hex: "#5F6058", guardHex: null, hexStatus: "sampled", from: "namefree" },
        { id: "R70", name: "レッド",           hex: "#D2483E", guardHex: null, hexStatus: "sampled", from: "mirai100" }
      ]
    },

    /* --- COVELL のファン（2026-12-11 追加。計画書 6-2 ⑩）---
       色名は公式ショップの option（ファンには公式の色名がある）。id は英字スラッグ。
       ⚠️ **互換は未設計。**8〜36V 可変・自社完結で、6-3' の (battery, fan) 列挙をどう当てるか
       決めていないので `batteries` / `compatibility` には入れていない → 判定は常に 🟡。
       オレンジは先方のデータでレッドと同じ画像を指しているため、公式画像ではなく
       sungarden の出品画像（大きく写ったファン）から採った。色相だけ見ると赤寄りだが、
       レッド（covell の画像で深い赤）よりはるかに明るく、採った本人がオレンジと確認している。 */
    {
      id: "covell-fan36",
      maker: "covell",
      colorIdIsSlug: true,
      displayName: "36V ファン（2026）",
      generation: 2026,
      source: "g-b-z.co.jp",
      colors: [
        { id: "black-pattern", name: "ブラック柄付き", hex: "#151424", guardHex: null, hexStatus: "sampled", from: "公式画像" },
        { id: "black",  name: "ブラック", hex: "#423F46", guardHex: null, hexStatus: "sampled", from: "公式画像" },
        /* ホワイトは載せない（2026-12-11 ユーザー判断）。楽天の直リンクが G2 ウェアの出品に当たり、
           直すより外すほうを選んだ。HEX は #ECECEC（公式画像）で採取済み。戻すときはこの値を使う。 */
        /* 初回の #4E0411 は表面の六角形の凹みの影を拾っていた。拡大して面で採り直した値 */
        { id: "orange", name: "オレンジ", hex: "#F75F5C", guardHex: null, hexStatus: "sampled", from: "sungarden" },
        { id: "red",    name: "レッド",   hex: "#BD282A", guardHex: null, hexStatus: "sampled", from: "covell" },
        { id: "pink",   name: "ピンク",   hex: "#F4CCCC", guardHex: null, hexStatus: "sampled", from: "公式画像" },
        { id: "purple", name: "パープル", hex: "#6A52B0", guardHex: null, hexStatus: "sampled", from: "公式画像" },
        { id: "yellow", name: "イェロー", hex: "#FFE685", guardHex: null, hexStatus: "sampled", from: "公式画像" }
      ]
    }
  ],

  batteries: [
    { id: "burtle-ac10",  maker: "burtle", displayName: "AC10",  generation: 2026, voltage: "30V", charger: "AC10-3" },
    { id: "burtle-ac09",  maker: "burtle", displayName: "AC09",  generation: 2025, voltage: "24V", charger: "AC09-3" },
    { id: "burtle-ac08",  maker: "burtle", displayName: "AC08",  generation: 2024, voltage: "22V", charger: "AC380" },
    { id: "burtle-ac360", maker: "burtle", displayName: "AC360", generation: 2023, voltage: "19V", charger: "AC380" },
    { id: "burtle-ac300", maker: "burtle", displayName: "AC300", generation: 2022, voltage: "17V", charger: "AC330" }
  ],

  /* 計画書 6-3' — 軸を持たないペア列挙。判定はこの表の引き当てのみで行う。
   * 表に無いペアは「不明」→ 🟡。沈黙を OK と解釈しない。
   *
   * status: "ok" | "ok_note"(※2 性能差) | "conditional"(設定変更で可) | "assist"(要補助パーツ) | "ng"
   *
   * 6-3'-2（サンエス検証）で判明した拡張予定。**サンエスの色データが揃うまで実装しない**:
   *   - qty          … 必要なバッテリー数（EF92462R = ○×2）
   *   - simultaneous … ファンとペルチェの同時出力可否
   *   - pairType     … (battery,fan) 以外に (battery,wear) の型が要る（ペルチェ式）
   * いずれも判定ロジックの分岐ではなくデータ側で表現する（軸を作らない原則を維持）。 */
  compatibility: [
    /* 2026 バッテリー × 2026 ファン */
    { battery: "burtle-ac10",  fan: "burtle-ac10-1", status: "ok", cable: "AC10-4", source: "kyocera" },
    { battery: "burtle-ac10",  fan: "burtle-ac10-2", status: "ok", cable: "AC10-4", source: "kyocera" },

    /* 旧バッテリー × 2026 ファン = 公式に ○（AC320 で使用可能）。互換は非対称で、
       逆向き（AC10 バッテリー → 旧ファン）は公式表で「—」＝非対応。 */
    { battery: "burtle-ac09",  fan: "burtle-ac10-1", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac09",  fan: "burtle-ac10-2", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac08",  fan: "burtle-ac10-1", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac08",  fan: "burtle-ac10-2", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac360", fan: "burtle-ac10-1", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac360", fan: "burtle-ac10-2", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac300", fan: "burtle-ac10-1", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },
    { battery: "burtle-ac300", fan: "burtle-ac10-2", status: "ok", cable: "AC320", source: "kyocera", note: "AC320 で使用可能" },

    /* AC10 バッテリー → 旧世代ファンは公式表で「—」= 非対応。互換の非対称性の核心。 */
    { battery: "burtle-ac10", fan: "burtle-ac09-2", status: "ng", cable: null, source: "kyocera",
      note: "AC10（30V）バッテリーから旧世代ファンへは対応していません（公式互換表で「—」）" },
    { battery: "burtle-ac10", fan: "burtle-ac08-2", status: "ng", cable: null, source: "kyocera",
      note: "AC10（30V）バッテリーから旧世代ファンへは対応していません（公式互換表で「—」）" },

    /* 旧バッテリー × 旧ファン。同世代は ○、世代がずれると ○ + ※2（性能差）。 */
    { battery: "burtle-ac09",  fan: "burtle-ac09-2", status: "ok",      cable: "AC320", source: "kyocera" },
    { battery: "burtle-ac08",  fan: "burtle-ac08-2", status: "ok",      cable: "AC320", source: "kyocera" },
    { battery: "burtle-ac09",  fan: "burtle-ac08-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },
    { battery: "burtle-ac08",  fan: "burtle-ac09-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },
    { battery: "burtle-ac360", fan: "burtle-ac09-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },
    { battery: "burtle-ac360", fan: "burtle-ac08-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },
    { battery: "burtle-ac300", fan: "burtle-ac09-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },
    { battery: "burtle-ac300", fan: "burtle-ac08-2", status: "ok_note", cable: "AC320", source: "kyocera",
      note: "互換性あり（※2 使用時間・風量は同年モデル使用時と異なります）" },

    /* UI からは選べないが公式表にある事実（AC310 は色データが無いため未掲載）。 */
    { battery: "burtle-ac300", fan: "burtle-ac310", status: "ok", cable: "AC320", source: "kyocera" }
  ],

  sources: {
    kyocera: {
      label: "京セラ インダストリアルツールズ バートルデバイスサポート（一次）",
      url: "https://www.kyoceraindustrialtools-burtle-device-support.jp/manuals/"
    }
  }
};
