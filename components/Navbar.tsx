"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Settings } from "lucide-react";

import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

type NavbarProps = {
  showNavigation?: boolean;
  user: User | null;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Navbar({ showNavigation = true, user }: NavbarProps) {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Get the user's information from Supabase metadata.
  const fullName =
    typeof user?.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : "";

  const email = user?.email ?? "";

  const avatarUrl =
    typeof user?.user_metadata?.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : "";

  const initials = fullName
    ? getInitials(fullName)
    : email.charAt(0).toUpperCase() || "?";

  // Detect mobile screen sizes.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 800px)");

    const updateScreenSize = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateScreenSize();
    mediaQuery.addEventListener("change", updateScreenSize);

    return () => {
      mediaQuery.removeEventListener("change", updateScreenSize);
    };
  }, []);

  // Add the navbar shadow and logo animation when scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close the mobile menu when clicking outside or pressing Escape.
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (
        menuRef.current &&
        burgerRef.current &&
        !menuRef.current.contains(target) &&
        !burgerRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleLogOut() {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      setMenuOpen(false);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Error logging out:", error);
    } finally {
      setLoggingOut(false);
    }
  }

  const profileRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        profileRef.current.open = false;
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div
      className={`sticky top-0 z-30 bg-white transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_4px_8px_-4px_rgba(0,0,0,0.15)]" : ""
      }`}
    >
      <nav
        className={`sticky top-0 z-30 mx-auto flex h-20 max-w-[1200px] items-center gap-6 bg-white px-6 max-md:px-4`}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Farbound"
          onClick={closeMenu}
          className="relative z-10 mr-auto flex shrink-0 items-center gap-0 text-[21px] font-bold tracking-[-0.025em] text-[#0f5c4c]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 34 34"
            fill="none"
            aria-hidden="true"
          >
            <rect width="34" height="34" rx="11" fill="#0f5c4c" />
            <path d="M26 8 7 16l8 3 3 8z" fill="#fff" />
            <path d="M26 8 15 19l3 8z" fill="#f4c9a8" />
          </svg>

          <span
            className="inline-block overflow-hidden whitespace-nowrap transition-[max-width,margin-left,opacity,transform] duration-500 ease-in-out motion-reduce:transition-none"
            style={{
              maxWidth: isScrolled ? "0px" : "160px",
              marginLeft: isScrolled ? "0px" : "10px",
              opacity: isScrolled ? 0 : 1,
              transform: isScrolled ? "translateX(-12px)" : "translateX(0)",
            }}
          >
            Farbound
          </span>
        </Link>

        {/* Mobile hamburger button */}
        {showNavigation && (
          <button
            ref={burgerRef}
            type="button"
            aria-label="Menu"
            aria-controls="farbound-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="relative z-20 hidden cursor-pointer rounded-lg bg-transparent p-[10px] text-[#17201d] transition-colors hover:bg-[#f3f7f5] max-[800px]:flex"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 6h16M3 11h16M3 16h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        {/* Navigation links and account actions */}
        {showNavigation && (
          <div
            ref={menuRef}
            id="farbound-menu"
            className={`flex items-center gap-10 text-[14px] font-semibold text-[#17201d]
            max-[800px]:absolute max-[800px]:top-[66px] max-[800px]:right-4 max-[800px]:left-4 max-[800px]:z-20 max-[800px]:flex-col max-[800px]:items-stretch max-[800px]:gap-[6px] max-[800px]:rounded-[18px] max-[800px]:bg-white max-[800px]:p-[14px] max-[800px]:shadow-[0_16px_40px_rgba(0,0,0,0.18)]
            ${menuOpen ? "max-[800px]:flex" : "max-[800px]:hidden"}`}
          >
            {/* Section links */}
            <a
              href="#features"
              onClick={closeMenu}
              className="font-normal transition-colors hover:text-[#0f5c4c] max-[800px]:px-2 max-[800px]:py-[11px]"
            >
              Features
            </a>

            <a
              href="#how"
              onClick={closeMenu}
              className="font-normal transition-colors hover:text-[#0f5c4c] max-[800px]:px-2 max-[800px]:py-[11px]"
            >
              How It Works
            </a>

            {/* Signed-in navigation */}
            {user ? (
              <>
                <Link
                  href="/trips"
                  onClick={closeMenu}
                  className="rounded-full border border-[#0f5c4c] bg-[#0f5c4c] px-[16px] py-[7px] text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#0b493d] max-[800px]:min-h-11 max-[800px]:flex max-[800px]:items-center max-[800px]:justify-center min-[801px]:-ml-4"
                >
                  My Trips
                </Link>

                {/* Profile */}
                {/* Desktop profile dropdown */}
                <details
                  ref={profileRef}
                  className="relative min-[801px]:-ml-5 max-[800px]:hidden"
                >
                  <summary className="grid h-[34px] w-[34px] cursor-pointer list-none place-items-center rounded-full bg-[#f4c9a8] text-[13px] font-bold text-[#17201d] marker:content-none">
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={fullName || "Profile picture"}
                        width={36}
                        height={36}
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </summary>

                  <div className="absolute top-[52px] right-0 z-20 grid w-[150px] gap-1 rounded-[14px] bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                    <Link
                      href="/settings"
                      onClick={closeMenu}
                      className="flex min-h-10 items-center gap-2 rounded-[10px] px-[10px] py-2 text-[13px] font-semibold text-[#17201d] transition-colors hover:bg-[#eef4f2] hover:text-[#0f5c4c]"
                    >
                      <Settings size={16} />
                      Settings
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogOut}
                      disabled={loggingOut}
                      className="flex min-h-10 cursor-pointer items-center gap-2 rounded-[10px] px-[10px] py-2 text-left text-[13px] font-semibold text-[#17201d] transition-colors hover:bg-[#f3f4f4] hover:text-[#dc2626] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loggingOut ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      ) : (
                        <>
                          <LogOut size={16} />
                          Log Out
                        </>
                      )}
                    </button>
                  </div>
                </details>

                {/* Mobile account actions */}
                <div className="hidden grid-cols-2 gap-2 max-[800px]:grid max-[800px]:pt-2">
                  <Link
                    href="/settings"
                    onClick={closeMenu}
                    className="gap-2 flex min-h-11 items-center justify-center rounded-[10px] border border-[#d5e0dc] bg-white px-3 text-[13px] font-semibold text-[#17201d] transition-colors hover:bg-[#eef4f2] hover:text-[#0f5c4c]"
                  >
                    <Settings size={16} />
                    Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogOut}
                    disabled={loggingOut}
                    className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#d5e0dc] bg-white px-3 text-[13px] font-semibold text-[#17201d] transition-colors hover:bg-[#f3f4f4] hover:text-[#dc2626] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loggingOut ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      <>
                        <LogOut size={16} />
                        Log Out
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Signed-out navigation */}
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-full border-[1.5px] border-[#0f5c4c] px-4 py-2 text-center text-[14px] font-semibold text-[#0f5c4c] transition-colors hover:bg-[#0f5c4c] hover:text-white max-[800px]:mt-2 max-[800px]:min-h-11 max-[800px]:hover:bg-transparent max-[800px]:hover:text-[#0f5c4c] min-[801px]:-ml-2"
                >
                  Log In
                </Link>

                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="rounded-full border-[1.5px] border-[#0f5c4c] bg-[#0f5c4c] px-4 py-2 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#0b493d] max-[800px]:min-h-11 min-[801px]:-ml-[22px]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </div>
  );
}
