# Portfolio app

React 18 + Vite の静的サイトです。

## 開発コマンド

- `npm ci` — ロックファイルに従って依存関係をインストール
- `npm run dev` または `npm start` — 開発サーバー（ポート3000）
- `npm test` — Vitestによるテストの実行
- `npm run test:watch` — テストを監視モードで実行
- `npm run build` — 本番用の静的サイトを `dist/` に生成
- `npm run preview` — ビルド結果をローカルでプレビュー

GitHub Pagesのカスタムドメインでルート配信するため、Viteのbaseは `/` です。
公開先は https://sato-engineer.com/ です。

公開されるフロントエンドコードや `VITE_` で始まる環境変数に秘密情報を含めないでください。
