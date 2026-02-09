import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    
    // Mock appointments data
    const appointments = [
      {
        id: 1,
        name: "Jane Smith",
        email: "jane@example.com",
        phone: "+1 234-567-8900",
        date: "2024-02-10",
        time: "3:00 PM",
        status: "pending",
        course: "Data Analytics"
      }
    ];

    return NextResponse.json({ appointments });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    await connectDB();
    const { id, status } = await req.json();

    // Update appointment status in database
    
    return NextResponse.json({ 
      message: "Appointment updated successfully",
      id,
      status 
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update appointment" },
      { status: 500 }
    );
  }
}
