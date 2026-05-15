'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MangaCard from '@/components/MangaCard';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

export default function Home() {
  const { t } = useTranslation();

  // Sample manga data
  const trendingManga = [
    {
      id: '1',
      title: 'Attack on Titan',
      cover_image: '🗡️',
      author: 'Hajime Isayama',
      rating: 9.5,
      views: 50000,
    },
    {
      id: '2',
      title: 'One Piece',
      cover_image: '🏴‍☠️',
      author: 'Eiichiro Oda',
      rating: 9.2,
      views: 80000,
    },
    {
      id: '3',
      title: 'Death Note',
      cover_image: '📓',
      author: 'Tsugumi Ohba',
      rating: 9.1,
      views: 45000,
    },
    {
      id: '4',
      title: 'Naruto',
      cover_image: '🧡',
      author: 'Masashi Kishimoto',
      rating: 8.9,
      views: 75000,
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white drop-shadow-lg">
            🎨 {t('app.name')}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-md">{t('app.tagline')}</p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/trending"
              className="px-8 py-3 bg-white text-purple-600 font-bold rounded-full hover:shadow-lg transition-all transform hover:scale-110"
            >
              🔥 {t('nav.trending')}
            </Link>
            <Link
              href="/categories"
              className="px-8 py-3 bg-yellow-400 text-gray-900 font-bold rounded-full hover:shadow-lg transition-all transform hover:scale-110"
            >
              📚 {t('nav.categories')}
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Trending Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              🔥 {t('home.trendingNow')}
            </h2>
            <Link
              href="/trending"
              className="text-purple-500 font-bold hover:underline"
            >
              {t('home.viewAll')} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingManga.map((manga) => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </div>

        {/* Popular Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
              ⭐ {t('home.popularComics')}
            </h2>
            <Link
              href="/popular"
              className="text-indigo-500 font-bold hover:underline"
            >
              {t('home.viewAll')} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingManga.map((manga) => (
              <MangaCard key={manga.id} manga={manga} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
