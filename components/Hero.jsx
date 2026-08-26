import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
        alt="Scenic travel destination"
        fill={true}
        priority={true}
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-stone-900/55"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center md:px-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-300">
          Experiential Travel Experts
        </p>

        <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
          India's Most Trusted Experiential Travel Experts
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-200 md:text-lg">
          The best journeys aren't sold from a catalogue — they're built
          around the people taking them. Discover India and the world with us.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="btn-primary">
            Plan Your Trip
          </Link>

          <Link href="#india-destinations" className="btn-secondary">
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}