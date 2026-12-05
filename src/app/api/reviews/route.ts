import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import ProductModel from "@/models/Product";
import ReviewModel from "@/models/Review";

const createReviewSchema = z.object({
  productId: z.string().min(1, "Product ID is required"),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(3, "Comment must be at least 3 characters"),
});

// GET /api/reviews?productId=...
// Fetches all reviews for a specific product.
export async function GET(request: NextRequest) {
  try {
    const productId = request.nextUrl.searchParams.get("productId");
    if (!productId) {
      return NextResponse.json(
        { error: "productId query parameter is required" },
        { status: 400 }
      );
    }

    if (!process.env.MONGODB_URI) {
      return NextResponse.json({ reviews: [] }, { status: 200 });
    }

    await connectToDatabase();
    const reviews = await ReviewModel.find({ productId }).sort({
      createdAt: -1,
    });

    return NextResponse.json({ reviews }, { status: 200 });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json(
      { error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

// POST /api/reviews
// Creates a new review for a product (requires login).
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Please login to leave a review" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createReviewSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid review data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { productId, rating, comment } = parsed.data;

    await connectToDatabase();

    const newReview = await ReviewModel.create({
      productId,
      userId: session.user.id,
      userName: session.user.name || "Customer",
      rating,
      comment: comment.trim(),
    });

    // Update the product's average rating and review count if stored in MongoDB
    if (mongoose.Types.ObjectId.isValid(productId)) {
      const allReviews = await ReviewModel.find({ productId });
      const totalRating = allReviews.reduce((sum, rev) => sum + rev.rating, 0);
      const averageRating =
        allReviews.length > 0
          ? Number((totalRating / allReviews.length).toFixed(1))
          : 0;

      await ProductModel.findByIdAndUpdate(productId, {
        rating: averageRating,
        numReviews: allReviews.length,
      });
    }

    return NextResponse.json({ review: newReview }, { status: 201 });
  } catch (error) {
    console.error("Error creating review:", error);
    return NextResponse.json(
      { error: "Failed to submit review" },
      { status: 500 }
    );
  }
}
