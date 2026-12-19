import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";
import { redirect } from "next/navigation";

export async function GET(request) {
  try {
    const token = new URL(request.url).searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { message: "Verification token is required." },
        { status: 400 },
      );
    }

    await connectDB();
    const user = await User.findOne({
      VerifyToken: token,
      VerifyTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired verification link." },
        { status: 400 },
      );
    }

    user.isVerified = true;
    user.VerifyToken = undefined;
    user.VerifyTokenExpiry = undefined;
    await user.save();
 return NextResponse.redirect(
  new URL("/Login", request.url)
);
   
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Email verification failed." },
      { status: 500 },
    );
  }
}
