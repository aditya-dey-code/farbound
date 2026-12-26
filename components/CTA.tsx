import Image from "next/image";
import Link from "next/link";

import ctaIllustration from "@/assets/cta-illustration.svg";

export default function CTA() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-28 max-[800px]:px-4 max-[800px]:pb-[72px]">
      {" "}
      <section
        className="
          group relative h-[480px] overflow-hidden rounded-[28px] text-white
          after:absolute after:inset-0 after:z-0
          after:bg-[linear-gradient(#0006,#0002_50%,#0009)]
          after:content-['']
          max-[800px]:h-[440px]
        "
      >
        <Image
          src={ctaIllustration}
          alt=""
          fill
          sizes="(max-width: 800px) calc(100vw - 32px), 1152px"
          className="object-cover transition-transform duration-[1200ms] ease-in-out group-hover:scale-[1.03]"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <h2 className="max-w-[14em] text-[clamp(30px,3.8vw,44px)] font-bold leading-[1.12] tracking-[-0.025em]">
            Your next adventure is waiting
          </h2>

          <p className="mt-5 mb-[30px] max-w-[32em] text-[19px] leading-[1.6] text-white">
            Pick a place, gather your friends and start planning.
          </p>

          <Link
            href="/login"
            className="rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(15,40,32,0.18)]"
          >
            Plan a Trip
          </Link>
        </div>
      </section>
    </div>
  );
}
