"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { signUp, signInWithGoogle } from "@/lib/supabase/auth";

import googleLogo from "@/assets/google-logo.svg";

export default function SignUpPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function getSignUpErrorMessage(error: Error) {
    const message = error.message.toLowerCase();

    if (message.includes("password")) {
      return "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.";
    }

    if (message.includes("already registered")) {
      return "An account with this email already exists. Please log in instead.";
    }

    if (message.includes("email")) {
      return "Please enter a valid email address.";
    }

    return "Something went wrong. Please try again.";
  }

  async function handleSignUp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await signUp(fullName, email, password);

      setMessage("Check your email to confirm your account!");
    } catch (error) {
      setError(
        error instanceof Error
          ? getSignUpErrorMessage(error)
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    try {
      setError("");
      await signInWithGoogle();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to sign up with Google. Please try again.",
      );
    }
  }

  return (
    <>
      <Navbar showNavigation={false} />

      <section
        className="
          mx-auto grid min-h-[calc(100vh-80px)] max-w-[1200px]
          place-items-center px-6 pt-4 pb-16
          max-[800px]:px-4
        "
      >
        {error && (
          <div
            role="alert"
            className="
      w-full rounded-[12px] border border-red-200
      bg-red-50 px-4 py-3
      text-left text-sm text-red-600
    "
          >
            {error}
          </div>
        )}
        {message && (
          <div
            role="status"
            className="
      w-full rounded-[12px] border border-green-200
      bg-green-50 px-4 py-3
      text-left text-sm text-green-700
      break-words
    "
          >
            {message}
          </div>
        )}{" "}
        <form
          onSubmit={handleSignUp}
          className="mx-auto grid w-full max-w-[400px] gap-[14px] text-center"
        >
          <h2 className="whitespace-nowrap text-[clamp(24px,7.4vw,36px)] font-bold leading-[1.12] tracking-[-0.025em]">
            Create your account
          </h2>

          <p className="whitespace-nowrap text-[clamp(12px,3.6vw,16px)] text-muted">
            Start planning your next trip with your crew.
          </p>

          <button
            onClick={handleGoogleSignUp}
            type="button"
            className="
  flex cursor-pointer items-center justify-center gap-[10px]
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
            Name
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              required
              className="
  w-full rounded-[14px] border border-[#cfded8]
  bg-white px-4 py-[11px] text-[#17201d]
  [font:inherit]
  transition-all duration-200 ease-out
  focus:border-primary
  focus:outline-none
  focus:ring-2 focus:ring-primary/15 focus:ring-offset-1
"
            />
          </label>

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
  focus:border-primary
  focus:outline-none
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
              autoComplete="off"
              minLength={8}
              placeholder="At least 8 characters"
              required
              className="
  w-full rounded-[14px] border border-[#cfded8]
  bg-white px-4 py-[11px] text-[#17201d]
  [font:inherit]
  transition-all duration-200 ease-out
  focus:border-primary
  focus:outline-none
  focus:ring-2 focus:ring-primary/15 focus:ring-offset-1
"
            />
          </label>

          {/* <button
            type="submit"
            className="
  cursor-pointer rounded-full border-0 bg-primary
  px-[22px] py-3 text-[15px] font-semibold text-white
  transition-all duration-300 ease-out
  hover:bg-[#177060]
"
          >
            Sign Up
          </button> */}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-[22px] py-3 text-[15px] font-semibold text-white transition-all duration-300 ease-out hover:bg-[#177060] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}

            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p className="text-sm text-muted">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-primary underline">
              Log in
            </Link>
          </p>

          <p role="status" className="empty:hidden" />
        </form>
      </section>
    </>
  );
}
