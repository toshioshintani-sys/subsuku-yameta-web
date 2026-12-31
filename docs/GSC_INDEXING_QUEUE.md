# Google に載っていないページの再登録の依頼（台帳・2026-11-19〜）

経緯は `docs/lessons.md` の 2026-11-19 の項。Search Console の「クロール済み・インデックス未登録」48件のうち、
解約手順・図鑑・ゲーム・ブログのページを、1日の上限（5件ほど）まで毎日依頼していく。
PC の Claude のスケジュールタスク「subsuku-gsc-indexing」が毎日この台帳を読んで進める。

## やり方（毎回）
1. Chrome で Search Console（`https://search.google.com/search-console?resource_id=sc-domain%3Asabusuku-yameta.com`）を開く。
2. 上の「URL 検査」の欄に、下の「未」の行の URL を入れて Enter。
3. 「URL は Google に登録されています」なら → 依頼せず「済（すでに登録）」にする。
4. 「URL が Google に登録されていません」なら → 「インデックス登録をリクエスト」を押し、1〜2分待つ。
   「リクエスト済み」→「依頼済 日付」にする。「問題が発生しました」→ その日の上限なので、そこでやめる。
5. ページが読み込みの途中で止まったら、タブを開き直して1回だけやり直す。それでも駄目ならその日はやめる。
6. 台帳を更新して、docs だけをコミット・push（Netlify はビルドしない）。

## 未登録のページ（上から順に）

| 状態 | URL |
|---|---|
| 依頼済 2026-11-19 | https://sabusuku-yameta.com/service/netflix/ |
| 依頼済 2026-11-19 | https://sabusuku-yameta.com/service/spotify/ |
| 依頼済 2026-11-19 | https://sabusuku-yameta.com/service/u-next/ |
| 依頼済 2026-11-19 | https://sabusuku-yameta.com/service/apple-one/ |
| 依頼済 2026-11-19 | https://sabusuku-yameta.com/service/icloud-plus/ |
| 済（すでに登録） | https://sabusuku-yameta.com/service/playstation-plus/ |
| 済（すでに登録） | https://sabusuku-yameta.com/service/amazon-music-unlimited/ |
| 済（すでに登録） | https://sabusuku-yameta.com/service/dmm-premium/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/service/yahoo-premium/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/service/fod/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/service/wowow-on-demand/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/service/line-music/ |
| 済（すでに登録） | https://sabusuku-yameta.com/service/canva-pro/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/discover/flower/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/discover/water-server/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/discover/kids-toy/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/games/loss-aversion/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/games/sunk-cost/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/best-payment-method-for-subscription/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/water-server-cancel-to-filter/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/electric-toothbrush-spot-buy-to-subscription/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/summer-break-subscription-review/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/mystery-charge-subscription-lookup/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/payday-balance-status-quo-bias/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/month-end-deadline-effect-subscription/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/contact-lens-spot-buy-to-subscription/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/when-to-cancel/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/app-vs-browser-billing/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/free-trial-commitment-reciprocity/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/expensive-subscription-sunk-cost-survivorship/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/auto-renewal-pitfalls/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/late-night-impulse-subscribe/ |
| 済（すでに登録） | https://sabusuku-yameta.com/blog/family-budget-review-order/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/how-to-survive-retention-screen/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/monthly-vs-yearly-plan/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/why-cant-cancel/ |
| 済（すでに登録） | https://sabusuku-yameta.com/blog/gym-cancel-to-home-training/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/credit-statement-ostrich-double-charge/ |
| 済（すでに登録） | https://sabusuku-yameta.com/blog/coffee-subscription-cancel-to-auto-maker/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/graduated-spotify-tried-coffee-subscription/ |
| 済（すでに登録） | https://sabusuku-yameta.com/blog/bonus-season-fixed-cost-yearly-vs-buyout/ |
| 済（すでに登録） | https://sabusuku-yameta.com/blog/microsoft365-vs-perpetual-office/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/graduated-netflix-tried-flower-subscription/ |
| 依頼済 2026-12-01 | https://sabusuku-yameta.com/blog/fiber-internet-switch-fixed-cost/ |

