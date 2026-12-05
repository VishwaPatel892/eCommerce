import { Product } from "@/types";

// Temporary sample products used in Phase 3 before connecting MongoDB in Phase 4.
export const sampleProducts: Product[] = [
  {
    _id: "1",
    name: "Wireless Bluetooth Headphones",
    description:
      "Comfortable over-ear headphones with clear sound, built-in microphone, and up to 24 hours of battery life.",
    price: 59.99,
    category: "Electronics",
    image: "/images/electronics.svg",
    stock: 15,
    rating: 4.5,
    numReviews: 12,
  },
  {
    _id: "2",
    name: "Classic Cotton T-Shirt",
    description:
      "Soft 100% cotton crew-neck t-shirt designed for everyday comfort and durability.",
    price: 19.99,
    category: "Clothing",
    image: "/images/clothing.svg",
    stock: 30,
    rating: 4.3,
    numReviews: 8,
  },
  {
    _id: "3",
    name: "Minimalist Leather Backpack",
    description:
      "Stylish everyday backpack with a padded 15-inch laptop sleeve and multiple organizer pockets.",
    price: 49.99,
    category: "Accessories",
    image: "/images/accessories.svg",
    stock: 10,
    rating: 4.7,
    numReviews: 19,
  },
  {
    _id: "4",
    name: "Smart Desk Lamp",
    description:
      "Adjustable LED desk lamp with warm and cool light modes, ideal for studying and late-night coding.",
    price: 34.99,
    category: "Home",
    image: "/images/home.svg",
    stock: 20,
    rating: 4.6,
    numReviews: 14,
  },
  {
    _id: "5",
    name: "Mechanical Keyboard",
    description:
      "Compact 75% mechanical keyboard with tactile switches and clean white backlighting.",
    price: 79.99,
    category: "Electronics",
    image: "/images/electronics.svg",
    stock: 8,
    rating: 4.8,
    numReviews: 25,
  },
  {
    _id: "6",
    name: "Casual Denim Jacket",
    description:
      "Timeless blue denim jacket with button closure and two front chest pockets.",
    price: 64.99,
    category: "Clothing",
    image: "/images/clothing.svg",
    stock: 12,
    rating: 4.4,
    numReviews: 6,
  },
  {
    _id: "7",
    name: "Stainless Steel Water Bottle",
    description:
      "Insulated 750ml bottle that keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 24.99,
    category: "Accessories",
    image: "/images/accessories.svg",
    stock: 0,
    rating: 4.2,
    numReviews: 10,
  },
  {
    _id: "8",
    name: "Ceramic Coffee Mug Set",
    description:
      "Set of 2 handcrafted ceramic mugs, microwave and dishwasher safe.",
    price: 29.99,
    category: "Home",
    image: "/images/home.svg",
    stock: 18,
    rating: 4.6,
    numReviews: 11,
  },
];
