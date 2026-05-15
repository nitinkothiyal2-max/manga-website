import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type User = {
  id: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  created_at: string;
};

export type Manga = {
  id: string;
  title: string;
  description: string;
  cover_image: string;
  author: string;
  status: 'ongoing' | 'completed';
  category: string;
  rating: number;
  views: number;
  created_at: string;
};

export type Chapter = {
  id: string;
  manga_id: string;
  chapter_number: number;
  title: string;
  images: string[];
  views: number;
  created_at: string;
};
