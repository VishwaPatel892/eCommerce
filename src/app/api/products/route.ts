import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import ProductModel from "@/models/Product";

// GET /api/products
// Fetches all products from MongoDB (supports optional ?category= and ?search= query params)
export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get("category");
    const search = searchParams.get("search");

    // Build a simple filter object for MongoDB find()
    const filter: Record<string, unknown> = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search && search.trim() !== "") {
      filter.name = { $regex: search.trim(), $options: "i" };
    }

    const products = await ProductModel.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products from database" },
      { status: 500 }
    );
  }
}

// POST /api/products
// Creates a new product in MongoDB (ADMIN only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Forbidden: Admin access required" },
        { status: 403 }
      );
    }

    await connectToDatabase();

    const body = await request.json();
    const { name, description, price, category, image, stock } = body;

    // Simple validation check for required fields
    if (!name || !description || price === undefined || !category) {
      return NextResponse.json(
        { error: "Please provide name, description, price, and category" },
        { status: 400 }
      );
    }

    const newProduct = await ProductModel.create({
      name,
      description,
      price: Number(price),
      category,
      image: image || "/images/electronics.svg",
      stock: Number(stock ?? 0),
    });

    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
