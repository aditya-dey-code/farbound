import { Suspense } from "react";
import { io } from "next/cache";

import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";

import { createClient } from "@/lib/supabase/server";

async function AuthenticatedNavbar() {
  await io();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <Navbar user={user} />;
}

export default function LandingPage() {
  return (
    <main>
      <Suspense fallback={<Navbar user={null} />}>
        <AuthenticatedNavbar />
      </Suspense>

      <Hero />
      <Features />
      <HowItWorks />
      <CTA />
      <Footer />
    </main>
  );
}
