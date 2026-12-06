import mongoose, { Schema } from "mongoose";

// A Mongoose Schema defines the structure (fields and types)
// of each jewellery document stored in the "products" collection in MongoDB.
const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },
    originalPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    metal: {
      type: String,
      default: "Gold",
      trim: true,
    },
    stone: {
      type: String,
      default: "Diamond",
      trim: true,
    },
    collection: {
      type: String,
      default: "classics",
      trim: true,
    },
    badge: {
      type: String,
      enum: ["New Arrival", "Bestseller"],
    },
    image: {
      type: String,
      default: "/images/jewellery/ring-pave-solitaire.jpg",
    },
    images: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      required: true,
      default: 10,
      min: 0,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const ProductModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default ProductModel;
