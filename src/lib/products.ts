import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { sampleProducts } from "@/lib/sampleProducts";
import ProductModel from "@/models/Product";
import { Product } from "@/types";

// Helper to convert a Mongoose document into a plain TypeScript Product object
function formatProduct(doc: {
  _id: { toString: () => string };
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
}): Product {
  return {
    _id: doc._id.toString(),
    name: doc.name,
    description: doc.description,
    price: doc.price,
    originalPrice: doc.originalPrice,
    category: doc.category,
    metal: doc.metal || "Gold",
    stone: doc.stone || "Diamond",
    collection: doc.collection || "classics",
    badge: doc.badge,
    image: doc.image,
    images: doc.images && doc.images.length > 0 ? doc.images : [doc.image],
    stock: doc.stock,
    rating: doc.rating ?? 4.8,
    numReviews: doc.numReviews ?? 0,
  };
}

// Fetch all products from MongoDB, falling back to sampleProducts if DB is not connected yet
export async function getAllProducts(): Promise<Product[]> {
  if (!process.env.MONGODB_URI) {
    return sampleProducts;
  }

  try {
    await connectToDatabase();
    const docs = await ProductModel.find().sort({ createdAt: -1 }).lean();

    if (docs.length === 0) {
      return sampleProducts;
    }

    return docs.map((doc) => formatProduct(doc as never));
  } catch {
    return sampleProducts;
  }
}

// Fetch one product by ID from MongoDB, falling back to sampleProducts if needed
export async function getProductById(id: string): Promise<Product | null> {
  if (process.env.MONGODB_URI && mongoose.Types.ObjectId.isValid(id)) {
    try {
      await connectToDatabase();
      const doc = await ProductModel.findById(id).lean();
      if (doc) {
        return formatProduct(doc as never);
      }
    } catch {
      // Fall through to sampleProducts fallback
    }
  }

  const sample = sampleProducts.find((item) => item._id === id);
  return sample || null;
}
