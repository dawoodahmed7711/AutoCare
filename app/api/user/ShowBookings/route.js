import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import Booking from "@/models/bookingschema";
export async function GET() {
  try {
    // Database connect
    await connectDB();

    // Current logged-in user ki ID
    const userId = await getDataFromToken();

    if (!userId) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    // Current user ki bookings fetch
    const bookings = await Booking.find({ userId });

    return NextResponse.json(
      {
        success: true,
        bookings,
      },
      { status: 200 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}