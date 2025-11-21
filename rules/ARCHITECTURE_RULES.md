# アーキテクチャ規約

Next.js App Routerプロジェクトにおけるアーキテクチャ設計のルールです。

---

## 1. 基本方針

- **シンプルさを優先**：過度な抽象化を避け、必要になってから複雑化する
- **Next.jsの特性を活かす**：Server Components、Server Actions、App Routerの機能を最大限活用
- **段階的な成長**：小規模から始め、プロジェクトの成長に応じて構造を進化させる

---

## 2. ディレクトリ構造

### 2.1. 基本構造

```
project/
├── app/                    # Next.js App Router
│   ├── (auth)/            # ルートグループ（認証系）
│   ├── (marketing)/       # ルートグループ（マーケティング系）
│   ├── api/               # API Routes
│   ├── layout.tsx         # ルートレイアウト
│   └── page.tsx           # トップページ
├── components/            # 再利用可能なUIコンポーネント
│   ├── ui/                # 汎用UIコンポーネント（Button, Input等）
│   └── features/          # 機能別コンポーネント（UserProfile, ArticleCard等）
├── lib/                   # ビジネスロジック・ユーティリティ
│   ├── actions/           # Server Actions
│   ├── services/          # ビジネスロジック層
│   ├── repositories/      # データアクセス層（オプション）
│   ├── utils/             # 汎用ユーティリティ
│   └── types/             # 型定義
├── hooks/                 # カスタムフック
├── public/                # 静的ファイル
├── rules/                 # コーディング規約
├── guides/                # ガイドライン
└── examples/              # デザイントークン等
```

### 2.2. ディレクトリの役割

#### `app/`
- Next.js App Routerのルーティング
- ページコンポーネント（page.tsx）
- レイアウト（layout.tsx）
- Server Components中心

