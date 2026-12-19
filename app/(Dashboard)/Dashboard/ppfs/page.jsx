"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { readBookingDraft, updateBookingDraft } from "@/helpers/bookingDraft";

const finishes = [
  { name: "Gloss Black", file: "Gloss-Black.jpeg", swatch: "#171717" },
  { name: "Gloss Red", file: "Gloss-Red.jpeg", swatch: "#b52d2d" },
  { name: "Gloss White", file: "Gloss-White.jpeg", swatch: "#f1f0eb" },
  { name: "Matte Black", file: "Matte-Black.jpeg", swatch: "#454642" },
  { name: "Matte Green", file: "Matte-Green.jpeg", swatch: "#55634b" },
  { name: "Nardo Grey", file: "Nardo-Grey.jpeg", swatch: "#929795" },
];

const cars = [
  { name: "Mehran", price: "$1,450", nardoFile: "Nardo-Grey.jpeg" },
  { name: "Alto", price: "$1,550", nardoFile: "Nardo-Grey.jpeg" },
  { name: "Fortuner", price: "$2,450", nardoFile: "Nardo-Gray.jpeg" },
  { name: "Vigo", price: "$2,150", nardoFile: "Nardo-Grey.jpeg" },
];

export default function PpfPage() {
  const router = useRouter();
  const [selectedCar, setSelectedCar] = useState("Mehran");
  const [selectedFinish, setSelectedFinish] = useState("Gloss Black");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const car = cars.find((item) => item.name === selectedCar) ?? cars[0];

  function getPpfSelection(carName, finishName) {
    const selectedCarDetails = cars.find((item) => item.name === carName) ?? cars[0];

    return {
      isSelected: Boolean(finishName),
      color: finishName || "",
      finish: finishName || "",
      price: finishName ? Number(selectedCarDetails.price.replace(/\D/g, "")) : 0,
      carModel: carName,
    };
  }

  function savePpfSelection(carName, finishName) {
    updateBookingDraft({ ppf: getPpfSelection(carName, finishName) });
  }

  async function savePpfAndContinue(skipPpf = false) {
    const finish = skipPpf ? null : selectedFinish;
    const ppf = getPpfSelection(selectedCar, finish);
    setIsSaving(true);
    setSaveError("");

    try {
      const draft = readBookingDraft();
      const response = await fetch("/api/user/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "savePpf",
          bookingId: draft.bookingId ?? null,
          ppf,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save your PPF selection.");
      }

      updateBookingDraft({ ppf, bookingId: data.bookingId });
      router.push("/Dashboard/engineoil");
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Could not save your PPF selection.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-full rounded-2xl bg-[#f7f7f5] px-4 py-6 text-[#191a17] sm:px-7 sm:py-8">
      <section aria-labelledby="ppf-heading" className="mx-auto max-w-6xl">
        <div className="border-b border-[#dedfd9] pb-7 sm:pb-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            AutoCare · PPF studio
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 id="ppf-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Choose Your PPF
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#707269]">
                Pick your car, then explore paint protection finishes made for its shape.
              </p>
            </div>
            <p className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
              <span className="text-[#64872f]">01</span> / 03 &nbsp; Choose a finish
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-[#dedfd9] py-5 sm:flex-row sm:items-center sm:justify-between">
          <div aria-label="Choose a car model" className="flex flex-wrap gap-2" role="group">
            {cars.map(({ name }) => {
              const isSelected = selectedCar === name;

              return (
                <button
                  key={name}
                  type="button"
                  disabled={isSaving}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedCar(name);
                    savePpfSelection(name, selectedFinish);
                  }}
                  className={`rounded px-4 py-2.5 text-sm bg-green-700 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] disabled:cursor-not-allowed disabled:opacity-60 ${
                    isSelected
                      ? "bg-green-700 text-white"
                      : "bg-white text-black hover:bg-[#dfe1da]"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-[#707269]">
            Showing finishes for <span className="font-semibold text-[#191a17]">{selectedCar}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 pt-6 sm:grid-cols-2 lg:grid-cols-3">
          {finishes.map((finish) => {
            const isSelected = selectedFinish === finish.name;
            const imageFile =
              finish.name === "Nardo Grey" ? car.nardoFile : finish.file;
            const imagePath = `/images/cars/${selectedCar}/${imageFile}`;

            return (
              <button
                key={`${selectedCar}-${finish.name}`}
                type="button"
                disabled={isSaving}
                aria-pressed={isSelected}
                onClick={() => {
                  const nextFinish = selectedFinish === finish.name ? null : finish.name;
                  setSelectedFinish(nextFinish);
                  savePpfSelection(selectedCar, nextFinish);
                }}
                className="group min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed"
              >
                <span
                  className={`relative block aspect-[4/3] overflow-hidden bg-white ${
                    isSelected ? "ring-2 ring-inset ring-[#64872f]" : ""
                  }`}
                >
                  <Image
                    src={imagePath}
                    alt={`${selectedCar} with ${finish.name} PPF`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#37491f] shadow-sm">
                    {isSelected ? <FaCheck aria-hidden="true" size={13} /> : null}
                  </span>
                </span>
                <span className="mt-3 flex items-start justify-between gap-3 border-b border-[#dedfd9] pb-3">
                  <span>
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
                      PPF color
                    </span>
                    <span className="mt-1 flex items-center gap-2 text-base font-semibold text-[#191a17]">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 rounded-full border border-black/10"
                        style={{ backgroundColor: finish.swatch }}
                      />
                      {finish.name}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
                      Starting at
                    </span>
                    <span className="mt-1 block whitespace-nowrap text-base font-semibold tabular-nums text-[#37491f]">
                      {car.price}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[#dedfd9] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#707269]">
            {selectedFinish
              ? `Selected: ${selectedFinish}. Prices are starting estimates and may vary by coverage.`
              : "No PPF selected. You can continue without PPF or choose a finish."}
          </p>
          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setSelectedFinish(null);
                savePpfAndContinue(true);
              }}
              disabled={isSaving}
              className="inline-flex items-center justify-center rounded px-4 py-3 text-sm font-semibold text-[#4c5143] transition-colors hover:bg-[#e9ebe5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Skip PPF"}
            </button>
            <button
              type="button"
              onClick={() => savePpfAndContinue()}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-3 rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Next"}
              {!isSaving && <FaArrowRight aria-hidden="true" size={13} />}
            </button>
          </div>
        </div>
        {saveError && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {saveError}
          </p>
        )}
      </section>
    </main>
  );
}
