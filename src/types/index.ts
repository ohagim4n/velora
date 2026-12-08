export type Gender = 'men' | 'women';

export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type MenCategory =
  | 'T-Shirts'
  | 'Shirts'
  | 'Jeans'
  | 'Trousers'
  | 'Hoodies'
  | 'Jackets'
  | 'Casual Wear'
  | 'Formal Wear';

export type WomenCategory =
  | 'Tops'
  | 'Dresses'
  | 'Kurtis'
  | 'Jeans'
  | 'Skirts'
  | 'Sarees'
  | 'Western Wear'
  | 'Ethnic Wear';

export type ProductCategory = MenCategory | WomenCategory;

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  gender: Gender;
  category: ProductCategory;
  tags: ProductCategory[];
  price: number;
  discountPrice: number;
  sizes: Size[];
  colors: ProductColor[];
  images: string[];
  description: string;
  details: string[];
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  createdAt: number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number;
  size: Size;
  color: string;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  pinCode: string;
}

export type PaymentMethod = 'Credit / Debit Card' | 'UPI' | 'Cash on Delivery';

export interface Order {
  id: string;
  date: string;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  joinedAt: string;
  savedAddress?: ShippingAddress;
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'discount';
