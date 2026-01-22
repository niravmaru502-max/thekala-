
export type Category = 'T-Shirts' | 'Shirts' | 'Jeans' | 'Formal Wear' | 'Casual Wear' | 'Winter Collection' | 'Accessories';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  material?: string;
  style?: string;
  occasion?: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  password?: string;
  joinedDate: string;
}

export interface Order {
  id: string;
  userId: string;
  customerEmail: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  address: {
    name: string;
    street: string;
    city: string;
    zip: string;
    phone: string;
  };
  date: string;
  paymentMethod: string;
}

export interface Coupon {
  code: string;
  discount: number; // Percentage
  isActive: boolean;
}

export interface Analytics {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  revenueByDay: { date: string; revenue: number }[];
}
