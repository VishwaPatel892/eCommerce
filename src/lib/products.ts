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
  category: string;
  image: string;
  stock: number;
  rating?: number;
  numReviews?: number;
}): Product {
  return {
    _id: doc._id.toString(),
    name: doc.name,
    description: doc.description,
    price: doc.price,
    category: doc.category,
    image: doc.image,
    stock: doc.stock,
    rating: doc.rating ?? 0,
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
