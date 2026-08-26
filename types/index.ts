export type DestinationCategory = "india" | "international";

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
  category: DestinationCategory;
}

export interface EnquiryPayload {
  fullName: string;
  countryCode: string;
  contactNumber: string;
  email: string;
  dateOfTravel: string;
  numberOfPeople: number;
  hotelCategory: "Standard" | "Deluxe" | "Luxury";
  numberOfChildren: number;
}

export interface EnquiryDocument extends EnquiryPayload {
  _id?: string;
  createdAt: Date;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}
