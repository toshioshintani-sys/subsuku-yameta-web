import { POST_BY_SLUG } from './posts';
import { SERVICES } from './services';
import { BIAS_GAME_BY_ID } from './biasGames';

// サービスページ ⇔ 記事の相互内部リンク（2026-07-25）
//
// 背景：GSCで「figma 解約方法」90回表示/0クリック・平均掲載順位14位のように、
// 表示は取れているのに順位が上がりきらないサービスページが多数ある一方、
// 記事(40本)とサービスページ(67件)の間に内部リンクが一本も無かった。
// 内部リンクは自サイト内でオーソリティを流し込める数少ない手段であり、
// discovery型チャネル（X/Pinterest/Threads＝2026-07-25に失敗確定）と違って
// 外部プラットフォームに依存せず、コストゼロで実行できる。
//
// 設計：67サービス×40記事を手書きで対応付けると保守できないため、
// (1)個別指定 →(2)難易度ルール →(3)カテゴリルール →(4)全サービス共通
// の順に積み上げ、重複を除いて上位N件を返す。記事が増えても表だけ直せばよい。

// (1) 個別マッピング：そのサービス固有の深い記事があるものだけ
const BY_SERVICE = {
  'microsoft-365': ['microsoft365-vs-perpetual-office'],
  'adobe-cc': ['adobe-cc-to-buyout-alternative'],
  netflix: ['graduated-netflix-tried-flower-subscription'],
  spotify: ['graduated-spotify-tried-coffee-subscription'],
  dazn: ['world-cup-2026-where-to-watch-free'],
  'abema-premium': ['world-cup-2026-where-to-watch-free'],
  // 検索の上位3ページ：ページの内容に直結する記事を先頭に固定（2026-12-06 内部リンク強化 A）
  '1password': ['how-to-survive-retention-screen', 'why-cant-cancel', 'app-vs-browser-billing'],
  evernote: ['sunk-cost-subscription-timing', 'when-to-cancel'],
  nikkei: ['family-budget-review-order'],
  'chatgpt-plus': ['chatgpt-claude-gemini-compare-cancel'],
  'claude-pro': ['chatgpt-claude-gemini-compare-cancel'],
  'gemini-advanced': ['chatgpt-claude-gemini-compare-cancel'],
  'perplexity-pro': ['chatgpt-claude-gemini-compare-cancel'],
};

// (5) 循環枠：「なぜ解約しそびれるのか」の心理・お金の記事。どのサービスからも読んで違和感がなく、
// サービス側のリンクが無くて記事ページへの内部リンクが1本しかなかった記事に、サービスごとに順番に流す。
// （2026-11-28 改善案2）
const ROTATION = [
  'late-night-impulse-subscribe',
  'free-trial-commitment-reciprocity',
  'mystery-charge-subscription-lookup',
  'credit-statement-ostrich-double-charge',
  'month-end-deadline-effect-subscription',
  'subscription-campaign-scarcity-bias',
  'coupon-deadline-sunk-cost-loss-aversion',
  'expensive-subscription-sunk-cost-survivorship',
  'bank-app-avoidance-ostrich-effect',
  'bonus-statement-silence-mental-accounting',
  'tired-night-ego-depletion-subscribe',
  'best-payment-method-for-subscription',
];

// (2) 難易度ルール：解約が重いサービスには引き止め対策の記事を優先で添える
const BY_DIFFICULTY = {
  hard: ['how-to-survive-retention-screen', 'why-cant-cancel'],
  medium: ['how-to-survive-retention-screen'],
  easy: [],
};

// (3) カテゴリルール：そのジャンルで判断材料になる記事
const BY_CATEGORY = {
  video: ['family-sharing-subscription', 'monthly-vs-yearly-plan'],
  music: ['family-sharing-subscription'],
  software: ['monthly-vs-yearly-plan', 'bonus-season-fixed-cost-yearly-vs-buyout'],
  game: ['family-sharing-subscription'],
  news: ['monthly-vs-yearly-plan'],
  shopping: ['auto-renewal-pitfalls'],
  other: ['auto-renewal-pitfalls'],
};

