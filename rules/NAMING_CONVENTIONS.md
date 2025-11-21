# 命名規則

## 基本原則

- **わかりやすさ優先**：略語よりも明確な名前
- **一貫性**：プロジェクト全体で統一された命名
- **英語を使用**：変数名、関数名は英語で記述

---

## ✅ ESLintで自動チェックされる項目

以下の形式的なケーススタイルはESLintが自動でチェックします。
 `.eslintrc.json` の `@typescript-eslint/naming-convention` ルールで自動チェックされます

### ケーススタイル

#### camelCase
関数、変数、メソッド、プロパティに使用

```typescript
let userName = 'John';
let isLoggedIn = true;
function getUserData() {}
```

#### PascalCase
コンポーネント、クラス、型、インターフェースに使用

```typescript
interface UserProfile {}
type ArticleStatus = 'draft' | 'published';
class UserService {}
const ArticleCard = () => {};
```

#### UPPER_SNAKE_CASE
定数に使用

```typescript
const API_BASE_URL = 'https://api.example.com';
const MAX_RETRY_COUNT = 3;
```

### 型・インターフェース

#### インターフェース
PascalCaseを使用、`I`プレフィックスは不要

```typescript
// ✅ 良い例
interface User {
  id: string;
  name: string;
}

// ❌ 悪い例（Iプレフィックス不要）
interface IUser {}
```

### Enum
PascalCaseで単数形

```typescript
enum UserRole {
  Admin = 'admin',
  Editor = 'editor',
  Viewer = 'viewer',
}
```

---

## 📝 レビュー時に確認する項目

以下のルールはESLintでは検出できません。コードレビュー時に確認してください。

### 変数命名の意味的ルール

#### Boolean型
`is`, `has`, `should`, `can`で始める

```typescript
const isActive = true;
const hasError = false;
const shouldUpdate = true;
const canEdit = user.role === 'admin';
```

#### 配列・リスト
複数形を使用

```typescript
const articles = [];
const users = [];
const jobPostings = [];
```

#### オブジェクト
単数形を使用

```typescript
const user = { name: 'John', age: 30 };
const article = { title: '...', content: '...' };
```

#### 数値・カウント
`count`, `total`, `num`, `index`などの接頭辞・接尾辞

```typescript
const articleCount = 10;
const totalPages = 5;
const currentIndex = 0;
const maxRetries = 3;
```

### 関数命名の意味的ルール

#### 動詞で始める
```typescript
// データ取得
function getUser() {}
function fetchArticles() {}

// データ設定
function setUserName() {}
function updateProfile() {}

// 検証
function validateEmail() {}
function checkPermission() {}

// 変換
function formatDate() {}
function convertToSlug() {}

// 作成
function createArticle() {}
function generateId() {}

// 削除
function deleteUser() {}
function removeItem() {}
```

#### イベントハンドラ
`handle`または`on`で始める

```typescript
// Reactコンポーネント内
function handleSubmit(e: FormEvent) {}
function handleInputChange(e: ChangeEvent) {}
function handleButtonClick() {}

// propsとして渡す場合
<Button onClick={handleClick} />
<Form onSubmit={handleFormSubmit} />
```

#### カスタムHooks
`use`で始める

```typescript
function useAuth() {}
function useFetchArticles() {}
function useLocalStorage() {}
function useMediaQuery() {}
```

#### 非同期関数
動詞の選択で非同期を示唆（fetchなど）、またはasyncを明示

```typescript
async function fetchUserData() {}
async function loadArticles() {}
async function submitForm() {}

// または関数名にAsyncを含める場合
async function getUserAsync() {}
```

### 型の命名規則

#### Props型
コンポーネント名 + `Props`

```typescript
interface ButtonProps {}
interface ArticleCardProps {}
interface UserProfileProps {}
```

#### State型
機能 + `State`

```typescript
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

interface FormState {
  values: Record<string, any>;
  errors: Record<string, string>;
}
```

### ファイル・ディレクトリ命名

#### kebab-case
ファイル名、URL、CSSクラス名に使用

```
article-card.tsx
user-profile.module.css
/api/job-posts
```

#### Next.jsファイル構造

**コンポーネント**
```
# Reactコンポーネント - PascalCase
Button.tsx
ArticleCard.tsx
UserProfile.tsx

### API・エンドポイント命名

#### RESTful API
```
GET    /api/jobs              # 一覧取得
GET    /api/jobs/:id          # 詳細取得
POST   /api/jobs              # 新規作成
PUT    /api/jobs/:id          # 更新
DELETE /api/jobs/:id          # 削除

# ネストしたリソース
GET    /api/jobs/:id/applications
POST   /api/jobs/:id/apply
```

### CSS・Tailwind命名

#### カスタムCSSクラス
BEM記法を推奨（必須ではない）

```css
/* Block */
.article-card {}

/* Element */
.article-card__title {}
.article-card__image {}
.article-card__content {}

/* Modifier */
.article-card--featured {}
.article-card--small {}
```

#### CSS Modules
```typescript
// article-card.module.css
.container {}
.title {}
.featuredTitle {}

// 使用例
import styles from './article-card.module.css';
<div className={styles.container}>
  <h2 className={styles.title}>Title</h2>
</div>
```

#### Tailwindユーティリティ
組み込みクラスを使用、カスタムクラスは`@apply`で定義

```css
/* globals.css */
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700;
  }
}
```

### 環境変数

#### Next.js
```bash
# 公開用（ブラウザで使用可能）
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_SITE_NAME=My Project

# サーバーサイドのみ
DATABASE_URL=postgresql://...
API_SECRET_KEY=xxxxx
```

### 避けるべき命名

```typescript
// ❌ 悪い例
const d = new Date();           // 略しすぎ
const flag = true;              // 意味が不明確
const temp = getData();         // 一時変数でも意味のある名前を
const data = [];                // 汎用的すぎる
const handleClick1 = () => {};  // 数字の接尾辞

// ✅ 良い例
const currentDate = new Date();
const isFormValid = true;
const userData = getData();
const articleList = [];
const handleSubmitClick = () => {};
```

### 日本語の扱い

#### コメント
日本語で記述OK

```typescript
// ユーザーの認証状態を確認
const isAuthenticated = checkAuth();
```

#### 文字列リテラル
日本語を使用

```typescript
const errorMessage = 'メールアドレスが正しくありません';
const pageTitle = '会社概要 | My Project';
```

#### 変数名・関数名
英語を使用

```typescript
// ❌ ローマ字表記は避ける
const namae = 'John';
function toroku() {}

// ✅ 英語を使用
const name = 'John';
function register() {}
```

## 命名の優先順位

1. **明確さ**: 名前から意図が明確に伝わる
2. **一貫性**: プロジェクト全体で統一
3. **簡潔さ**: 必要以上に長くしない

```typescript
// 明確さと簡潔さのバランス
const userAuthenticationStatus = checkAuth();  // 長すぎる
const auth = checkAuth();                       // 短すぎる
const isAuthenticated = checkAuth();           // ちょうど良い
```
