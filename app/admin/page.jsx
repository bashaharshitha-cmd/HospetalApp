"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
export default function AdminPage() {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        fetch("/api/enquiry")
            .then((res) => res.json())
            .then((data) => {
            if (data.success)
                setEnquiries(data.data);
            else
                setError(data.message);
        })
            .catch(() => setError("Failed to load enquiries."))
            .finally(() => setLoading(false));
    }, []);
    return (_jsxs("div", { className: "mx-auto max-w-7xl px-4 py-12 md:px-6", children: [_jsx("h1", { className: "font-display text-3xl font-bold text-stone-900", children: "Enquiry Admin" }), _jsx("p", { className: "mt-2 text-sm text-stone-500", children: "Bonus page \u2014 view all submitted travel enquiries." }), loading && _jsx("p", { className: "mt-8 text-stone-600", children: "Loading..." }), error && (_jsx("p", { className: "mt-8 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700", children: error })), !loading && !error && enquiries.length === 0 && (_jsx("p", { className: "mt-8 text-stone-600", children: "No enquiries yet." })), !loading && enquiries.length > 0 && (_jsx("div", { className: "mt-8 overflow-x-auto rounded-xl border border-stone-200", children: _jsxs("table", { className: "w-full text-left text-sm", children: [_jsx("thead", { className: "bg-stone-100 text-xs uppercase text-stone-600", children: _jsxs("tr", { children: [_jsx("th", { className: "px-4 py-3", children: "Name" }), _jsx("th", { className: "px-4 py-3", children: "Email" }), _jsx("th", { className: "px-4 py-3", children: "Phone" }), _jsx("th", { className: "px-4 py-3", children: "Travel Date" }), _jsx("th", { className: "px-4 py-3", children: "People" }), _jsx("th", { className: "px-4 py-3", children: "Hotel" }), _jsx("th", { className: "px-4 py-3", children: "Submitted" })] }) }), _jsx("tbody", { className: "divide-y divide-stone-200", children: enquiries.map((e) => (_jsxs("tr", { className: "bg-white", children: [_jsx("td", { className: "px-4 py-3 font-medium", children: e.fullName }), _jsx("td", { className: "px-4 py-3", children: e.email }), _jsxs("td", { className: "px-4 py-3", children: [e.countryCode, " ", e.contactNumber] }), _jsx("td", { className: "px-4 py-3", children: e.dateOfTravel }), _jsxs("td", { className: "px-4 py-3", children: [e.numberOfPeople, e.numberOfChildren > 0 && ` + ${e.numberOfChildren} children`] }), _jsx("td", { className: "px-4 py-3", children: e.hotelCategory }), _jsx("td", { className: "px-4 py-3 text-stone-500", children: new Date(e.createdAt).toLocaleString() })] }, e._id))) })] }) }))] }));
}
