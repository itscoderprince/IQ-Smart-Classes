import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Enquiry from "@/lib/models/Enquiry";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, course, message, source } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and Phone are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const newEnquiry = await Enquiry.create({
      name,
      phone,
      email,
      course,
      message,
      source: source || "contact-page",
      status: "new"
    });

    return NextResponse.json({ 
      success: true, 
      message: "Enquiry submitted successfully!",
      id: newEnquiry._id 
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
