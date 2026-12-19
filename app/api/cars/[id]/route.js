import { connectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import Car from "@/models/carschema.js";

export async function DELETE(req, { params }) {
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

    // Get car ID from URL
    const { id } = await params;

    // Delete only current user's car
    const deletedCar = await Car.findOneAndDelete({
      _id: id,
      userId: decodedToken.id
    });

    if (!deletedCar) {
      return NextResponse.json(
        { message: "Car not found or unauthorized" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Car deleted successfully",
        car: deletedCar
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