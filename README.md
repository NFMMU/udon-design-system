# udon-design-system

全国もちもちうどん連盟のデザインシステム リファレンス。Markdown（MDX）ベースの Astro。

## 開発

```bash
npm install
npm run dev
```

## 構成

- `src/content/docs/` — 本文（MDX）
  - `index.mdx` — トップページの本文
  - `introduction/` — はじめに・運営理念・導入
  - `foundations/` — 色・タイポグラフィ・アイコン
  - `components/` — 27コンポーネントの個別ページ
  - `tokens.mdx` — トークン一覧
- `src/layouts/`・`src/components/` — ヘッダー・検索・組版
- `src/styles/global.css` — Tailwind と udon トークンを土台にしたスタイル

## 検索

検索は Pagefind を使う。インデックスは `pnpm run build` の最後に生成されるため、
`pnpm dev` では検索を利用できない。

## 方針

- 仕様は Markdown に書き、Penpot は見本（アセット）として使う
- 例は実際の `@nfmmu/udon-react` を描画する
- 長い説明より、状態・使いどころ・注意を短く書く