// (4) 全サービス共通：どのページから来た人にも役立つ土台の記事
const COMMON = [
  'when-to-cancel',
  'app-vs-browser-billing',
  'auto-renewal-pitfalls',
  'subscription-cant-press-cancel-commitment-bias',
];

/**
 * サービスページに添える関連記事を返す（存在する記事だけ・最大 limit 件）
 * @param {{id: string, category: string, difficulty: string}} service
 * @param {number} limit
 */
export function getGuidesForService(service, limit = 3, { rotate = false } = {}) {
  if (!service) return [];
  const fixedLimit = rotate ? limit - 1 : limit;
  const ordered = [
    ...(BY_SERVICE[service.id] || []),
    ...(BY_DIFFICULTY[service.difficulty] || []),
    ...(BY_CATEGORY[service.category] || []),
    ...COMMON,
  ];
  const seen = new Set();
  const picked = [];
  for (const slug of ordered) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    const post = POST_BY_SLUG[slug];
    if (post) picked.push(post);
    if (picked.length >= fixedLimit) break;
  }
  if (rotate) {
    // サービスの並び順に応じて循環枠の記事を1本（すでに選んだ記事は除く）
    const at = Math.max(0, SERVICES.findIndex((s) => s.id === service.id));
    for (let k = 0; k < ROTATION.length; k++) {
      const slug = ROTATION[(at + k) % ROTATION.length];
      const post = POST_BY_SLUG[slug];
      if (post && !picked.includes(post)) { picked.push(post); break; }
    }
  }
  return picked;
}

/**
 * 記事ページに添える「関連するサービスの解約手順」を返す。
 * 記事本文が実際にリンクしているサービスを最優先し、足りなければ
 * タグに対応する定番サービスで補う（無関係なサービスは足さない）。
 * @param {{slug: string, tags?: string[], body?: Array}} post
 * @param {number} limit
 */
export function getServicesForPost(post, limit = 4) {
  if (!post) return [];

  // 本文中の /service/xxx 参照を拾う（記事が実際に触れているサービス）
  // 末尾スラッシュの有無どちらにも対応する（記事本文の表記ゆれに依存させない）
  const mentioned = new Set();
  const scan = (text) => {
    if (typeof text !== 'string') return;
    for (const m of text.matchAll(/\/service\/([a-z0-9-]+)/g)) mentioned.add(m[1]);
  };
  (post.body || []).forEach((b) => {
    scan(b.text);
    (b.items || []).forEach(scan);
  });

  // タグ → 補完に使うサービス（記事テーマと素直に対応するものだけ）
  const TAG_SERVICES = {
    Office: ['microsoft-365'],
    Adobe: ['adobe-cc'],
    コーヒー: ['spotify'],
    ワールドカップ: ['dazn', 'abema-premium'],
    家族シェア: ['netflix', 'spotify', 'youtube-premium'],
    年契約: ['microsoft-365', 'adobe-cc'],
    アプリ課金: ['spotify', 'youtube-premium'],
  };
  const fromTags = (post.tags || []).flatMap((t) => TAG_SERVICES[t] || []);

  const ids = [...(SERVICES_BY_POST[post.slug] || []), ...mentioned, ...fromTags];
  const seen = new Set();
  const picked = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const svc = SERVICES.find((s) => s.id === id);
    if (svc) picked.push(svc);
    if (picked.length >= limit) break;
  }
  return picked;
}

// ============================================================
// 内部リンク強化（2026-12-06・サイト改善案の第2項）
// ============================================================

// A. サービス → サービス：移行先・同ジャンルとして本文で触れることが多いものを、同カテゴリの循環より先に出す。
const PINNED_RELATED_SERVICES = {
  evernote: ['notion'],
  nikkei: ['dmagazine', 'rakuten-magazine'],
};

