# GA4 の毎朝の数値通知：PC から送る（2026-12-01 俊雄さん決定）

**GA4 の鍵はクラウドにも GitHub にも置かない。** 毎朝の数値は PC が 6:35 に `#6-subsuku-daily` へ送る。

## 今の運用
- PC の Windows タスク `WorldOracle_subsuku_yameta_daily_report`（毎朝 6:35）が、前日のアクティブユーザー・セッション・平均エンゲージ・流入元 TOP5 を送る。**これがただ一つの通知なので止めない。**
- 使う鍵：`C:\Users\user\Desktop\Claude_work\monitoring\config\adc.json`（GA4 を読むだけの権限。Git に入れない）。
- クラウドの当番は GA4 を取らず、鍵も求めない。数字が要る時は Slack の「🟦 サブスクやめた日次」を読む（`scripts/ops/cloud/price.md` 手順6）。
- Slack に無い数字（アフィリエイトのクリック等）が要る時は、欲しい項目と期間を報告に書く。PC で集計する。
- 数字は git にも docs にも書かない（公開リポジトリ）。
- `.github/workflows/ga4-daily.yml` は止めてある（`disabled_manually`）。再開しない。

## 鍵が切れたとき（「⚠️ サブスクやめた日次 取得失敗」が届いたら）
PC で次を実行し、ブラウザで俊雄さんが Google にログインして許可する。終わると上の `adc.json` が新しくなる。

```powershell
python -X utf8 C:\Users\user\Desktop\Claude_work\monitoring\scripts\reauth_ga4.py
```

⚠️ このリポジトリの中の `monitoring/scripts/reauth_ga4.py` は使わない。新しい鍵が別のフォルダに書かれ、毎朝の通知が使う鍵は更新されない。

## クラウドや GitHub に鍵を置かない理由
- クラウドの環境変数は、画面に「この環境を使用するすべてのユーザーがこれらの値を閲覧できるため、シークレットは追加しないでください」と書かれている。
- GitHub Actions の定時実行は、6:35 の設定で毎日2〜3時間遅れた（2026-10-24 確認）。
- 以前の設計と手順は Git の履歴にある（2026-12-01 より前のこのファイル）。
