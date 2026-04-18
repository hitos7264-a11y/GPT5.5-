# GPT-5.5 の大予想 2026年4月19日 — Spud Dossier

> コードネーム「**Spud**」と呼ばれるOpenAI次世代基盤モデルの全貌を、
> **2026年4月19日時点で語れることのすべて**。
> **スマートフォンに特化したUI**で構築された、読み物型レポート・ウェブサイト。

---

## 🎯 プロジェクトの目的

アップロードされた2つのテキストファイル(本文 ~30KB + 出典一覧 ~16KB)を
**徹底的に読み込み、知識として完全吸収した上で**、
その内容を**スマホで最高に気持ちよく読める**Webサイトに仕立てること。

- **画像は一切不使用**(要件)。ヒーロー/セクション背景・図解はすべて
  CSS/SVG/タイポグラフィ/アニメーションで構築。
- 情報の欠落ゼロを原則として、原文の**14章全体**を章ごとに再編集。
- レポート内で言及されている重要概念をそれぞれ**独立UI部品**として可視化。

---

## ✨ 完成機能一覧

### 1. メインページ `index.html`
14章のすべてを専用UIで実装:

| 章 | タイトル | 主要ビジュアル部品 |
|----|---------|-------------------|
| **HERO** | 序章 ― 奇妙な春 | 3色オーブ / グリッド / 70〜80% / Stargate 1.2GW カウント / 流れるTicker |
| 01 | 出発点 ― GPT-5の系譜 | GPT-5 → 5.1 → 5.2 → 5.3 → 5.4 → Spud のバーティカルタイムライン |
| 02 | Spudリークの衝撃 | The Information Scoopカード / Altman・Brockman発言カード / 「Big Model Smell」コンセプトカード |
| 03 | AGI 70〜80%発言 | アニメーションAGIゲージ / Takeoff 3段ロケット図解 |
| 04 | アーキテクチャ予想 | MoE(8エキスパート・自動ハイライト) / Omnimodal 6方向ハブ / Stargate統計パネル |
| 05 | 能力の輪郭 | 時間軸バー3本 / 6種capabilityカード / 「これまでと違う何か」ミステリーカード |
| 06 | リリース予測 | Polymarket/Manifold 確率バー / **2026年4月カレンダー(JS自動生成)** / 2解釈カード |
| 07 | 5.5 vs 6.0 命名論争 | 2側対決UI + 確信度プログレスバー |
| 08 | Sora撤退の象徴性 | Webアプリ終了/API終了 2段タイムライン / **$15M vs $2M** コストショックパネル |
| 09 | 統合スーパーアプリ | 中心にSpud軌道、ChatGPT/Codex/Atlas 3アーム / 4段flow-stepダイアグラム |
| 10 | 競合状況 2026春 | Claude/Gemini/GPT-5.4/Grok/DeepSeek/Mythos 6枚カード + SWEベンチ棒グラフ |
| 11 | 懐疑論の系譜 | Webiano / Building Creative Machines / Gary Marcus の3枚警告カード / 匿名テスターXカード |
| 12 | 価格とビジネス | 現価格 vs Spud予想価格 / $25B/年カード / 3層課金構造 |
| 13 | リリース確認の3信号 | 公式ブログ / APIカタログ / システムカード の3信号 |
| **14** | 結論 ― 節目の春 | グラデーションボーダー要約 / 4本柱まとめ / 最終言 + 「Opus 4.7 / 2026.04.19」クレジット |

### 2. サブページ (7ページ)

| URL | 内容 |
|-----|------|
| `sources.html` | **出典一覧** ― 13カテゴリに整理した約100件のソースリンク(公式/一次/報道/コミュニティ/動画 等) |
| `glossary.html` | **用語集** ― Spud, Big Model Smell, MoE, Omnimodal, Stargate, Takeoff, ELIZA効果, GPQA Diamond 他 24語 |
| `timeline.html` | **フル・タイムライン** ― 2025.08.07 GPT-5ローンチ → 2026.09.24 Sora API終了までの19イベント |
| `quotes.html` | **発言集** ― Brockman 6件 / Altman 3件 / Gary Marcus 3件 / 匿名テスター 1件 を文脈付きで |
| `compare.html` | **モデル比較表** ― GPT-5.4 / Claude 4.6 / Gemini 3.1 / Grok 4.20 / Spud予想 の14項目比較(横スクロール可) |
| `scenarios.html` | **シナリオ分岐** ― 5.5本命(48%) / GPT-6(24%) / 遅延(18%) / 失望(10%) の4シナリオ + 判定手がかり |
| `faq.html` | **FAQ** ― Spudとは何か、いつ出るか、AGIに近づいているのか等 **よくある15の疑問** |

