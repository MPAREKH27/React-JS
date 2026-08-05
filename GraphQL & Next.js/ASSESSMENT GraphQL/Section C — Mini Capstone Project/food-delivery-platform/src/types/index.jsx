export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  calories: number;
  prepTime: string;
  isVegetarian: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem {
  id: string; // menuItem.id
  menuItem: MenuItem;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  discountCode: string | null;
  discountPercent: number;
  discountAmount: number;
  isApplyingDiscount: boolean;
  discountError: string | null;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  deliveryAddress: string;
  createdAt: string;
  estimatedDelivery?: string;
}

export interface AIRecommendationResponse {
  dishIds: string[];
  headline: string;
  reasoning: string;
  pairingTips: string;
}
