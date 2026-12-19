import { Suspense } from "react";
import Link from "next/link";
import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col justify-center gap-6 px-6 py-12 text-[#191a17]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
          Account recovery
        </p>
        <h1 className="mt-3 text-3xl font-medium uppercase tracking-[-0.04em]">
          Choose a new password
        </h1>
      </div>
      <Suspense fallback={<p className="text-sm text-[#707269]">Loading reset form...</p>}>
        <ResetPasswordForm />
      </Suspense>
      <Link href="/Login" className="text-sm font-semibold text-[#496b20]">
        Back to sign in
      </Link>
    </main>
  );
}
