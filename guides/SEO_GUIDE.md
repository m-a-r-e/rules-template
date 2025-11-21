# SEO実装ガイド

Next.jsプロジェクトにおけるSEO実装の必須項目とベストプラクティスをまとめています。

**実装例は [examples/seo-examples.tsx](../examples/seo-examples.tsx) を参照してください。**

---

## 必須実装項目

### 1. メタタグ
- **title**: 60文字以内、各ページでユニーク
- **description**: 120-160文字、検索結果に表示される説明文
- **OGP**: SNS共有時の表示（画像1200x630px推奨）
- **Twitter Card**: Twitter専用メタタグ

### 2. 構造化データ（JSON-LD）
- **WebSite**: トップページ（サイト情報）
- **Article**: 記事ページ（著者、公開日など）
- **BreadcrumbList**: パンくずリスト

### 3. robots設定
- **robots.txt**: クローラーのアクセス制御
- **robots meta**: インデックス制御（noindex/nofollow）
  - `noindex, follow`: 重複コンテンツ、検索結果ページ
  - `noindex, nofollow`: 管理画面、会員限定ページ

### 4. sitemap.xml
- 全ページのURL一覧
- Next.jsの`app/sitemap.ts`で動的生成可能

### 5. Canonical URL
- 重複コンテンツ対策
- 正規URLを明示的に指定

---

## 推奨実装項目

### パフォーマンス最適化
- **画像**: Next.js Imageコンポーネント、WebP形式、lazy loading
- **フォント**: next/fontで最適化、display: swap

### アクセシビリティ
- **セマンティックHTML**: header, main, article, footer
- **見出し階層**:
  - H1は1ページに1つのみ（ページタイトル）
  - H2→H3→H4の順に階層を守る
  - 見出しレベルを飛ばさない（H1→H3は NG）
- **alt属性**: すべての画像に設定

### 多言語対応
- hreflang設定
- 言語ごとにCanonical URL指定

---

## チェックリスト

### プロジェクト開始時
- [ ] title・descriptionを全ページで設定
- [ ] OGP画像作成（1200x630px）
- [ ] robots.txt, sitemap.xml作成
- [ ] Canonical URL設定

### 各ページ実装時
- [ ] H1タグは1つのみ
- [ ] 見出しタグを階層順に使用
- [ ] 画像にalt属性設定
- [ ] 構造化データ実装（該当ページ）
- [ ] 管理画面・会員ページにnoindex設定
- [ ] 重複コンテンツページにnoindex設定

### リリース前
- [ ] Google Search Consoleにサイトマップ登録
- [ ] PageSpeed Insightsでスコア確認（90以上推奨）
- [ ] モバイルフレンドリーテスト
- [ ] リッチリザルトテスト（構造化データ）

---

## よくある問題と対策

| 問題 | 対策 |
|------|------|
| 重複コンテンツ | Canonical URL設定 |
| title・description重複 | ページごとにユニーク化 |
| 画像alt未設定 | すべての画像にalt属性 |
| ページ速度が遅い | 画像WebP化、lazy loading |
| モバイル非対応 | レスポンシブデザイン |

---

## 参考資料

- [Google Search Console](https://search.google.com/search-console)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Next.js Metadata](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Schema.org](https://schema.org/)
