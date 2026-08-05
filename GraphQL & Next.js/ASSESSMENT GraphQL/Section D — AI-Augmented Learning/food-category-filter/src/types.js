export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count?: number;
}

export interface FoodItem {
  id: string;
  name: string;
  category: string; // matches Category name (or slug)
  price: number;
  description: string;
  rating: number;
  reviewsCount: number;
  prepTime: string;
  calories: number;
  image: string;
  tags: string[];
  isPopular?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
}

export interface GetCategoriesData {
  categories: Category[];
}

export type NetworkMode = 'success' | 'loading' | 'error' | 'custom';
