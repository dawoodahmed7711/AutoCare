"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

const fieldClassName =
  "w-full rounded border border-[#d9dbd3] bg-[#f3f4f0] px-4 py-3 text-sm text-[#20221c] placeholder:text-[#92948b] outline-none transition focus:border-[#7fa93c] focus:ring-2 focus:ring-[#b8f34a]/30";

function ArrowIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

 
async function handleSubmit(event) {
  event.preventDefault();
  setIsSubmitting(true);
  setErrorMessage("");

  const formData = new FormData(event.currentTarget);

  try {
    const response = await fetch("/api/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setErrorMessage(result.message || "Unable to sign in.");
      return;
    }

    // Admin ya normal user redirect
    if (result.isAdmin) {
      router.push("/admin");
    } else {
      router.push("/Dashboard");
    }

    router.refresh();

  } catch (error) {
    setErrorMessage(
      error instanceof Error
        ? error.message
        : "Unable to reach the sign-in service. Please try again."
    );
  } finally {
    setIsSubmitting(false);
  }
}


  return (
    <main className="grid min-h-screen w-full grid-cols-1 bg-[#f7f7f5] text-[#191a17] lg:grid-cols-12">
      <section className="flex flex-col justify-between px-5 py-8 sm:px-8 sm:py-10 lg:col-span-5 lg:px-12 lg:py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl font-bold uppercase tracking-[-0.04em]"
          >
            Auto<span className="text-[#64872f]">Care.</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#707269] transition hover:text-[#191a17]"
          >
            <span aria-hidden="true">←</span> Back
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col gap-8 py-12 lg:py-10">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
              Member access
            </p>
            <h1 className="text-balance text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
              Welcome back
            </h1>
            <p className="mt-4 max-w-md text-pretty text-sm leading-6 text-[#707269]">
              Sign in to view your garage, upcoming service bays, and digital
              inspection records.
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="login-email" className="text-sm font-medium">
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="alex.chen@example.com"
                className={fieldClassName}
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-sm font-medium">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-[#496b20] transition hover:text-[#64872f] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className={`${fieldClassName} pr-16`}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-0 px-4 text-xs font-medium text-[#707269] transition hover:text-[#191a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#64872f]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {errorMessage && (
              <p role="alert" className="text-sm text-red-700">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] transition hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in to garage"}
              {!isSubmitting && <ArrowIcon className="h-4 w-4" />}
            </button>
          </form>

          <div className="flex items-center justify-between border-t border-[#dedfd9] pt-5 text-sm">
            <span className="text-[#707269]">New to AutoCare?</span>
            <Link
              href="/SignUp"
              className="inline-flex items-center gap-1 font-semibold text-[#496b20] transition hover:text-[#64872f]"
            >
              Create an account <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <aside className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#191c16] p-6 text-white sm:p-10 lg:col-span-7 lg:min-h-screen lg:p-14">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&auto=format&fit=crop&q=90"
          alt="Emerald grand tourer parked on a minimalist stone terrace"
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#141710]/80 via-[#141710]/40 to-[#141710]/90" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
          <span className="text-[#c5f875]">My Garage · Digital Logbook</span>
          <span className="text-white/80">Precision Atelier</span>
        </div>

        <div className="relative z-10 mt-16 grid gap-8 sm:grid-cols-12 sm:items-end">
          <h2 className="text-balance text-2xl font-medium leading-tight tracking-[-0.03em] sm:col-span-8 sm:text-3xl lg:text-4xl">
            Every service record, inspection photo, and PPF warranty—ready
            whenever you are.
          </h2>
          <div className="sm:col-span-4 sm:text-right">
            <p className="text-5xl font-medium tracking-[-0.06em] sm:text-6xl">
              15,000<span className="text-[#c5f875]">+</span>
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-xs">
              Vehicles serviced
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}