#### `components/`
- **ui/**: Button、Input、Modalなど汎用的なUIコンポーネント
- **features/**: UserProfile、ArticleCardなど機能別のコンポーネント
- Client ComponentsとServer Componentsが混在

#### `lib/`
- **actions/**: Server Actions（データ変更処理）
- **services/**: ビジネスロジック（バリデーション、計算、変換等）
- **repositories/**: データベースアクセス層（Prisma、Drizzle等）
- **utils/**: 日付フォーマット、文字列処理など汎用関数
- **types/**: TypeScript型定義

#### `hooks/`
- カスタムフック（Client Componentで使用）
- データフェッチング、状態管理、副作用の管理

---

## 3. レイヤーアーキテクチャ

### 3.1. レイヤー定義

```
┌─────────────────────────────────────┐
│   Presentation Layer                │  app/, components/
│   （UI、ルーティング、表示ロジック）    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Application Layer                 │  lib/actions/, hooks/
│   （ユースケース、Server Actions）     │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Domain Layer                      │  lib/services/, lib/types/
│   （ビジネスロジック、型定義）         │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│   Infrastructure Layer              │  lib/repositories/
│   （データベース、外部API）            │
└─────────────────────────────────────┘
```

### 3.2. レイヤー間のルール

- **依存の方向**：上位層は下位層に依存、下位層は上位層に依存しない
- **Presentation層**：UIコンポーネント内に直接ビジネスロジックを書かない
- **Application層**：Server ActionsやカスタムフックでDomain層を呼び出す
- **Domain層**：外部依存（DB、API）を持たない純粋なロジック
- **Infrastructure層**：具体的な実装（Prisma、fetch等）

---

## 4. 設計原則

### 4.1. 基本原則

- **DRY原則**：同じコードの繰り返しは避け、共通化する
- **KISS原則**：シンプルで理解しやすい実装を心がける
- **YAGNI原則**：今必要のない機能は実装しない

### 4.2. SOLID原則

- **単一責任の原則 (SRP)**：各コンポーネント/モジュールは1つの明確な責務のみを担う
- **オープン/クローズドの原則 (OCP)**：既存コードを変更せず拡張できるよう設計する
- **リスコフの置換原則 (LSP)**：派生クラスは基底クラスと置換可能に設計する
- **インターフェース分離の原則 (ISP)**：不必要なインターフェースを持たせない
- **依存性逆転の原則 (DIP)**：高水準モジュールは低水準モジュールに直接依存せず、抽象を介して依存する

---

## 5. アーキテクチャパターン

### 5.1. 関心の分離（Separation of Concerns）

**原則**：異なる責務は異なる場所に配置

**実践例**：
```typescript
// ❌ 悪い例：UIコンポーネントにビジネスロジックが混在
export default function UserProfile({ userId }: Props) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        // ビジネスロジックがコンポーネント内に
        const fullName = `${data.firstName} ${data.lastName}`;
        const age = new Date().getFullYear() - data.birthYear;
        setUser({ ...data, fullName, age });
      });
  }, [userId]);

  return <div>{user?.fullName}</div>;
}

// ✅ 良い例：責務を分離
// lib/services/user.ts
export function formatUserData(user: User) {
  return {
    fullName: `${user.firstName} ${user.lastName}`,
    age: new Date().getFullYear() - user.birthYear,
  };
}

// hooks/useUser.ts
export function useUser(userId: string) {
  return useQuery(['user', userId], () => fetchUser(userId));
}

// components/UserProfile.tsx
export default function UserProfile({ userId }: Props) {
  const { data: user } = useUser(userId);
  const formattedUser = user ? formatUserData(user) : null;

  return <div>{formattedUser?.fullName}</div>;
}
```

### 4.2. 依存の単方向性

**原則**：下位層は上位層に依存しない

**実践例**：
```typescript
// ❌ 悪い例：ユーティリティが特定機能に依存
// lib/utils/formatter.ts
import { ArticleStatus } from '@/lib/services/article'; // 特定機能への依存

export function formatStatus(status: ArticleStatus) { ... }

// ✅ 良い例：汎用的なユーティリティとして独立
// lib/utils/formatter.ts
export function formatStatus(status: string) { ... }

// lib/services/article.ts
import { formatStatus } from '@/lib/utils/formatter'; // 上位から下位への依存
```

### 4.3. ドメインモデルの保護

**原則**：外部のデータ構造をそのまま使わず、内部の型に変換

**実践例**：
```typescript
// ❌ 悪い例：外部APIの型をそのまま使用
type User = {
  user_id: string;        // スネークケース
  first_name: string;
  created_at: string;     // 文字列の日付
};

// ✅ 良い例：内部の型に変換
// lib/types/user.ts
type User = {
  id: string;             // キャメルケース
  firstName: string;
  createdAt: Date;        // Dateオブジェクト
};

// lib/repositories/user.ts
export async function fetchUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  const data = await response.json();

  // 外部形式から内部形式に変換
  return {
    id: data.user_id,
    firstName: data.first_name,
    createdAt: new Date(data.created_at),
  };
}
```

### 4.4. 外部依存の抽象化

**原則**：外部ライブラリやAPIへの直接依存を最小化

**実践例**：
```typescript
// ❌ 悪い例：コンポーネントで直接Prismaを使用
import { prisma } from '@/lib/prisma';

export default async function UserList() {
  const users = await prisma.user.findMany(); // 直接依存
  return <div>...</div>;
}

// ✅ 良い例：Repository層で抽象化
// lib/repositories/user.ts
import { prisma } from '@/lib/prisma';

export async function getAllUsers() {
  return prisma.user.findMany();
}

// app/users/page.tsx
import { getAllUsers } from '@/lib/repositories/user';

export default async function UserList() {
  const users = await getAllUsers(); // 抽象化されたインターフェース
  return <div>...</div>;
}
```

### 4.5. 循環依存の禁止

**原則**：モジュール間で循環importを避ける

**検出方法**：
```bash
# madge等のツールで循環依存を検出
npx madge --circular --extensions ts,tsx ./
```

**実践例**：
```typescript
// ❌ 悪い例：循環依存
// lib/services/user.ts
import { formatArticle } from './article';

// lib/services/article.ts
import { formatUser } from './user'; // 循環依存

// ✅ 良い例：共通処理を別モジュールに
// lib/utils/formatters.ts
export function formatDate(date: Date) { ... }

// lib/services/user.ts
import { formatDate } from '@/lib/utils/formatters';

// lib/services/article.ts
import { formatDate } from '@/lib/utils/formatters';
```

---

## 5. Next.js特有のアーキテクチャ

### 5.1. Server ComponentsとClient Componentsの使い分け

**原則**：
- デフォルトはServer Components
- インタラクティブな要素のみClient Components
- `'use client'`は最小単位で使用

**実践例**：
```typescript
// ✅ 良い例：Server Componentでデータ取得
// app/articles/page.tsx (Server Component)
import { ArticleList } from '@/components/features/ArticleList';
import { getArticles } from '@/lib/repositories/article';

export default async function ArticlesPage() {
  const articles = await getArticles(); // 直接データ取得
  return <ArticleList articles={articles} />;
}

// components/features/ArticleList.tsx (Server Component)
import { ArticleCard } from './ArticleCard';

export function ArticleList({ articles }: Props) {
  return (
    <div>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

// components/features/ArticleCard.tsx (Client Component)
'use client'; // インタラクティブな要素のみClient

import { useState } from 'react';

export function ArticleCard({ article }: Props) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div>
      <h2>{article.title}</h2>
      <button onClick={() => setIsLiked(!isLiked)}>
        {isLiked ? 'いいね済み' : 'いいね'}
      </button>
    </div>
  );
}
```

### 5.2. Server Actionsとデータ変更

**原則**：
- データ変更はServer Actionsで実装
- バリデーションとビジネスロジックはService層に分離

**実践例**：
```typescript
// lib/actions/article.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createArticle as createArticleService } from '@/lib/services/article';
import { validateArticle } from '@/lib/services/article-validator';

export async function createArticle(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  // バリデーション（Service層）
  const validation = validateArticle({ title, content });
  if (!validation.success) {
    return { error: validation.error };
  }

  // ビジネスロジック（Service層）
  const article = await createArticleService({ title, content });

  // キャッシュ再検証
  revalidatePath('/articles');

  return { success: true, article };
}
```

### 5.3. API Routesの薄い層化

**原則**：
- API Routesはルーティングと認証のみ
- ビジネスロジックはService層に配置

**実践例**：
```typescript
// app/api/articles/route.ts
import { NextRequest } from 'next/server';
import { getArticles } from '@/lib/services/article';
import { authenticate } from '@/lib/auth';

export async function GET(request: NextRequest) {
  // 認証
  const user = await authenticate(request);
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // ビジネスロジックはService層に委譲
  const articles = await getArticles(user.id);

  return Response.json(articles);
}
```

---

## 6. プロジェクト規模別の推奨構造

### 6.1. 小規模プロジェクト（~50ファイル）

```
project/
├── app/
├── components/
│   └── ui/
├── lib/
│   ├── actions/
│   ├── utils/
│   └── types/
└── hooks/
```

**特徴**：
- シンプルな3層構造
- Repository層は不要（直接Prisma等を使用）
- Service層は必要に応じて追加

### 6.2. 中規模プロジェクト（50~200ファイル）

```
project/
├── app/
├── components/
│   ├── ui/
│   └── features/
├── lib/
│   ├── actions/
│   ├── services/
│   ├── utils/
│   └── types/
└── hooks/
```

**特徴**：
- Service層を追加してビジネスロジックを分離
- components/features/で機能別に整理
- テストカバレッジの向上

### 6.3. 大規模プロジェクト（200ファイル以上）

```
project/
├── app/
├── components/
│   ├── ui/
│   └── features/
├── lib/
│   ├── actions/
│   ├── services/
│   ├── repositories/
│   ├── utils/
│   └── types/
├── hooks/
└── tests/
```

**特徴**：
- Repository層を追加してデータアクセスを抽象化
- ドメイン駆動設計（DDD）の導入検討
- マイクロフロントエンドやモノレポの検討

---

## 7. アンチパターン

### 7.1. 神オブジェクト（God Object）

**問題**：1つのファイル/クラスに多くの責務が集中

```typescript
// ❌ 悪い例
// lib/utils.ts （1000行以上）
export function formatDate() { ... }
export function validateEmail() { ... }
export function fetchUser() { ... }
export function calculatePrice() { ... }
// ... 無数の関数
```

**解決策**：責務ごとにファイルを分割

### 7.2. 過度な抽象化

**問題**：2回使われるだけで共通化、理解が困難に

```typescript
// ❌ 悪い例：過度な抽象化
function processEntity<T extends BaseEntity>(
  entity: T,
  processor: EntityProcessor<T>,
  validator: Validator<T>
): ProcessedEntity<T> { ... }
```

**解決策**：3回目以降に共通化を検討（DRY原則の適用タイミング）

### 7.3. レイヤーの飛び越し

**問題**：Presentation層から直接Infrastructure層にアクセス

```typescript
// ❌ 悪い例
// components/UserProfile.tsx
import { prisma } from '@/lib/prisma';

export function UserProfile() {
  const user = await prisma.user.findUnique(...); // レイヤー飛び越し
}
```

**解決策**：必ず中間層（Service/Repository）を経由

---

## 8. まとめ

### 8.1. 優先順位

1. **まずシンプルに**：必要最小限の構造から始める
2. **痛みを感じたら分離**：ファイルが肥大化、テストが困難になったら構造を見直す
3. **段階的に進化**：小→中→大規模へ構造を進化させる

### 8.2. チーム合意

- アーキテクチャはチーム全体で合意する
- 定期的にレビューし、プロジェクトの成長に応じて見直す
- ドキュメントを最新に保つ

### 8.3. 参考リンク

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
