
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa";
import {
  clearBookingDraft,
  readBookingDraft,
  updateBookingDraft,
} from "@/helpers/bookingDraft";

const services = [
  { id: "maintenance", name: "General Maintenance", price: 149 },
  { id: "mechanical-repairs", name: "Mechanical Repairs", price: 220 },
  { id: "car-detailing", name: "Car Detailing", price: 290 },
  { id: "ppf-wrapping", name: "PPF & Wrapping", price: 1450 },
  { id: "oil-filter", name: "Synthetic Oil & Filter Service", price: 149 },
  { id: "wheel-alignment", name: "4-Wheel Laser Alignment", price: 185 },
  { id: "paint-correction", name: "Two-Stage Paint Correction", price: 490 },
  { id: "full-front-ppf", name: "Full-Front Clear PPF", price: 1450 },
  { id: "full-body-ppf", name: "Full-Body Satin Stealth PPF", price: 4800 },
];

export default function AdditionalServicesPage() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [cars, setCars] = useState([]);
  const [selectedCarId, setSelectedCarId] = useState("");
  const [isLoadingCars, setIsLoadingCars] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [carsError, setCarsError] = useState("");
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await fetch("/api/user/registeredcar");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load your registered cars.");
        }

        const registeredCars = Array.isArray(data.cars) ? data.cars : [];
        setCars(registeredCars);

        const initialCarId = registeredCars[0]?._id ?? "";
        setSelectedCarId(initialCarId);

        if (initialCarId) {
          updateBookingDraft({ carId: initialCarId });
        }
      } catch (error) {
        setCarsError(
          error instanceof Error
            ? error.message
            : "Could not load your registered cars."
        );
      } finally {
        setIsLoadingCars(false);
      }
    }

    loadCars();
  }, []);

  function addService(service) {
    if (selectedServices.some((item) => item.id === service.id)) return;

    const nextServices = [...selectedServices, service];
    setSelectedServices(nextServices);

    updateBookingDraft({
      additionalServiceIds: nextServices.map((item) => item.id),
    });

    setFeedback(null);
  }

  function removeService(serviceId) {
    const nextServices = selectedServices.filter(
      (service) => service.id !== serviceId
    );

    setSelectedServices(nextServices);

    updateBookingDraft({
      additionalServiceIds: nextServices.map((item) => item.id),
    });

    setFeedback(null);
  }

  async function handleConfirmBooking(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const bookingDraft = readBookingDraft();

      const response = await fetch("/api/user/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "confirm",
          bookingId: bookingDraft.bookingId ?? null,
          carId: selectedCarId,
          ppf: bookingDraft.ppf ?? null,
          engineOil: bookingDraft.engineOil ?? null,
          additionalServiceIds: selectedServices.map(
            (service) => service.id
          ),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not confirm your booking.");
      }

      setIsConfirmed(true);
      clearBookingDraft();

      setFeedback({
        type: "success",
        text: data.booking?.id
          ? `Booking confirmed. Reference: ${data.booking.id}`
          : data.message || "Booking confirmed successfully.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Could not confirm your booking.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const additionalServicesTotal = selectedServices.reduce(
    (sum, service) => sum + service.price,
    0
  );

  return (
    <main className="min-h-full rounded-2xl bg-[#f7f7f5] px-4 py-6 text-[#191a17] sm:px-7 sm:py-8">
      <section aria-labelledby="services-heading" className="mx-auto max-w-6xl">

        <div className="border-b border-[#dedfd9] pb-7 sm:pb-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            AutoCare · Booking extras
          </p>

          <h1 id="services-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Choose Services
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[#707269]">
            Add the services you need, then choose your car to confirm your booking.
          </p>
        </div>

        <form onSubmit={handleConfirmBooking}>

          {/* Available Services */}
          <section aria-label="Available services">
            <div
              aria-label="Add a service"
              className="grid gap-3 border-b border-[#dedfd9] py-6 sm:grid-cols-2 lg:grid-cols-3"
              role="group"
            >
              {services.map((service) => {
                const isSelected = selectedServices.some(
                  (item) => item.id === service.id
                );

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => addService(service)}
                    disabled={isSelected || isSubmitting || isConfirmed}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#dedfd9] bg-white px-4 py-3 text-left text-sm font-semibold text-[#191a17] transition-colors hover:border-[#9aaa7b] hover:bg-[#fbfcf9] disabled:cursor-default disabled:border-[#c5d0b6] disabled:bg-[#f1f4ec] disabled:text-[#52643b]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FaPlus size={12} className="shrink-0 text-[#64872f]" />
                      <span>
                        {service.name}
                        {isSelected && (
                          <span className="ml-2 text-xs font-medium text-[#64872f]">
                            Added
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="shrink-0 tabular-nums">
                      ${service.price.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Added Services */}
          <section aria-labelledby="added-services-heading" className="border-b border-[#dedfd9] py-6">

            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="added-services-heading" className="text-xl font-semibold">
                  Added Services
                </h2>

                <p className="mt-1 text-sm text-[#707269]">
                  Remove any item to update your booking.
                </p>
              </div>

              {selectedServices.length > 0 && (
                <p className="text-sm font-semibold tabular-nums text-[#37491f]">
                  Extras subtotal: ${additionalServicesTotal.toLocaleString()}
                </p>
              )}
            </div>

            <ul className="mt-4 space-y-3" aria-live="polite">
              {selectedServices.length === 0 ? (
                <li className="rounded-xl border border-dashed border-[#c9cbc2] bg-white/70 px-4 py-5 text-sm text-[#777970]">
                  No additional services added.
                </li>
              ) : (
                selectedServices.map((service) => (
                  <li
                    key={service.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#dedfd9] bg-white px-4 py-4"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <FaCheck size={12} className="shrink-0 text-[#64872f]" />

                      <span className="truncate text-sm font-medium text-[#30322c]">
                        {service.name}
                      </span>

                      <span className="shrink-0 text-sm tabular-nums text-[#707269]">
                        ${service.price.toLocaleString()}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => removeService(service.id)}
                      disabled={isSubmitting || isConfirmed}
                      aria-label={`Remove ${service.name}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-[#777970] hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <FaTimes size={11} />
                      Remove
                    </button>
                  </li>
                ))
              )}
            </ul>
          </section>

          {/* Booking Details */}
          <section aria-labelledby="booking-details-heading" className="py-6">

            <h2 id="booking-details-heading" className="text-xl font-semibold">
              Booking Details
            </h2>

            <div className="mt-4 max-w-md">

              <label className="text-sm font-medium text-[#45473f]">
                Registered car

                <select
                  required
                  value={selectedCarId}
                  onChange={(event) => {
                    setSelectedCarId(event.target.value);
                    updateBookingDraft({ carId: event.target.value });
                  }}
                  disabled={isLoadingCars || cars.length === 0 || isConfirmed}
                  className="mt-2 w-full rounded-lg border border-[#dedfd9] bg-white px-3 py-3 text-[#191a17] outline-none focus:border-[#64872f] disabled:cursor-not-allowed disabled:bg-[#f1f1ee]"
                >
                  <option value="">
                    {isLoadingCars ? "Loading cars..." : "Select your car"}
                  </option>

                  {cars.map((car) => (
                    <option key={car._id} value={car._id}>
                      {car.brand} {car.model} {car.year} · {car.variant}
                    </option>
                  ))}
                </select>
              </label>

            </div>

            {carsError && (
              <p className="mt-4 text-sm text-red-700">{carsError}</p>
            )}

            {!isLoadingCars && cars.length === 0 && !carsError && (
              <p className="mt-4 text-sm text-[#707269]">
                Register a car before confirming your booking.{" "}
                <Link
                  href="/Dashboard/"
                  className="font-semibold text-[#37491f] underline underline-offset-2"
                >
                  Register a car
                </Link>
              </p>
            )}

          </section>

          {/* Confirm Booking */}
          <div className="flex flex-col gap-4 border-t border-[#dedfd9] pt-5 sm:flex-row sm:items-center sm:justify-between">

            <div aria-live="polite" className="text-sm">
              {feedback && (
                <p className={feedback.type === "error" ? "text-red-700" : "text-green-800"}>
                  {feedback.text}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoadingCars || cars.length === 0 || isSubmitting || isConfirmed}
              className="inline-flex items-center justify-center gap-2 self-start rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
            >
              {isSubmitting
                ? "Confirming..."
                : isConfirmed
                ? "Booking Confirmed"
                : "Confirm Booking"}
            </button>

          </div>

        </form>
      </section>
    </main>
  );
}
