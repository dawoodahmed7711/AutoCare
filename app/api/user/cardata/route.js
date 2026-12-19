import { connectDB } from "@/lib/db";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import Car from "@/models/carschema.js";

export async function POST(req){
    try {
        await connectDB();
        const cookiestore = await cookies();
        const token  = cookiestore.get("token")?.value;
          if (!token) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }
    const decodetoken =  jwt.verify(
        token,
        process.env.TOKEN_SECRET
    )
    const body = await req.json();
      const {
      brand,
      model,
      year,
      variant,
      fuelType,
      transmission,
      currentMileage
    } = body;
    const newcar = await Car.create({
         userId: decodetoken.id,
      brand,
      model,
      year,
      variant,
      fuelType,
      transmission,
      currentMileage
    })
      return NextResponse.json(
      {
        message: "Car added successfully",
        car: newcar
      },
      { status: 201 }
    );
    } catch (error) {
         return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
    }
}