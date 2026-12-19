import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/userschema";
import { getDataFromToken } from "@/helpers/getDataFromToken";

export async function POST() {
  try {
    const userId = await getDataFromToken();
    await connectDB();
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "User found.", user });
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    return NextResponse.json(
      { message: unauthorized ? "Unauthorized." : error.message },
      { status: unauthorized ? 401 : 500 },
    );
  }
}
