"use client";

import { useEffect, useState } from "react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchReviews() {
      try {
        const response = await fetch("/api/admin/reviews");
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

  async function updateReview(reviewId, status) {
    setUpdatingId(reviewId);
    setError("");
    try {
      const response = await fetch("/api/admin/reviews", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to update review.");
      setReviews((current) =>
        current.map((review) => review._id === reviewId ? data.review : review),
      );
    } catch (updateError) {
      setError(updateError.message || "Failed to update review.");
    } finally {
      setUpdatingId("");
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 pb-10 pt-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-2xl font-bold text-gray-900">Manage Reviews</h1>
        <p className="mt-1 text-gray-600">Approve reviews to display them on the website, or reject them.</p>
        {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}
        {loading && <p className="mt-6 text-gray-500">Loading reviews...</p>}
        {!loading && reviews.length === 0 && (
          <p className="mt-6 rounded-xl border bg-white p-6 text-center text-gray-500">No reviews submitted yet.</p>
        )}
        <div className="mt-6 grid gap-4">
          {reviews.map((review) => (
            <article key={review._id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold text-gray-900">{review.name}</h2>
                  <p className="mt-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                  </p>
                </div>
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
              <p className="mt-4 whitespace-pre-wrap text-gray-700">{review.comment}</p>
              <p className="mt-3 text-xs text-gray-400">
                Submitted {new Date(review.createdAt).toLocaleString()}
              </p>
              {review.status === "Pending" && (
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={updatingId === review._id}
                    onClick={() => updateReview(review._id, "Approved")}
                    className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={updatingId === review._id}
                    onClick={() => updateReview(review._id, "Rejected")}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
