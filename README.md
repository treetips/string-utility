# String Utility

貼り付けるだけでリアルタイムに変換する、文字列ユーティリティー集です。

文字数カウント・空行削除・全行トリム・文字列を囲む・パディング・CSV←→TSV相互変換・大文字←→小文字相互変換・複数ケース相互変換・package.jsonのdependencies変換・SQL/JSON/XML/CSS/HTML整形・SQL/JSON/XML/CSSのMinifyを提供します。入力した文字列がサーバーに送信されることはありません。

## 技術構成

- フロントエンド: TanStack Start（React）+ TanStack Router
- UI: Tailwind CSS / Kumo UI
- 実行環境: Cloudflare Workers
- 開発環境: mise（Node.js LTS / pnpm）

## 開発

```bash
./setup.sh
pnpm dev
```

`./setup.sh` で開発ツール・git hook・VSCode拡張と、miseによるNode.js LTS・pnpmの導入と、pnpm依存のインストールを行います。

## 確認

```bash
pnpm lint
pnpm format
pnpm typecheck
pnpm test
pnpm run build
```

## デプロイ

GitHub Actions経由でデプロイします。PRを作成するとプレビューがデプロイされます（`workers.dev` URLは公開しません）。`main` へのマージで本番へデプロイされます。必要なSecretsの設定は [デプロイとドメイン移行](./docs/design/deploy.md) を参照してください。

ローカルからは次でもデプロイできます（初回は `pnpm dlx cf auth login` でログインしてください）。

```bash
pnpm run deploy
```
