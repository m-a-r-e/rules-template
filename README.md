# Next.js + TypeScript コーディング規約テンプレート

このリポジトリは、Next.js + TypeScriptプロジェクトで使用できる**再利用可能なコーディング規約・ガイドライン集**です。

## 📋 概要

- プロジェクトで統一されたコーディングスタイルを維持するためのルール集
- ESLint/Prettier設定との整合性を保った実践的な規約
- 小規模〜大規模プロジェクトに対応したアーキテクチャガイド
- AIにコーディングを依頼する際のフォーマット例も含む

## 🎯 対象プロジェクト

- Next.js 14+ (App Router)
- TypeScript (strictモード)
- Tailwind CSS v4
- React関数コンポーネント

## 📂 ディレクトリ構成

```
.
├── rules/                        # 必須の技術的ルール
│   ├── CODING_RULES.md          # コーディング規約
│   ├── NAMING_CONVENTIONS.md    # 命名規則
│   ├── ARCHITECTURE_RULES.md    # アーキテクチャ規約
│   ├── GIT_WORKFLOW.md          # Gitワークフロー
│   └── pull_request_template.md # PRテンプレート
│
├── guides/                       # 推奨ガイドライン
│   ├── SEO_GUIDE.md             # SEO対策ガイド
│   └── DESIGN_GUIDE.md          # デザインガイド
│
├── examples/                     # サンプル・テンプレート
│   ├── ai-coding-task-format.md      # AIタスクフォーマット
│   ├── ai-coding-task-examples.md    # AIタスク具体例
│   ├── design-example.css            # デザイントークン
│   ├── design-implementation-examples.tsx  # デザイン実装例
│   └── seo-examples.tsx              # SEO実装例
│
├── .eslintrc.json               # ESLint設定
├── .prettierrc.json             # Prettier設定
└── README.md                    # このファイル
```

## 📖 ドキュメント概要

### Rules（必須ルール）

#### [CODING_RULES.md](./rules/CODING_RULES.md)
日々のコーディングで守るべき規約
- 型安全性、変数宣言、フォーマット
- React/Next.jsの基本的な使い方
- コメント、エラーハンドリング、テスト
- セキュリティ、アクセシビリティ、パフォーマンス

#### [NAMING_CONVENTIONS.md](./rules/NAMING_CONVENTIONS.md)
変数・関数・ファイルの命名ルール
- ケーススタイル（camelCase, PascalCase, UPPER_SNAKE_CASE）
- ESLintで自動チェックされる項目と、レビュー時に確認する項目を分類
- Boolean型、配列、関数、カスタムHooks、イベントハンドラなどの命名パターン

#### [ARCHITECTURE_RULES.md](./rules/ARCHITECTURE_RULES.md)
プロジェクト全体の構造設計
- ディレクトリ構造とレイヤーアーキテクチャ
- 設計原則（DRY/KISS/YAGNI、SOLID原則）
- アーキテクチャパターン（関心の分離、依存の方向性）
- Next.js特有の実装パターン（Server/Client Components、Server Actions）

#### [GIT_WORKFLOW.md](./rules/GIT_WORKFLOW.md)
Git運用ルール
- ブランチ戦略、コミットメッセージ、プルリクエストのルール

### Guides（推奨ガイドライン）

#### [SEO_GUIDE.md](./guides/SEO_GUIDE.md)
SEO対策のベストプラクティス
- メタタグ、構造化データ、OGP設定
- パフォーマンス最適化、アクセシビリティ

#### [DESIGN_GUIDE.md](./guides/DESIGN_GUIDE.md)
デザイン実装のガイドライン
- 色、タイポグラフィ、レイアウト、余白の使い方
- レスポンシブデザイン、アクセシビリティ

### Examples（サンプル・テンプレート）

#### [ai-coding-task-format.md](./examples/ai-coding-task-format.md)
AIにコーディングを依頼する際のフォーマット定義

#### [ai-coding-task-examples.md](./examples/ai-coding-task-examples.md)
AIタスクの具体的な記述例

#### [design-example.css](./examples/design-example.css)
Tailwind CSSのデザイントークン定義例

## 🚀 使い方

### 1. 既存プロジェクトに適用

```bash
# このリポジトリをクローン
git clone <this-repo-url>

# 必要なファイルを既存プロジェクトにコピー
cp -r rules/ <your-project>/
cp -r guides/ <your-project>/
cp -r examples/ <your-project>/
cp .eslintrc.json <your-project>/
cp .prettierrc.json <your-project>/
```

### 2. プロジェクト固有のカスタマイズ

各ファイルをプロジェクトの要件に応じて調整：
- 不要なルールの削除
- プロジェクト固有のルールの追加
- デザイントークンの調整

### 3. チームで合意

- ルールをチーム全体で確認・合意
- 定期的にレビューし、必要に応じて更新

## 🔧 ESLint/Prettier設定

### ESLintの主な設定
- `@typescript-eslint/naming-convention`: 命名規則の自動チェック
- `import/order`: import文の並び順を自動整列
- `no-explicit-any`: `any`の使用を警告
- `prefer-const`: 再代入しない変数は`const`を強制

### Prettierの主な設定
- インデント: 2スペース
- クォート: シングルクォート
- セミコロン: あり
- 行の長さ: 80文字

## 📝 コードレビューのチェックポイント

1. [ ] 命名規則に従っているか（意味的な妥当性を確認）
2. [ ] 型定義が適切か
3. [ ] コメントが適切か
4. [ ] エラーハンドリングが実装されているか
5. [ ] パフォーマンスへの配慮があるか
6. [ ] アクセシビリティが考慮されているか
7. [ ] セキュリティに配慮されているか
8. [ ] テストが書かれているか（任意）
9. [ ] SEOが配慮されているか（任意）

## 🔄 更新履歴

このテンプレートは継続的に改善されています。最新版を確認してください。

## 📄 ライセンス

このテンプレートは自由に使用・改変できます。プロジェクトの要件に合わせてカスタマイズしてください。

## 💡 貢献

改善提案や追加ルールのアイデアがあれば、IssueやPull Requestでお知らせください。
