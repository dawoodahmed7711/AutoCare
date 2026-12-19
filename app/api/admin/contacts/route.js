import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getAdminFromToken } from "@/helpers/getAdminFromToken";
import Contact from "@/models/contactschema";

export async function GET() {
  try {
    await getAdminFromToken();
    await connectDB();

    const contacts = await Contact.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, contacts });
  } catch (error) {
    const unauthorized = error instanceof Error && error.message === "Unauthorized";
    const forbidden = error instanceof Error && error.message === "Forbidden";
    return NextResponse.json(
      {
        success: false,
        message: unauthorized
          ? "Unauthorized."
          : forbidden
            ? "Admin access required."
            : error.message,
      },
      { status: unauthorized ? 401 : forbidden ? 403 : 500 },
    );
  }
}
