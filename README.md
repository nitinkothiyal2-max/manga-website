# 🎨 MangaVerse - Anime Style Manga Website

A beautiful, bilingual (English + Hindi) manga/comic website built with Next.js, Tailwind CSS, and Supabase. Features an anime-inspired UI design with light theme, responsive design, and admin panel for content management.

## ✨ Features

### Core Features
- ✅ **Anime-Style UI** - Vibrant gradients, rounded corners, and eye-catching design
- ✅ **Light Theme** - Clean, bright interface optimized for readability
- ✅ **Bilingual Support** - Full English and Hindi language support
- ✅ **Mobile Responsive** - Fully optimized for all devices
- ✅ **Search & Categories** - Easy navigation and filtering
- ✅ **Manga Reader** - Full-screen reading with page navigation
- ✅ **User Authentication** - Login/Signup with Supabase
- ✅ **Admin Panel** - Upload and manage manga content

## 🚀 Tech Stack

- **Frontend**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: i18next + react-i18next
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth

## 📋 Project Structure

```
manga-website/
├── app/                      # Next.js app directory
├── components/               # Reusable React components
├── lib/                      # Utility functions & config
├── locales/                  # Translation files (EN, HI)
├── public/images/            # Static assets
└── README.md
```

## 🛠️ Setup & Installation

### 1. Prerequisites
- Node.js 18+
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Supabase

1. Create free account at [supabase.com](https://supabase.com)
2. Create new project
3. Get API keys from Settings > API
4. Update `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` 🚀

## 📖 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home - Trending & Popular Manga |
| `/trending` | Trending manga |
| `/categories` | Browse by genre |
| `/login` | User login |
| `/signup` | User registration |
| `/manga/[id]` | Manga reader |
| `/admin` | Admin panel |

## 🌐 Bilingual Support

- **English**: Default language
- **Hindi**: Switch via header button

Change language anytime using the EN/HI toggle in header!

## 🎨 Design Features

### Anime-Style Theme
- Vibrant pink→purple→indigo gradients
- Rounded corners & smooth shadows
- Hover scale animations
- Emoji icons for visual appeal
- Light background with dark text

### Responsive Design
- Mobile-first approach
- Hamburger menu on mobile
- Grid layouts (1-4 columns)
- Touch-optimized buttons

## 🔐 Authentication

- Email + Password login
- User signup system
- Admin role for content management
- Supabase JWT tokens

## 💾 Database Schema

### Manga Table
```sql
- id (UUID)
- title, author, description
- cover_image, status, category
- rating, views
- created_at
```

### Chapters Table
```sql
- id, manga_id, chapter_number
- title, images[], views
- created_at
```

## 👨‍💻 Admin Panel

Access at `/admin` after login:
- View dashboard statistics
- Upload new manga
- Manage existing manga
- Upload chapters with images

## 📱 Mobile Optimized

- Fully responsive layouts
- Mobile menu navigation
- Optimized images
- Touch-friendly interface

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel
```

### Netlify
```bash
npm run build
# Deploy .next folder
```

### Docker
```bash
docker build -t manga-website .
docker run -p 3000:3000 manga-website
```

## 🚨 Important: Copyright

❌ **Do NOT upload copyrighted manga without permission**

✅ **Better alternatives:**
- Create your own content
- Use royalty-free artwork
- Implement moderated user uploads
- Partner with creators

## 📚 Key Files

- `app/page.tsx` - Home page
- `app/admin/page.tsx` - Admin panel
- `components/Header.tsx` - Navigation
- `lib/supabase.ts` - Supabase setup
- `locales/en.json` - English translations
- `locales/hi.json` - Hindi translations

## 🎯 Future Enhancements

- [ ] Search functionality
- [ ] User profiles
- [ ] Comments section
- [ ] AI recommendations
- [ ] Reading history
- [ ] Bookmarks system
- [ ] Social sharing
- [ ] Notifications

## 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Supabase connection error?**
- Check `.env.local` configuration
- Verify API keys are correct
- Ensure project is active on Supabase

**Language not changing?**
- Clear browser cache
- Check localStorage
- Restart dev server

## 📞 Support

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [i18next](https://www.i18next.com/)

---

**Made with ❤️ for anime & manga lovers!**

🎨 **MangaVerse** - Your Gateway to Anime & Manga

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
