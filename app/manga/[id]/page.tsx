'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { useState } from 'react';

export default function MangaReader({ params }: { params: { id: string } }) {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  const [scrollMode, setScrollMode] = useState<'horizontal' | 'vertical'>('horizontal');

  const totalPages = 25;

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Reader Toolbar */}
      <div className="bg-gradient-to-r from-pink-100 to-purple-100 border-b-2 border-purple-300 sticky top-16 z-40 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">
              {t('reader.chapter')} 1 - Page {currentPage}/{totalPages}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setScrollMode('horizontal')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                scrollMode === 'horizontal'
                  ? 'bg-purple-500 text-white'
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              ⬅️➡️ {t('reader.horizontalScroll')}
            </button>
            <button
              onClick={() => setScrollMode('vertical')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                scrollMode === 'vertical'
                  ? 'bg-purple-500 text-white'
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              ⬆️⬇️ {t('reader.verticalScroll')}
            </button>
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:shadow-md font-semibold">
              🖥️ {t('reader.fullscreen')}
            </button>
          </div>
        </div>
      </div>

      {/* Reader Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Sample Reading Area */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 mb-8">
          <div className="text-center text-gray-600 py-24">
            <p className="text-5xl mb-4">📖</p>
            <p className="text-xl font-semibold">Manga Page {currentPage}</p>
            <p className="text-gray-500 mt-2">Manga image would be displayed here</p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center gap-4 mb-8">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ⬅️ {t('reader.previous')}
          </button>

          {/* Page Navigation Input */}
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={(e) => setCurrentPage(Math.min(totalPages, Math.max(1, parseInt(e.target.value))))}
              className="w-16 px-2 py-2 border-2 border-purple-300 rounded-lg text-center font-bold focus:outline-none focus:border-purple-500"
            />
            <span className="text-gray-600 font-semibold">/ {totalPages}</span>
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('reader.next')} ➡️
          </button>
        </div>

        {/* Comments Section */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">💬 Comments</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-semibold text-gray-800">Sample Comment</p>
              <p className="text-sm text-gray-600 mt-1">This is a sample comment on the manga</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
