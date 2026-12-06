// Simple TypeScript interfaces for our AURELLE Jewellery E-Commerce application.

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  metal?: string;
  stone?: string;
  collection?: string;
  badge?: "New Arrival" | "Bestseller";
  image: string;
  images?: string[];
  stock: number;
  rating?: number;
  numReviews?: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  metal?: string;
  size?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
}

export interface Order {
  _id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered";
  createdAt: string;
}
