import { EnquiryPayload } from "@/types";
import { hotelCategories } from "@/data/site";

export type ValidationResult =
  | { valid: true; data: EnquiryPayload }
  | { valid: false; errors: Record<string, string> };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9]{6,14}$/;

export function validateEnquiry(body: unknown): ValidationResult {
  const errors: Record<string, string> = {};

  if (!body || typeof body !== "object") {
    return { valid: false, errors: { form: "Invalid request body." } };
  }

  const data = body as Record<string, unknown>;

  const fullName = String(data.fullName ?? "").trim();
  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  const countryCode = String(data.countryCode ?? "").trim();
  if (!countryCode) {
    errors.countryCode = "Country code is required.";
  }

  const contactNumber = String(data.contactNumber ?? "").trim();
  if (!contactNumber) {
    errors.contactNumber = "Contact number is required.";
  } else if (!PHONE_REGEX.test(contactNumber)) {
    errors.contactNumber = "Enter a valid phone number (6–14 digits).";
  }

  const email = String(data.email ?? "").trim();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const dateOfTravel = String(data.dateOfTravel ?? "").trim();
  if (!dateOfTravel) {
    errors.dateOfTravel = "Date of travel is required.";
  } else {
    const travelDate = new Date(dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(travelDate.getTime())) {
      errors.dateOfTravel = "Enter a valid date.";
    } else if (travelDate < today) {
      errors.dateOfTravel = "Date of travel must be in the future.";
    }
  }

  const numberOfPeople = Number(data.numberOfPeople);
  if (!numberOfPeople || numberOfPeople < 1) {
    errors.numberOfPeople = "At least 1 traveller is required.";
  }

  const hotelCategory = String(data.hotelCategory ?? "").trim();
  if (
    !hotelCategories.includes(hotelCategory as (typeof hotelCategories)[number])
  ) {
    errors.hotelCategory = "Select a valid hotel category.";
  }

  const numberOfChildren = Number(data.numberOfChildren ?? 0);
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
      hotelCategory: hotelCategory as EnquiryPayload["hotelCategory"],
      numberOfChildren: numberOfChildren || 0,
    },
  };
}
