/**
 * デザイン実装例
 *
 * Next.js App Routerでのデザイン実装の具体例です。
 * 実際のプロジェクトでコピー&ペーストして使用できます。
 */

import Image from 'next/image';
import Link from 'next/link';

/* ==========================================================================
   必須レイアウト要素
   ========================================================================== */

// ヘッダー（基本構成）
export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ロゴ */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-gray-900">Logo</span>
          </Link>

          {/* ナビゲーション */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link
                href="/"
                className="text-gray-700 hover:text-primary-500 transition-colors"
              >
                ホーム
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-gray-700 hover:text-primary-500 transition-colors"
              >
                会社概要
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-primary-500 transition-colors"
              >
                お問い合わせ
              </Link>
            </li>
          </ul>

          {/* ハンバーガーメニュー（モバイル） */}
          <button
            className="md:hidden p-2"
            aria-label="メニューを開く"
            aria-expanded="false"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}

// フッター（基本構成）
export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 会社情報 */}
          <div>
            <h3 className="text-white font-bold mb-4">会社情報</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          {/* サービス */}
          <div>
            <h3 className="text-white font-bold mb-4">サービス</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/service1" className="hover:text-white transition-colors">
                  サービス1
                </Link>
              </li>
              <li>
                <Link href="/service2" className="hover:text-white transition-colors">
                  サービス2
                </Link>
              </li>
            </ul>
          </div>

          {/* お問い合わせ */}
          <div>
            <h3 className="text-white font-bold mb-4">お問い合わせ</h3>
            <p className="mb-2">Email: info@example.com</p>
            <p>Tel: 03-1234-5678</p>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 Company Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Page Topアンカーリンク
export function PageTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 bg-primary-500 text-white p-3 rounded-full shadow-lg hover:bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      aria-label="ページトップへ戻る"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  );
}

