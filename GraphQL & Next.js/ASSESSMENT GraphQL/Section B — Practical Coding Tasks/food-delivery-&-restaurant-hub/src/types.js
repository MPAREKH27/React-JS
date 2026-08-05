export interface FoodItem {
  id: string;
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
  description?: string;
  image?: string;
}

export interface FoodItemCardProps {
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
}

export interface RestaurantUser {
  id: number;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  website?: string;
  company?: {
    name: string;
  };
  address?: {
    city: string;
  };
}

export interface Order {
  id: string;
  customerName: string;
  itemOrdered: string;
  quantity: number;
  createdAt?: string;
  status?: string;
}

export interface FetchRestaurantsState {
  data: RestaurantUser[];
  loading: boolean;
  error: string | null;
}
