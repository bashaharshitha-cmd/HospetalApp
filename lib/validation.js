import { hotelCategories } from "@/data/site";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9]{6,14}$/;
export function validateEnquiry(body) {
    var _a, _b, _c, _d, _e, _f, _g;
    const errors = {};
    if (!body || typeof body !== "object") {
        return { valid: false, errors: { form: "Invalid request body." } };
    }
    const data = body;
    const fullName = String((_a = data.fullName) !== null && _a !== void 0 ? _a : "").trim();
    if (!fullName) {
        errors.fullName = "Full name is required.";
    }
    else if (fullName.length < 2) {
        errors.fullName = "Full name must be at least 2 characters.";
    }
    const countryCode = String((_b = data.countryCode) !== null && _b !== void 0 ? _b : "").trim();
    if (!countryCode) {
        errors.countryCode = "Country code is required.";
    }
    const contactNumber = String((_c = data.contactNumber) !== null && _c !== void 0 ? _c : "").trim();
    if (!contactNumber) {
        errors.contactNumber = "Contact number is required.";
    }
    else if (!PHONE_REGEX.test(contactNumber)) {
        errors.contactNumber = "Enter a valid phone number (6–14 digits).";
    }
    const email = String((_d = data.email) !== null && _d !== void 0 ? _d : "").trim();
    if (!email) {
        errors.email = "Email is required.";
    }
    else if (!EMAIL_REGEX.test(email)) {
        errors.email = "Enter a valid email address.";
    }
    const dateOfTravel = String((_e = data.dateOfTravel) !== null && _e !== void 0 ? _e : "").trim();
    if (!dateOfTravel) {
        errors.dateOfTravel = "Date of travel is required.";
    }
    else {
        const travelDate = new Date(dateOfTravel);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (Number.isNaN(travelDate.getTime())) {
            errors.dateOfTravel = "Enter a valid date.";
        }
        else if (travelDate < today) {
            errors.dateOfTravel = "Date of travel must be in the future.";
        }
    }
    const numberOfPeople = Number(data.numberOfPeople);
    if (!numberOfPeople || numberOfPeople < 1) {
        errors.numberOfPeople = "At least 1 traveller is required.";
    }
    const hotelCategory = String((_f = data.hotelCategory) !== null && _f !== void 0 ? _f : "").trim();
    if (!hotelCategories.includes(hotelCategory)) {
        errors.hotelCategory = "Select a valid hotel category.";
    }
    const numberOfChildren = Number((_g = data.numberOfChildren) !== null && _g !== void 0 ? _g : 0);
    if (numberOfChildren < 0) {
        errors.numberOfChildren = "Number of children cannot be negative.";
    }
    if (Object.keys(errors).length > 0) {
        return { valid: false, errors };
    }
    return {
        valid: true,
        data: {
            fullName,
            countryCode,
            contactNumber,
            email,
            dateOfTravel,
            numberOfPeople,
            hotelCategory: hotelCategory,
            numberOfChildren: numberOfChildren || 0,
        },
    };
}
