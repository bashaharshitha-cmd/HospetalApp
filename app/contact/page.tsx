import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Submit a travel enquiry to Travel Unbounded. Our experts will contact you within 24 hours.",
};

interface ContactPageProps {
  searchParams: Promise<{ destination?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const destination = params.destination;

  return (
    <>
      <section className="bg-stone-900 py-16 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Plan Your Trip
          </h1>
          <p className="mt-4 text-stone-300">
            Fill in the form below and our travel expert will reach out within
            24 hours with a custom itinerary.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-xl px-4 md:px-6">
          <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-stone-200/60 md:p-8">
            <BookingForm defaultDestination={destination} />
          </div>
        </div>
      </section>
    </>
  );
}
