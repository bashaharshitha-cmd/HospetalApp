import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { validateEnquiry } from "@/lib/validation";
export async function POST(request) {
    try {
        const body = await request.json();
        const result = validateEnquiry(body);
        if (!result.valid) {
            return NextResponse.json({
                success: false,
                message: "Validation failed. Please check your input.",
                errors: result.errors,
            }, { status: 400 });
        }
        const db = await getDb();
        const collection = db.collection("enquiries");
        const document = Object.assign(Object.assign({}, result.data), { destination: typeof body.destination === "string" ? body.destination : null, createdAt: new Date() });
        await collection.insertOne(document);
        return NextResponse.json({
            success: true,
            message: "Thank you! Our travel expert will contact you within 24 hours.",
        }, { status: 201 });
    }
    catch (error) {
        console.error("Enquiry submission error:", error);
        const message = error instanceof Error && error.message.includes("MONGODB_URI")
            ? "Database is not configured. Please set MONGODB_URI."
            : "Unable to submit enquiry. Please try again later.";
        return NextResponse.json({ success: false, message }, { status: 500 });
    }
}
export async function GET() {
    try {
        const db = await getDb();
        const enquiries = await db
            .collection("enquiries")
            .find({})
            .sort({ createdAt: -1 })
            .limit(50)
            .toArray();
        return NextResponse.json({ success: true, data: enquiries });
    }
    catch (error) {
        console.error("Enquiry fetch error:", error);
        return NextResponse.json({ success: false, message: "Unable to fetch enquiries." }, { status: 500 });
    }
}
