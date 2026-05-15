'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MangaCard from '@/components/MangaCard';
import { useTranslation } from 'react-i18next';

export default function TrendingPage() {
  const { t } = useTranslation();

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
    {
      id: '5',
      title: 'My Hero Academia',
      cover_image: '🦸',
      author: 'Kohei Horikoshi',
      rating: 8.8,
      views: 65000,
    },
    {
      id: '6',
      title: 'Demon Slayer',
      cover_image: '⚔️',
      author: 'Koyoharu Gotouge',
      rating: 9.3,
      views: 70000,
    },
    {
      id: '7',
      title: 'Tokyo Ghoul',
      cover_image: '👹',
      author: 'Sui Ishida',
      rating: 8.7,
      views: 55000,
    },
    {
      id: '8',
      title: 'Bleach',
      cover_image: '⚪',
      author: 'Tite Kubo',
      rating: 8.6,
      views: 60000,
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-2">
            🔥 {t('home.trendingNow')}
          </h1>
          <p className="text-xl text-white drop-shadow-md">
            Discover the most popular manga and comics right now
          </p>
        </div>
      </section>

      {/* Trending Manga Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingManga.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
