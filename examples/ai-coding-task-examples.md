# AI コーディングタスク記入例

AIにコーディングを依頼する際の具体的な記入例です。

**フォーマットは [rules/AI_CODING_TASK.md](../rules/AI_CODING_TASK.md) を参照してください。**

---

## 例1: 新規コンポーネント追加

```
## 修正概要
ユーザープロフィールカードコンポーネントを追加

## 修正目的
ユーザー情報を統一されたデザインで表示するため

## 修正詳細
ユーザーのアバター、名前、メールアドレスを表示するカードコンポーネントを作成する。

### 対象ファイル
- src/components/UserProfileCard.tsx（新規作成）

### 変更内容
- TypeScriptで型安全な関数コンポーネントを実装
- Props: userId, name, email, avatarUrl
- デザイン: bg-white, rounded-lg, shadow-md, p-6
- レスポンシブ対応: モバイルでは縦並び、デスクトップでは横並び
- アクセシビリティ: セマンティックHTML、alt属性設定

### 遵守事項
- コーディング規約: rules/CODING_RULES.md
- 命名規則: rules/NAMING_CONVENTIONS.md
- アーキテクチャガイド: rules/ARCHITECTURE_RULES.md
- デザインガイド: guides/DESIGN_GUIDE.md
```

---

## 例2: 既存コードの修正

```
## 修正概要
ログインフォームのバリデーションを追加

## 修正目的
不正な入力値によるエラーを防ぐため

## 修正詳細
メールアドレスとパスワードの入力バリデーションを追加し、エラーメッセージを表示する。

### 対象ファイル
- src/components/LoginForm.tsx

### 変更内容
- メールアドレス形式のバリデーション追加
- パスワード最小文字数（8文字）のバリデーション追加
- エラーメッセージを text-error で表示
- エラー状態のinputに border-error を適用

### 遵守事項
- コーディング規約: rules/CODING_RULES.md
- デザイン定義: examples/design-example.css
```

---

## 例3: パフォーマンス改善

```
## 修正概要
記事一覧ページの表示速度を改善

## 修正目的
大量のデータ取得時のレンダリング遅延を解消するため

## 修正詳細
不要な再レンダリングを防ぎ、画像の遅延読み込みを実装する。

### 対象ファイル
- src/app/articles/page.tsx

### 変更内容
- useMemoで記事リストのフィルタリング結果をメモ化
- useCallbackでハンドラー関数をメモ化
- Next.js Imageコンポーネントで画像最適化（lazy loading）
- 不要なuseEffectの依存配列を修正

### 遵守事項
- コーディング規約: rules/CODING_RULES.md（パフォーマンスセクション）
```

---

## 例4: SEO対応ページ実装

```
## 修正概要
会社概要ページにSEO対応を追加

## 修正目的
検索エンジンでの表示順位を向上させるため

## 修正詳細
メタタグ、構造化データ、セマンティックHTMLを実装する。

### 対象ファイル
- src/app/about/page.tsx

### 変更内容
- title: "会社概要 | 株式会社〇〇"（60文字以内）
- description: "株式会社〇〇の会社概要ページです。..."（120-160文字）
- OGP画像設定（1200x630px）
- WebSite構造化データ（JSON-LD）追加
- H1タグは1つのみ（ページタイトル）
- H2→H3の見出し階層を守る
- すべての画像にalt属性設定

### 遵守事項
- SEOガイド: rules/SEO_GUIDE.md
- SEO実装例: examples/seo-examples.tsx
- デザインガイド: rules/DESIGN_GUIDE.md
```

---

## 例5: API実装

```
## 修正概要
ユーザー情報取得APIを実装

## 修正目的
フロントエンドからユーザー情報を取得できるようにするため

## 修正詳細
GETメソッドでユーザーIDからユーザー情報を取得するAPIを実装する。

### 対象ファイル
- src/app/api/users/[id]/route.ts（新規作成）

### 変更内容
- HTTPメソッド: GET
- パス: /api/users/:id
- レスポンス型: { id: string, name: string, email: string }
- エラーハンドリング: try-catch実装
- バリデーション: IDの形式チェック
- 環境変数でデータベース接続情報管理

### 遵守事項
- コーディング規約: rules/CODING_RULES.md（セキュリティセクション）
```

