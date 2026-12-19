import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";
import sendemail from "@/helpers/nodemailer";

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();

    if (
      typeof username !== "string" ||
      !username.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      return NextResponse.json(
        { message: "Enter a username, valid email, and password of at least 8 characters." },
        { status: 400 },
      );
    }

    await connectDB();

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: username.trim() }],
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "An account with that email or username already exists." },
        { status: 409 },
      );
    }

    const user = await User.create({
      username: username.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
    });

    await sendemail({
      email: user.email,
      emailtype: "VERIFY",
      userId: user._id,
    });

    return NextResponse.json(
      { message: "Account created. Please check your email to verify it." },
      { status: 201 },
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { message: "An account with that email or username already exists." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Signup failed." },
      { status: 500 },
    );
  }
}
