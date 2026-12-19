"use client";

import { useState } from "react";

const inputStyle =
  "w-full mt-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-black outline-none focus:border-green-500";

export default function RegisterCarPage() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    variant: "",
    fuelType: "",
    transmission: "",
    currentMileage: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/user/cardata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          year: Number(formData.year),
          currentMileage: Number(formData.currentMileage),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Car registered successfully!");
        setFormData({
          brand: "",
          model: "",
          year: "",
          variant: "",
          fuelType: "",
          transmission: "",
          currentMileage: "",
        });
      } else {
        setMessage(data.message || "Failed to register car");
      }
    } catch (error) {
      console.log(error);
      setMessage("Something went wrong");
    }

    setLoading(false);
  }
 const handlelogout = async()=>{
  try {
    
  } catch (error) {
    
  }
 }
  return (
    <div className="min-h-fit w-full bg-white rounded-2xl px-6 pb-6 pt-16 md:p-10">
      <h2 className="text-2xl font-bold text-gray-900">Register Your Car</h2>
      <p className="mt-1 text-gray-500">Enter your car details below.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-5 text-gray-700 sm:grid-cols-2">
        <label>
          Brand
          <input type="text" name="brand" placeholder="Toyota" value={formData.brand} onChange={handleChange} className={inputStyle} required />
        </label>

        <label>
          Model
          <input type="text" name="model" placeholder="Corolla" value={formData.model} onChange={handleChange} className={inputStyle} required />
        </label>

        <label>
          Year
          <input type="number" name="year" placeholder="2022" value={formData.year} onChange={handleChange} className={inputStyle} required />
        </label>

        <label>
          Variant
          <input type="text" name="variant" placeholder="Altis Grande" value={formData.variant} onChange={handleChange} className={inputStyle} required />
        </label>

        <label>
          Fuel Type
          <select name="fuelType" value={formData.fuelType} onChange={handleChange} className={inputStyle} required>
            <option value="">Select Fuel Type</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
            <option value="CNG">CNG</option>
          </select>
        </label>

        <label>
          Transmission
          <select name="transmission" value={formData.transmission} onChange={handleChange} className={inputStyle} required>
            <option value="">Select Transmission</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>
        </label>

        <label>
          Current Mileage (km)
          <input type="number" name="currentMileage" placeholder="35000" value={formData.currentMileage} onChange={handleChange} className={inputStyle} required />
        </label>

        {message && <p className="font-medium text-green-700 sm:col-span-2">{message}</p>}

        <button type="submit" disabled={loading} className="rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60 sm:col-span-2">
          {loading ? "Saving..." : "Register Car"}
        </button>
      </form>
    </div>
  );
}