---

## 例6: フォーム実装

```
## 修正概要
お問い合わせフォームを実装

## 修正目的
ユーザーからの問い合わせを受け付けるため

## 修正詳細
名前、メールアドレス、問い合わせ内容を入力できるフォームを作成する。

### 対象ファイル
- src/components/ContactForm.tsx（新規作成）

### 変更内容
- 入力項目: name（必須）、email（必須、形式チェック）、message（必須、最大1000文字）
- バリデーション: 各項目のリアルタイムバリデーション
- エラー表示: text-error、border-error を使用
- 送信ボタン: bg-primary-500、ローディング状態表示
- 送信処理: /api/contact にPOST
- 成功メッセージ: text-success で表示

### 遵守事項
- コーディング規約: rules/CODING_RULES.md
- デザイン実装例: examples/design-implementation-examples.tsx
```

---

## 例7: リファクタリング

```
## 修正概要
記事詳細ページをリファクタリング

## 修正目的
コードの可読性と保守性を向上させるため

## 修正詳細
コンポーネントを分割し、カスタムHooksでロジックを抽出する。

### 対象ファイル
- src/app/articles/[id]/page.tsx
- src/hooks/useArticle.ts（新規作成）
- src/components/ArticleContent.tsx（新規作成）

### 変更内容
- 記事取得ロジックをuseArticleカスタムHooksに抽出
- 記事表示部分をArticleContentコンポーネントに分割
- any型を具体的な型に置き換え
- useMemoでコメント数の計算をメモ化
- 既存の動作を変えない

### 遵守事項
- コーディング規約: rules/CODING_RULES.md
```

---

## 例8: レスポンシブデザイン対応

```
## 修正概要
ヘッダーコンポーネントをレスポンシブ対応

## 修正目的
モバイル端末でも快適に操作できるようにするため

## 修正詳細
ハンバーガーメニューを実装し、モバイル・タブレット・デスクトップで適切に表示する。

### 対象ファイル
- src/components/Header.tsx

### 変更内容
- モバイル（sm未満）: ハンバーガーメニュー表示
- タブレット（md）: 一部メニューのみ表示
- デスクトップ（lg以上）: 全メニュー横並び表示
- ハンバーガーメニュー: スライドイン/アウトアニメーション
- タッチターゲット: 44px以上確保

### 遵守事項
- デザインガイド: rules/DESIGN_GUIDE.md
- デザイン実装例: examples/design-implementation-examples.tsx
```

---

## 例9: テスト追加

```
## 修正概要
日付フォーマット関数のテストを追加

## 修正目的
リファクタリング時の動作保証のため

## 修正詳細
formatDate関数の単体テストを実装する。

### 対象ファイル
- src/lib/__tests__/utils.test.ts（新規作成）

### 変更内容
- 正常系: 日付が正しくフォーマットされること
- 異常系: 不正な日付の場合のエラーハンドリング
- エッジケース: うるう年、月末日のテスト
- カバレッジ: 80%以上を目標

### 遵守事項
- コーディング規約: rules/CODING_RULES.md（テストセクション）
```

---

## 例10: アクセシビリティ改善

```
## 修正概要
モーダルダイアログのアクセシビリティを改善

## 修正目的
キーボード操作とスクリーンリーダーに対応するため

## 修正詳細
ARIA属性を追加し、フォーカストラップを実装する。

### 対象ファイル
- src/components/Modal.tsx

### 変更内容
- role="dialog"、aria-modal="true" 追加
- aria-labelledby でタイトルと関連付け
- フォーカストラップ実装（モーダル内でTABキー移動）
- Escキーで閉じる機能追加
- 背景スクロール防止
- モーダルを閉じた後、元の要素にフォーカスを戻す

### 遵守事項
- デザインガイド: rules/DESIGN_GUIDE.md（アクセシビリティセクション）
- コーディング規約: rules/CODING_RULES.md
```
