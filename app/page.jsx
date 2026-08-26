import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Hero from "@/components/Hero";
import DestinationGrid from "@/components/DestinationGrid";
import { indiaDestinations, internationalDestinations, } from "@/data/destinations";
import Link from "next/link";
export const metadata = {
    title: "Home",
    description: "Discover curated travel packages across India and the world with Travel Unbounded — experiential journeys built around you.",
};
export default function HomePage() {
    return (_jsxs(_Fragment, { children: [_jsx(Hero, {}), _jsx(DestinationGrid, { id: "india-destinations", title: "India Destinations", subtitle: "From Kerala backwaters to Ladakh peaks \u2014 explore the best of India with personally vetted experiences.", destinations: indiaDestinations }), _jsx("div", { className: "bg-stone-100", children: _jsx(DestinationGrid, { id: "international-destinations", title: "International Destinations", subtitle: "Kenya safaris, Vietnam cruises, Iceland auroras \u2014 we go where real stories are written.", destinations: internationalDestinations }) }), _jsx("section", { className: "bg-brand-800 py-16 text-center text-white md:py-20", children: _jsxs("div", { className: "mx-auto max-w-3xl px-4 md:px-6", children: [_jsx("h2", { className: "font-display text-3xl font-bold md:text-4xl", children: "Ready to start your journey?" }), _jsx("p", { className: "mt-4 text-brand-100", children: "Tell us where you want to go \u2014 our travel experts will craft a custom itinerary just for you." }), _jsx(Link, { href: "/contact", className: "btn-primary mt-8 !bg-white !text-brand-800 hover:!bg-brand-50", children: "Plan Your Trip" })] }) })] }));
}
