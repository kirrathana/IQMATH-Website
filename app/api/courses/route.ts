import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/mongodb";
import Course from "../../../models/Course";

export async function GET() {
  try {
    await connectDB();
    
    const courses = await Course.find({ active: true }).sort({ title: 1 });
    
    return NextResponse.json(
      { 
        message: "Courses retrieved successfully", 
        courses: courses.map((course: any) => ({
          id: course._id,
          title: course.title,
          category: course.category,
          description: course.description,
          topics: course.topics
        }))
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Courses fetch error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    
    const body = await req.json();
    const { title, category, description, topics } = body;
    
    if (!title) {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }
    
    const newCourse = await Course.create({
      title,
      category,
      description,
      topics: topics || []
    });
    
    return NextResponse.json(
      { 
        message: "Course created successfully", 
        course: {
          id: newCourse._id,
          title: newCourse.title,
          category: newCourse.category,
          description: newCourse.description,
          topics: newCourse.topics
        }
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Course creation error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to create course" },
      { status: 500 }
    );
  }
}
