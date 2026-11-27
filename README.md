# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Cloudflare Pagesへの反映と確認

1. Workers & Pages でこのサイトのPagesプロジェクトを開き、ビルドコマンドが `npm run build`、出力ディレクトリが `dist` であることを確認します。
2. プレビューデプロイを作成します。`dist/404.html` があると、Cloudflare Pagesは存在しないURLにこのページをHTTP `404` で返します。プレビューでホームが返る場合は、Pagesプロジェクトやカスタムドメインに設定された `/index.html` への一括書き換えを確認し、該当ルールを解除します。
3. プレビューと本番で以下の確認を実行します。プレビューでは `site` をプレビューURLに置き換えてください。

```sh
site=https://takizawadetox-lab.com
curl -sSI "$site/robots.txt" "$site/sitemap.xml" "$site/seo-check/nonexistent"
curl -sSIL --max-redirs 1 -o /dev/null \
  -w '%{http_code} %{num_redirects} %{url_effective}\n' "$site/privacy-policy"
```

`robots.txt` は `200 text/plain`、`sitemap.xml` は `200 application/xml`、存在しないURLは `404` が期待値です。`/privacy-policy` は1回の転送で `/privacy-policy/` の `200` に到達します。

`/sitemap.xml` は `@astrojs/sitemap` が生成したインデックスです。リンク先の `/sitemap-0.xml` に `/`、`/privacy-policy/`、`/terms/` が含まれます。`robots.txt` と `sitemap.xml` のContent-Typeは `public/_headers` で指定しています。

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
