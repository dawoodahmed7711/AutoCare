
import Link from "next/link";

const iconPaths = {
  home: [
    "M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9.5 20v-6h5v6",
  ],
  services: [
    "M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-2-2 2.7-3.7Z",
  ],
  garage: [
    "M5 17h14l1-5-2-5H6l-2 5 1 5ZM4 12h16M7 17v2m10-2v2M7 14h.01M17 14h.01",
  ],
  booking: [
    "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16",
  ],
  studio: [
    "M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.8-3 2 2 0 0 1 1.7-3h.8a3.5 3.5 0 0 0 3.5-3.5A8.5 8.5 0 0 0 12 3ZM7.5 10h.01M10 6.5h.01m5 .5h.01m2.5 4h.01",
  ],
  external: ["M14 4h6v6M20 4l-9 9M18 13v6H5V6h6"],
};

function FooterIcon({ name, className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#191c16] py-16 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold">
              AUTO<span className="text-[#c5f875]">CARE.</span>
            </h2>

            <p className="mt-4 max-w-sm text-white/65 leading-7">
              Your trusted partner for premium automotive
              maintenance and vehicle care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4">

              <Link href="/" className="flex items-center gap-3 text-white/65 hover:text-[#c5f875] transition duration-300">
                <FooterIcon name="home" /> Home
                <FooterIcon name="external" className="ml-auto h-3.5 w-3.5" />
              </Link>

              <Link href="/services" className="flex items-center gap-3 text-white/65 hover:text-[#c5f875] transition duration-300">
                <FooterIcon name="services" /> Services
                <FooterIcon name="external" className="ml-auto h-3.5 w-3.5" />
              </Link>

              <Link href="/garage" className="flex items-center gap-3 text-white/65 hover:text-[#c5f875] transition duration-300">
                <FooterIcon name="garage" /> My Garage
                <FooterIcon name="external" className="ml-auto h-3.5 w-3.5" />
              </Link>

              <Link href="/booking" className="flex items-center gap-3 text-white/65 hover:text-[#c5f875] transition duration-300">
                <FooterIcon name="booking" /> Booking
                <FooterIcon name="external" className="ml-auto h-3.5 w-3.5" />
              </Link>

              <Link href="/ppf-visualizer" className="flex items-center gap-3 text-white/65 hover:text-[#c5f875] transition duration-300">
                <FooterIcon name="studio" /> PPF Studio
                <FooterIcon name="external" className="ml-auto h-3.5 w-3.5" />
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">
              Get In Touch
            </h3>

            <p className="text-white/65">
              Need help with your vehicle?
            </p>

            <Link
              href="/booking"
              className="inline-block mt-5 bg-[#c5f875] text-black px-6 py-3 rounded-lg font-semibold hover:bg-white transition duration-300"
            >
              Book a Service
            </Link>
          </div>

        </div>

        <div className="mt-16 border-t border-white/15 pt-7">
          <p className="text-sm text-white/45">
            © 2026 AutoCare. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