### 3. UIの特色 (スマホ特化)

- **ステータスバー**風の固定ヘッダー(リアルタイム時計/LIVE DOSSINDICATOR/電池/Wi-Fi)
- **ドロワーメニュー**(14章 + 5つのサブページリンク / セクション自動ハイライト)
- **ローディング画面**(進捗バー + コマンドライン風メッセージ)
- **読書プログレスバー**(ナビ下部に現在進行度を表示)
- **シェアシート**(ネイティブWeb Share API優先、フォールバックでX/FB/LINE/URLコピー)
- **戻る↑ボタン**(スクロール400px超で浮上)
- **トースト通知**(コピー完了時等)
- **触覚フィードバック**(対応端末で `navigator.vibrate`)
- **Intersection Observer**による各種カウンターアニメ(AGIゲージ、市場確率バー等)
- **MoEエキスパート**がリアルタイムで点滅切替
- **セーフエリア対応**(iPhone notch / home indicator)
- **prefers-reduced-motion** 自動対応

---

## 🗂 プロジェクト構造

```
.
├── index.html              メインページ (14章 / 約60KB)
├── sources.html            出典一覧 (100+件) 
├── glossary.html           用語集 (24語)
├── timeline.html           フル・タイムライン (19イベント)
├── quotes.html             発言集
├── compare.html            モデル比較表
├── scenarios.html          シナリオ分岐
├── faq.html                FAQ
├── README.md               このファイル
│
├── css/
│   ├── variables.css       デザイントークン(色/フォント/余白/影)
│   ├── reset.css           モダンリセット
│   ├── base.css            ベース組版・背景グラデ
│   ├── layout.css          章見出し/リード文/aside-card/fact-block
│   ├── components.css      quote-card / concept-card / mystery-card / scoop-card
│   ├── navigation.css      status-bar / top-nav / drawer / progress
│   ├── hero.css            ヒーロー (orbs/grid/scanline/ticker/specs)
│   ├── timeline.css        版タイムライン (ドット/バッジ/flagship)
│   ├── spud.css            AGIゲージ + Takeoff 3段ロケット
│   ├── architecture.css    MoE / Omnimodal(6方向) / Stargate
│   ├── capabilities.css    時間軸バー + capability 6カード
│   ├── release.css         予測市場バー + カレンダー + 2解釈カード
│   ├── naming.css          5.5 vs 6 対決UI
│   ├── sora.css            Sora終了タイムライン + コストショック
│   ├── superapp.css        Spud核 + 3アーム + flow-step
│   ├── competition.css     rival-card 6枚 + bench-table
│   ├── skepticism.css      3懐疑論カード + 匿名テスター
│   ├── pricing.css         pricing/forecast/3層課金
│   ├── signals.css         3信号カード
│   ├── conclusion.css      結論章・4本柱・最終言
│   ├── footer.css          フッター/back-top/share-sheet/toast
│   ├── animations.css      ローディング/reveal/stagger
│   ├── utilities.css       レスポンシブ/ユーティリティ
│   └── subpages.css        サブページ共通スタイル
│
├── js/
│   ├── config.js           定数 (章リスト/カレンダー/閾値)
│   ├── utils.js            $/$$/animateNumber/throttle/debounce/vibrate
│   ├── loading.js          ローディング画面プログレス
│   ├── clock.js            ステータスバー時計
│   ├── navigation.js       スクロール時のナビ背景
│   ├── drawer.js           ドロワー開閉 + セクションIntersectionObserver
│   ├── scroll-progress.js  読書プログレスバー
│   ├── reveal.js           Scroll-reveal + AGIゲージ/市場バー発火
│   ├── calendar.js         2026年4月カレンダー描画
│   ├── counters.js         MoEエキスパート点滅
│   ├── share.js            ネイティブShare + フォールバックシート
│   ├── back-top.js         戻る↑ボタン
│   └── main.js             Smooth scroll + コンソールWelcome
│
└── source/                 元のアップロード資料(バックアップ)
    ├── gpt55_prediction.txt
    └── sources.txt
```

