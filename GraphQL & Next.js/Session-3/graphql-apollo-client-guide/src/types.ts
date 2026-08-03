export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating?: number;
  priceForTwo?: number;
  deliveryTime?: string;
  image?: string;
  address?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  rating: number;
  reviewsCount: number;
  isAssured: boolean;
  brand: string;
  specifications: string[];
}

export interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  rating: number;
  director: string;
}

export interface GetRestaurantsData {
  restaurants: Restaurant[];
}

export interface GetProductsData {
  products: Product[];
}

export interface GetMoviesData {
  movies: Movie[];
}

export type ActiveTab = 'restaurants' | 'flipkart' | 'debugger';
