'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-indigo-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-2">🎨 {t('app.name')}</h3>
            <p className="text-sm text-gray-300">{t('app.tagline')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-yellow-300 transition-colors">{t('nav.home')}</Link></li>
              <li><Link href="/trending" className="hover:text-yellow-300 transition-colors">{t('nav.trending')}</Link></li>
              <li><Link href="/categories" className="hover:text-yellow-300 transition-colors">{t('nav.categories')}</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-bold mb-4">About</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-2xl hover:scale-125 transition-transform">📱</a>
              <a href="#" className="text-2xl hover:scale-125 transition-transform">🐦</a>
              <a href="#" className="text-2xl hover:scale-125 transition-transform">💬</a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-4" />
        <p className="text-center text-sm text-gray-400">
          &copy; 2026 {t('app.name')}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