// パンくずリスト
export function Breadcrumb() {
  const breadcrumbs = [
    { label: 'ホーム', href: '/' },
    { label: 'カテゴリ', href: '/category' },
    { label: '現在のページ', href: '/category/page' },
  ];

  return (
    <nav aria-label="パンくずリスト" className="py-4">
      <ol className="flex items-center space-x-2 text-sm">
        {breadcrumbs.map((item, index) => (
          <li key={item.href} className="flex items-center">
            {index > 0 && (
              <svg
                className="w-4 h-4 mx-2 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {index === breadcrumbs.length - 1 ? (
              <span className="text-gray-500">{item.label}</span>
            ) : (
              <Link
                href={item.href}
                className="text-primary-500 hover:underline"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ==========================================================================
   レスポンシブデザイン
   ========================================================================== */

// レスポンシブグリッド
export function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="bg-white p-6 rounded-lg shadow-md"
        >
          <h3 className="text-lg font-bold mb-2">カードタイトル {item}</h3>
          <p className="text-gray-600">カードの内容がここに入ります。</p>
        </div>
      ))}
    </div>
  );
}

// レスポンシブ画像
export function ResponsiveImage() {
  return (
    <div className="w-full">
      <Image
        src="/example.jpg"
        alt="説明文"
        width={1200}
        height={630}
        className="w-full h-auto rounded-lg"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        priority
      />
    </div>
  );
}

// モバイルメニュー（ハンバーガー）
export function MobileMenu() {
  return (
    <div className="md:hidden">
      {/* オーバーレイ */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        aria-hidden="true"
      />

      {/* メニューパネル */}
      <nav className="fixed inset-y-0 right-0 w-64 bg-white shadow-xl z-50 p-6">
        <button
          className="absolute top-4 right-4 p-2"
          aria-label="メニューを閉じる"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <ul className="mt-12 space-y-4">
          <li>
            <Link href="/" className="block text-lg text-gray-900 hover:text-primary-500">
              ホーム
            </Link>
          </li>
          <li>
            <Link href="/about" className="block text-lg text-gray-900 hover:text-primary-500">
              会社概要
            </Link>
          </li>
          <li>
            <Link href="/contact" className="block text-lg text-gray-900 hover:text-primary-500">
              お問い合わせ
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

/* ==========================================================================
   インタラクション
   ========================================================================== */

// ボタンバリエーション（ホバー、フォーカス、アクティブ）
export function ButtonVariations() {
  return (
    <div className="space-y-4">
      {/* Primary Button */}
      <button
        className="bg-primary-500 text-white px-6 py-3 rounded-md
                   hover:bg-primary-600
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   active:bg-primary-700
                   transition-colors duration-200"
      >
        Primary Button
      </button>

      {/* Secondary Button */}
      <button
        className="bg-gray-200 text-gray-900 px-6 py-3 rounded-md
                   hover:bg-gray-300
                   focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                   active:bg-gray-400
                   transition-colors duration-200"
      >
        Secondary Button
      </button>

      {/* Outline Button */}
      <button
        className="border-2 border-primary-500 text-primary-500 px-6 py-3 rounded-md
                   hover:bg-primary-50
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   active:bg-primary-100
                   transition-colors duration-200"
      >
        Outline Button
      </button>

      {/* Disabled Button */}
      <button
        disabled
        className="bg-gray-300 text-gray-500 px-6 py-3 rounded-md cursor-not-allowed"
      >
        Disabled Button
      </button>
    </div>
  );
}

// ローディング状態
export function LoadingStates() {
  return (
    <div className="space-y-8">
      {/* スピナー */}
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500" />
      </div>

      {/* ローディングボタン */}
      <button
        disabled
        className="bg-primary-500 text-white px-6 py-3 rounded-md flex items-center space-x-2 cursor-not-allowed opacity-70"
      >
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
        <span>処理中...</span>
      </button>

      {/* スケルトンスクリーン */}
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
        <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6" />
      </div>
    </div>
  );
}

// トランジション付きアコーディオン
export function Accordion() {
  return (
    <div className="border border-gray-200 rounded-lg">
      <button
        className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded="false"
      >
        <span className="font-medium">アコーディオンタイトル</span>
        <svg
          className="w-5 h-5 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: 0 }}
      >
        <div className="p-4 border-t border-gray-200">
          <p className="text-gray-600">
            アコーディオンの内容がここに表示されます。
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   フォーム
   ========================================================================== */

// フォーム要素（エラー状態含む）
export function FormElements() {
  return (
    <form className="space-y-6 max-w-md">
      {/* テキスト入力 */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          お名前 <span className="text-error">*</span>
        </label>
        <input
          type="text"
          id="name"
          className="w-full px-4 py-2 border border-gray-300 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-shadow"
          placeholder="山田太郎"
        />
      </div>

      {/* エラー状態 */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          メールアドレス <span className="text-error">*</span>
        </label>
        <input
          type="email"
          id="email"
          className="w-full px-4 py-2 border-2 border-error rounded-md
                     focus:outline-none focus:ring-2 focus:ring-error focus:border-transparent"
          aria-invalid="true"
          aria-describedby="email-error"
        />
        <p id="email-error" className="mt-2 text-sm text-error flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          正しいメールアドレスを入力してください
        </p>
      </div>

      {/* テキストエリア */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          お問い合わせ内容
        </label>
        <textarea
          id="message"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-shadow"
          placeholder="お問い合わせ内容をご記入ください"
        />
      </div>

      {/* チェックボックス */}
      <div className="flex items-start">
        <input
          type="checkbox"
          id="agree"
          className="mt-1 h-4 w-4 text-primary-500 border-gray-300 rounded
                     focus:ring-2 focus:ring-primary-500"
        />
        <label htmlFor="agree" className="ml-2 text-sm text-gray-700">
          <Link href="/privacy" className="text-primary-500 hover:underline">
            プライバシーポリシー
          </Link>
          に同意する
        </label>
      </div>

      {/* 送信ボタン */}
      <button
        type="submit"
        className="w-full bg-primary-500 text-white py-3 rounded-md
                   hover:bg-primary-600
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                   transition-colors"
      >
        送信する
      </button>
    </form>
  );
}

/* ==========================================================================
   カード・コンポーネント
   ========================================================================== */

// カードレイアウト
export function Card() {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* 画像 */}
      <Image
        src="/card-image.jpg"
        alt="カード画像"
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />

      {/* コンテンツ */}
      <div className="p-6">
        {/* タグ */}
        <span className="inline-block bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded mb-2">
          カテゴリ
        </span>

        {/* タイトル */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary-500 transition-colors">
          <Link href="/article/1">記事タイトル</Link>
        </h3>

        {/* 説明 */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          記事の説明文がここに入ります。長い文章の場合は3行で切り捨てられます。
        </p>

        {/* メタ情報 */}
        <div className="flex items-center text-sm text-gray-500">
          <time dateTime="2024-01-01">2024年1月1日</time>
          <span className="mx-2">•</span>
          <span>5分で読めます</span>
        </div>
      </div>
    </article>
  );
}

/* ==========================================================================
   アクセシビリティ配慮
   ========================================================================== */

// アニメーション制御（prefers-reduced-motion）
export function AccessibleAnimation() {
  return (
    <div className="motion-safe:animate-fade-in motion-reduce:opacity-100">
      <p>このコンテンツはアクセシビリティ設定に応じてアニメーションが制御されます</p>
    </div>
  );
}

// スキップリンク
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
                 bg-primary-500 text-white px-4 py-2 rounded-md z-50"
    >
      メインコンテンツへスキップ
    </a>
  );
}

/* ==========================================================================
   ダークモード対応
   ========================================================================== */

// ダークモード対応コンポーネント
export function DarkModeCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        ダークモード対応カード
      </h3>
      <p className="text-gray-600 dark:text-gray-300">
        このカードはダークモードに自動対応します。
      </p>
      <button className="mt-4 bg-primary-500 dark:bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-600 dark:hover:bg-primary-700 transition-colors">
        アクション
      </button>
    </div>
  );
}
