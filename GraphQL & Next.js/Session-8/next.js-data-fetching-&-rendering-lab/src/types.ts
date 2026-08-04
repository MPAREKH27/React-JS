export interface Movie {
  id: number;
  title: string;
  releaseYear: number;
  rating: number;
  genre: string;
  posterUrl: string;
  overview: string;
}

export interface FoodOrder {
  orderId: string;
  restaurant: string;
  itemsSummary: string;
  totalAmount: number;
  status: string;
  orderedAt: string;
  deliveryTimeMin: string;
  paymentMethod: string;
}

export interface UserOrdersData {
  status: string;
  renderingStrategy: string;
  requestTimestamp: string;
  serverTimeFormatted: string;
  requestId: string;
  user: {
    id: string;
    name: string;
    loyaltyTier: string;
    address: string;
  };
  orders: FoodOrder[];
}

export interface FlipkartProduct {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  reviewsCount: number;
  seller: string;
  image: string;
  specs: string[];
}

export interface MusicAlbum {
  id: string;
  name: string;
  artist: string;
  releaseYear: number;
  genre: string;
  tracksCount: number;
  coverArt: string;
}

export type ActiveTab =
  | 'movies'
  | 'orders'
  | 'products'
  | 'albums'
  | 'diagram'
  | 'tradeoffs'
  | 'code';

export interface CodeFile {
  filename: string;
  path: string;
  title: string;
  type: 'ssg' | 'ssr' | 'dynamic-ssg' | 'graphql-ssg' | 'diagram' | 'summary';
  description: string;
  code: string;
}
