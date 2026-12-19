import mongoose from "mongoose";

const carBookingSchema = new mongoose.Schema(
  {
    carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "car",
      required: true,
    },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    variant: { type: String, required: true },
    year: { type: Number, required: true },
  },
  { _id: false },
);

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  customer: {
    name: { type: String, required: true },
    email: { type: String, required: true },
  },
  ppf: {
    isSelected: { type: Boolean, default: false },
    carModel: { type: String, default: "" },
    color: { type: String, default: "" },
    finish: { type: String, default: "" },
    price: { type: Number, default: 0 },
  },
  car: { type: carBookingSchema, default: undefined },
  engineOil: {
    oilId: mongoose.Schema.Types.ObjectId,
    brand: String,
    name: String,
    viscosity: String,
    oilType: String,
    quantity: String,
    engineCompatibility: String,
    image: String,
    price: Number,
  },
  additionalServices: [
    {
      serviceId: String,
      name: { type: String, required: true },
      price: { type: Number, required: true },
    },
  ],
  bookingDate: Date,
  preferredTime:{type :String , default:"" },
  pricing: {
    ppfPrice: { type: Number, default: 0 },
    oilPrice: { type: Number, default: 0 },
    additionalServicesPrice: { type: Number, default: 0 },
    totalAmount: { type: Number, default: 0 },
  },
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default:null },
});

const Booking = mongoose.models.booking || mongoose.model("booking", bookingSchema);

export default Booking;
