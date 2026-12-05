import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import { sampleProducts } from "@/lib/sampleProducts";

// POST /api/products/seed
// Inserts sample products into MongoDB if the collection is currently empty.
export async function POST() {
  try {
    await connectToDatabase();

    const existingCount = await ProductModel.countDocuments();
    if (existingCount > 0) {
      return NextResponse.json(
        { message: "Database already has products", count: existingCount },
        { status: 200 }
      );
    }

    // Remove the temporary string _id so MongoDB generates real ObjectIds
    const productsToInsert = sampleProducts.map((item) => ({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      stock: item.stock,
      rating: item.rating ?? 0,
      numReviews: item.numReviews ?? 0,
    }));

    const inserted = await ProductModel.insertMany(productsToInsert);

    return NextResponse.json(
      { message: "Sample products seeded successfully", count: inserted.length },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error seeding products:", error);
    return NextResponse.json(
      { error: "Failed to seed sample products" },
      { status: 500 }
    );
  }
}
