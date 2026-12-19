"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/user/forgetpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.get("email") }),
      });
      const result = await response.json();
      setIsError(!response.ok);
      setMessage(result.message || "Unable to request a password reset.");
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Password reset request failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center gap-6 px-6 py-12 text-[#191a17]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
          Account recovery
        </p>
        <h1 className="mt-3 text-3xl text-white font-medium uppercase tracking-[-0.04em]">
          Reset your password
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#b8f34a] text-[#707269]">
          Enter the email address on your account and we’ll send you a reset link.
        </p>
      </div>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col text-white gap-2 text-sm font-medium" htmlFor="reset-email">
          Email address
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded border border-[#d9dbd3] bg-[#f3f4f0] text-gray-800 px-4 py-3 text-sm outline-none focus:border-[#7fa93c] focus:ring-2 focus:ring-[#b8f34a]/30"
          />
        </label>
        {message && (
          <p role={isError ? "alert" : "status"} className={`text-sm ${isError ? "text-red-700" : "text-[#496b20]"}`}>
            {message}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] disabled:opacity-60"
        >
          {isSubmitting ? "Sending..." : "Send reset link"}
        </button>
      </form>
      <Link href="/Login" className="text-sm font-semibold text-white">
        Back to sign in
      </Link>
    </main>
  );
}
