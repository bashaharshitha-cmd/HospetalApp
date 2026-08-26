import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import BookingForm from "@/components/BookingForm";
export const metadata = {
    title: "Contact & Enquiry",
    description: "Submit a travel enquiry to Travel Unbounded. Our experts will contact you within 24 hours.",
};
export default async function ContactPage({ searchParams }) {
    const params = await searchParams;
    const destination = params.destination;
    return (_jsxs(_Fragment, { children: [_jsx("section", { className: "bg-stone-900 py-16 text-white md:py-20", children: _jsxs("div", { className: "mx-auto max-w-3xl px-4 text-center md:px-6", children: [_jsx("h1", { className: "font-display text-4xl font-bold md:text-5xl", children: "Plan Your Trip" }), _jsx("p", { className: "mt-4 text-stone-300", children: "Fill in the form below and our travel expert will reach out within 24 hours with a custom itinerary." })] }) }), _jsx("section", { className: "py-12 md:py-16", children: _jsx("div", { className: "mx-auto max-w-xl px-4 md:px-6", children: _jsx("div", { className: "rounded-2xl bg-white p-6 shadow-lg ring-1 ring-stone-200/60 md:p-8", children: _jsx(BookingForm, { defaultDestination: destination }) }) }) })] }));
}
