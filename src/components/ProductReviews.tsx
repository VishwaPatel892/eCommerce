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

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch(`/api/reviews?productId=${productId}`);
        if (response.ok) {
          const data = await response.json();
          setReviews(data.reviews || []);
        }
      } catch {
        // Keep empty list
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
    <div className="mt-8 rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs md:p-8">
      <h2 className="font-serif-luxury text-2xl font-semibold text-[#2C221E]">
        Customer Reviews
      </h2>

      <div className="mt-4 border-b border-[#E8DDD0] pb-6">
        {session?.user ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-sm font-semibold text-[#4A3B32]">
              Write a Review
            </h3>

            {errorMessage && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {errorMessage}
              </p>
            )}
            {successMessage && (
              <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                {successMessage}
              </p>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Rating
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="mt-1 rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              >
                <option value={5}>5 - Excellent</option>
                <option value={4}>4 - Good</option>
                <option value={3}>3 - Average</option>
                <option value={2}>2 - Poor</option>
                <option value={1}>1 - Very Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Comment
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about this piece..."
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm text-[#2C221E] focus:border-[#6E4E37] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-[#6E4E37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A] disabled:bg-[#C6B4A4]"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p className="text-sm text-[#6B5B50]">
            Please{" "}
            <Link
              href="/login"
              className="font-semibold text-[#6E4E37] hover:underline"
            >
              login
            </Link>{" "}
            to write a review.
          </p>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {isLoading ? (
          <p className="text-sm text-[#7A6A5E]">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-[#6B5B50]">
            No reviews yet. Be the first to review this piece!
          </p>
        ) : (
          reviews.map((review) => (
            <div
              key={review._id}
              className="rounded-xl border border-[#E8DDD0] bg-[#FAF5EF] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#2C221E]">
                  {review.userName}
                </span>
                <span className="text-xs font-semibold text-amber-600">
                  ★ {review.rating} / 5
                </span>
              </div>
              <p className="mt-2 text-sm text-[#4A3B32]">{review.comment}</p>
              <p className="mt-1 text-xs text-[#7A6A5E]">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
