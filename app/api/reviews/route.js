import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Review from "@/models/reviewschema";

export async function GET() {
  try {
    await connectDB();
    const reviews = await Review.find({ status: "Approved" })
      .select("name rating comment createdAt")
      .sort({ createdAt: -1 });

    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
