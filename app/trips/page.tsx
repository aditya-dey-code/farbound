"use client";

import { useEffect, useState } from "react";
import TripsSidebar from "@/components/trips/TripsSidebar";

export default function MyTripsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [activeView, setActiveView] = useState<
    "all" | "upcoming" | "past" | "invitations"
  >("all");

  // Detect screen size and set the initial sidebar state.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 800px)");

    function handleScreenChange() {
      const mobile = mediaQuery.matches;

      setIsMobile(mobile);
      setCollapsed(mobile);
    }

    handleScreenChange();

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);

  function toggleSidebar() {
    setCollapsed((previous) => !previous);
  }

  function closeMobileSidebar() {
    setCollapsed(true);
  }

  return (
    <div
      className="grid min-h-screen transition-[grid-template-columns] duration-[500ms] ease-[cubic-bezier(.22,1,.36,1)]"
      style={{
        gridTemplateColumns: isMobile
          ? "68px minmax(0, 1fr)"
          : collapsed
            ? "68px minmax(0, 1fr)"
            : "240px minmax(0, 1fr)",
      }}
    >
      <TripsSidebar
        collapsed={collapsed}
        isMobile={isMobile}
        onToggle={toggleSidebar}
        onNavigate={closeMobileSidebar}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <main className="mx-auto w-full min-w-0 max-w-[1100px] px-[40px] pb-20 pt-12 max-[800px]:px-[22px] max-[800px]:pb-24 max-[800px]:pt-6">
        {/* We'll build the My Trips content here */}
      </main>
    </div>
  );
}
