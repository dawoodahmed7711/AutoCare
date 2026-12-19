
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (typeof email !== "string" || typeof password !== "string") {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    if (!process.env.TOKEN_SECRET) {
      throw new Error("TOKEN_SECRET is not configured.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 1. Check manually created admin credentials
    if (
      normalizedEmail === process.env.ADMIN_GMAIL?.trim().toLowerCase() &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(
        {
          id: "admin",
          email: normalizedEmail,
          isAdmin: true,
        },
        process.env.TOKEN_SECRET,
        { expiresIn: "1d" }
      );

      const response = NextResponse.json({
        success: true,
        message: "Admin login successful.",
        isAdmin: true,
      });

      response.cookies.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });

      return response;
    }

    // 2. Normal user login
    await connectDB();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json(
        { message: "Invalid credentials." },
        { status: 401 }
      );
    }

    if (!user.isVerified) {
      return NextResponse.json(
        { message: "Please verify your email before signing in." },
        { status: 403 }
      );
    }

    // 3. Generate user JWT
    const token = jwt.sign(
      {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin === true,
      },
      process.env.TOKEN_SECRET,
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({
      success: true,
      message: "Logged in successfully.",
      isAdmin: user.isAdmin === true,
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;

  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Login failed.",
      },
      { status: 500 }
    );
  }
}
