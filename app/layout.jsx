import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});
const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});
export const metadata = {
    title: {
        default: "Travel Unbounded | Experiential Travel Experts",
        template: "%s | Travel Unbounded",
    },
    description: "India's most trusted experiential travel experts. Custom itineraries across India, Kenya, Vietnam, and beyond.",
};
export default function RootLayout({ children, }) {
    return (_jsx("html", { lang: "en", className: `${inter.variable} ${playfair.variable}`, children: _jsxs("body", { className: "font-sans", children: [_jsx(Navbar, {}), _jsx("main", { className: "min-h-screen pt-[72px]", children: children }), _jsx(Footer, {})] }) }));
}
