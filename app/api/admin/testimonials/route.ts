import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Mock testimonials data
    const testimonials = [
      {
        id: 1,
        name: "John Doe",
        position: "Data Analyst at Tech Corp",
        content: "Excellent training program that helped me transition into data analytics!",
        rating: 5,
        approved: true
      }
    ];

    return NextResponse.json({ testimonials });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const testimonial = await req.json();

    // Save testimonial to database
    
    return NextResponse.json({ 
      message: "Testimonial created successfully",
      testimonial 
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
