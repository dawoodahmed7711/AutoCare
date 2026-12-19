import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";
import sendemail from "@/helpers/nodemailer";

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json({ message: "Email is required." }, { status: 400 });
    }

    await connectDB();
    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    if (user.isVerified) {
      return NextResponse.json(
        { message: "Email is already verified. Please sign in." },
        { status: 400 },
      );
    }

    await sendemail({
      email: user.email,
      emailtype: "VERIFY",
      userId: user._id,
    });

    return NextResponse.json({ message: "Verification email sent successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Could not resend verification email." },
      { status: 500 },
    );
  }
}
