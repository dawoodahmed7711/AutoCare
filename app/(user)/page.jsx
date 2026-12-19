"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";

const services = [
  {
    name: "General Maintenance",
    description:
      "Synthetic oil, brake fluid, filters, and 24-point safety inspections.",
    detail: "90 min · OEM Spec",
    price: "From $149",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900&auto=format&fit=crop&q=85",
    alt: "Silver luxury sedan in a professional service workshop",
  },
  {
    name: "Mechanical Repairs",
    description:
      "Precision engine diagnostics, suspension tuning, brakes, and drivetrain.",
    detail: "24-mo warranty",
    price: "From $220",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900&auto=format&fit=crop&q=85",
    alt: "Mechanic carrying out a vehicle repair",
  },
  {
    name: "Car Detailing",
    description:
      "Multi-stage paint correction, ceramic coating, and cabin restoration.",
    detail: "5-yr ceramic",
    price: "From $290",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=900&auto=format&fit=crop&q=85",
    alt: "Car receiving a professional detailing treatment",
  },
  {
    name: "PPF & Wrapping",
    description:
      "Self-healing gloss, satin stealth, and bespoke color-change films.",
    detail: "10-yr film warranty",
    price: "From $1,450",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=85",
    alt: "Emerald sports car with a sleek protective finish",
  },
];

const steps = [
  {
    number: "01",
    title: "Add Your Vehicle",
    description:
      "Register your make, model, or VIN to unlock factory maintenance schedules.",
  },
  {
    number: "02",
    title: "Select a Service",
    description:
      "Choose mechanical maintenance, detailing, or custom PPF protection with clear pricing.",
  },
  {
    number: "03",
    title: "Book an Appointment",
    description:
      "Pick your preferred bay time or request enclosed valet pickup from your driveway.",
  },
  {
    number: "04",
    title: "Get Your Vehicle Serviced",
    description:
      "Track progress live and receive verified inspection photos directly in My Garage.",
  },
];

