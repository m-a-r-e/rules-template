/**
 * SEO実装例
 *
 * Next.js App RouterでのSEO実装の具体例です。
 * 実際のプロジェクトでコピー&ペーストして使用できます。
 */

import type { Metadata } from 'next';
import Image from 'next/image';

/* ==========================================================================
   メタタグ
   ========================================================================== */

// 基本的なメタタグ
export const metadata: Metadata = {
  title: 'ページタイトル（60文字以内）',
  description: 'ページの説明文（120-160文字）',
  keywords: ['キーワード1', 'キーワード2', 'キーワード3'],

  // OGP（SNS共有用）
  openGraph: {
    title: 'ページタイトル',
    description: 'ページの説明文',
    url: 'https://example.com',
    siteName: 'サイト名',
    images: [
      {
        url: 'https://example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '画像の説明',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'ページタイトル',
    description: 'ページの説明文',
    images: ['https://example.com/twitter-image.jpg'],
    creator: '@twitterhandle',
  },

  // Canonical URL
  alternates: {
    canonical: 'https://example.com/page',
  },
};

/* ==========================================================================
   構造化データ（JSON-LD）
   ========================================================================== */

// WebSite（トップページ）
export function WebSiteJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'サイト名',
    url: 'https://example.com',
    description: 'サイトの説明',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://example.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Article（記事ページ）
export function ArticleJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '記事タイトル',
    description: '記事の説明',
    image: 'https://example.com/article-image.jpg',
    datePublished: '2024-01-01T00:00:00+09:00',
    dateModified: '2024-01-02T00:00:00+09:00',
    author: {
      '@type': 'Person',
      name: '著者名',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// BreadcrumbList（パンくずリスト）
export function BreadcrumbJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'ホーム',
        item: 'https://example.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'カテゴリ',
        item: 'https://example.com/category',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: '現在のページ',
        item: 'https://example.com/category/page',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/* ==========================================================================
   robots設定
   ========================================================================== */

// 管理画面・ログインページ
export const adminMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

// 会員限定ページ
export const membersMetadata: Metadata = {
  robots: 'noindex, nofollow',
};

// 重複コンテンツページ（検索結果、絞り込みページなど）
export const searchResultMetadata: Metadata = {
  robots: 'noindex, follow',
};

// GooglebotとBingbotの個別設定
export const customRobotsMetadata: Metadata = {
  robots: 'noindex, nofollow',
  googlebot: {
    index: false,
    follow: false,
    'max-image-preview': 'large',
  },
};

/* ==========================================================================
   sitemap.xml
   ========================================================================== */

// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://example.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}

/* ==========================================================================
   robots.txt
   ========================================================================== */

// public/robots.txt
/*
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /private/

Sitemap: https://example.com/sitemap.xml
*/

/* ==========================================================================
   画像最適化
   ========================================================================== */

export function OptimizedImage() {
  return (
    <Image
      src="/image.jpg"
      alt="画像の説明（必須）"
      width={800}
      height={600}
      loading="lazy"
      quality={85}
    />
  );
}

/* ==========================================================================
   フォント最適化
   ========================================================================== */

// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}

/* ==========================================================================
   セマンティックHTML
   ========================================================================== */

export function SemanticHTMLExample() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <a href="/">ホーム</a>
            </li>
            <li>
              <a href="/about">会社概要</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <article>
          <h1>記事タイトル</h1>
          <p>本文...</p>
        </article>
      </main>

      <footer>
        <p>&copy; 2024 Company Name</p>
      </footer>
    </>
  );
}

/* ==========================================================================
   ARIA属性
   ========================================================================== */

export function ARIAExample() {
  return (
    <button aria-label="メニューを開く" aria-expanded="false">
      <span aria-hidden="true">☰</span>
    </button>
  );
}

/* ==========================================================================
   多言語対応
   ========================================================================== */

export const multilingualMetadata: Metadata = {
  alternates: {
    canonical: 'https://example.com/ja/page',
    languages: {
      'ja-JP': 'https://example.com/ja/page',
      'en-US': 'https://example.com/en/page',
    },
  },
};
