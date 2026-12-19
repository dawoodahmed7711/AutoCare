"use client";

import { useEffect, useState } from "react";

export default function RegisteredCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    async function getCars() {
      try {
        const response = await fetch("/api/user/registeredcar");
        const data = await response.json();

        if (response.ok) {
          setCars(Array.isArray(data) ? data : data.cars || []);
        } else {
          setError(data.message || "Failed to load cars");
        }
      } catch (error) {
        console.log(error);
        setError("Something went wrong");
      }

      setLoading(false);
    }

    getCars();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    setDeletingId(id);
    setError("");

    try {
      const response = await fetch(`/api/cars/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setCars((prevCars) => prevCars.filter((car) => car._id !== id));
      } else {
        setError("Failed to delete car");
      }
    } catch (error) {
      console.log(error);
      setError("Something went wrong");
    }

    setDeletingId("");
  }

  return (
    <div className="min-h-full w-full rounded-2xl bg-white px-6 pb-6 pt-16 md:p-10">
      <h2 className="text-2xl font-bold text-gray-900">Registered Cars</h2>
      <p className="mt-1 text-gray-500">Manage your registered cars.</p>

      {loading && <p className="mt-6 text-gray-500">Loading...</p>}

      {error && <p className="mt-6 font-medium text-red-600">{error}</p>}

      {!loading && !error && cars.length === 0 && (
        <p className="mt-6 text-gray-500">No cars registered yet.</p>
      )}

      {cars.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 shadow-md">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-green-400 text-gray-900">
              <tr>
                <th className="px-5 py-4">#</th>
                <th className="px-5 py-4">Brand</th>
                <th className="px-5 py-4">Model</th>
                <th className="px-5 py-4">Year</th>
                <th className="px-5 py-4">Variant</th>
                <th className="px-5 py-4">Fuel Type</th>
                <th className="px-5 py-4">Transmission</th>
                <th className="px-5 py-4">Mileage (km)</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="text-gray-700">
              {cars.map((car, index) => (
                <tr key={car._id} className="border-t border-gray-100 hover:bg-green-50">
                  <td className="px-5 py-4">{index + 1}</td>
                  <td className="px-5 py-4 font-semibold text-gray-900">{car.brand}</td>
                  <td className="px-5 py-4">{car.model}</td>
                  <td className="px-5 py-4">{car.year}</td>
                  <td className="px-5 py-4">{car.variant}</td>
                  <td className="px-5 py-4">{car.fuelType}</td>
                  <td className="px-5 py-4">{car.transmission}</td>
                  <td className="px-5 py-4">{car.currentMileage}</td>
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => handleDelete(car._id)}
                      disabled={deletingId === car._id}
                      className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-500 hover:text-white disabled:opacity-60"
                    >
                      {deletingId === car._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}