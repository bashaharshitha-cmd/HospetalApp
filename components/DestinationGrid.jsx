import DestinationCard from "./DestinationCard";

export default function DestinationGrid({
  title,
  subtitle,
  destinations,
  id,
}) {
  return (
    <section id={id} className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="section-heading">
          {title}
        </h2>

        <p className="section-subheading">
          {subtitle}
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}