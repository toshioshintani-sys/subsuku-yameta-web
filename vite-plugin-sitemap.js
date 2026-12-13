import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SERVICES, CATEGORIES, PRICE_HISTORY, EXTENDED_CONTENT } from './src/data/services.js';
import { POSTS } from './src/data/posts.js';
import { DISCOVER_GENRES } from './src/data/discover.js';
import { HITOKOTO } from './src/data/hitokoto.js';
import { BIAS_GAMES } from './src/data/biasGames.js';

const FALLBACK_SITE_URL = 'https://sabusuku-yameta.com';

function getSiteUrl() {
  return (process.env.VITE_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, '');
}

// 末尾スラッシュ正規化。Netlify は prerender 出力（/route/index.html＝ディレクトリ型）を
// 末尾スラッシュで配信し、/route → /route/ へ 301 する。よって発行URL（sitemap/feed/llms/canonical）も
// 末尾スラッシュに揃え、「sitemap のURLが毎回301」状態を解消して新ドメインのインデックスを綺麗にする。
// ルート '/'・ファイル（.xml 等）・クエリ/フラグメント付きは対象外。
function withSlash(path) {
  if (path === '/' || path.includes('?') || path.includes('#') || /\.[a-z0-9]+$/i.test(path)) return path;
  return path.replace(/\/+$/, '') + '/';
}

