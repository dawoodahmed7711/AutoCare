
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/bookingschema";
import { getDataFromToken } from "@/helpers/getDataFromToken";

export async function POST(request) {
  try {
    await connectDB();

    // Check logged-in admin
    const adminId = await getDataFromToken();

    if (!adminId) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    // Get admin information from token
    // IMPORTANT: Verify isAdmin from JWT here.
    
    const body = await request.json();

    const { bookingId, assignedDate, assignedTime } = body;

    // Validate fields
    if (!bookingId || !assignedDate || !assignedTime) {
      return NextResponse.json(
        { message: "Booking ID, date and time are required" },
        { status: 400 }
      );
    }

    // Find specific pending booking
    const booking = await Booking.findOne({
      _id: bookingId,
      status: "Pending",
    });

    if (!booking) {
      return NextResponse.json(
        { message: "Pending booking not found" },
        { status: 404 }
      );
    }

    // Validate date
    const date = new Date(assignedDate);

    if (Number.isNaN(date.getTime())) {
      return NextResponse.json(
        { message: "Invalid date" },
        { status: 400 }
      );
    }

    // Save assigned date and time
    booking.createdAt = date;
    booking.preferredTime = assignedTime;

    // Update status
    booking.status = "Approved";

    await booking.save();

    return NextResponse.json({
      success: true,
      message: "Date and time assigned successfully",
      booking,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
