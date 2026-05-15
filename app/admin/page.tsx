'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

export default function AdminPanel() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mangaTitle, setMangaTitle] = useState('');
  const [mangaAuthor, setMangaAuthor] = useState('');
  const [mangaDescription, setMangaDescription] = useState('');

  const handleUploadManga = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Manga uploaded! (Demo)');
    setMangaTitle('');
    setMangaAuthor('');
    setMangaDescription('');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Admin Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800">⚙️ {t('admin.title')}</h1>
          <p className="text-gray-600">Manage your manga and chapters here</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'upload', label: 'Upload Manga', icon: '📤' },
            { id: 'manage', label: 'Manage Manga', icon: '📚' },
            { id: 'chapters', label: 'Upload Chapter', icon: '📄' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Dashboard Statistics</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Manga', value: '45', icon: '📚' },
                  { label: 'Total Views', value: '125K', icon: '👁️' },
                  { label: 'Active Users', value: '3.2K', icon: '👥' },
                  { label: 'Chapters', value: '382', icon: '📄' },
                ].map((stat, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-lg border-l-4 border-pink-500">
                    <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.icon} {stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Manga Tab */}
          {activeTab === 'upload' && (
            <form onSubmit={handleUploadManga}>
              <h2 className="text-2xl font-bold mb-6">{t('admin.uploadManga')}</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Manga Title
                  </label>
                  <input
                    type="text"
                    value={mangaTitle}
                    onChange={(e) => setMangaTitle(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    type="text"
                    value={mangaAuthor}
                    onChange={(e) => setMangaAuthor(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={mangaDescription}
                    onChange={(e) => setMangaDescription(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cover Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition-all"
                >
                  📤 Upload Manga
                </button>
              </div>
            </form>
          )}

          {/* Manage Manga Tab */}
          {activeTab === 'manage' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('admin.manageManga')}</h2>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-gray-800">Sample Manga {item}</h3>
                      <p className="text-sm text-gray-600">Author Name • 5 Chapters</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Edit</button>
                      <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Chapter Tab */}
          {activeTab === 'chapters' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('admin.uploadChapter')}</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Manga
                  </label>
                  <select className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500">
                    <option>Choose a manga...</option>
                    <option>Sample Manga 1</option>
                    <option>Sample Manga 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Chapter Number
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Chapter Images
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                </div>

                <button className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                  📤 Upload Chapter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
