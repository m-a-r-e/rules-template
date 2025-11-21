# Git運用ルール

## ブランチ戦略

### ブランチ構成

```
main (本番環境)
  ↑
develop (開発環境)
  ↑
feature/* (機能開発)
hotfix/* (緊急修正)
release/* (リリース準備)
```

### ブランチ説明

| ブランチ | 用途 | マージ先 |
|---------|------|---------|
| `main` | 本番環境。常に本番リリース可能な状態 | - |
| `develop` | 開発環境。最新の開発コードが統合される | `main` |
| `feature/*` | 新機能開発 | `develop` |
| `hotfix/*` | 本番の緊急バグ修正 | `main`, `develop` |
| `release/*` | リリース準備（微調整・バグ修正のみ） | `main`, `develop` |

## ブランチ命名規則

### 機能開発ブランチ
```
feature/issue番号-簡単な説明

例:
feature/123-add-job-detail-page
feature/124-implement-application-form
feature/125-update-header-navigation
```

### バグ修正ブランチ
```
fix/issue番号-簡単な説明

例:
fix/126-correct-date-format
fix/127-resolve-mobile-layout-issue
```

### ホットフィックスブランチ
```
hotfix/issue番号-簡単な説明

例:
hotfix/128-fix-critical-login-bug
hotfix/129-resolve-api-error
```

### リリースブランチ
```
release/バージョン番号

例:
release/1.0.0
release/1.1.0
```

## コミットメッセージ

### フォーマット

```
<type>: <subject>

<body>（オプション）

<footer>（オプション）
```

### Type（種類）

| Type | 説明 | 例 |
|------|------|-----|
| `feat` | 新機能 | feat: 求人詳細ページを追加 |
| `fix` | バグ修正 | fix: 日付表示の不具合を修正 |
| `docs` | ドキュメント変更 | docs: READMEを更新 |
| `style` | コードの意味に影響しない変更（空白、フォーマットなど） | style: コードフォーマットを統一 |
| `refactor` | リファクタリング | refactor: API呼び出し処理を整理 |
| `perf` | パフォーマンス改善 | perf: 画像読み込みを最適化 |
| `test` | テスト追加・修正 | test: ユーザー認証のテストを追加 |
| `chore` | ビルド、設定変更など | chore: 依存パッケージを更新 |
| `revert` | コミットの取り消し | revert: "feat: ○○を追加"を取り消し |

### コミットメッセージ例

```bash
# 良い例
feat: 求人応募フォームを実装

- バリデーション処理を追加
- 確認画面を作成
- メール送信機能を実装

Closes #123

# シンプルな変更
fix: ヘッダーのレイアウト崩れを修正

# 複数ファイルにまたがる変更
refactor: APIクライアントを共通化

従来は各コンポーネントでfetch処理を記述していたが、
共通のAPIクライアントを作成し、エラーハンドリングを統一した。
```

### コミットメッセージのルール

1. **日本語を使用**（チームの合意があれば英語でも可）
2. **1行目は50文字以内**を目安に
3. **現在形で記述**：「追加した」ではなく「追加」
4. **何をしたかより、なぜしたかを重視**
5. **関連Issue番号を記載**：`Closes #123` または `Refs #123`

```bash
# ❌ 悪い例
git commit -m "修正"
git commit -m "バグを直した"
git commit -m "色々変更"

# ✅ 良い例
git commit -m "fix: 求人一覧のページネーション不具合を修正"
git commit -m "feat: 応募フォームにファイルアップロード機能を追加"
git commit -m "refactor: 共通コンポーネントを整理"
```

## ワークフロー

### 新機能開発

```bash
# 1. developブランチから最新を取得
git checkout develop
git pull origin develop

# 2. 機能ブランチを作成
git checkout -b feature/123-add-job-detail-page

# 3. 開発・コミット
git add .
git commit -m "feat: 求人詳細ページのレイアウトを実装"

# 4. リモートにプッシュ
git push origin feature/123-add-job-detail-page

# 5. プルリクエストを作成
# GitHub/GitLabのWebインターフェースから作成

# 6. レビュー・修正
# レビューコメントに基づいて修正し、追加コミット

# 7. マージ後、ローカルブランチを削除
git checkout develop
git pull origin develop
git branch -d feature/123-add-job-detail-page
```

### ホットフィックス

```bash
# 1. mainブランチから作成
git checkout main
git pull origin main
git checkout -b hotfix/128-fix-critical-bug

# 2. 修正・コミット
git add .
git commit -m "hotfix: 緊急バグを修正"

# 3. プッシュ＆プルリクエスト作成
git push origin hotfix/128-fix-critical-bug

# 4. mainとdevelopの両方にマージ
# main → 本番環境へデプロイ
# develop → 開発環境に変更を反映
```

### リリースフロー

```bash
# 1. developからリリースブランチを作成
git checkout develop
git pull origin develop
git checkout -b release/1.0.0

# 2. リリース準備（バージョン番号更新など）
# package.jsonのバージョンを更新
git commit -m "chore: バージョンを1.0.0に更新"

# 3. プッシュ＆プルリクエスト作成
git push origin release/1.0.0

# 4. mainにマージしてタグを作成
git checkout main
git merge release/1.0.0
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin main --tags

# 5. developにもマージ
git checkout develop
git merge release/1.0.0
git push origin develop

# 6. リリースブランチを削除
git branch -d release/1.0.0
git push origin --delete release/1.0.0
```