function buildRoutes() {
  const staticRoutes = ['/', '/compare', '/price-watch', '/tracker', '/discover', '/yamete-kau', '/games', '/blog', '/about', '/privacy', '/disclaimer', '/disclosure', '/contact', ...(HITOKOTO.length ? ['/hitokoto'] : [])];
  const categoryRoutes = CATEGORIES
    .filter((c) => c.id !== 'all')
    .map((c) => `/category/${c.id}`);
  const serviceRoutes = SERVICES.map((s) => `/service/${s.id}`);
  const postRoutes = POSTS.map((p) => `/blog/${p.slug}`);
  const discoverRoutes = DISCOVER_GENRES.map((g) => `/discover/${g.id}`);
  const gameRoutes = BIAS_GAMES.map((g) => `/games/${g.id}`);
  return [...staticRoutes, ...categoryRoutes, ...serviceRoutes, ...postRoutes, ...discoverRoutes, ...gameRoutes, ...HITOKOTO.map((h) => `/hitokoto/${h.id}`)];
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// lastmod は「実際にそのページの中身が変わった日」が分かるものだけに付ける（2026-10-15）。
//   - /service/:id … 価格変更履歴(PRICE_HISTORY)の最新日。ServicePage の JSON-LD dateModified と同じ値
//   - /compare, /price-watch … 全サービスの価格変更履歴の最新日（両ページは価格を載せている）
//   - /blog/:slug … 公開日(published)。更新日は持っていないので、嘘にならない下限として公開日を使う
// 根拠のないページ（固定ページ・カテゴリ・図鑑・ゲーム）には付けない。偽の更新日は Google の信頼を損ねる。
function latestPriceDate(serviceId) {
  const ph = serviceId ? PRICE_HISTORY[serviceId] : Object.values(PRICE_HISTORY).flat();
  return ph?.length ? ph.map((h) => h.date).filter(Boolean).sort().slice(-1)[0] || null : null;
}

function lastmodFor(path) {
  let m;
  // サービスページ：価格変更履歴の最新日と、本文（FAQ・手順）を実際に更新した日（EXTENDED_CONTENT[id].updated）の新しいほう
  if ((m = path.match(/^\/service\/([^/]+)$/))) {
    const d = [latestPriceDate(m[1]), EXTENDED_CONTENT[m[1]]?.updated].filter(Boolean).sort();
    return d.length ? d[d.length - 1] : null;
  }
  if (path === '/compare' || path === '/price-watch') return latestPriceDate(null);
  // トップは「最近の価格変更」を載せている＝価格変更履歴の最新日で内容が変わる。
  // カテゴリは、そのカテゴリのサービスの価格変更履歴の最新日（価格が載っているため）。根拠のあるものだけに付ける。
  if (path === '/') return latestPriceDate(null);
  if ((m = path.match(/^\/category\/([^/]+)$/))) {
    const dates = SERVICES.filter((s) => s.category === m[1]).map((s) => latestPriceDate(s.id)).filter(Boolean).sort();
    return dates.length ? dates[dates.length - 1] : null;
  }
  if ((m = path.match(/^\/blog\/([^/]+)$/))) return POSTS.find((p) => p.slug === m[1])?.published || null;
  return null;
}

function renderSitemap(siteUrl, routes) {
  const urls = routes
    .map((path) => {
      const lm = lastmodFor(path);
      return `  <url><loc>${escapeXml(siteUrl + withSlash(path))}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}</url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobots(siteUrl) {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

// RSS 2.0 フィード（最新20記事）。アグリゲータ・AIクローラー向けの更新配信面。
function renderRss(siteUrl, posts) {
  const u = (p) => siteUrl + withSlash(p);
  const items = posts
    .slice(0, 20)
    .map(
      (p) => `  <item>
    <title>${escapeXml(p.title)}</title>
    <link>${u('/blog/' + p.slug)}</link>
    <guid isPermaLink="true">${u('/blog/' + p.slug)}</guid>
    <pubDate>${new Date(`${p.published}T09:00:00+09:00`).toUTCString()}</pubDate>
    <description>${escapeXml(p.description)}</description>
  </item>`
    )
    .join('\n');
  const latest = posts[0] ? new Date(`${posts[0].published}T09:00:00+09:00`).toUTCString() : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>サブスクやめた｜お役立ち記事</title>
  <link>${u('/blog')}</link>
  <description>サブスクの解約・乗り換え・買い切り化を、煽りなし・両論併記で解説するお役立ち記事の更新フィード</description>
  <language>ja</language>
  <lastBuildDate>${latest}</lastBuildDate>
${items}
</channel>
</rss>
`;
}

// llms.txt — AI検索/LLMクローラー向けのサイト案内（https://llmstxt.org 形式）。
// データから生成するため記事・ジャンルが増えても常に最新＝AI検索引用最適化の配信面。
function renderLlmsTxt(siteUrl, posts, genres) {
  const u = (p) => siteUrl + withSlash(p);
  const postLines = posts
    .map((p) => `- [${p.title}](${u('/blog/' + p.slug)}): ${p.description}`)
    .join('\n');
  const genreLines = genres
    .map((g) => `- [${g.name}](${u('/discover/' + g.id)}): ${g.tagline}`)
    .join('\n');
  return `# サブスクやめた

> 日本のサブスクリプション（Netflix・Spotify など${SERVICES.length}サービス）の解約手順への直リンク集。あわせて「乗り換え先の比較」「買い切りでの代替」「固定費の棚卸しツール」を、煽り・ランキング・★スコアを使わず両論併記で提供する日本語サイト。

重要な前提:
- 解約手順が主目的のサイトで、紹介サービスには必ずデメリットも併記する
- アフィリエイトリンクには（PR）表記がある。詳細: [収益開示](${u('/disclosure')})
- 運営者情報: [このサイトについて](${u('/about')})

## 主要ツール

- [解約手順トップ](${u('/')}): ${SERVICES.length}サービスの解約ページ直リンクと3ステップ手順
- [解約方法の一覧・比較](${u('/compare')}): ${SERVICES.length}サービスの解約難易度・月額目安・注意点・解約ページ直リンクを1ページで一覧・比較（ランキングなし・両論併記）
- [固定費の棚卸し](${u('/tracker')}): 契約中サブスクの月額・年額合計と見直し順を可視化（登録不要）
- [サブスク図鑑](${u('/discover')}): ジャンル別に乗り換え先を特徴・弱点つきで比較
- [やめて買う](${u('/yamete-kau')}): 月額をやめて買い切りで済ませる代替案
- [お役立ち記事](${u('/blog')}): 解約・乗り換え・買い切り化の解説記事（RSS: ${siteUrl}/feed.xml）

## 図鑑ジャンル

${genreLines}

## 記事一覧

${postLines}
`;
}

export default function sitemapPlugin() {
  return {
    name: 'subsuku-yameta-sitemap',
    apply: 'build',
    closeBundle() {
      const siteUrl = getSiteUrl();
      const routes = buildRoutes();
      const outDir = resolve(process.cwd(), 'dist');
      const postsDesc = [...POSTS].sort((a, b) => (a.published < b.published ? 1 : -1));
      writeFileSync(resolve(outDir, 'sitemap.xml'), renderSitemap(siteUrl, routes), 'utf8');
      writeFileSync(resolve(outDir, 'robots.txt'), renderRobots(siteUrl), 'utf8');
      writeFileSync(resolve(outDir, 'feed.xml'), renderRss(siteUrl, postsDesc), 'utf8');
      writeFileSync(resolve(outDir, 'llms.txt'), renderLlmsTxt(siteUrl, postsDesc, DISCOVER_GENRES), 'utf8');
      console.log(`[sitemap] wrote ${routes.length} URLs to dist/sitemap.xml + feed.xml(${Math.min(postsDesc.length, 20)} items) + llms.txt`);
    },
  };
}
