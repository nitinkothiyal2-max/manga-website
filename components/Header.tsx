'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <header className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-3xl font-bold text-white drop-shadow-lg hover:scale-110 transition-transform">
            🎨 {t('app.name')}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link href="/" className="text-white font-semibold hover:text-yellow-200 transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/trending" className="text-white font-semibold hover:text-yellow-200 transition-colors">
              {t('nav.trending')}
            </Link>
            <Link href="/categories" className="text-white font-semibold hover:text-yellow-200 transition-colors">
              {t('nav.categories')}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex gap-4 items-center">
            {/* Search */}
            <input
              type="text"
              placeholder={t('nav.search')}
              className="hidden md:block px-4 py-2 rounded-full bg-white bg-opacity-20 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            />

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-2 bg-white bg-opacity-20 text-white rounded-full hover:bg-opacity-30 transition-all font-semibold"
            >
              {i18n.language.toUpperCase()}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white text-2xl"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/" className="text-white font-semibold hover:text-yellow-200 transition-colors block">
              {t('nav.home')}
            </Link>
            <Link href="/trending" className="text-white font-semibold hover:text-yellow-200 transition-colors block">
              {t('nav.trending')}
            </Link>
            <Link href="/categories" className="text-white font-semibold hover:text-yellow-200 transition-colors block">
              {t('nav.categories')}
            </Link>
            <Link href="/login" className="text-white font-semibold hover:text-yellow-200 transition-colors block">
              {t('nav.login')}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
