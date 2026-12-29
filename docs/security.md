# セキュリティ

## 基本方針

- 入力した文字列はブラウザ内で処理し、サーバーへ送信しません。
- アプリはシークレットを必要としません。`.env` ファイルは使いません。
- デプロイ用の権限は `pnpm dlx cf auth login` のログインに置き、リポジトリには置きません。

## 機密情報の混入チェック

- commit時に `prek` のhookが Betterleaks でステージ済みの差分をチェックします。
- 全体を調べたいときは `tools/betterleaks.sh git .` を手動で実行します。
- 導入は `./setup.sh`（`Brewfile` 経由）です。

## 依存パッケージ

- 依存は `pnpm-lock.yaml` で固定します。
- 更新時は `pnpm run build` と `pnpm test` で動作を確認します。
