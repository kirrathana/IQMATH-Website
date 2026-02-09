import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/mongodb";
import Lead from "../../../models/Lead";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { fullName, email, phone, message, interestedCourse } = body;

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields: fullName, email, phone" },
        { status: 400 }
      );
    }

    // Check if lead already exists
    const existingLead = await Lead.findOne({ email });
    if (existingLead) {
      return NextResponse.json(
        { error: "Lead with this email already exists" },
        { status: 409 }
      );
    }

    const newLead = await Lead.create({
      fullName,
      email,
      phone,
      interestedCourse: interestedCourse || "Other",
      source: "Website - Contact Form",
      status: "New"
    });

    return NextResponse.json(
      { 
        message: "Contact form submitted successfully", 
        lead: {
          id: newLead._id,
          fullName: newLead.fullName,
          email: newLead.email,
          status: newLead.status
        }
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
