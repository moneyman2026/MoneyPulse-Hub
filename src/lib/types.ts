import type { ImagePlaceholder } from './placeholder-images';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: 'Tech' | 'Moda' | 'Casa' | 'Saúde';
  images: ImagePlaceholder[];
  description: string;
  specs: { [key: string]: string };
  affiliateLink: string;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: 'Tech' | 'Moda' | 'Casa' | 'Saúde';
  slug: string;
  image: ImagePlaceholder;
}

export interface VideoReview {
  id: string;
  title: string;
  videoId: string; // YouTube or TikTok video ID
  platform: 'youtube' | 'tiktok';
}