const finishes = ["Gloss Emerald", "Satin Charcoal", "Matte Stealth", "Crystal Clear"];

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded bg-[#b8f34a] px-5 py-3 text-lg font-semibold text-[#171a12] transition hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a]";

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

export default function Home() {
  const [activeFinish, setActiveFinish] = useState(finishes[0]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("/api/reviews");
        const data = await response.json();
        if (response.ok) setReviews(data.reviews);
      } catch (error) {
        console.error("Failed to load approved reviews.", error);
      }
    }

    loadReviews();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-[#f7f7f5] text-[#191a17]">
      <section className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden bg-[#151713] md:min-h-[720px]">
        <Image
          src="https://i.pinimg.com/1200x/05/20/8c/05208c725283bab9357b76c39f72125d.jpg"
          alt="Emerald luxury grand tourer parked on a stone terrace"
          fill
          unoptimized
          preload
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
        <div className="mx-auto flex w-full max-w-[1240px] justify-center px-5 py-32 sm:px-8 md:py-36">
          <motion.div
            className="max-w-2xl text-center"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            <p className="mb-5 text-lg font-semibold uppercase tracking-[0.24em] text-[#c5f875]">
              Precision care for every mile
            </p>
            <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold uppercase leading-[0.98] tracking-[0.02em] text-white sm:text-6xl md:text-7xl">
             Your Car Deserves Better Care.
            </h1>
            <p className="mx-auto mt-6 max-w-md text-lg leading-7 text-white/80">
              Scheduled servicing, mechanical diagnostics, bespoke detailing,
              and AI-guided PPF protection under one roof.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/Login" className={buttonPrimary}>
                Book Service <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded border border-white/50 px-5 py-3 text-lg font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 right-8 hidden text-right text-sm uppercase tracking-[0.22em] text-white/65 sm:block">
          <span className="block text-white">01 / 04</span>
          Precision in every detail
        </div>
      </section>

      <motion.section
        className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="mb-5 text-lg font-semibold uppercase tracking-[0.2em] text-[#64872f]">
              Built around your vehicle
            </p>
            <h2 className="max-w-2xl text-balance text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Every vehicle deserves meticulous care.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-pretty leading-7 text-[#666860]">
              At AutoCare, we unite master technicians, verified digital service
              records, and precision protection for every mile ahead.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 border-y border-[#dedfd9] py-6 sm:gap-10">
            <div>
              <p className="text-5xl font-medium tracking-[-0.06em] sm:text-5xl">
                15,000<span className="text-[#8cbf39]">+</span>
              </p>
              <p className="mt-2 text-base font-semibold uppercase tracking-[0.16em] text-[#777970]">
                Vehicles serviced
              </p>
            </div>
            <div>
              <p className="text-5xl font-medium tracking-[-0.06em] sm:text-5xl">
                12<span className="text-[#8cbf39]">+</span>
              </p>
              <p className="mt-2 text-base font-semibold uppercase tracking-[0.16em] text-[#777970]">
                Years of expertise
              </p>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div className="relative h-64 overflow-hidden bg-[#e8e9e4] sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&auto=format&fit=crop&q=85"
              alt="Silver sports sedan in the AutoCare workshop"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div className="max-w-md md:pl-5">
            <p className="text-pretty leading-7 text-[#666860]">
              Experience factory-grade diagnostics, bespoke ceramic detailing,
              and transparent maintenance logs built around your schedule.
            </p>
            <Link
              href="#how-it-works"
              className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-[#37491f] transition hover:text-[#64872f]"
            >
              How it works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="how-it-works"
        className="bg-[#eeefeb] px-5 py-20 sm:px-8 md:py-24"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative h-72 overflow-hidden bg-[#dfe1dc] sm:h-96 lg:h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Professional vehicle service in a bright workshop"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#64872f]">
              A better way to maintain
            </p>
            <h2 className="mb-8 max-w-lg text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
              Your vehicle care, simplified.
            </h2>
            <motion.div
              className="divide-y divide-[#d5d7d0] border-y border-[#d5d7d0]"
              variants={stagger}
            >
              {steps.map((step) => (
                <motion.div
                  key={step.number}
                  className="flex items-start justify-between gap-5 py-5 sm:py-6"
                  variants={revealItem}
                >
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="mt-2 max-w-md text-lg leading-7 text-[#707269]">
                      {step.description}
                    </p>
                  </div>
                  <span className="pt-0.5 text-lg font-medium tabular-nums text-[#829d57]">
                    {step.number}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="ppf-visualizer"
        className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-2 lg:items-center"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div>
          <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            AI-powered finish studio
          </p>
          <h2 className="max-w-lg text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
            AI PPF visualizer studio
          </h2>
          <p className="mt-5 max-w-md text-pretty leading-7 text-[#666860]">
            Preview self-healing paint protection films and custom color wraps
            on your vehicle before stepping into the bay.
          </p>
          <div className="mt-7 flex flex-wrap gap-2" aria-label="Choose a finish">
            {finishes.map((finish) => (
              <motion.button
                key={finish}
                type="button"
                aria-pressed={activeFinish === finish}
                onClick={() => setActiveFinish(finish)}
                whileTap={{ scale: 0.96 }}
                className={`rounded px-3 py-2 text-base font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#64872f] ${
                  activeFinish === finish
                    ? "bg-[#20231d] text-white"
                    : "bg-[#e9eae5] text-[#55574f] hover:bg-[#dfe1da]"
                }`}
              >
                {finish}
              </motion.button>
            ))}
          </div>
          <p className="mt-5 text-lg text-[#666860]">
            Selected finish:{" "}
            <span className="font-semibold text-[#252720]">{activeFinish}</span>
          </p>
          <Link href="/visualizer" className={`${buttonPrimary} mt-6`}>
            Try AI Visualizer <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="relative min-h-[300px] overflow-hidden bg-[#e9eae5] sm:min-h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&auto=format&fit=crop&q=85"
            alt="Sports coupe in a studio for paint protection film visualization"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 text-base font-medium uppercase tracking-[0.18em] text-white">
            Preview finish <span className="text-[#c5f875]">/</span>{" "}
            {activeFinish}
          </p>
          <span className="absolute right-5 top-5 rounded-full border border-white/60 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Studio preview
          </span>
        </div>
      </motion.section>

      <motion.section
        id="services"
        className="bg-[#eeefeb] px-5 py-20 sm:px-8 md:py-24"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#64872f]">
                Care for every part
              </p>
              <h2 className="text-3xl font-medium uppercase tracking-[-0.04em] sm:text-4xl">
                Tailored automotive services.
              </h2>
            </div>
            <Link
              href="/services"
              className="text-lg font-semibold text-[#37491f] transition hover:text-[#64872f]"
            >
              View all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            variants={stagger}
          >
            {services.map((service, index) => (
              <motion.article
                key={service.name}
                className="group min-w-0 bg-[#f8f8f6]"
                variants={revealItem}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <div className="relative h-52 overflow-hidden bg-[#dfe1dc]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 bg-white/90 px-2.5 py-1 text-sm font-semibold uppercase tracking-[0.12em]">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{service.name}</h3>
                  <p className="mt-2 min-h-12 text-lg leading-7 text-[#707269]">
                    {service.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e1e2dc] pt-4 text-sm font-medium uppercase tracking-[0.08em] text-[#777970]">
                    <span>{service.detail}</span>
                    <span className="whitespace-nowrap text-[#282a24]">
                      {service.price}
                    </span>
                  </div>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-[#37491f] transition hover:text-[#64872f]"
                  >
                    Explore service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <section id="reviews" className="bg-white px-5 py-20 sm:px-8 md:py-24">
        <div className="mx-auto max-w-[1240px]">
          <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            Customer experiences
          </p>
          <h2 className="text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
            Reviews from our customers
          </h2>
          {reviews.length === 0 ? (
            <p className="mt-5 text-[#666860]">Customer reviews will appear here once they are approved.</p>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <article key={review._id} className="rounded-2xl border border-[#e1e2dc] bg-[#f8f8f6] p-6">
                  <p className="text-lg tracking-wider text-[#64872f]" aria-label={`${review.rating} out of 5 stars`}>
                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                  </p>
                  <p className="mt-4 whitespace-pre-wrap leading-7 text-[#55574f]">{review.comment}</p>
                  <div className="mt-6 border-t border-[#e1e2dc] pt-4">
                    <p className="font-semibold text-[#191a17]">{review.name}</p>
                    <p className="mt-1 text-sm text-[#777970]">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <motion.section
        id="my-garage"
        className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <div>
          <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#64872f]">
            Your personal digital garage
          </p>
          <h2 className="max-w-lg text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl">
            Keep every detail in one place.
          </h2>
          <p className="mt-5 max-w-md text-pretty leading-7 text-[#666860]">
            Keep every vehicle, service interval, and verified inspection
            report organized in one place.
          </p>
          <Link href="/garage" className={`${buttonPrimary} mt-6`}>
            Open My Garage <span aria-hidden="true">↗</span>
          </Link>
          <div className="mt-9 border-t border-[#dedfd9]">
            <h3 className="py-4 text-lg font-medium">Complete lifecycle records</h3>
            <p className="border-t border-[#dedfd9] py-4 text-lg leading-7 text-[#666860]">
              View mileage-stamped service logs, upcoming fluid reminders, and
              transferable PPF warranty certificates for every car you own.
            </p>
            <ul className="space-y-3 pb-2 text-lg text-[#55574f]">
              <li><span className="mr-2 text-[#64872f]">✓</span>Multi-vehicle VIN &amp; spec tracking</li>
              <li><span className="mr-2 text-[#64872f]">✓</span>Timestamped technician inspection photos</li>
              <li><span className="mr-2 text-[#64872f]">✓</span>One-tap rebooking from past services</li>
            </ul>
          </div>
        </div>
        <div className="relative h-72 overflow-hidden bg-[#e8e9e4] sm:h-[440px]">
          <Image
            src="https://i.pinimg.com/736x/19/de/3e/19de3eca97f84418df2bf2378f4176ca.jpg"
            alt="Sports coupe parked inside a clean architectural garage"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
      </motion.section>

      <motion.section
        id="book-service"
        className="bg-[#191c16] px-5 py-20 text-white sm:px-8 md:py-28"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-base font-semibold uppercase tracking-[0.2em] text-[#c5f875]">
              Online booking
            </p>
            <h2 className="max-w-2xl text-3xl font-medium uppercase leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Ready for precision care?
            </h2>
            <p className="mt-5 max-w-lg text-pretty leading-7 text-white/65">
              Reserve your service bay online in under two minutes, or test
              custom finishes on your vehicle with our AI PPF Visualizer.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className={buttonPrimary}>
              Book Service <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/visualizer"
              className="inline-flex items-center justify-center rounded border border-white/40 px-5 py-3 text-lg font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore PPF Visualizer
            </Link>
          </div>
        </div>
      </motion.section>
      </main>
    </MotionConfig>
  );
}
