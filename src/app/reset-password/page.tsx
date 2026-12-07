"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, KeyRound, LockKeyhole } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-provider";

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function readResponse(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new Error("The authentication server returned an invalid response.");
  }
}

function getResponseMessage(payload: unknown, fallback: string) {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message;
  }

  return fallback;
}

export default function ResetPasswordPage() {
  const [token, setToken] = useState<string | null>(null);
  const [isTokenLoaded, setIsTokenLoaded] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      setToken(params.get("token"));
      if (params.get("error")) {
        setError(
          "This password reset link is invalid or has expired. Request a new one.",
        );
      }
      setIsTokenLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!token) {
      setError("This password reset link is invalid or has expired. Request a new one.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: password, token }),
      });
      const payload = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          getResponseMessage(
            payload,
            "Could not reset your password. Request a new reset link and try again.",
          ),
        );
      }

      setIsComplete(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not reset your password. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page auth-page--login flex min-h-screen items-center justify-center bg-[#f7f5f0] px-4 py-12 text-[#122035]">
      <section className="auth-form-panel relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 px-6 py-8 shadow-[0_24px_80px_rgba(8,22,45,0.12)] sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-80 rounded-full bg-[#e96a32]/[0.08] blur-3xl"
        />
        <div className="relative">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#c94f1c]"
              href="/login"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to sign in
            </Link>
            <ThemeToggle />
          </div>

          <div className="mb-8">
            <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#e96a32]/10 text-[#c94f1c] dark:bg-violet-400/10 dark:text-violet-300">
              <KeyRound aria-hidden="true" className="size-6" />
            </span>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#c94f1c]">
              Account recovery
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#122035] dark:text-white">
              Choose a new password
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Use at least 6 characters, including uppercase and lowercase
              letters. Your reset link can only be used once.
            </p>
          </div>

          {error && (
            <p
              aria-live="assertive"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 dark:border-red-900 dark:bg-[#382126] dark:text-red-200"
              role="alert"
            >
              {error}
            </p>
          )}

          {isComplete ? (
            <div className="space-y-5">
              <p
                aria-live="polite"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-[#19312d] dark:text-emerald-100"
                role="status"
              >
                Your password has been updated. You can now sign in with your new password.
              </p>
              <Link
                className="gearrent-primary-action w-full"
                href="/login"
              >
                Continue to sign in
              </Link>
            </div>
          ) : !isTokenLoaded ? (
            <p className="text-sm text-slate-500 dark:text-slate-400" role="status">
              Checking your reset link…
            </p>
          ) : token ? (
            <form className="space-y-5" onSubmit={(event) => void handleSubmit(event)}>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
                New password
                <span className="relative mt-2 block">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
                  />
                  <input
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-3 text-sm font-medium text-[#122035] shadow-sm outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#e96a32] focus:ring-4 focus:ring-[#e96a32]/10 dark:border-[#493b70] dark:bg-[#100d23] dark:text-white"
                    maxLength={128}
                    minLength={6}
                    onChange={(event) => setPassword(event.target.value)}
                    pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
                    required
                    type="password"
                    title="Use at least 6 characters, including uppercase and lowercase letters."
                    value={password}
                  />
                </span>
              </label>

              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Confirm new password
                <span className="relative mt-2 block">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
                  />
                  <input
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-3 text-sm font-medium text-[#122035] shadow-sm outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#e96a32] focus:ring-4 focus:ring-[#e96a32]/10 dark:border-[#493b70] dark:bg-[#100d23] dark:text-white"
                    maxLength={128}
                    minLength={6}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    required
                    type="password"
                    value={confirmPassword}
                  />
                </span>
              </label>

              <button
                className="gearrent-primary-action w-full"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Updating password…" : "Update password"}
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                This link is missing a valid reset token. Request a fresh link to continue.
              </p>
              <Link
                className="gearrent-primary-action w-full"
                href="/login"
              >
                Request another reset link
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
