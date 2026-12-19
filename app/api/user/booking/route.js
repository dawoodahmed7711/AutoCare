import { NextResponse } from "next/server";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import { connectDB } from "@/lib/db";

import Booking from "@/models/bookingschema";
import Car from "@/models/carschema";
import User from "@/models/userschema";

// Backend par prices rakho taake frontend price change na kar sake
const ppfPrices = {
  Mehran: 1450,
  Alto: 1550,
  Fortuner: 2450,
  Vigo: 2150,
};

const oilPrices = {
  "ZIC|ZIC X7": 42,
  "TotalEnergies|Quartz 9000": 48,
  "Petronas|Syntium 3000": 46,
  "Mobil 1|Mobil 1 Full Synthetic": 58,
  "Liqui Moly|Top Tec": 62,
  "Shell|Helix Ultra": 52,
  "Castrol|EDGE": 55,
  "Caltex|Havoline": 44,
};

const services = {
  maintenance: { name: "General Maintenance", price: 149 },
  "mechanical-repairs": { name: "Mechanical Repairs", price: 220 },
  "car-detailing": { name: "Car Detailing", price: 290 },
  "ppf-wrapping": { name: "PPF & Wrapping", price: 1450 },
  "oil-filter": { name: "Synthetic Oil & Filter Service", price: 149 },
  "wheel-alignment": { name: "4-Wheel Laser Alignment", price: 185 },
  "paint-correction": { name: "Two-Stage Paint Correction", price: 490 },
  "full-front-ppf": { name: "Full-Front Clear PPF", price: 1450 },
  "full-body-ppf": { name: "Full-Body Satin Stealth PPF", price: 4800 },
};

export async function POST(request) {
  try {
    await connectDB();

    // Current logged-in user
    const userId = await getDataFromToken();

    if (!userId) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // STEP 1: PPF OR ENGINE OIL SAVE
    if (body.action === "savePpf" || body.action === "saveEngineOil") {

      let booking;

      if (body.bookingId) {
        booking = await Booking.findOne({
          _id: body.bookingId,
          userId: userId,
          status: "Draft",
        });

        if (!booking) {
          return NextResponse.json(
            { message: "Booking not found" },
            { status: 404 }
          );
        }
      } else {
        booking = new Booking({
          userId: userId,
          customer: {
            name: user.username,
            email: user.email,
          },
          ppf: {
            isSelected: false,
            carModel: "",
            color: "",
            finish: "",
            price: 0,
          },
          engineOil: null,
          additionalServices: [],
          status: "Draft",
        });
      }

      // PPF save
      if (body.action === "savePpf") {
        const ppf = body.ppf;

        if (ppf?.isSelected) {
          if (!ppfPrices[ppf.carModel]) {
            return NextResponse.json(
              { message: "Invalid car model" },
              { status: 400 }
            );
          }

          const allowedFinishes = [
            "Gloss Black",
            "Gloss Red",
            "Gloss White",
            "Matte Black",
            "Matte Green",
            "Nardo Grey",
          ];

          if (!allowedFinishes.includes(ppf.finish)) {
            return NextResponse.json(
              { message: "Invalid PPF finish" },
              { status: 400 }
            );
          }

          ppf.price = ppfPrices[ppf.carModel];
        }

        booking.ppf = ppf;
      }

      // Engine Oil save
      if (body.action === "saveEngineOil") {
        const oil = body.engineOil;

        if (oil) {
          const key = `${oil.brand}|${oil.name}`;

          if (!oilPrices[key]) {
            return NextResponse.json(
              { message: "Invalid engine oil" },
              { status: 400 }
            );
          }

          oil.price = oilPrices[key];
        }

        booking.engineOil = oil;
      }

      // Calculate total
      const ppfPrice = booking.ppf?.price || 0;
      const oilPrice = booking.engineOil?.price || 0;

      booking.pricing = {
        ppfPrice,
        oilPrice,
        additionalServicesPrice: 0,
        totalAmount: ppfPrice + oilPrice,
      };

      await booking.save();

      return NextResponse.json({
        message: "Selection saved",
        bookingId: booking._id,
      });
    }

    // STEP 2: FINAL BOOKING CONFIRM
    if (body.action === "confirm") {

      const car = await Car.findOne({
        _id: body.carId,
        userId: userId,
      });

      if (!car) {
        return NextResponse.json(
          { message: "Car not found" },
          { status: 404 }
        );
      }

      let booking;

      if (body.bookingId) {
        booking = await Booking.findOne({
          _id: body.bookingId,
          userId: userId,
          status: "Draft",
        });
      } else {
        booking = new Booking({ userId });
      }

      if (!booking) {
        return NextResponse.json(
          { message: "Booking draft not found" },
          { status: 404 }
        );
      }

      // PPF data
      const ppf = body.ppf || {
        isSelected: false,
        carModel: "",
        color: "",
        finish: "",
        price: 0,
      };

      if (ppf.isSelected) {
        if (!ppfPrices[ppf.carModel]) {
          return NextResponse.json(
            { message: "Invalid PPF selection" },
            { status: 400 }
          );
        }

        ppf.price = ppfPrices[ppf.carModel];
      } else {
        ppf.price = 0;
      }

      // Engine oil data
      const engineOil = body.engineOil || null;

      if (engineOil) {
        const key = `${engineOil.brand}|${engineOil.name}`;

        if (!oilPrices[key]) {
          return NextResponse.json(
            { message: "Invalid engine oil" },
            { status: 400 }
          );
        }

        engineOil.price = oilPrices[key];
      }

      // Additional services
      const additionalServices = body.additionalServiceIds.map((id) => {
        return {
          serviceId: id,
          ...services[id],
        };
      });

      if (additionalServices.some((service) => !service.name)) {
        return NextResponse.json(
          { message: "Invalid additional service" },
          { status: 400 }
        );
      }

      // Calculate prices
      const ppfPrice = ppf.price || 0;
      const oilPrice = engineOil?.price || 0;

      const additionalServicesPrice = additionalServices.reduce(
        (total, service) => total + service.price,
        0
      );

      // Save all booking data
      booking.customer = {
        name: user.username,
        email: user.email,
      };

      booking.car = {
        carId: car._id,
        brand: car.brand,
        model: car.model,
        variant: car.variant,
        year: car.year,
      };

      booking.ppf = ppf;
      booking.engineOil = engineOil;
      booking.additionalServices = additionalServices;
      booking.pricing = {
        ppfPrice,
        oilPrice,
        additionalServicesPrice,
        totalAmount:
          ppfPrice + oilPrice + additionalServicesPrice,
      };

      booking.status = "Pending";

      await booking.save();

      return NextResponse.json({
        message: "Booking confirmed successfully",
        booking,
      });
    }

    return NextResponse.json(
      { message: "Invalid action" },
      { status: 400 }
    );

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}