import Image from "next/image";
import Link from "next/link";

import heroImage from "@/assets/farbound-hero.svg";

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 max-[800px]:px-4">
      <section className="group relative h-[620px] overflow-hidden rounded-[28px] text-white shadow-[0_10px_28px_rgba(15,40,32,0.12)] max-[800px]:h-[540px]">
        {/* Background Illustration */}
        <Image
          src={heroImage}
          alt=""
          fill
          className="object-cover transition-transform duration-[1200ms] ease-in-out group-hover:scale-[1.03]"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4),rgba(0,0,0,0.125)_50%,rgba(0,0,0,0.6))]" />

        {/* Hero Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <h1 className="max-w-[15em] text-[clamp(40px,6vw,72px)] font-bold leading-[1.12] tracking-[-0.025em]">
            The best trips are planned together
          </h1>

          <p className="mt-5 mb-[30px] max-w-[32em] text-[19px] leading-[1.6] text-white">
            Save places, build day-by-day itineraries and keep your whole group
            in one shared space.
          </p>

          <Link
            href="/login"
            className="rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(15,40,32,0.18)]"
          >
            Plan a Trip
          </Link>
        </div>
      </section>
    </section>
  );
}
