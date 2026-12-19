"use client";

import { useCallback, useEffect, useState } from "react";

const fieldStyle =
  "mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:border-green-500";

export default function UserReviewsPage() {
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("5");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadReviews = useCallback(async () => {
    try {
      const response = await fetch("/api/user/reviews");
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to load reviews.");
      setReviews(data.reviews);
    } catch (loadError) {
      setError(loadError.message || "Failed to load reviews.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function fetchReviews() {
      try {
        const response = await fetch("/api/user/reviews");
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to load reviews.");
        if (active) setReviews(data.reviews);
      } catch (loadError) {
        if (active) setError(loadError.message || "Failed to load reviews.");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchReviews();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/user/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment, rating: Number(rating) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to submit review.");

      setComment("");
      setRating("5");
      setMessage(data.message);
      await loadReviews();
    } catch (submitError) {
      setError(submitError.message || "Failed to submit review.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-full w-full rounded-2xl bg-white px-6 pb-6 pt-16 md:p-10">
      <h1 className="text-2xl font-bold text-gray-900">Your Reviews</h1>
      <p className="mt-1 text-gray-500">
        Share your experience. Your review will appear publicly after admin approval.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-5">
        <label className="block font-medium text-gray-700">
          Your rating
          <select
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            className={fieldStyle}
          >
            {[5, 4, 3, 2, 1].map((stars) => (
              <option key={stars} value={stars}>{stars} {stars === 1 ? "star" : "stars"}</option>
            ))}
          </select>
        </label>
        <label className="block font-medium text-gray-700">
          Your review
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={1000}
            rows={5}
            required
            placeholder="Tell us about your experience..."
            className={fieldStyle}
          />
          <span className="mt-1 block text-right text-xs text-gray-500">{comment.length}/1000</span>
        </label>
        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
        {message && <p role="status" className="text-sm font-medium text-green-700">{message}</p>}
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
        >
          {saving ? "Submitting..." : "Submit review"}
        </button>
      </form>

      <section className="mt-10 border-t border-gray-200 pt-7">
        <h2 className="text-xl font-bold text-gray-900">Your submitted reviews</h2>
        {loading && <p className="mt-4 text-gray-500">Loading reviews...</p>}
        {!loading && reviews.length === 0 && (
          <p className="mt-4 text-gray-500">You haven’t submitted a review yet.</p>
        )}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article key={review._id} className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  review.status === "Approved"
                    ? "bg-green-100 text-green-700"
                    : review.status === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                }`}>
                  {review.status}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-gray-700">{review.comment}</p>
              <p className="mt-3 text-xs text-gray-400">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
