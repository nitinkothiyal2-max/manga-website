'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

interface MangaCard {
  id: string;
  title: string;
  cover_image: string;
  author: string;
  rating: number;
  views: number;
}

export default function MangaCard({ manga }: { manga: MangaCard }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-pink-200 to-purple-200">
        <img
          src={manga.cover_image || '🎨'}
          alt={manga.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold text-sm">
          ⭐ {manga.rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 truncate mb-1">{manga.title}</h3>
        <p className="text-sm text-gray-600 mb-3">{manga.author}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>👁️ {manga.views} views</span>
        </div>

        <Link
          href={`/manga/${manga.id}`}
          className="w-full block text-center bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-2 rounded-lg hover:shadow-lg transition-all"
        >
          {t('home.readNow')}
        </Link>
      </div>
    </div>
  );
}
