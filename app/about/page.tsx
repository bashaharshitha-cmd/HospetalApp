import type { Metadata } from "next";
import { offices, whyChooseUs } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Travel Unbounded — India's most trusted experiential travel experts with offices in Bengaluru, Kochi, and Nairobi.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-stone-900 py-20 text-white md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">
            Our Story
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            India&apos;s Most Trusted Experiential Travel Experts
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="space-y-6 text-base leading-relaxed text-stone-600 md:text-lg">
            <p>
              Travel Unbounded was born from a simple belief — that the best
              journeys aren&apos;t sold from a catalogue. They&apos;re built around
              the people taking them.
            </p>
            <p>
              Headquartered in Bangalore with offices in Kerala and Nairobi, we
              design trips that blend comfort, culture, and raw nature. Every
              destination, resort, and activity we recommend has been personally
              experienced by our team.
            </p>
            <p>
              From spotting the Big Five at dawn in the Masai Mara to cruising Ha
              Long Bay at sunset — we go where real stories are written, and we
              bring you along.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="section-heading text-center">Our Offices</h2>
          <p className="section-subheading mx-auto text-center">
            Visit us in Bengaluru, Kochi, or Nairobi — we&apos;re always happy to
            help plan your next adventure.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {offices.map((office) => (
              <div
                key={office.city}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {office.label}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-stone-900">
                  {office.city}
                </h3>
                <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-stone-600">
                  {office.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="section-heading text-center">Why Choose Us</h2>
          <p className="section-subheading mx-auto text-center">
            We don&apos;t just book trips — we craft experiences that stay with you
            long after you return home.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-lg text-brand-700">
                  {item.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
