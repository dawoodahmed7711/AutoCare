"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function ResetPasswordForm() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = useSearchParams().get("token") || "";

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/user/resetpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          newPassword: formData.get("password"),
        }),
      });
      const result = await response.json();
      setIsError(!response.ok);
      setMessage(result.message || "Unable to reset your password.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Password reset failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <label className="flex flex-col gap-2 text-sm font-medium" htmlFor="new-password">
        New password
        <input
          id="new-password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="w-full rounded border border-[#d9dbd3] bg-[#f3f4f0] px-4 py-3 text-sm outline-none focus:border-[#7fa93c] focus:ring-2 focus:ring-[#b8f34a]/30"
        />
      </label>
      {message && (
        <p role={isError ? "alert" : "status"} className={`text-sm ${isError ? "text-red-700" : "text-[#496b20]"}`}>
          {message}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting || !token}
        className="rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] disabled:opacity-60"
      >
        {isSubmitting ? "Updating..." : "Update password"}
      </button>
    </form>
  );
}
