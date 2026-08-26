import type { Metadata } from "next";
import Hero from "@/components/Hero";
import DestinationGrid from "@/components/DestinationGrid";
import {
  indiaDestinations,
  internationalDestinations,
} from "@/data/destinations";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover curated travel packages across India and the world with Travel Unbounded — experiential journeys built around you.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <DestinationGrid
        id="india-destinations"
        title="India Destinations"
        subtitle="From Kerala backwaters to Ladakh peaks — explore the best of India with personally vetted experiences."
        destinations={indiaDestinations}
      />

      <div className="bg-stone-100">
        <DestinationGrid
          id="international-destinations"
          title="International Destinations"
          subtitle="Kenya safaris, Vietnam cruises, Iceland auroras — we go where real stories are written."
          destinations={internationalDestinations}
        />
      </div>

      <section className="bg-brand-800 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Ready to start your journey?
          </h2>
          <p className="mt-4 text-brand-100">
            Tell us where you want to go — our travel experts will craft a custom
            itinerary just for you.
          </p>
          <Link href="/contact" className="btn-primary mt-8 !bg-white !text-brand-800 hover:!bg-brand-50">
            Plan Your Trip
          </Link>
        </div>
      </section>
    </>
  );
}
