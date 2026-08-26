import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
              TU
            </span>
            <span className="font-display text-lg font-semibold text-white">
              Travel Unbounded
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            India&apos;s most trusted experiential travel experts. We design trips
            that blend comfort, culture, and raw nature.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-brand-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-300">
                Contact / Enquire
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Offices</h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li>Bengaluru (HQ) · Indiranagar</li>
            <li>Kochi · Kerala</li>
            <li>Nairobi · Kenya</li>
          </ul>
          <p className="mt-4 text-sm">
            <a
              href="mailto:hello@travelunbounded.com"
              className="text-brand-400 hover:text-brand-300"
            >
              hello@travelunbounded.com
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-stone-500 md:px-6">
          &copy; {new Date().getFullYear()} Travel Unbounded. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
