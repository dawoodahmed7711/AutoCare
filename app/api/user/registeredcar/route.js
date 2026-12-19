import { connectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import Car from "@/models/carschema.js";
export async function GET() {
  try {
    await connectDB();

    // Get token from cookies
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    // Verify JWT
    const decodedToken = jwt.verify(
      token,
      process.env.TOKEN_SECRET
    );

    // Find current user's cars
    const cars = await Car.find({
      userId: decodedToken.id
    });

    return NextResponse.json(
      {
        message: "Cars fetched successfully",
        cars
      },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}