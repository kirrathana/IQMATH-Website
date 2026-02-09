import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    
    // Mock content data - replace with actual database queries
    const content = {
      homepage: {
        heroTitle: "Master Data Analytics with IQMath",
        heroDescription: "Industry-ready training programs with 100% placement assistance",
        heroButtonText: "Start Learning Today"
      },
      about: {
        title: "About IQMath Technologies",
        description: "Leading analytics education provider since 2023...",
        mission: "To empower students with cutting-edge data skills"
      }
    };

    return NextResponse.json({ content });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    await connectDB();
    const { type, content } = await req.json();

    // Update content in database
    // This would typically update a content collection in MongoDB
    
    return NextResponse.json({ 
      message: "Content updated successfully",
      type,
      content 
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update content" },
      { status: 500 }
    );
  }
}
