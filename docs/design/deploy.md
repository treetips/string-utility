# デプロイとドメイン移行

## 現在の構成

- アプリはCloudflare Workers（`string-utility`）で配信します。
- `workers.dev` URL（本番・プレビュー）は公開せず、カスタムドメインでのみ配信します（`cloudflare.config.ts` の `workersDev: false` / `previewUrls: false`）。
- ドメインはCloudflare Registrarで管理します。
- デプロイはGitHub Actions（`deploy.yml`）から行います。ローカルから `pnpm run deploy` でも行えます（ビルド後、`cf deploy --prebuilt` を実行します）。
- 初回だけ `pnpm dlx cf auth login` でCloudflareにログインします。

## GitHub Actions経由のデプロイ

- PRを作成するとプレビューをデプロイします。`workers.dev` のプレビューURLは公開しないため、URLはPRにコメントされません。
- PRをマージして `main` へpushされると本番へデプロイします。
- 検査は `ci.yml`（lint・型チェック・テスト・ビルド）と `markdown.yml`（rumdl）で行います。
- Googleアナリティクスは本番ビルドでのみ有効化します（`VITE_GA_MEASUREMENT_ID` を設定したビルド。プレビューとローカルでは計測しません）。
- デプロイにはリポジトリのSecrets `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` が必要です。
  - トークンはCloudflareダッシュボードで「Account > Workers Scripts > 編集」権限を持つカスタムトークンを作成します。
  - アカウントIDはCloudflareダッシュボードのアカウント概要に表示されます。

## ドメイン移行の手順

1. Cloudflare Registrarで `.com` ドメインの移行（お名前.comからの転入）を申し込みます。
2. 移行が完了したら、Cloudflareにゾーンが作成されます。
3. Workersのダッシュボードで `string-utility` のカスタムドメインに `www.string-utility.com` を追加します。
4. `string-utility.com`（apex）は `www.string-utility.com` へリダイレクトします。
5. `https://www.string-utility.com/` で表示・各ツール・canonicalを確認します。
6. 確認できたら、旧Google App Engineのサービスを停止します。

## 旧構成

- 旧アプリはGoogle App Engine Standard Environment（Go）とAngularで配信していました。
- 旧コードはこのプロジェクトには含めません。
