import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] border-t border-border px-6 pt-14 pb-7 max-[800px]:px-4">
      {/* Top section */}
      <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-5 max-[800px]:flex-col max-[800px]:items-start">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="mb-1.5 flex items-center gap-2.5 text-[21px] font-bold tracking-[-0.025em] text-primary"
          >
            <Image
              src="/farbound-logo-no-text.svg"
              alt=""
              width={28}
              height={28}
            />
            Farbound
          </Link>

          <p className="max-w-[300px] text-base leading-[1.6] text-muted">
            Plan trips together, from idea to itinerary.
          </p>
        </div>

        {/* Footer links */}
        <div className="flex items-start gap-x-[72px] gap-y-7 max-[800px]:w-full max-[800px]:flex-nowrap max-[800px]:gap-6">
          {/* Product */}
          <div className="min-w-0">
            <b className="mb-2 block text-base font-bold text-foreground">
              Product
            </b>

            <Link
              href="/trips"
              className="block py-[3px] text-muted transition-colors hover:text-primary"
            >
              My Trips
            </Link>

            <Link
              href="#features"
              className="block py-[3px] text-muted transition-colors hover:text-primary"
            >
              Features
            </Link>

            <Link
              href="#how"
              className="block py-[3px] text-muted transition-colors hover:text-primary"
            >
              How It Works
            </Link>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <b className="mb-2 block text-base font-bold text-foreground">
              Contact
            </b>

            <a
              href="mailto:farboundcontact@gmail.com"
              className="block py-[3px] text-muted transition-colors hover:text-primary max-[800px]:text-sm max-[800px]:[overflow-wrap:anywhere]"
            >
              farboundcontact@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-7 gap-y-5 border-t border-border pt-5 text-sm text-muted max-[800px]:flex-col max-[800px]:items-start">
        <span>Copyright © 2026 Farbound. All rights reserved.</span>

        <div className="flex flex-wrap gap-6">
          <Link
            href="/privacy"
            className="transition-colors hover:text-primary"
          >
            Privacy Policy
          </Link>

          <Link href="/terms" className="transition-colors hover:text-primary">
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
