'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

export default function CategoriesPage() {
  const { t } = useTranslation();

  const categories = [
    { id: '1', name: 'Action', emoji: '⚔️', count: 45 },
    { id: '2', name: 'Romance', emoji: '💕', count: 32 },
    { id: '3', name: 'Comedy', emoji: '😂', count: 28 },
    { id: '4', name: 'Drama', emoji: '🎭', count: 38 },
    { id: '5', name: 'Fantasy', emoji: '🧙', count: 52 },
    { id: '6', name: 'Mystery', emoji: '🔍', count: 25 },
    { id: '7', name: 'Sci-Fi', emoji: '🚀', count: 35 },
    { id: '8', name: 'Slice of Life', emoji: '🌸', count: 29 },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg mb-2">
            📚 {t('nav.categories')}
          </h1>
          <p className="text-xl text-white drop-shadow-md">
            Browse manga by your favorite genres
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer overflow-hidden"
            >
              <div className="bg-gradient-to-br from-pink-200 to-purple-200 p-8 text-center group-hover:from-pink-300 group-hover:to-purple-300 transition-all">
                <div className="text-6xl mb-4">{category.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{category.name}</h3>
                <p className="text-gray-600 font-semibold">{category.count} Manga</p>
              </div>
              <div className="p-4 text-center">
                <button className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                  Explore
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
