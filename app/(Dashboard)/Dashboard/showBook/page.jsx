
"use client";

import { useEffect, useState } from "react";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await fetch("/api/user/ShowBookings");
        const data = await response.json();

        if (data.success) {
          setBookings(data.bookings);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  if (loading) {
    return <p className="p-6">Loading bookings...</p>;
  }

  if (bookings.length === 0) {
    return <p className="p-6">You have no bookings yet.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="mb-6 text-2xl font-bold text-gray-900">
        My Bookings
      </h1>

      <div className="space-y-6">

        {bookings.map((booking) => (

          <div
            key={booking._id}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >

            {/* Booking Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {booking.car.brand} {booking.car.model}
                </h2>

                <p className="text-sm text-gray-500">
                  Booking ID: {booking._id}
                </p>
              </div>

              <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
                {booking.status}
              </span>

            </div>

            {/* Car Details */}
            <div className="mt-5">
              <h3 className="mb-2 font-semibold text-gray-800">
                Car Details
              </h3>

              <p  className="text-gray-800">Brand: {booking.car.brand}</p>
              <p className="text-gray-800">Model: {booking.car.model}</p>
              <p className="text-gray-800">Variant: {booking.car.variant}</p>
              <p className="text-gray-800">Year: {booking.car.year}</p>
            </div>

            {/* PPF Details */}
            <div className="mt-5 border-t pt-4">
              <h3 className="mb-2 font-semibold text-gray-800">
                PPF Details
              </h3>

              {booking.ppf.isSelected ? (
                <>
                  <p className="text-gray-800">Car Model: {booking.ppf.carModel}</p>
                  <p className="text-gray-800">Color: {booking.ppf.color}</p>
                  <p className="text-gray-800">Finish: {booking.ppf.finish}</p>
                  <p className="text-gray-800">Price: Rs. {booking.ppf.price}</p>
                </>
              ) : (
                <p>No PPF selected</p>
              )}
            </div>

            {/* Engine Oil Details */}
            <div className="mt-5 border-t pt-4">
              <h3 className="mb-2 font-semibold text-gray-800">
                Engine Oil
              </h3>

              {booking.engineOil ? (
                <>
                  <div className="flex items-center gap-4">
                    <img
                      src={booking.engineOil.image}
                      alt={booking.engineOil.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />

                    <div>
                      <p className=" text-gray-700 font-semibold">
                        {booking.engineOil.brand}
                      </p>
                      <p className="text-gray-800">{booking.engineOil.name}</p>
                      <p className="text-gray-800">{booking.engineOil.viscosity}</p>
                      <p className="text-gray-800">{booking.engineOil.oilType}</p>
                      <p className="text-gray-800">{booking.engineOil.quantity}</p>
                    </div>
                  </div>

                  <p className=" text-gray-800 mt-2">
                    Price: Rs. {booking.engineOil.price}
                  </p>
                </>
              ) : (
                <p>No engine oil selected</p>
              )}
            </div>

            {/* Additional Services */}
            <div className="mt-5 border-t pt-4">
              <h3 className="mb-2 font-semibold text-gray-800">
                Additional Services
              </h3>

              {booking.additionalServices.length > 0 ? (
                booking.additionalServices.map((service) => (
                  <div
                    key={service._id}
                    className="flex justify-between gap-3 py-2"
                  >
                    <p className="text-gray-800">{service.name}</p>
                    <p className=" text-gray-800 font-medium">
                      Rs. {service.price}
                    </p>
                  </div>
                ))
              ) : (
                <p>No additional services selected</p>
              )}
            </div>

            {/* Booking Date & Time */}
            <div className="mt-5 border-t pt-4">
              <h3 className="mb-2 font-semibold text-gray-800">
                Appointment Details
              </h3>

             <p className="text-gray-800">
  Date:{" "}
  {new Date(booking.createdAt).toLocaleDateString("en-GB").replace(/\//g, "-")}
</p>
              <p className="text-gray-800">
  Time:{" "}
  {booking.preferredTime
    ? new Date(`2000-01-01T${booking.preferredTime}`).toLocaleTimeString(
        "en-US",
        {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }
      )
    : "Not Assigned"}
</p>
            </div>

            {/* Total Price */}
            <div className="mt-5 flex justify-between border-t pt-4">
              <h3 className=" text-gray-800 text-lg font-bold">
                Total Amount
              </h3>

              <p className="text-xl font-bold text-emerald-600">
                Rs. {booking.pricing.totalAmount}
              </p>
            </div>

          </div>

        ))}

      </div>
    </div>
  );
}
