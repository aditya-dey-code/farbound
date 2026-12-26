import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

import googleLogo from "@/assets/google-logo.svg";

export default function SignUpPage() {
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
        <form className="mx-auto grid w-full max-w-[400px] gap-[14px] text-center">
          <h2 className="whitespace-nowrap text-[clamp(24px,7.4vw,36px)] font-bold leading-[1.12] tracking-[-0.025em]">
            Create your account
          </h2>

          <p className="whitespace-nowrap text-[clamp(12px,3.6vw,16px)] text-muted">
            Start planning your next trip with your crew.
          </p>

          <button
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

          <button
            type="submit"
            className="
  cursor-pointer rounded-full border-0 bg-primary
  px-[22px] py-3 text-[15px] font-semibold text-white
  transition-all duration-300 ease-out
  hover:bg-[#177060]
"
          >
            Sign Up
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
