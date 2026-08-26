"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { countryCodes, hotelCategories } from "@/data/site";
const initialForm = {
    fullName: "",
    countryCode: "+91",
    contactNumber: "",
    email: "",
    dateOfTravel: "",
    numberOfPeople: 1,
    hotelCategory: "Standard",
    numberOfChildren: 0,
};
export default function BookingForm({ defaultDestination }) {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [serverError, setServerError] = useState("");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split("T")[0];
    function validateClient() {
        const errs = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{6,14}$/;
        if (!form.fullName.trim())
            errs.fullName = "Full name is required.";
        if (!form.contactNumber.trim())
            errs.contactNumber = "Contact number is required.";
        else if (!phoneRegex.test(form.contactNumber.trim()))
            errs.contactNumber = "Enter 6–14 digits (no spaces).";
        if (!form.email.trim())
            errs.email = "Email is required.";
        else if (!emailRegex.test(form.email.trim()))
            errs.email = "Enter a valid email address.";
        if (!form.dateOfTravel)
            errs.dateOfTravel = "Date of travel is required.";
        else {
            const travelDate = new Date(form.dateOfTravel);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (travelDate < today)
                errs.dateOfTravel = "Date must be in the future.";
        }
        if (form.numberOfPeople < 1)
            errs.numberOfPeople = "At least 1 traveller required.";
        if (form.numberOfChildren < 0)
            errs.numberOfChildren = "Cannot be negative.";
        return errs;
    }
    async function handleSubmit(e) {
        e.preventDefault();
        setServerError("");
        setSuccess(false);
        const clientErrors = validateClient();
        if (Object.keys(clientErrors).length > 0) {
            setErrors(clientErrors);
            return;
        }
        setErrors({});
        setLoading(true);
        try {
            const payload = Object.assign(Object.assign({}, form), (defaultDestination ? { destination: defaultDestination } : {}));
            const res = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) {
                if (data.errors)
                    setErrors(data.errors);
                setServerError(data.message || "Something went wrong. Please try again.");
                return;
            }
            setSuccess(true);
            setForm(initialForm);
        }
        catch (_a) {
            setServerError("Network error. Please check your connection and try again.");
        }
        finally {
            setLoading(false);
        }
    }
    function updateField(key, value) {
        setForm((prev) => (Object.assign(Object.assign({}, prev), { [key]: value })));
        if (errors[key]) {
            setErrors((prev) => {
                const next = Object.assign({}, prev);
                delete next[key];
                return next;
            });
        }
    }
    if (success) {
        return (_jsxs("div", { role: "status", className: "rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center", children: [_jsx("div", { className: "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-2xl text-white", children: "\u2713" }), _jsx("h3", { className: "font-display text-2xl font-bold text-stone-900", children: "Thank you!" }), _jsx("p", { className: "mt-3 text-stone-600", children: "Our travel expert will contact you within 24 hours to plan your perfect journey." }), _jsx("button", { type: "button", onClick: () => setSuccess(false), className: "mt-6 text-sm font-semibold text-brand-700 hover:text-brand-800", children: "Submit another enquiry" })] }));
    }
    return (_jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: "space-y-5", children: [defaultDestination && (_jsxs("div", { className: "rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800", children: ["Enquiring about:", " ", _jsx("strong", { className: "capitalize", children: defaultDestination.replace(/-/g, " ") })] })), serverError && (_jsx("div", { role: "alert", className: "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700", children: serverError })), _jsxs("div", { children: [_jsxs("label", { htmlFor: "fullName", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Full Name ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { id: "fullName", type: "text", className: `input-field ${errors.fullName ? "input-error" : ""}`, value: form.fullName, onChange: (e) => updateField("fullName", e.target.value), placeholder: "Your full name" }), errors.fullName && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.fullName }))] }), _jsxs("div", { children: [_jsxs("label", { htmlFor: "contactNumber", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Contact Number ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("select", { "aria-label": "Country code", className: `input-field !w-32 shrink-0 ${errors.countryCode ? "input-error" : ""}`, value: form.countryCode, onChange: (e) => updateField("countryCode", e.target.value), children: countryCodes.map((c) => (_jsxs("option", { value: c.code, children: [c.flag, " ", c.code] }, c.code))) }), _jsx("input", { id: "contactNumber", type: "tel", className: `input-field ${errors.contactNumber ? "input-error" : ""}`, value: form.contactNumber, onChange: (e) => updateField("contactNumber", e.target.value.replace(/\D/g, "")), placeholder: "9876543210" })] }), errors.contactNumber && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.contactNumber }))] }), _jsxs("div", { children: [_jsxs("label", { htmlFor: "email", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Email ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { id: "email", type: "email", className: `input-field ${errors.email ? "input-error" : ""}`, value: form.email, onChange: (e) => updateField("email", e.target.value), placeholder: "you@example.com" }), errors.email && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.email }))] }), _jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [_jsxs("div", { children: [_jsxs("label", { htmlFor: "dateOfTravel", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Date of Travel ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { id: "dateOfTravel", type: "date", min: minDate, className: `input-field ${errors.dateOfTravel ? "input-error" : ""}`, value: form.dateOfTravel, onChange: (e) => updateField("dateOfTravel", e.target.value) }), errors.dateOfTravel && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.dateOfTravel }))] }), _jsxs("div", { children: [_jsxs("label", { htmlFor: "numberOfPeople", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Number of People ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("input", { id: "numberOfPeople", type: "number", min: 1, className: `input-field ${errors.numberOfPeople ? "input-error" : ""}`, value: form.numberOfPeople, onChange: (e) => updateField("numberOfPeople", parseInt(e.target.value) || 1) }), errors.numberOfPeople && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.numberOfPeople }))] })] }), _jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [_jsxs("div", { children: [_jsxs("label", { htmlFor: "hotelCategory", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Hotel Category ", _jsx("span", { className: "text-red-500", children: "*" })] }), _jsx("select", { id: "hotelCategory", className: "input-field", value: form.hotelCategory, onChange: (e) => updateField("hotelCategory", e.target.value), children: hotelCategories.map((cat) => (_jsx("option", { value: cat, children: cat }, cat))) })] }), _jsxs("div", { children: [_jsxs("label", { htmlFor: "numberOfChildren", className: "mb-1.5 block text-sm font-medium text-stone-700", children: ["Number of Children ", _jsx("span", { className: "text-stone-400", children: "(optional)" })] }), _jsx("input", { id: "numberOfChildren", type: "number", min: 0, className: `input-field ${errors.numberOfChildren ? "input-error" : ""}`, value: form.numberOfChildren, onChange: (e) => updateField("numberOfChildren", parseInt(e.target.value) || 0) }), errors.numberOfChildren && (_jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.numberOfChildren }))] })] }), _jsx("button", { type: "submit", disabled: loading, className: "btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60", children: loading ? (_jsxs("span", { className: "flex items-center gap-2", children: [_jsxs("svg", { className: "h-4 w-4 animate-spin", viewBox: "0 0 24 24", fill: "none", children: [_jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), _jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" })] }), "Submitting..."] })) : ("Submit Enquiry") })] }));
}
