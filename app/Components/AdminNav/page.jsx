"use client";

import { useState } from "react";
import { Space_Grotesk } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
});

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const links = [
    ["Bookings", "/admin/"],
    ["Contacts", "/admin/contacts"],
    ["Reviews", "/admin/Reviews"],
  ];

  const handleLogout = async () => {
    setError("");
    try {
      const response = await fetch("/api/user/logout", {
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Logout failed");
        return;
      }

      router.push("/");
      router.refresh();
    } catch (logoutError) {
      console.error("Logout failed:", logoutError);
      setError("Something went wrong while logging out.");
    }
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-slate-950 shadow-lg shadow-black/10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className={`${spaceGrotesk.className} flex items-center gap-2 text-2xl font-bold tracking-tight text-white`}
        >
          <Image
            src="/Neon Lime AutoCare Emblem.png"
            alt="AutoCare logo"
            width={48}
            height={48}
            className="size-12 rounded-full object-cover"
          />
          <span>
            AUTO<span className="text-[#c5f875]">CARE.</span>
          </span>
        </Link>

        <div className="hidden gap-8 text-sm text-white md:flex">
          {links.map((item) => (
            <Link
              key={item[0]}
              href={item[1]}
              className="relative text-[15px] transition-colors duration-300 hover:text-[#c5f875]
              after:content-[''] after:absolute after:left-0 after:-bottom-2
              after:w-0 after:h-[2px] after:bg-[#c5f875]
              after:transition-all after:duration-300
              hover:after:w-full"
            >
              {item[0]}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-[#b8f34a] px-5 py-2 text-[#171a12] transition duration-300 hover:-translate-y-1 hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a]"
          >
            Logout
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="admin-mobile-navigation"
          className="rounded p-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a] md:hidden"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="admin-mobile-navigation"
          className="border-t border-white/15 bg-slate-950 px-6 py-4 text-white md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="transition-colors hover:text-[#c5f875]"
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className="w-fit rounded bg-[#b8f34a] px-5 py-2 text-[#171a12] transition hover:bg-[#a8e63c]"
            >
              Logout
            </button>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
          </div>
        </div>
      )}
      {error && !menuOpen && <p role="alert" className="px-6 pb-3 text-sm text-red-300">{error}</p>}
    </nav>
  );
}
