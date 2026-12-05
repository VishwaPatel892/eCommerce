"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface ReviewItem {
  _id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const { data: session } = useSession();

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch existing reviews for this product when the page loads
  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch(`/api/reviews?productId=${productId}`);
        if (response.ok) {
          const data = await response.json();
          setReviews(data.reviews || []);
        }
      } catch {
        // Keep empty list if fetch fails
      } finally {
        setIsLoading(false);
      }
    }

    loadReviews();
  }, [productId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (comment.trim().length < 3) {
      setErrorMessage("Please write a comment of at least 3 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          rating: Number(rating),
          comment,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.error || "Failed to submit review");
        setIsSubmitting(false);
        return;
      }

      setReviews([result.review, ...reviews]);
      setComment("");
      setRating(5);
      setSuccessMessage("Thank you! Your review has been posted.");
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs md:p-8">
      <h2 className="text-xl font-bold text-gray-900">Customer Reviews</h2>

      {/* Review Submission Form */}
      <div className="mt-4 border-b border-gray-200 pb-6">
        {session?.user ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-800">
              Write a Review
            </h3>

            {errorMessage && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {errorMessage}
              </p>
            )}
            {successMessage && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {successMessage}
              </p>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Rating
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="mt-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Very Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Comment
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about this product..."
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-600">
            Please{" "}
            <Link
              href="/login"
              className="font-medium text-blue-600 hover:underline"
            >
              login
            </Link>{" "}
            to write a review.
          </p>
        )}
      </div>

      {/* Reviews List */}
      <div className="mt-6 space-y-4">
        {isLoading ? (
          <p className="text-sm text-gray-500">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-gray-600">
            No reviews yet. Be the first to review this product!
          </p>
        ) : (
          reviews.map((review) => (
            <div
              key={review._id}
              className="rounded-xl border border-gray-100 bg-gray-50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900">
                  {review.userName}
                </span>
                <span className="text-xs font-semibold text-amber-600">
                  Rating: {review.rating} / 5
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-700">{review.comment}</p>
              <p className="mt-1 text-xs text-gray-400">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
