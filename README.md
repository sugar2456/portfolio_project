# ポートフォリオ用リポジトリ

React + Vite で制作した個人サイトです。

公開先: https://sato-engineer.com/

## ローカル開発

Node.js 24（24.15以降）を使用します。

```sh
cd src/my-portfolio-app
npm ci
npm run dev
```

http://localhost:3000/ で確認できます。

## Dockerで開発する場合

```sh
docker build -t my-portfolio-app .
sh start.sh
```

依存関係を変更した場合はイメージを再ビルドしてください。

## テスト・ビルド

```sh
cd src/my-portfolio-app
npm test
npm run build
npm run preview
```

## デプロイ・依存関係の監視

masterへのマージ後、GitHub Actionsでテスト、依存関係の監査、ビルドを行い、`dist/`をGitHub Pagesに公開します。
PRでもテストとビルドを実行しますが、デプロイは行いません。

Dependabotはnpm、GitHub Actions、Dockerの更新を週1回確認し、更新があればPRを作成します。
