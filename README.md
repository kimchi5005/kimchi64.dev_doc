# ゲーム・PC 技術ノート

Astro Starlight で作った日本語のドキュメントサイトです。記事の追加・編集は `src/content/docs/` の Markdown ファイルだけで行えます。

## ローカルで起動

Node.js 22 以上と pnpm 11 が必要です。

```sh
pnpm install
pnpm dev
```

表示されたローカル URL をブラウザで開きます。本番ビルドは `pnpm build`、生成物の確認は `pnpm preview` です。

## 記事を追加

`src/content/docs/` 以下に `.md` または `.mdx` ファイルを作成します。フォルダ階層が URL とサイドバーに反映され、`index.md` はそのフォルダのトップページになります。記事の書き方はサイト内の[管理者ガイド](src/content/docs/admin-guide.md)を参照してください。

## GitHub Pages

リポジトリは [kimchi5005/kimchi64.dev_doc](https://github.com/kimchi5005/kimchi64.dev_doc) です。**Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定します。その後、記事やソースを `main` に push すると `.github/workflows/deploy.yml` がビルドして公開します。

ワークフローに必要な `contents: read`、`pages: write`、`id-token: write` 権限は設定済みです。公開先は [https://kimchi5005.github.io/kimchi64.dev_doc/](https://kimchi5005.github.io/kimchi64.dev_doc/) です。プロジェクトサイトではリポジトリ名を base に使い、`<owner>.github.io` リポジトリではルート公開に切り替わります。

Astro のビルドで Markdown 内の壊れた内部リンクをエラーにし、Actions の実行ログに原因を表示します。
