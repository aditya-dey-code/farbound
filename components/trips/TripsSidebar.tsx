"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutGrid,
  CalendarDays,
  Clock,
  Mail,
  ChevronLeft,
  Settings,
  LogOut,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

type TripsSidebarProps = {
  collapsed: boolean;
  isMobile: boolean;
  activeView?: "all" | "upcoming" | "past" | "invitations";
  onToggle: () => void;
  onNavigate: () => void;
  setActiveView?: React.Dispatch<
    React.SetStateAction<"all" | "upcoming" | "past" | "invitations">
  >;
};

const navigation = [
  {
    label: "All Trips",
    icon: LayoutGrid,
    view: "all",
  },
  {
    label: "Upcoming Trips",
    icon: CalendarDays,
    view: "upcoming",
  },
  {
    label: "Past Trips",
    icon: Clock,
    view: "past",
  },
  {
    label: "Invitations",
    icon: Mail,
    view: "invitations",
  },
] as const;

export default function TripsSidebar({
  collapsed,
  isMobile,
  activeView,
  onToggle,
  onNavigate,
  setActiveView,
}: TripsSidebarProps) {
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProfileOpen(false);

        if (isMobile && !collapsed) {
          onToggle();
        }
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [collapsed, isMobile, onToggle]);

  async function handleLogout() {
    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setLoggingOut(false);
      return;
    }

    router.replace("/");
    router.refresh();
  }

  function handleNavigate() {
    setProfileOpen(false);

    if (isMobile) {
      onNavigate();
    }
  }

  const textTransition =
    "transition-[opacity,max-width] duration-[350ms] ease-[cubic-bezier(.22,1,.36,1)]";

  const textVisibility = collapsed
    ? "max-w-0 opacity-0"
    : "max-w-[160px] opacity-100";

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && (
        <button
          type="button"
          aria-label="Close sidebar"
          tabIndex={collapsed ? -1 : 0}
          onClick={onToggle}
          className={`
            fixed inset-0 z-[4]
            bg-[#06201a]/40 backdrop-blur-[2px]
            transition-[opacity,visibility]
            duration-[450ms]
            ease-[cubic-bezier(.22,1,.36,1)]
            ${
              collapsed
                ? "pointer-events-none invisible opacity-0"
                : "visible opacity-100"
            }
          `}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          sticky top-0 z-[5]
          flex h-dvh flex-col
          border-r border-[#e4eae7]
          bg-[#f7f9f8]
          px-3 py-5
          overflow-visible
          transition-[width,box-shadow]
          duration-[500ms]
          ease-[cubic-bezier(.22,1,.36,1)]
          ${
            isMobile
              ? collapsed
                ? "w-[68px] shadow-none"
                : "w-[240px] shadow-[8px_0_32px_rgba(15,40,32,0.13)]"
              : "w-full"
          }
        `}
      >
        {/* Farbound logo */}
        <div className="relative mb-5 flex h-[34px] shrink-0 items-center overflow-hidden">
          <Link
            href="/"
            onClick={handleNavigate}
            aria-label="Farbound"
            className="absolute left-[8px] flex h-full items-center gap-[10px] whitespace-nowrap"
          >
            <Image
              src="/farbound-logo-no-text.svg"
              alt="Farbound"
              width={28}
              height={28}
              priority
              className="h-[28px] w-[28px] shrink-0 object-contain"
            />

            <span
              className={`
        block overflow-hidden whitespace-nowrap
        text-[20px] font-bold tracking-[-0.7px]
        text-[#0f5c4c]
        ${textTransition}
        ${textVisibility}
      `}
            >
              Farbound
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-[2px]">
          {/* Category */}

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.view;

            return (
              <button
                onClick={() => {
                  setActiveView!(item.view);
                  handleNavigate();
                }}
                key={item.view}
                title={collapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`
                    cursor-pointer
                  relative flex h-[42px] shrink-0
                  items-center overflow-hidden
                  rounded-[8px]
                  px-[10px]
                  transition-colors duration-200
                  ease-[cubic-bezier(.22,1,.36,1)]
                  ${
                    isActive
                      ? "bg-[#e4eeea] text-[#0f5c4c]"
                      : "text-[#5b6661] hover:bg-[#eaf0ed]"
                  }
                `}
              >
                {/* Fixed icon position */}
                <span className="absolute left-[10px] top-1/2 flex h-[22px] w-[22px] -translate-y-1/2 items-center justify-center">
                  <Icon size={20} strokeWidth={isActive ? 2.1 : 1.9} />
                </span>

                {/* Navigation label */}
                <span
                  className={`
                    ml-[32px] block overflow-hidden whitespace-nowrap
                    text-[14px] font-semibold
                    ${textTransition}
                    ${textVisibility}
                  `}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Profile section */}
        <div ref={profileRef} className="relative mt-auto shrink-0">
          {/* Profile dropdown */}
          <div
            className={`
  absolute bottom-[58px] left-0 z-20
  w-[180px] rounded-[14px]
  border border-[#e4eae7]
  bg-white p-[6px]
  shadow-[0_12px_32px_rgba(15,40,32,0.13)]
  transition-[opacity,transform,visibility]
  duration-[150ms]
  ease-[cubic-bezier(.2,.8,.2,1)]
  ${
    profileOpen
      ? "visible translate-y-0 opacity-100"
      : "pointer-events-none invisible translate-y-[2px] opacity-0"
  }
`}
          >
            <Link
              href="/settings"
              onClick={handleNavigate}
              className="
                flex h-[38px] items-center gap-[10px]
                rounded-[8px] px-3
                text-[13px] font-semibold text-[#17201d]
                transition-colors duration-200
                hover:bg-[#f2f6f4] hover:text-[#0f5c4c]
              "
            >
              <Settings size={17} strokeWidth={2} />
              Settings
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="
              cursor-pointer
                flex h-[38px] w-full items-center gap-[10px]
                rounded-[8px] px-3
                text-left text-[13px] font-semibold text-[#c4554d]
                transition-colors duration-200
                hover:bg-[#fdf5f4] hover:text-[#a93d36]
                disabled:opacity-60
              "
            >
              {loggingOut ? (
                <span className="h-[17px] w-[17px] animate-spin rounded-full border-2 border-[#c4554d]/30 border-t-[#c4554d]" />
              ) : (
                <LogOut size={17} strokeWidth={2} />
              )}

              {loggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>

          {/* Profile button */}
          <button
            type="button"
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
            aria-label="Profile menu"
            className="
            cursor-pointer
              relative flex h-[46px] w-full
              items-center overflow-hidden
              rounded-[12px] p-[5px]
              text-left font-semibold text-[#17201d]
              transition-colors duration-200
              ease-[cubic-bezier(.22,1,.36,1)]
              hover:bg-[#eaf0ed]
            "
          >
            {/* Fixed avatar position */}
            <span className="absolute left-[5px] top-1/2 grid h-[34px] w-[34px] -translate-y-1/2 shrink-0 place-items-center rounded-full border-2 border-white bg-[#f4c9a8] text-[12px] font-bold text-[#17201d]">
              AR
            </span>

            <span
              className={`
                ml-[44px] block overflow-hidden whitespace-nowrap
                text-[14px] font-semibold
                ${textTransition}
                ${textVisibility}
              `}
            >
              Arjun Mehta
            </span>
          </button>
        </div>
      </aside>

      {/* Collapse / expand button */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className={`
            cursor-pointer
          fixed top-1/2 z-[6]
          grid h-[28px] w-[28px]
          -translate-y-1/2 place-items-center
          rounded-full border border-[#d5e0dc]
          bg-white text-[#0f5c4c]
          shadow-[0_3px_10px_rgba(15,40,32,0.16)]
          transition-[left,background-color,box-shadow]
          duration-[500ms]
          ease-[cubic-bezier(.22,1,.36,1)]
          hover:bg-[#eef4f2]
          ${collapsed ? "left-[54px]" : "left-[226px]"}
        `}
      >
        <ChevronLeft
          size={16}
          strokeWidth={2.4}
          className={`
            transition-transform duration-[450ms]
            ease-[cubic-bezier(.22,1,.36,1)]
            ${collapsed ? "rotate-180" : "rotate-0"}
          `}
        />
      </button>
    </>
  );
}
