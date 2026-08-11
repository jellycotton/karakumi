/* 空調服シミュレーター — 製品データ（Phase 1 プロトタイプ）
 *
 * これは「データのみ」のファイル。ロジックを書かないこと（計画書 2-1 の設計制約:
 * 年次更新は JSON 編集のみで完結する）。file:// で開けるよう JS で包んでいるだけで、
 * HTTP 配信に移す段階で products.json + fetch() に置き換える。
 *
 * hexStatus:
 *   "provisional" … 仮置き。公式・販売店ともに HEX 非公表のため未確定（計画書 6-2）
 *   "sampled"     … アフィリエイト API 画像からサンプリング済（未着手）
 *   null          … 柄物などで単色 HEX に落ちないもの
 */
window.PRODUCTS = {
  meta: {
    updatedAt: "2026-08-11",
    note: "色は販売店の商品画像から採取した参考値。実物の生地色・成型色とは異なる。" +
          " hexStatus が provisional のものは未採取の仮置き。"
  },

  makers: [
    { id: "burtle", name: "バートル", series: "AIRCRAFT" }
  ],

  /* カラーウェイはシリーズ単位で共通（AC1191 / AC1194 / AC1196 が同一6色であることを
     2026-08-11 に確認）。型番ごとに色を重複定義すると、色追加のたびに3箇所直すことになる。 */
  /* hex は tools/build_color_picker.py が生成するピッカーで、商品画像から
     人が身頃をクリックして採取した値（2026-08-11）。実物の生地色ではないため
     2-2 の免責（参考表示・公式カラー名併記・実物確認へ誘導）は必須。
     accentHex（肩ヨークの配色切替）は未採取 → null で身頃色を流用する。 */
  colorways: {
    "burtle-ac119x": [
      /* accentHex（肩ヨーク）は全色共通。cocoterrace の単品写真から採取。
     手採取値 #040605 はほぼ純黒で影を拾っていたため、暗部の中央値 #161C1C と
     上位30% #2F3437 の中間を採った。黒でも真っ黒には見えないのが実物。 */
      { id: "3",  name: "ネイビー",         hex: "#152437", accentHex: "#22282A", hexStatus: "sampled", from: "design-works" },
      { id: "5",  name: "シルバー",         hex: "#C2CBD0", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      { id: "42", name: "ロイヤルブルー",   hex: "#006FB7", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      { id: "63", name: "アーミーグリーン", hex: "#304A41", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      { id: "98", name: "カーディナル",     hex: "#B91828", accentHex: "#22282A", hexStatus: "sampled", from: "bike-man" },
      /* 柄物。配色は実物画像から採取（地71.7% / 線10.0% / 中間18.4%）、形はテンプレート近似。
         「ホワイトカモ」だが地は黒。名前から色を推測すると真逆になる実例。 */
      { id: "58", name: "ホワイトカモ", hex: null, accentHex: null, hexStatus: "sampled",
        from: "design-works",
        pattern: { template: "outline-camo", ground: "#1C2028", ink: "#F3F4F4", inkRatio: 0.10 },
        patternNote: "柄の形はイメージです（配色は実物の商品画像から採取）。実際の柄は公式・販売店の商品画像でご確認ください" }
    ]
  },

  wears: [
    {
      id: "burtle-ac1194",
      maker: "burtle",
      displayName: "AC1194 フーディベスト",
      type: "vest",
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
      generation: 2026,
      fanHoleDiameterMm: null,
      sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
      source: "uniformnext.com/work-uniform/product/03-ac1191/",
      colorsRef: "burtle-ac119x"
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
    }
  ],

  batteries: [
    { id: "burtle-ac10",  displayName: "AC10",  generation: 2026, voltage: "30V", charger: "AC10-3" },
    { id: "burtle-ac09",  displayName: "AC09",  generation: 2025, voltage: "24V", charger: "AC09-3" },
    { id: "burtle-ac08",  displayName: "AC08",  generation: 2024, voltage: "22V", charger: "AC380" },
    { id: "burtle-ac360", displayName: "AC360", generation: 2023, voltage: "19V", charger: "AC380" },
    { id: "burtle-ac300", displayName: "AC300", generation: 2022, voltage: "17V", charger: "AC330" }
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
