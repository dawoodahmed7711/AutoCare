"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaPlusCircle,
  FaCar,
  FaShieldAlt,
  FaOilCan,
  FaTools,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaBook,
  FaStar
} from "react-icons/fa";

const links = [
  { label: "Register Your Car", href: "/Dashboard/", icon: FaPlusCircle },
  { label: "Registered Cars", href: "/Dashboard/RegisteredCars", icon: FaCar },
  { label: "PPFs", href: "/Dashboard/ppfs", icon: FaShieldAlt },
  { label: "Engine Oil", href: "/Dashboard/engineoil", icon: FaOilCan },
  { label: "Additional Services", href: "/Dashboard/additionalservices", icon: FaTools },
  { label: "Your Bookings", href: "/Dashboard/showBook", icon: FaBook },
  { label: "Reviews", href: "/Dashboard/Reviews", icon: FaStar },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [error ,  setError] = useState("")
  const pathname = usePathname();

  const handleLogout = async () => {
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

  } catch (error) {
    console.log(error);
    setError("Something went wrong");
  }
};

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="fixed right-4 top-4 z-50 rounded-xl bg-white p-3 text-gray-800 shadow-md md:hidden"
      >
        {open ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col bg-white p-5 shadow-[4px_0_24px_rgba(0,0,0,0.08)] transition-transform duration-300 md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo aur website name */}
        <div className="flex flex-col items-center gap-2 border-b border-gray-100 pb-2">
          <img src="/Neon Lime AutoCare Emblem.png" className="w-[55px] h-[55px] rounded-3xl "></img>
         
          <h1 className="text-xl font-extrabold tracking-widest text-gray-900">
            AUTOCARE
          </h1>
        </div>

        {/* Nav buttons */}
        <nav className="mt-6 flex flex-1 flex-col gap-3 overflow-y-auto px-1 pb-2">
          {links.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl border px-3 py-3 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  active
                    ? "border-green-700 bg-green-500 text-black"
                    : "border-gray-100 bg-gray-50 text-gray-700 hover:border-green-700 hover:bg-green-500 hover:text-black"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-green-600 shadow-sm transition-transform group-hover:scale-110">
                  <Icon size={16} />
                </span>
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-100 pt-4">
          <Link 
          onClick={handleLogout}
            href='/'
           
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 shadow-sm transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-md"
          >
            <FaSignOutAlt size={16} />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}