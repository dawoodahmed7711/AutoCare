
"use client";

import { useEffect, useState } from "react";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showPopup, setShowPopup] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [assignedDate, setAssignedDate] = useState("");
  const [assignedTime, setAssignedTime] = useState("");

  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await fetch("/api/admin/AdminBookings");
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

  // Open popup for selected booking
  const handleApplyDate = (booking) => {
    setSelectedBooking(booking);
    setShowPopup(true);
  };

  // Close popup
  const handleClosePopup = () => {
    setShowPopup(false);
    setSelectedBooking(null);
    setAssignedDate("");
    setAssignedTime("");
  };

  // Save date and time (API will be connected later)
  

  if (loading) {
    return <p className="p-6">Loading bookings...</p>;
  }
  const save = async () => {
  if (!assignedDate || !assignedTime) {
    alert("Please select date and time");
    return;
  }

  try {
    const response = await fetch("/api/admin/adddate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bookingId: selectedBooking._id,
        assignedDate,
        assignedTime,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to assign date and time");
      return;
    }

    // Update table data
    setBookings((prev) =>
      prev.map((booking) =>
        booking._id === selectedBooking._id
          ? {
              ...booking,
              assignedDate,
              assignedTime,
              status: "Approved",
            }
          : booking
      )
    );

    // Close popup
    handleClosePopup();

    alert("Date and time assigned successfully");

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Manage Bookings
      </h1>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">

        <table className="w-full text-sm text-left">

          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-4">Booking ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Car</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking._id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4 text-gray-600">
                  #{booking._id.slice(-6)}
                </td>

                <td className="p-4 font-semibold text-gray-900">
                  {booking.customer?.name}
                </td>

                <td className="p-4 text-gray-600">
                  {booking.customer?.email}
                </td>

                <td className="p-4 text-gray-800">
                  {booking.car?.brand} {booking.car?.model}
                </td>

                <td className="p-4 text-gray-600">
                  {booking.assignedDate
                    ? new Date(booking.assignedDate).toLocaleDateString()
                    : "Not Assigned"}
                </td>

                <td className="p-4 text-gray-600">
                  {booking.assignedTime || "Not Assigned"}
                </td>

                <td className="p-4 font-semibold text-gray-900">
                  Rs. {booking.pricing?.totalAmount}
                </td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      booking.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td className="p-4">
                  {booking.status === "Pending" ? (
                    <button
                      onClick={() => handleApplyDate(booking)}
                      className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                    >
                      Apply Date
                    </button>
                  ) : (
                    <span className="text-gray-400">
                      Completed
                    </span>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

        {bookings.length === 0 && (
          <p className="p-6 text-center text-gray-500">
            No bookings found.
          </p>
        )}

      </div>

      {/* Apply Date Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <h2 className="mb-2 text-xl font-bold text-gray-900">
              Assign Date & Time
            </h2>

            <p className="mb-6 text-sm text-gray-500">
              Booking ID: #{selectedBooking?._id.slice(-6)}
            </p>

            <div className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Add Date
                </label>

                <input
                  type="date"
                  value={assignedDate}
                  onChange={(e) => setAssignedDate(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Add Time
                </label>

                <input
                  type="time"
                  value={assignedTime}
                  onChange={(e) => setAssignedTime(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-green-600"
                />
              </div>

            </div>

            <div className="mt-6 flex gap-3">

              <button
                onClick={handleClosePopup}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={save}
                className="w-full rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
