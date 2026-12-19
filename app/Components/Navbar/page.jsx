
import { Space_Grotesk } from "next/font/google";
import Image from "next/image";
import Link from "next/link";


const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
});
export default function Navbar() {


  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-slate-950/35 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-150">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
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

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm text-white">
          {[
            ["Home", "/"],
            ["Services", "/services"],
            ["Contact", "/contact"],
            
          ].map((item) => (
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

        {/* Buttons */}
        <div className="flex gap-5 items-center">
          <Link
            href="/Login"
            className="text-white transition duration-300 hover:text-[#c5f875]"
          >
            Login
          </Link>

          <Link
            href="/SignUp"
            className="rounded bg-[#b8f34a] px-5 py-2 text-[#171a12] transition duration-300 hover:-translate-y-1 hover:bg-[#a8e63c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f34a]"
          >
            SignUp
          </Link>
        </div>

      </div>
    </nav>
  );
}
