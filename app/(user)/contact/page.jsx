"use client";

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

const fieldClassName =
  "w-full rounded-md border border-[#dedfd9] bg-white px-4 py-3 text-sm text-[#191a17] placeholder:text-[#777970] transition-colors focus:border-[#64872f] focus:outline-none focus:ring-1 focus:ring-[#64872f]";

export default function ContactPage() {
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setNotice("");
    setNoticeIsError(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to send your inquiry.");
      }

      form.reset();
      setNotice(data.message);
    } catch (error) {
      setNotice(error.message || "Unable to send your inquiry. Please try again.");
      setNoticeIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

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
              Concierge &amp; Support
            </span>
            <h1 className="text-balance text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Speak With Our
              <br />
              Service Advisors
            </h1>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-pretty text-sm leading-6 text-[#666860]">
              Questions about factory maintenance, custom PPF finishes, or fleet
              servicing? Reach our atelier directly or send an inquiry below.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded bg-[#b8f34a] px-5 py-2.5 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a]"
              >
                Book Service
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded bg-[#20231d] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20231d]"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-6 rounded-xl bg-[#f8f8f6] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-[#191a17]">
              Send an Inquiry
            </h2>
            <p className="text-pretty text-sm leading-5 text-[#707269]">
              A dedicated advisor responds within two business hours during
              workshop operating days.
            </p>
          </div>

          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit}
            onChange={() => setNotice("")}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-semibold text-[#191a17]"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Alex Chen"
                  className={fieldClassName}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-semibold text-[#191a17]"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="alex.chen@example.com"
                  className={fieldClassName}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-phone"
                  className="text-sm font-semibold text-[#191a17]"
                >
                  Phone number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (310) 555-0142"
                  className={fieldClassName}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-vehicle"
                  className="text-sm font-semibold text-[#191a17]"
                >
                  Vehicle model &amp; year
                </label>
                <input
                  id="contact-vehicle"
                  name="vehicle"
                  type="text"
                  placeholder="2024 Porsche 911 Carrera"
                  className={fieldClassName}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-topic"
                className="text-sm font-semibold text-[#191a17]"
              >
                Service topic
              </label>
              <select
                id="contact-topic"
                name="topic"
                className={fieldClassName}
                defaultValue="maintenance"
              >
                <option value="maintenance">General Maintenance</option>
                <option value="mechanical">
                  Mechanical Repairs &amp; Diagnostics
                </option>
                <option value="detailing">
                  Car Detailing &amp; Ceramic Coating
                </option>
                <option value="ppf">PPF, Wrapping &amp; AI Visualizer</option>
                <option value="garage">My Garage &amp; Service Records</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-sm font-semibold text-[#191a17]"
              >
                How can we help?
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Share your preferred dates, service questions, or custom finish goals..."
                className={`${fieldClassName} resize-y`}
              />
            </div>

            <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded bg-[#b8f34a] px-6 py-3 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Inquiry"}
              </button>
              {notice && (
                <p
                  role={noticeIsError ? "alert" : "status"}
                  className={`max-w-md text-sm ${noticeIsError ? "text-red-700" : "text-green-700"}`}
                >
                  {notice}
                </p>
              )}
            </div>
          </form>
        </div>
      </motion.section>

      <motion.section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className="mx-auto max-w-[1240px] px-5 pb-16 pt-4 sm:px-8"
      >
        <div className="grid items-center gap-8 rounded-xl bg-[#191c16] px-6 py-10 text-white sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-14">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c5f875]">
              Direct Scheduling
            </span>
            <h2 className="text-balance text-2xl font-semibold uppercase leading-tight sm:text-3xl">
              Prefer To Book Directly?
            </h2>
            <p className="max-w-lg text-pretty text-sm leading-6 text-white/65">
              Choose your vehicle, select your service package, and reserve your
              bay time online in under two minutes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded bg-[#c5f875] px-6 py-3 text-sm font-semibold text-[#171a12] transition-colors hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c5f875]"
            >
              Book Service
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