（`/` の無い表記・feed.xml は正式なページへまとめられているので対象外）

2026-12-01 の実行：37行を検査し、30件を依頼、7件はすでに登録。30件目まで「問題が発生しました」は出なかった。

## 別件：Nintendo Switch Online のページ（2026-12-01 調査済み）
Search Console が「表示回数が89%減った」と指摘（2026-11-16 時点）。検索パフォーマンスで、このページの表示回数・掲載順位・検索語の推移を見て、原因を下に書く。

- 調査結果：下のとおり（検索タイプ＝ウェブ、ページを `/service/nintendo-switch-online/` で絞り込み）。

**3か月（2026-08-30〜11-29）**：表示 約2,460回・クリック11回・平均掲載順位 10.2。8/30〜9/13 は表示0。

| 期間 | 日数 | 表示回数 | 1日平均 | クリック | 日ごとの掲載順位 |
|---|---|---|---|---|---|
| 9/14〜10/27 | 44 | 248 | 5.6 | 1 | 期間平均 12.7 |
| 10/28 | 1 | 63 | 63 | 0 | 9.7 |
| 10/29〜11/04 | 7 | 1,304 | 186 | 4 | 9.5〜9.9 |
| 11/05〜11/11 | 7 | 314 | 45 | 4 | 9.4〜11.9 |
| 11/12〜11/18 | 7 | 45 | 6.4 | 1 | 8.8〜18.0 |
| 11/19〜11/25 | 7 | 204 | 29 | 0 | 9.5〜11.0 |
| 11/26〜11/29 | 4 | 284 | 71 | 1 | 10.0〜10.9 |

- 11/02〜08 の750回 → 11/09〜15 の87回で約88%減。指摘の89%に近い（Search Console がどの期間を比べたかは確認していない）。
- 指摘の「減った」は、10/28〜11/04 の急増のあとの減少にあたる。11/19 から再び増え、11/26〜29 の1日平均71回は急増前（5.6回）より多い。

**検索語の変化**（急増期 10/29〜11/08 → 直近 11/19〜11/29、同じ11日間）：表示 1,546→488、クリック 8→1、平均掲載順位 9.7→10.2。表に出た90語はどれも「解約・退会・やめ方」を含む。

| 検索語 | 表示回数 | 掲載順位 |
|---|---|---|
| ニンテンドーオンライン 解約 | 142→2 | 10.3→5.5 |
| 任天堂オンライン 解約 | 75→28 | 10.1→10.1 |
| 任天堂 オンライン 解約 | 58→13 | 10.5→10.1 |
| ニンテンドーオンライン 解約方法 | 49→14 | 9.6→10.8 |
| ニンテンドー オンライン 解約 | 48→6 | 10.4→10.5 |
| ニンテンドー オンライン 解約 スマホ | 31→26 | 10.4→11.4 |
| ニンテンドースイッチオンライン 解約 | 30→13 | 9.9→10.0 |
| ニンテンドーオンライン 退会 | 24→0 | 9.5→表示なし |
| ニンテンドーオンライン解約方法 | 21→5 | 9.8→11.0 |
| ニンテンドー スイッチオンライン 解約 | 20→8 | 10.1→10.6 |
| 任天堂オンライン 解約方法（増えた語） | 10→15 | 9.7→9.3 |

急増前（9/14〜10/27）の上位は「ニンテンドー 解約 オンライン」18回、「ニンテンドー オンライン 解約」9回（順位35.6）、「nintendo サブスク 解約」「任天堂 サブスク 解約」各6回（全36語）。

**原因**
- 事実：急増期と直近で、全体の平均掲載順位の差は0.5。表示回数は約3分の1。上の主な語の多くは順位が約1位以内の変化で、表示だけが減った。
- 推測：全体的な順位の下落ではなく、解約を調べる人が一時的に増えて戻ったことが主な理由とみられる。ただし「ニンテンドーオンライン 解約」（142→2）や「退会」（24→0）のように、その語で表示されなくなった可能性は、この数値だけでは否定できない。急増のきっかけ（任天堂側の出来事など）は調べていない。

