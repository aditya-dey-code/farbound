"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 0);
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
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
        {/* <Link
          href="/"
          aria-label="Farbound"
          className="mr-auto flex shrink-0 items-center gap-2.5 text-[21px] font-bold tracking-[-0.025em] text-primary"
        >
          <Image
            src="/farbound-logo-no-text.svg"
            alt=""
            width={28}
            height={28}
          />

          <span>Farbound</span>
        </Link> */}

        <Link
          href="/"
          aria-label="Farbound"
          className="mr-auto flex shrink-0 items-center text-[21px] font-bold tracking-[-0.025em] text-primary"
        >
          <Image
            src="/farbound-logo-no-text.svg"
            alt=""
            width={28}
            height={28}
          />

          <span
            style={{
              maxWidth: isScrolled ? "0px" : "160px",
              marginLeft: isScrolled ? "0px" : "10px",
              paddingRight: isScrolled ? "0px" : "2px",
              opacity: isScrolled ? 0 : 1,
              transform: isScrolled ? "translateX(-12px)" : "translateX(0)",
              transition:
                "max-width 500ms cubic-bezier(0.4, 0, 0.2, 1), margin-left 500ms cubic-bezier(0.4, 0, 0.2, 1), padding-right 500ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 500ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            className="inline-block overflow-hidden whitespace-nowrap"
          >
            Farbound
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          ref={buttonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="cursor-pointer hidden rounded-lg p-2 text-foreground max-md:flex"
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

        {/* Navigation Links */}
        <div
          ref={menuRef}
          id="navbar-menu"
          className={`
  flex items-center gap-8
  max-md:absolute max-md:left-4 max-md:right-4 max-md:top-[66px]
  max-md:z-20 max-md:flex-col max-md:items-stretch max-md:gap-1
  max-md:rounded-[18px] max-md:bg-white max-md:p-3
  max-md:shadow-[0_16px_40px_rgba(0,0,0,0.2)]
  max-md:transition-[opacity,transform,visibility]
  max-md:duration-150 max-md:ease-out
  ${
    menuOpen
      ? "max-md:visible max-md:translate-y-0 max-md:opacity-100"
      : "max-md:invisible max-md:opacity-0"
  }
`}
        >
          <Link
            href="#features"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-normal text-foreground hover:text-primary max-md:p-2"
          >
            Features
          </Link>

          <Link
            href="#how"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-normal text-foreground hover:text-primary max-md:p-2"
          >
            How It Works
          </Link>

          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-full border-[1.5px] border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-[#eef4f2] max-md:mt-2 max-md:flex max-md:min-h-11 max-md:w-full max-md:items-center max-md:justify-center md:ml-[-8px]"
          >
            Log In
          </Link>

          <Link
            href="/signup"
            onClick={() => setMenuOpen(false)}
            className="max-md:mt-2 rounded-full border-[1.5px] border-primary bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#177060] max-md:flex max-md:min-h-11 max-md:w-full max-md:items-center max-md:justify-center md:ml-[-22px]"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </div>
  );
}
