"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

import { logIn, signInWithGoogle } from "@/lib/supabase/auth";

import googleLogo from "@/assets/google-logo.svg";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await logIn(email, password);

      setMessage("Login successful! Redirecting...");

      router.push("/trips");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    setMessage("");

    try {
      await signInWithGoogle();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to log in with Google. Please try again.",
      );
    }
  }

  return (
    <>
      <Navbar showNavigation={false} />

      <section
        className="
  mx-auto flex min-h-[calc(100vh-80px)] max-w-[1200px]
  flex-col items-center justify-center gap-3
  px-6 pt-4 pb-16
  max-[800px]:px-4
"
      >
        {error && (
          <div
            role="alert"
            className="w-full rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-600"
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            className="w-full rounded-[12px] border border-green-200 bg-green-50 px-4 py-3 text-left text-sm text-green-700 break-words"
          >
            {message}
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          className="mx-auto grid w-full max-w-[400px] gap-[14px] text-center"
        >
          <h2
            className="
            text-[clamp(24px,7.4vw,36px)]
            font-bold leading-[1.12] tracking-[-0.025em]
          "
          >
            Good to see you again.
          </h2>

          <p
            className="
            text-[clamp(12px,3.6vw,16px)] text-muted
          "
          >
            Log in to continue planning your next trip.
          </p>

          <button
            onClick={handleGoogleLogin}
            type="button"
            className="
              flex w-full cursor-pointer items-center justify-center gap-[10px]
              rounded-full border border-[#cfded8] bg-white
              px-[22px] py-3 text-[15px] font-semibold text-[#17201d]
              transition-all duration-300 ease-out
              hover:shadow-[0_4px_12px_rgba(15,40,32,0.10)]
            "
          >
            <Image src={googleLogo} alt="" width={18} height={18} />
            Continue with Google
          </button>

          <p className="text-center text-sm text-muted">OR</p>

          <label className="grid gap-1 text-left text-sm font-semibold">
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="
                w-full rounded-[14px] border border-[#cfded8]
                bg-white px-4 py-[11px] text-[#17201d]
                [font:inherit]
                transition-all duration-200 ease-out
                focus:border-primary focus:outline-none
                focus:ring-2 focus:ring-primary/15 focus:ring-offset-1
              "
            />
          </label>

          <label className="grid gap-1 text-left text-sm font-semibold">
            Password
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className="
                w-full rounded-[14px] border border-[#cfded8]
                bg-white px-4 py-[11px] text-[#17201d]
                [font:inherit]
                transition-all duration-200 ease-out
                focus:border-primary focus:outline-none
                focus:ring-2 focus:ring-primary/15 focus:ring-offset-1
              "
            />
          </label>

          {/* <button
            type="submit"
            className="
              w-full cursor-pointer rounded-full border-0 bg-primary
              px-[22px] py-3 text-[15px] font-semibold text-white
              transition-all duration-300 ease-out
              hover:bg-[#177060]
            "
          >
            Log In
          </button> */}

          <button
            type="submit"
            className="
              w-full cursor-pointer rounded-full border-0 bg-primary
              px-[22px] py-3 text-[15px] font-semibold text-white
              transition-all duration-300 ease-out
              hover:bg-[#177060]
            "
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Logging in...
              </span>
            ) : (
              "Log In"
            )}
          </button>

          <p className="text-sm text-muted">
            Don't have an account?{" "}
            <Link href="/signup" className="font-bold text-primary underline">
              Sign Up
            </Link>
          </p>

          <p role="status" className="empty:hidden" />
        </form>
      </section>
    </>
  );
}