## すべて終わったら
「未」が無くなり、別件の調査も書けたら、スケジュールタスク「subsuku-gsc-indexing」を止める。
2〜3週間後に、依頼したページが「登録済み」になったかを確かめて、lessons.md に結果を書く。

## 2026-12-14 の確認（PCのChrome）と、表示ゼロ9ページの調査結果

**URL検査（12ページ）**：netflix・spotify・u-next・apple-one・icloud-plus・fod は「未登録」（前回のクロールは 6/21、fod は 7/08、icloud-plus はGoogleに認識されていない）。hulu・dazn・wowow-on-demand・danime・lemino・crunchyroll は登録済み。未登録の6ページは12/14に登録をリクエスト済み。

**わかったこと（Search Console のデータ・Supermetrics 経由）**
- 表示ゼロの9ページ（fod・gemini-advanced・icloud-plus・line-music・netflix・rakuten-music・spotify・u-next・yahoo-premium）のうち7ページは、**6月下旬〜7月中旬には検索結果に出ていた**（icloud-plus は7月上旬に1日に十数回）。その後、8月以降はほぼ途絶えている＝**登録されたあと、外された**形。gemini-advanced と rakuten-music は、16か月の範囲で一度も出ていない。
- 旧ドメイン（sabusuku.netlify.app）には9/15以降の表示がなく、301転送も正常。ドメイン移行の混乱が続いているわけではない。
- ページの技術面（応答・canonical・noindex・タイトル・本文の量・Googlebotへの表示）は、表示のあるページと差がない。本文の量も同程度。
- 同じ6月〜7月に出ていた時期は、クロールの回数が多かった時期と一致する（前回のクロールが 6/21）。Googleがその後クロールしていない。
- 「クロール済み・インデックス未登録」（Googleが読んだうえで登録しない）48件の一部と見られる。**同じURLに登録リクエストを繰り返しても、クロールされない（11/19に依頼した4ページは、12/14まで再クロールなし）。繰り返しは効果が薄い。**

**結論（暫定）**
原因は技術ではなく、Googleがこれらのページを「登録する価値が低い」と判断している可能性が高い（大手サービスの「◯◯ 解約」は、公式ページと大手サイトが上位を占める）。再リクエストを続けるより、**ページに独自の価値（公式で確認した具体的な情報）を足してから、1回だけ依頼する**ほうがよい。上位8ページで実施したFAQの追加（12/14）と同じ方法を、netflix・spotify・u-next・icloud-plus・fod・apple-one に広げる。公式ヘルプはサーバーからは読めない（403）ことが多く、PCのChromeで公式の要点を確認する必要がある。

**あわせて実施**：内容を実際に更新したページの更新日（`EXTENDED_CONTENT[id].updated`）をサイトマップのlastmodに載せる仕組みを追加（再クロールの手がかり）。

## 2026-12-14 追記：未登録6ページへ公式確認済み情報を反映
- 対象: fod / netflix / spotify / u-next / icloud-plus / apple-one（FAQ追加＋既存記述の誤り修正、`updated: 2026-12-14`）。
- 修正した誤り: Netflix 履歴保持「10ヶ月」→公式の24か月 / U-NEXT「解約でポイント失効・即時全停止」→解約はポイント残る・退会で失う、Web経由は解約後すぐ視聴不可。
- FODは「2026-12-09夜からWeb解約不具合」を記載（12/14時点）。**不具合が解消したらFAQの該当項目を削除/更新すること（再確認期限: 2026-12-末）。**
- 次: PC Chromeで上記6URLのインデックス登録を**1回だけ**依頼（連打しない）。

## 2026-12-31 FOD解約不具合の再確認（PCのChromeで閲覧）
- お知らせページは「存在しません」表示、解約方法ページに注意書きなし。復旧の告知は確認できず（お知らせ一覧は先頭約30/43件のみ確認）。
- FAQは「復旧の告知は未確認」と日付入りで更新。これ以上の定期再確認はしない（次にFODを触るときに該当FAQを見直す）。