## プルリクエスト

### プルリクエストのタイトル

コミットメッセージと同様の形式

```
feat: 求人応募フォームを実装
fix: ヘッダーナビゲーションの不具合を修正
docs: コーディング規約を更新
```

### プルリクエストの説明テンプレート

```markdown
## 概要
このPRで実装・修正した内容を簡潔に説明

## 変更内容
- 具体的な変更点1
- 具体的な変更点2
- 具体的な変更点3

## 関連Issue
Closes #123

## スクリーンショット（該当する場合）
[画像を添付]

## テスト
- [ ] ローカル環境で動作確認済み
- [ ] レスポンシブデザイン確認済み
- [ ] 主要ブラウザで確認済み（Chrome, Safari, Firefox）

## チェックリスト
- [ ] コーディング規約に従っている
- [ ] 不要なコメントやconsole.logを削除した
- [ ] 型定義が適切
- [ ] エラーハンドリングを実装した
- [ ] 必要に応じてテストを追加した

## レビュー観点
特に確認してほしい箇所や懸念点があれば記載
```

### レビュー依頼

- **適切なレビュアーを指定**：該当領域に詳しいメンバー
- **Draft PR**：作業中のコードは Draft で作成
- **早めの共有**：大きな機能は途中段階でもフィードバックを求める

## コードレビュー

### レビュアーの心得

1. **建設的なフィードバック**：問題点の指摘だけでなく改善案も提示
2. **優先度を明示**：`[必須]`, `[推奨]`, `[nit]` などのラベルを使用
3. **質問形式**：「〜したほうがいいのでは？」と柔らかく提案
4. **良い点も言及**：改善点だけでなく良いコードも褒める

### レビューコメント例

```
[必須] エラーハンドリングが不足しています
API呼び出し時に try-catch を追加してください。

[推奨] この処理はカスタムHooksに切り出せそうです
useFetchArticles() のような形で再利用可能にすると良いかもしれません。

[nit] タイポがあります
"recieve" → "receive"

[good] 型定義がとても明確で読みやすいです！
```

### レビュー時のチェックポイント

- [ ] コーディング規約に従っているか
- [ ] 命名規則は適切か
- [ ] 不要なコード・コメントがないか
- [ ] エラーハンドリングが実装されているか
- [ ] パフォーマンスへの影響はないか
- [ ] セキュリティ上の問題はないか
- [ ] アクセシビリティは考慮されているか
- [ ] テストは十分か

## マージルール

### マージ条件

- [ ] 少なくとも1人以上の承認（Approve）
- [ ] すべてのコメントが解決済み
- [ ] CI/CDパイプラインが成功
- [ ] コンフリクトが解消済み

### マージ方法

```bash
# Squash and Merge を推奨
# 複数のコミットを1つにまとめてマージ
# コミット履歴が整理される

# 例外: リリースブランチは Merge Commit
```

### マージ後の作業

```bash
# ローカルブランチの削除
git branch -d feature/123-add-job-detail-page

# リモートブランチの削除（自動削除設定がない場合）
git push origin --delete feature/123-add-job-detail-page

# developブランチを最新に更新
git checkout develop
git pull origin develop
```

## コンフリクト解決

```bash
# 1. developブランチの最新を取得
git checkout develop
git pull origin develop

# 2. 機能ブランチにマージ
git checkout feature/123-add-job-detail-page
git merge develop

# 3. コンフリクトを解決
# エディタでコンフリクト箇所を編集

# 4. 解決したファイルをステージング
git add <解決したファイル>

# 5. マージコミットを完了
git commit -m "merge: developブランチの変更を取り込み"

# 6. プッシュ
git push origin feature/123-add-job-detail-page
```

## その他のルール

### 禁止事項

- ❌ `main`や`develop`ブランチへの直接プッシュ
- ❌ `git push --force`（共有ブランチ）
- ❌ 巨大なファイルのコミット（画像は最適化、動画はGit LFSを使用）
- ❌ 機密情報のコミット（APIキー、パスワードなど）

### 推奨事項

- ✅ 小さく頻繁にコミット
- ✅ プッシュ前に`git pull --rebase`
- ✅ コミット前に変更内容を確認（`git diff`）
- ✅ `.gitignore`を適切に設定

### Gitコマンド便利集

```bash
# 直前のコミットメッセージを修正
git commit --amend

# ステージングを取り消し
git reset HEAD <file>

# ローカルの変更を破棄
git checkout -- <file>

# 特定のコミットを取り消し
git revert <commit-hash>

# コミット履歴を確認
git log --oneline --graph --all

# 変更箇所を確認
git diff
git diff --staged

# ブランチ一覧を確認
git branch -a
```

## トラブルシューティング

### 間違えてmainにコミットしてしまった

```bash
# まだプッシュしていない場合
git reset --soft HEAD^
git stash
git checkout -b feature/new-branch
git stash pop
```

### コミットメッセージを間違えた

```bash
# 直前のコミットの場合
git commit --amend -m "正しいメッセージ"

# まだプッシュしていない場合のみ実行可能
```

### 間違えたファイルをコミットしてしまった

```bash
# 直前のコミットから特定ファイルを除外
git reset HEAD^ <file>
git commit --amend
```

## 質問・相談

Gitの操作で困ったことがあれば：

1. このドキュメントを確認
2. チームのSlackチャンネルで質問
3. 詳しいメンバーに直接相談

**重要**：不明な点があれば、無理に操作せず必ず確認すること！
