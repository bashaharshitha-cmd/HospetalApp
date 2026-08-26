import Image from "next/image";
import Link from "next/link";
import { Destination } from "@/types";
import { formatPrice } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-200/60 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-stone-800">
          {destination.country}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl font-bold text-stone-900">
          {destination.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {destination.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-brand-700">
          Starting from {formatPrice(destination.price)}
        </p>
        <div className="mt-4 flex gap-2">
          <Link
            href={`/contact?destination=${destination.id}`}
            className="btn-primary flex-1 !py-2.5 text-center !text-xs"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
