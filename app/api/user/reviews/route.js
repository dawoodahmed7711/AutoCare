import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import Review from "@/models/reviewschema";
import User from "@/models/userschema";

export async function GET() {
  try {
    const userId = await getDataFromToken();
    await connectDB();

    const reviews = await Review.find({ userId }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    return NextResponse.json(
      { success: false, message: unauthorized ? "Unauthorized." : error.message },
      { status: unauthorized ? 401 : 500 },
    );
  }
}

export async function POST(request) {
  try {
    const userId = await getDataFromToken();
    await connectDB();

    const user = await User.findById(userId);
    if (!user || user.isAdmin) {
      return NextResponse.json(
        { success: false, message: "Only customer accounts can submit reviews." },
        { status: 403 },
      );
    }

    const body = await request.json();
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";
    const rating = Number(body.rating);

    if (!comment || comment.length > 1000) {
      return NextResponse.json(
        { success: false, message: "Review must be between 1 and 1000 characters." },
        { status: 400 },
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, message: "Rating must be between 1 and 5 stars." },
        { status: 400 },
      );
    }

    const review = await Review.create({
      userId: user._id,
      name: user.username,
      rating,
      comment,
    });

    return NextResponse.json(
      { success: true, message: "Review submitted for approval.", review },
      { status: 201 },
    );
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    return NextResponse.json(
      { success: false, message: unauthorized ? "Unauthorized." : error.message },
      { status: unauthorized ? 401 : 500 },
    );
  }
}