---

## 📊 データ・構造

本サイトは**静的サイト**であり、データベースは使用していません。
各サブページ(出典一覧/用語集/タイムライン/発言集/比較/シナリオ/FAQ)は、
アップロードされた**2つのテキストファイルの内容を100%内包**して
個別HTMLとして静的に展開しています。

---

## 🚢 デプロイ

サイトを公開するには、**Publish タブ** から1クリックで公開できます。
Publish タブがすべてのデプロイ処理を自動で実行し、ライブURLを提供します。

---

## 🧭 公開URLマップ(相対パス)

| Path | 内容 |
|------|------|
| `/` または `/index.html` | メインの14章レポート |
| `/sources.html` | 出典一覧(100+件) |
| `/glossary.html` | 用語集(24語) |
| `/timeline.html` | フル・タイムライン |
| `/quotes.html` | 発言集 |
| `/compare.html` | モデル比較表 |
| `/scenarios.html` | シナリオ分岐 |
| `/faq.html` | FAQ |

### メインページ内アンカー

`index.html#ch-context` / `#ch-leak` / `#ch-agi` / `#ch-arch` / `#ch-capability` /
`#ch-release` / `#ch-naming` / `#ch-sora` / `#ch-superapp` / `#ch-rivals` /
`#ch-skeptic` / `#ch-pricing` / `#ch-signals` / `#ch-conclusion`

---

## 🎨 デザインの思想

- **スマホ特化**: max-width 560px を基本に、360px以下でも崩れない。
- **ダーク&シネマティック**: Spudにふさわしい深夜のドシエ(dossier)感。
- **ネオン・アクセント**: Spud Blue / Cyan / Magenta / Amber / Green の5色を
  概念ごとに使い分け(AGI=spud色、金融=green、警告=amber、失望/危機=red…)。
- **モノスペースの数値**: JetBrains Mono / Space Grotesk の使い分けで
  「リーク風・技術文書風」の質感を演出。
- **画像ゼロ**: ただしカロリーは満点。CSSグラデ/border/疑似要素/SVG icons(FontAwesome)で
  すべての視覚要素を構築。

---

## 🧩 使用ライブラリ(CDN)

- **Google Fonts**: Inter / JetBrains Mono / Noto Sans JP / Zen Kaku Gothic New / Space Grotesk
- **Font Awesome 6.4.2** (jsdelivr)

※ Chart.js等は使用せず、バーチャート/ゲージは純CSSで実装。

---

## 🗓 まだ実装していない/将来の拡張

- **多言語対応** (現在は日本語のみ)
- **PWA化** (manifest.json / service worker / オフライン対応)
- **暗→明 テーマ切替** (現在ダークモード固定)
- **目次モーダル**(ドロワー以外のTOC UI)
- **フォント選択**(OS系/読書系の切替)
- **テキスト読み上げ**(Web Speech API)
- **印刷用専用スタイル**の最適化(現時点では簡易版のみ)
- **実際のシェアOG画像**生成(現在はテキスト共有のみ)

---

## 🎁 メタ情報

- **作成日**: 2026.04.19
- **執筆モデル**: Opus 4.7 (原典内で指定)
- **総章数**: 14章 + HERO
- **出典数**: 100+件
- **総HTML**: 約160KB (8ページ合計)
- **総CSS**: 約110KB (24ファイル)
- **総JS**: 約20KB (13ファイル)

---

## ⚠️ 免責

本サイトは、2026年4月19日時点でアクセス可能な**公開情報源の精読・クロスチェックに基づく
予想レポート**であり、OpenAIの公式発表ではありません。
登場するバージョン番号や日付の一部は将来推定・シナリオを含みます。

> 「ラベルよりも中身で語らせてほしい」
> — Greg Brockman