/**
 * 同カテゴリの他サービスを最大 limit 件返す。固定の関連（PINNED_RELATED_SERVICES）を先頭に、
 * 残りは自分の次から循環して選ぶ（先頭から選ぶと後ろのサービスへの内部リンクが増えない）。
 * @param {{id: string, category: string}} service
 */
export function getRelatedServices(service, limit = 4) {
  if (!service) return [];
  const picked = [];
  const add = (s) => { if (s && s.id !== service.id && !picked.includes(s)) picked.push(s); };
  (PINNED_RELATED_SERVICES[service.id] || []).forEach((id) => add(SERVICES.find((s) => s.id === id)));
  const peers = SERVICES.filter((s) => s.category === service.category);
  const i = peers.findIndex((s) => s.id === service.id);
  for (let k = 1; k <= peers.length && picked.length < limit; k++) add(peers[(i + k) % peers.length]);
  return picked.slice(0, limit);
}

// C. 記事 → サービス：記事の本文が実際に触れているサービスだけ（本文に名前が出ているものを検査済み）。
// 本文が特定のサービスに触れていない記事（心理・家計の記事など）には、無理に付けない。
export const SERVICES_BY_POST = {
  'chatgpt-claude-gemini-compare-cancel': ['chatgpt-plus', 'claude-pro', 'gemini-advanced'],
  'summer-break-subscription-review': ['netflix', 'disney-plus', 'u-next'],
  'bonus-season-fixed-cost-yearly-vs-buyout': ['microsoft-365'],
  'why-cant-cancel': ['netflix', 'u-next'],
  'family-budget-review-order': ['netflix', 'spotify'],
  'how-to-survive-retention-screen': ['u-next', 'audible'],
  'auto-renewal-pitfalls': ['netflix', 'audible'],
  'best-payment-method-for-subscription': ['yahoo-premium'],
  'free-trial-strategy': ['netflix', 'spotify'],
  'graduated-netflix-tried-flower-subscription': ['netflix'],
  'when-to-cancel': ['netflix', 'amazon-prime'],
};

