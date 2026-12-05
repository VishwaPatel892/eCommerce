// Simple TypeScript interfaces for our E-Commerce application.
// Using interfaces helps TypeScript check that our data has the right shape.

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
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
