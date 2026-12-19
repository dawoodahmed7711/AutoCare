"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { readBookingDraft, updateBookingDraft } from "@/helpers/bookingDraft";

const oils = [
  {
    brand: "ZIC",
    name: "ZIC X7",
    image: "/images/oils/ZIC.jpg",
    price: 42,
    viscosity: "5W-30",
    oilType: "Fully synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline and diesel engines requiring 5W-30",
  },
  {
    brand: "TotalEnergies",
    name: "Quartz 9000",
    image: "/images/oils/Quartz.jpg",
    price: 48,
    viscosity: "5W-40",
    oilType: "Fully synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline and diesel engines requiring 5W-40",
  },
  {
    brand: "Petronas",
    name: "Syntium 3000",
    image: "/images/oils/Petronas.jpg",
    price: 46,
    viscosity: "5W-40",
    oilType: "Synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline and diesel passenger-car engines requiring 5W-40",
  },
  {
    brand: "Mobil 1",
    name: "Mobil 1 Full Synthetic",
    image: "/images/oils/Mobil1.jpg",
    price: 58,
    viscosity: "5W-30",
    oilType: "Fully synthetic",
    quantity: "4.73 L",
    engineCompatibility: "Gasoline engines requiring 5W-30 full synthetic oil",
  },
  {
    brand: "Liqui Moly",
    name: "Top Tec",
    image: "/images/oils/Liqui-Moly.jpg",
    price: 62,
    viscosity: "5W-30",
    oilType: "Fully synthetic",
    quantity: "5 L",
    engineCompatibility: "Gasoline and diesel engines; check manufacturer specifications",
  },
  {
    brand: "Shell",
    name: "Helix Ultra",
    image: "/images/oils/Helix-Ultra.jpg",
    price: 52,
    viscosity: "5W-40",
    oilType: "Fully synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline and diesel engines requiring 5W-40",
  },
  {
    brand: "Castrol",
    name: "EDGE",
    image: "/images/oils/Castrol-Edge.jpg",
    price: 55,
    viscosity: "5W-30",
    oilType: "Fully synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline and diesel engines requiring 5W-30",
  },
  {
    brand: "Caltex",
    name: "Havoline",
    image: "/images/oils/Caltex.jpg",
    price: 44,
    viscosity: "5W-30",
    oilType: "Synthetic",
    quantity: "4 L",
    engineCompatibility: "Gasoline engines requiring 5W-30 synthetic oil",
  },
];

export default function EngineOilPage() {
  const router = useRouter();
  const [selectedOil, setSelectedOil] = useState(oils[0]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function saveOilAndContinue(skipOil = false) {
    const engineOil = skipOil ? null : selectedOil;
    setIsSaving(true);
    setSaveError("");

    try {
      const draft = readBookingDraft();
      const response = await fetch("/api/user/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "saveEngineOil",
          bookingId: draft.bookingId ?? null,
          engineOil,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save your engine oil selection.");
      }

      updateBookingDraft({ engineOil, bookingId: data.bookingId });
      router.push("/Dashboard/additionalservices");
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Could not save your engine oil selection.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-full rounded-2xl bg-[#f7f7f5] px-4 py-6 text-[#191a17] sm:px-7 sm:py-8">
      <section aria-labelledby="oil-heading" className="mx-auto max-w-6xl">
        <div className="border-b border-[#dedfd9] pb-7 sm:pb-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            AutoCare · Engine care
          </p>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 id="oil-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Choose Your Engine Oil
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#707269]">
                Compare oil specifications and choose the right option for your engine.
              </p>
            </div>
            <p className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
              <span className="text-[#64872f]">02</span> / 03 &nbsp; Choose an oil
            </p>
          </div>
        </div>

        <div>
          <div className="grid grid-cols-1 gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {oils.map((oil) => {
              const isSelected = selectedOil?.brand === oil.brand;

              return (
                <article
                  key={oil.brand}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isSelected
                      ? "border-[#64872f] ring-2 ring-[#64872f]/20"
                      : "border-[#dedfd9] hover:border-[#a8b394]"
                  }`}
                >
                  <a
                    href={oil.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full-size ${oil.brand} oil image in a new tab`}
                    className="group relative block aspect-[4/3] overflow-hidden bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#64872f]"
                  >
                    <Image
                      src={oil.image}
                      alt={`${oil.brand} ${oil.name} engine oil`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#37491f] shadow-sm">
                      Open image
                    </span>
                  </a>

                  <button
                    type="button"
                    disabled={isSaving}
                    aria-pressed={isSelected}
                    onClick={() => {
                      const nextOil = selectedOil?.brand === oil.brand ? null : oil;
                      setSelectedOil(nextOil);
                      updateBookingDraft({ engineOil: nextOil });
                    }}
                    className="block w-full border-t border-[#dedfd9] p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#64872f]"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span>
                        <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#777970]">
                          {oil.brand}
                        </span>
                        <span className="mt-1 block text-lg font-semibold text-[#191a17]">
                          {oil.name}
                        </span>
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f0f3eb] text-[#37491f]">
                        {isSelected ? <FaCheck aria-hidden="true" size={12} /> : null}
                      </span>
                    </span>

                    <span className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
                      <span>
                        <span className="block text-xs text-[#777970]">Viscosity</span>
                        <span className="mt-1 block font-medium">{oil.viscosity}</span>
                      </span>
                      <span>
                        <span className="block text-xs text-[#777970]">Oil type</span>
                        <span className="mt-1 block font-medium">{oil.oilType}</span>
                      </span>
                      <span>
                        <span className="block text-xs text-[#777970]">Quantity</span>
                        <span className="mt-1 block font-medium">{oil.quantity}</span>
                      </span>
                      <span>
                        <span className="block text-xs text-[#777970]">Price</span>
                        <span className="mt-1 block font-semibold tabular-nums text-[#37491f]">
                          ${oil.price}
                        </span>
                      </span>
                      <span className="col-span-2 border-t border-[#dedfd9] pt-3">
                        <span className="block text-xs text-[#777970]">Engine compatibility</span>
                        <span className="mt-1 block leading-5 text-[#45473f]">
                          {oil.engineCompatibility}
                        </span>
                      </span>
                    </span>
                    <span className="mt-4 block text-sm font-semibold text-[#64872f]">
                      {isSelected ? "Selected" : "Select this oil"}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#dedfd9] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div aria-live="polite" className="text-sm">
              <p className="text-[#707269]">
                {selectedOil ? (
                  <>
                    Selected:{" "}
                    <span className="font-semibold text-[#191a17]">{selectedOil.name}</span>
                  </>
                ) : (
                  "No oil selected. Choose an oil or skip this section."
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => saveOilAndContinue(true)}
                className="inline-flex items-center justify-center rounded px-4 py-3 text-sm font-semibold text-[#4c5143] transition-colors hover:bg-[#e9ebe5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Skip oil section"}
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => saveOilAndContinue()}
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
        </div>
      </section>
    </main>
  );
}
