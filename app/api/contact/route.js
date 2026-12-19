import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact from "@/models/contactschema";

const serviceTopics = {
  maintenance: "General Maintenance",
  mechanical: "Mechanical Repairs & Diagnostics",
  detailing: "Car Detailing & Ceramic Coating",
  ppf: "PPF, Wrapping & AI Visualizer",
  garage: "My Garage & Service Records",
};

export async function POST(request) {
  try {
    const body = await request.json();
    const fullName = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const vehicle = typeof body.vehicle === "string" ? body.vehicle.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const serviceTopic = serviceTopics[body.topic];

    if (!fullName || fullName.length > 120) {
      return NextResponse.json(
        { success: false, message: "Please enter a name of 1 to 120 characters." },
        { status: 400 },
      );
    }

    if (
      !email ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (phone.length > 40 || vehicle.length > 120) {
      return NextResponse.json(
        { success: false, message: "Phone or vehicle details are too long." },
        { status: 400 },
      );
    }

    if (!serviceTopic) {
      return NextResponse.json(
        { success: false, message: "Please choose a valid service topic." },
        { status: 400 },
      );
    }

    if (!message || message.length > 2000) {
      return NextResponse.json(
        { success: false, message: "Message must be between 1 and 2000 characters." },
        { status: 400 },
      );
    }

    await connectDB();
    const contact = await Contact.create({
      fullName,
      email,
      phone,
      vehicle,
      serviceTopic,
      message,
    });

    return NextResponse.json(
      { success: true, message: "Your inquiry was sent successfully.", contactId: contact._id },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to send inquiry." },
      { status: 500 },
    );
  }
}
