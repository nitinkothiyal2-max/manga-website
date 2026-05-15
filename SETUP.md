# Setup Instructions for MangaVerse

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Supabase Project
- Go to [supabase.com](https://supabase.com) → Create new project
- Copy your API keys

### 3. Configure Environment
Update `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
```

### 4. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

✅ **Done!** Your manga website is running!

---

## 🗄️ Database Setup

### Create Tables in Supabase SQL Editor

```sql
-- Manga Table
CREATE TABLE manga (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  author VARCHAR(255),
  cover_image VARCHAR(500),
  status VARCHAR(20) DEFAULT 'ongoing',
  category VARCHAR(100),
  rating FLOAT DEFAULT 0,
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Chapters Table
CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  manga_id UUID NOT NULL REFERENCES manga(id),
  chapter_number INT NOT NULL,
  title VARCHAR(255),
  images TEXT[],
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookmarks Table
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  manga_id UUID NOT NULL REFERENCES manga(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Reading History Table
CREATE TABLE reading_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  manga_id UUID NOT NULL REFERENCES manga(id),
  last_chapter INT,
  last_page INT,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🌐 Language Files Location

- English: `locales/en.json`
- Hindi: `locales/hi.json`

Add more languages:
1. Create `locales/lang.json`
2. Update `lib/i18n.ts` resources
3. Add to language toggle in `components/Header.tsx`

---

## 🎨 Customization

### Change Brand Color
Edit gradient colors in components:
```tsx
// From pink→purple→indigo to your colors
className="bg-gradient-to-r from-[#yourcolor] via-[#yourcolor] to-[#yourcolor]"
```

### Modify Anime Theme
Edit `tailwind.config.ts`:
```js
colors: {
  anime: {
    primary: '#FF1493',  // Deep pink
    secondary: '#9D4EDD', // Purple
    accent: '#5A189A',    // Indigo
  }
}
```

### Add Custom Fonts
In `app/layout.tsx`:
```tsx
import { YourFont } from 'next/font/google';

const font = YourFont({ subsets: ['latin'] });
```

---

## 📤 Upload Image Hosting

### Option 1: Cloudinary (Free)
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your-api-key
```

### Option 2: Firebase Storage
```env
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
```

### Option 3: Supabase Storage
```typescript
// Upload to Supabase
const { data, error } = await supabase
  .storage
  .from('manga-covers')
  .upload(`${Date.now()}.jpg`, file);
```

---

## 🔒 Security Best Practices

1. **Never commit `.env.local`** - Already in `.gitignore`
2. **Row Level Security (RLS)** - Enable in Supabase
3. **CORS Settings** - Configure in Supabase
4. **Admin Role Verification** - Check in API routes
5. **Rate Limiting** - Add for API endpoints

### Enable RLS in Supabase
```sql
ALTER TABLE manga ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
```

---

## 📊 Analytics Setup

Add your tracking ID to `.env.local`:
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Update `app/layout.tsx`:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function Layout() {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

---

## 🚀 Deployment Checklist

- [ ] Environment variables configured
- [ ] Supabase tables created
- [ ] Database RLS enabled
- [ ] Images hosted (Cloudinary/Firebase)
- [ ] Admin user created
- [ ] Sample manga added
- [ ] Search functionality tested
- [ ] Mobile view tested
- [ ] Language toggle tested

### Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial MangaVerse setup"
git push

# 2. Connect GitHub to Vercel
# - Go to vercel.com
# - Import GitHub repo
# - Add env variables
# - Deploy!
```

### Deploy to Netlify

```bash
# 1. Build
npm run build

# 2. Deploy
netlify deploy --prod --dir=.next
```

---

## 🐛 Common Issues & Fixes

### Issue: Supabase Connection Error
**Solution**: Verify API keys in `.env.local`
```bash
# Check if keys are correct
echo $NEXT_PUBLIC_SUPABASE_URL
```

### Issue: Manga not loading
**Solution**: Ensure database tables are created and have data

### Issue: Language not changing
**Solution**: Clear localStorage and browser cache
```js
localStorage.clear()
location.reload()
```

### Issue: Images not displaying
**Solution**: 
- Check image URL in database
- Verify storage permissions
- Test with Cloudinary/Firebase links

### Issue: Admin panel not accessible
**Solution**: Ensure user has admin role in database

---

## 📚 Component Documentation

### Header Component
- Language toggle
- Navigation menu
- Search bar
- Mobile hamburger menu

### MangaCard Component
- Display manga cover
- Show rating & views
- Link to reader
- Hover animations

### Admin Panel
- Dashboard statistics
- Manga upload form
- Manga management table
- Chapter upload

### Manga Reader
- Page navigation
- Scroll mode toggle
- Comments section
- Chapter browser

---

## 🎯 Next Steps

1. ✅ Local development setup
2. ✅ Create Supabase project
3. ✅ Configure environment
4. ✅ Create database tables
5. 🔲 Add sample manga data
6. 🔲 Test authentication
7. 🔲 Test admin panel
8. 🔲 Deploy to Vercel
9. 🔲 Setup custom domain
10. 🔲 Enable CDN for images

---

## 💡 Tips & Tricks

### Hot Reload Development
```bash
npm run dev
# Changes auto-reload in browser
```

### Build Production Version
```bash
npm run build
npm start
```

### Analyze Bundle Size
```bash
npm run build
npm run analyze
```

### Format Code
```bash
npm run lint
npm run format
```

---

## 📝 Sample Admin Credentials

After setup, create admin user in Supabase:

```sql
-- Run in Supabase SQL Editor
INSERT INTO auth.users (email, encrypted_password, email_confirmed_at)
VALUES (
  'admin@mangaverse.com',
  crypt('admin123', gen_salt('bf')),
  NOW()
);
```

Then login with:
- Email: `admin@mangaverse.com`
- Password: `admin123`

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Getting Started](https://supabase.com/docs/guides/getting-started)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/installation)
- [i18next Setup Guide](https://www.i18next.com/overview/getting-started)
- [React Hooks](https://react.dev/reference/react/hooks)

---

## 🤝 Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/name`
3. Commit changes: `git commit -m "Add feature"`
4. Push to branch: `git push origin feature/name`
5. Open Pull Request

---

## 📄 License

MIT License - Free for personal & commercial use

---

**Happy Manga Reading! 🎨**

Need help? Check the README.md or create an issue on GitHub!
