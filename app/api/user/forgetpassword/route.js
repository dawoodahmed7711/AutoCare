import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";
import forgetpassword from "@/helpers/forgetmailer";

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

    const token = crypto.randomBytes(32).toString("hex");
    user.forgotpasswordToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");
    user.forgotpasswordTokenExpiry = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();
    await forgetpassword(user.email, token);

    return NextResponse.json({ message: "Password reset email sent successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Could not send reset email." },
      { status: 500 },
    );
  }
}
