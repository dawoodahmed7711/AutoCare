"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const revealItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const categories = [
  { id: "all", label: "All Services" },
  { id: "maintenance", label: "General Maintenance" },
  { id: "mechanical", label: "Mechanical Repairs" },
  { id: "detailing", label: "Car Detailing" },
  { id: "ppf", label: "PPF & Wrapping" },
];

const services = [
  {
    id: "maintenance",
    number: "01",
    specialty: "Preventive Care",
    title: "General Maintenance",
    price: "From $149",
    description:
      "Factory-interval servicing designed to preserve warranty coverage, engine longevity, and resale value.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900&auto=format&fit=crop&q=85",
    imageAlt: "Silver luxury sedan in a professional service workshop",
    features: [
      "Full synthetic OEM-spec oil & filter replacement",
      "24-point brake, tire, battery & fluid inspection",
      "Digital service log synced to My Garage",
    ],
    note: "Est. 90 min · Same-day bay",
    action: "Book Maintenance",
    href: "/book?service=maintenance",
  },
  {
    id: "mechanical",
    number: "02",
    specialty: "Diagnostics & Repair",
    title: "Mechanical Repairs",
    price: "From $220",
    description:
      "Dealer-level fault diagnostics, precision chassis alignment, braking systems, and powertrain repair.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900&auto=format&fit=crop&q=85",
    imageAlt: "Mechanic carrying out a vehicle repair",
    features: [
      "Factory telemetry & electrical fault tracing",
      "Suspension geometry, rotors, pads & calipers",
      "24-month / 24,000-mile parts & labor warranty",
    ],
    note: "24-mo warranty · OEM parts",
    action: "Book Repair",
    href: "/book?service=mechanical",
  },
  {
    id: "detailing",
    number: "03",
    specialty: "Surface Restoration",
    title: "Car Detailing",
    price: "From $290",
    description:
      "Multi-stage machine paint correction, hydrophobic ceramic coatings, and bespoke interior conditioning.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=900&auto=format&fit=crop&q=85",
    imageAlt: "Car receiving a professional detailing treatment",
    features: [
      "Two-stage swirl & micro-marring correction",
      "5-year 9H ceramic paint & wheel coating",
      "Deep steam & matte leather nourishment",
    ],
    note: "5-yr ceramic · Dust-free bay",
    action: "Book Detailing",
    href: "/book?service=detailing",
  },
  {
    id: "ppf",
    number: "04",
    specialty: "Film & Color Studio",
    title: "PPF & Wrapping",
    price: "From $1,450",
    description:
      "Self-healing paint protection film, seamless color wraps, and precision-fitted finishes for every curve.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=85",
    imageAlt: "Emerald sports car with a sleek protective finish",
    features: [
      "8-mil self-healing optical urethane film",
      "Preview finishes first in AI PPF Visualizer",
      "10-year non-yellowing & peel warranty",
    ],
    note: "10-yr warranty · Wrapped edges",
    action: "Preview in AI Studio",
    href: "/visualizer",
  },
];

const popularTreatments = [
  {
    name: "Synthetic Oil & Filter Service",
    detail: "90 min · 24-pt check",
    price: "$149",
  },
  {
    name: "4-Wheel Laser Alignment",
    detail: "2 hrs · Spec printout",
    price: "$185",
  },
  {
    name: "Two-Stage Paint Correction",
    detail: "1 day · Gloss meter",
    price: "$490",
  },
  {
    name: "Full-Front Clear PPF",
    detail: "2 days · 10-yr warranty",
    price: "$1,450",
  },
  {
    name: "Full-Body Satin Stealth PPF",
    detail: "4 days · Seamless wrap",
    price: "$4,800",
    href: "/visualizer",
    action: "Preview",
  },
];

