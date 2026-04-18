/* ================================================================
 * config.js — App config / constants
 * GPT-5.5 大予想 2026.04.19 — Spud Dossier
 * ================================================================ */

window.SPUD = window.SPUD || {};

SPUD.CONFIG = {
  version: "2026.04.19",
  title: "GPT-5.5 大予想 — Spud Dossier",
  authoringModel: "Opus 4.7",
  totalChapters: 14,
  sourcesCount: 100,

  // Calendar config for release window section
  calendar: {
    year: 2026,
    month: 4,           // April
    firstWeekday: 3,    // Wed (0=Sun)
    daysInMonth: 30,
    today: 19,
    windowDays: [14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30],
    events: {
      26: "Soraウェブ終了",
    }
  },

  // Scroll settings
  scroll: {
    navScrolledThreshold: 20,
    backTopThreshold: 400,
    revealRootMargin: "0px 0px -12% 0px"
  },

  // Share settings
  share: {
    defaultText: "GPT-5.5の大予想 2026年4月19日 ― 「Spud」と呼ばれる次世代基盤モデルの全貌",
  }
};

SPUD.CHAPTERS = [
  { id: "hero",          num: "00", label: "序章 ― 奇妙な春" },
  { id: "ch-context",    num: "01", label: "出発点 ― GPT-5の系譜" },
  { id: "ch-leak",       num: "02", label: "Spudリークの衝撃" },
  { id: "ch-agi",        num: "03", label: "AGI 70〜80%発言" },
  { id: "ch-arch",       num: "04", label: "アーキテクチャ予想" },
  { id: "ch-capability", num: "05", label: "能力の輪郭" },
  { id: "ch-release",    num: "06", label: "リリース予測" },
  { id: "ch-naming",     num: "07", label: "5.5 vs 6.0 命名論争" },
  { id: "ch-sora",       num: "08", label: "Sora撤退の象徴性" },
  { id: "ch-superapp",   num: "09", label: "統合スーパーアプリ" },
  { id: "ch-rivals",     num: "10", label: "競合状況 2026春" },
  { id: "ch-skeptic",    num: "11", label: "懐疑論の系譜" },
  { id: "ch-pricing",    num: "12", label: "価格とビジネス" },
  { id: "ch-signals",    num: "13", label: "リリース確認の3信号" },
  { id: "ch-conclusion", num: "14", label: "結論 ― 節目の春" }
];
