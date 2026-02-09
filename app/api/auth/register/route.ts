import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/mongodb";
import bcrypt from "bcryptjs";
import { sendWelcomeEmail } from "@/app/lib/email";

// User schema (inline for now, you can create a separate User model later)
interface User {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  createdAt: Date;
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { fullName, email, phone, password } = body;

    // Validate required fields
    if (!fullName || !email || !phone || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long" },
        { status: 400 }
      );
    }

    // Hash the password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // For now, we'll use a simple in-memory storage or create a basic user collection
    // In a real app, you'd use a proper User model with Mongoose
    const db = (await connectDB()).connection.db;
    const usersCollection = db.collection("users");

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Create new user
    const newUser: User = {
      fullName,
      email,
      phone,
      password: hashedPassword,
      createdAt: new Date()
    };

    const result = await usersCollection.insertOne(newUser);

    // Send welcome email
    try {
      await sendWelcomeEmail(email, fullName);
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError);
      // Continue with registration even if email fails
    }

    // Return success without password
    const { password: _, ...userWithoutPassword } = newUser;
    
    return NextResponse.json(
      { 
        message: "User registered successfully", 
        user: {
          id: result.insertedId,
          fullName: userWithoutPassword.fullName,
          email: userWithoutPassword.email,
          phone: userWithoutPassword.phone
        }
      },
      { status: 201 }
    );

  } catch (err: any) {
    console.error("Registration error:", err);
    return NextResponse.json(
      { error: err.message || "Registration failed" },
      { status: 500 }
    );
  }
}
