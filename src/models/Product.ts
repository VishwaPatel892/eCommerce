import mongoose, { Schema } from "mongoose";

// A Mongoose Schema defines the structure (fields and types)
// of each document stored in the "products" collection in MongoDB.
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
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    image: {
      type: String,
      default: "/images/electronics.svg",
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    rating: {
      type: Number,
      default: 0,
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
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// Check if the model already exists to prevent Next.js hot-reload errors
const ProductModel =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default ProductModel;