function ServiceCard({ service }) {
  return (
    <motion.article
      variants={revealItem}
      className="flex h-full flex-col justify-between gap-6 rounded-xl bg-[#f8f8f6] p-6 transition-shadow hover:shadow-lg hover:shadow-black/5 lg:p-8"
    >
      <div className="flex flex-col gap-4">
        <div className="relative h-56 overflow-hidden rounded-lg bg-[#e8e9e4]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-[#64872f]">
              {service.number} · {service.specialty}
            </p>
            <h2 className="text-xl font-semibold text-[#191a17]">
              {service.title}
            </h2>
          </div>
          <span className="whitespace-nowrap pt-1 text-sm font-semibold tabular-nums text-[#64872f]">
            {service.price}
          </span>
        </div>

        <p className="text-sm leading-6 text-[#707269]">
          {service.description}
        </p>

        <ul className="flex flex-col gap-2 pt-1">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm leading-5 text-[#55574f]"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 font-semibold text-[#64872f]"
              >
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dedfd9] pt-4">
        <span className="text-xs text-[#777970]">{service.note}</span>
        <Link
          href={service.href}
          className="text-sm font-semibold text-[#37491f] transition-colors hover:text-[#64872f] hover:underline"
        >
          {service.action} <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </motion.article>
  );
}

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const visibleServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.id === activeCategory);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#f7f7f5] text-[#191a17]">
      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto max-w-[1240px] border-b border-[#dedfd9] px-5 pb-10 pt-32 sm:px-8 lg:pb-12"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64872f]">
              Service Catalog
            </span>
            <h1 className="text-balance text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Precision Services
              <br />
              For Every Vehicle
            </h1>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-pretty text-sm leading-6 text-[#666860]">
              Factory-scheduled maintenance, diagnostic repairs, ceramic
              detailing, and self-healing PPF installed by certified
              specialists.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded bg-[#b8f34a] px-5 py-2.5 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a]"
              >
                Book Service
              </Link>
              <Link
                href="/visualizer"
                className="inline-flex items-center justify-center rounded bg-[#20231d] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20231d]"
              >
                AI PPF Visualizer
              </Link>
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter services by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] ${
                  isActive
                    ? "bg-[#20231d] text-white"
                    : "bg-[#e9eae5] text-[#55574f] hover:bg-[#dfe1da]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </motion.section>

      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {visibleServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8 lg:py-12"
      >
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64872f]">
              Transparent Rates
            </span>
            <h2 className="text-balance text-2xl font-semibold uppercase leading-tight sm:text-3xl">
              Popular
              <br />
              Treatments
            </h2>
            <p className="max-w-xs text-pretty text-sm leading-5 text-[#666860]">
              Upfront baseline pricing before your vehicle enters the bay.
              Final quotes adjust automatically for exotic or oversized chassis.
            </p>
          </div>

          <ul className="flex flex-col gap-2 lg:col-span-8">
            {popularTreatments.map((treatment) => (
              <li
                key={treatment.name}
                className="grid grid-cols-12 items-center gap-x-3 gap-y-2 rounded-lg bg-[#f8f8f6] px-4 py-4 sm:px-6"
              >
                <span className="col-span-12 text-sm font-semibold text-[#191a17] sm:col-span-5">
                  {treatment.name}
                </span>
                <span className="col-span-6 text-xs text-[#777970] sm:col-span-3">
                  {treatment.detail}
                </span>
                <span className="col-span-3 text-sm font-semibold tabular-nums text-[#64872f] sm:text-right">
                  {treatment.price}
                </span>
                <Link
                  href={treatment.href || "/book"}
                  className="col-span-3 text-right text-sm font-semibold text-[#37491f] transition-colors hover:text-[#64872f]"
                >
                  {treatment.action || "Book"}{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.section>

      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto max-w-[1240px] px-5 pb-16 pt-8 sm:px-8"
      >
        <div className="grid items-center gap-8 rounded-xl bg-[#191c16] px-6 py-10 text-white sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-14">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c5f875]">
              Custom Consultation
            </span>
            <h2 className="text-balance text-2xl font-semibold uppercase leading-tight sm:text-3xl">
              Not Sure Which Service You Need?
            </h2>
            <p className="max-w-lg text-pretty text-sm leading-6 text-white/65">
              Schedule a 20-minute diagnostic inspection or add your vehicle to
              My Garage to view factory-recommended intervals.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded bg-[#c5f875] px-6 py-3 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5f875]"
            >
              Book Inspection
            </Link>
            <Link
              href="/garage"
              className="inline-flex items-center justify-center rounded border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Open My Garage
            </Link>
          </div>
        </div>
      </motion.section>
      </main>
    </MotionConfig>
  );
}