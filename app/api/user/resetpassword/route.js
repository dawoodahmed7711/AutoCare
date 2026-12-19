import crypto from "crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";

export async function POST(request) {
  try {
    const { token, newPassword } = await request.json();

    if (
      typeof token !== "string" ||
      !token ||
      typeof newPassword !== "string" ||
      newPassword.length < 8
    ) {
      return NextResponse.json(
        { message: "A reset token and password of at least 8 characters are required." },
        { status: 400 },
      );
    }

    await connectDB();
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      forgotpasswordToken: hashedToken,
      forgotpasswordTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired reset link." },
        { status: 400 },
      );
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.forgotpasswordToken = undefined;
    user.forgotpasswordTokenExpiry = undefined;
    await user.save();

    return NextResponse.json({ message: "Password reset successfully." });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Password reset failed." },
      { status: 500 },
    );
  }
}
