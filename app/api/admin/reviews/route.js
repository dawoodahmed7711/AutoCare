import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAdminFromToken } from "@/helpers/getAdminFromToken";
import Review from "@/models/reviewschema";
import mongoose from "mongoose";

export async function GET() {
  try {
    await getAdminFromToken();
    await connectDB();

    const reviews = await Review.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    const forbidden = error instanceof Error && error.message === "Forbidden";
    return NextResponse.json(
      { success: false, message: unauthorized ? "Unauthorized." : forbidden ? "Admin access required." : error.message },
      { status: unauthorized ? 401 : forbidden ? 403 : 500 },
    );
  }
}

export async function PATCH(request) {
  try {
    await getAdminFromToken();
    await connectDB();

    const { reviewId, status } = await request.json();
    if (
      typeof reviewId !== "string" ||
      !mongoose.isValidObjectId(reviewId) ||
      !["Approved", "Rejected"].includes(status)
    ) {
      return NextResponse.json(
        { success: false, message: "A review and a valid decision are required." },
        { status: 400 },
      );
    }

    const review = await Review.findOneAndUpdate(
      { _id: reviewId, status: "Pending" },
      { status },
      { new: true, runValidators: true },
    );

    if (!review) {
      return NextResponse.json(
        { success: false, message: "Pending review not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, review });
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    const forbidden = error instanceof Error && error.message === "Forbidden";
    return NextResponse.json(
      { success: false, message: unauthorized ? "Unauthorized." : forbidden ? "Admin access required." : error.message },
      { status: unauthorized ? 401 : forbidden ? 403 : 500 },
    );
  }
}