// B. 行動経済学の記事どうしを、テーマ（同じ心理のクセ）でそろえる。タグが同じだけの記事より、こちらを先に出す。
const THEME_POSTS = {
  // サンクコスト
  'sunk-cost-subscription-timing': ['expensive-subscription-sunk-cost-survivorship', 'coupon-deadline-sunk-cost-loss-aversion', 'subscription-cant-press-cancel-commitment-bias'],
  'expensive-subscription-sunk-cost-survivorship': ['sunk-cost-subscription-timing', 'coupon-deadline-sunk-cost-loss-aversion'],
  'coupon-deadline-sunk-cost-loss-aversion': ['sunk-cost-subscription-timing', 'expensive-subscription-sunk-cost-survivorship', 'subscription-campaign-scarcity-bias'],
  // 現状維持・コミットメント
  'payday-balance-status-quo-bias': ['subscription-cant-press-cancel-commitment-bias', 'household-ledger-hesitation-avoidance', 'auto-renewal-pitfalls'],
  'subscription-cant-press-cancel-commitment-bias': ['payday-balance-status-quo-bias', 'free-trial-commitment-reciprocity', 'sunk-cost-subscription-timing'],
  'free-trial-commitment-reciprocity': ['subscription-cant-press-cancel-commitment-bias', 'coupon-deadline-sunk-cost-loss-aversion', 'free-trial-strategy'],
  // 見たくない（ダチョウ効果）
  'credit-statement-ostrich-double-charge': ['bank-app-avoidance-ostrich-effect', 'household-ledger-hesitation-avoidance', 'mystery-charge-subscription-lookup'],
  'bank-app-avoidance-ostrich-effect': ['credit-statement-ostrich-double-charge', 'household-ledger-hesitation-avoidance', 'bonus-statement-silence-mental-accounting'],
  'household-ledger-hesitation-avoidance': ['bank-app-avoidance-ostrich-effect', 'credit-statement-ostrich-double-charge', 'family-budget-review-order'],
  // お金の心の分け方・増えた収入
  'bonus-statement-silence-mental-accounting': ['income-up-savings-flat-parkinson', 'bank-app-avoidance-ostrich-effect', 'bonus-season-fixed-cost-yearly-vs-buyout'],
  'income-up-savings-flat-parkinson': ['bonus-statement-silence-mental-accounting', 'payday-balance-status-quo-bias', 'family-budget-review-order'],
  // 期限・希少性
  'subscription-campaign-scarcity-bias': ['month-end-deadline-effect-subscription', 'coupon-deadline-sunk-cost-loss-aversion', 'late-night-impulse-subscribe'],
  'month-end-deadline-effect-subscription': ['subscription-campaign-scarcity-bias', 'coupon-deadline-sunk-cost-loss-aversion', 'when-to-cancel'],
  // 固定費の見直し（家計）
  'family-budget-review-order': ['fiber-internet-switch-fixed-cost', 'household-ledger-hesitation-avoidance', 'income-up-savings-flat-parkinson'],
  'bonus-season-fixed-cost-yearly-vs-buyout': ['fiber-internet-switch-fixed-cost', 'bonus-statement-silence-mental-accounting', 'income-up-savings-flat-parkinson'],
  // 毎月買っていたものを、買い切り・定額に切り替える（卒業と入学）
  'contact-lens-spot-buy-to-subscription': ['electric-toothbrush-spot-buy-to-subscription', 'razor-blades-cancel-to-electric-shaver', 'gym-cancel-to-home-training'],
  'electric-toothbrush-spot-buy-to-subscription': ['contact-lens-spot-buy-to-subscription', 'razor-blades-cancel-to-electric-shaver', 'coffee-subscription-cancel-to-auto-maker'],
  'razor-blades-cancel-to-electric-shaver': ['electric-toothbrush-spot-buy-to-subscription', 'contact-lens-spot-buy-to-subscription', 'coffee-subscription-cancel-to-auto-maker'],
  // 夜の衝動・疲れ
  'late-night-impulse-subscribe': ['tired-night-ego-depletion-subscribe', 'subscription-campaign-scarcity-bias', 'free-trial-commitment-reciprocity'],
  'tired-night-ego-depletion-subscribe': ['late-night-impulse-subscribe', 'subscription-campaign-scarcity-bias', 'auto-renewal-pitfalls'],
};

/** 記事の末尾の関連記事：テーマでそろえたものを先頭に、足りない分は呼び出し側がタグで補う。 */
export function getThemePosts(slug) {
  return (THEME_POSTS[slug] || []).map((s) => POST_BY_SLUG[s]).filter(Boolean);
}

// B. ゲーム ⇔ 記事（同じ判断グセを扱うもの）。ゲームの解説と記事の本文で、同じ心理のクセを扱っているものだけ。
const GAME_POSTS = {
  'sunk-cost': ['sunk-cost-subscription-timing', 'expensive-subscription-sunk-cost-survivorship'],
  'status-quo': ['payday-balance-status-quo-bias'],
  'loss-aversion': ['coupon-deadline-sunk-cost-loss-aversion', 'subscription-campaign-scarcity-bias'],
  'default-effect': ['auto-renewal-pitfalls'],
  'planning-fallacy': ['summer-break-subscription-review'],
  'decoy-effect': ['monthly-vs-yearly-plan'],
};

/** ゲームのページに添える、同じ判断グセの記事。 */
export function getPostsForGame(gameId) {
  return (GAME_POSTS[gameId] || []).map((s) => POST_BY_SLUG[s]).filter(Boolean);
}

/** 記事のページに添える、同じ判断グセのゲーム。 */
export function getGamesForPost(slug) {
  return Object.entries(GAME_POSTS)
    .filter(([, slugs]) => slugs.includes(slug))
    .map(([gameId]) => BIAS_GAME_BY_ID[gameId])
    .filter(Boolean);
}
