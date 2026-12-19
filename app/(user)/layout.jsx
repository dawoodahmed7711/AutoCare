"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/app/Components/Navbar/page";
import Footer from "@/app/Components/Footer/page";

export default function UserLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = ["/signup", "/login"].includes(pathname?.toLowerCase());

  return (
    <>
      {!isAuthPage && <Navbar />}
      {children}
      {!isAuthPage && <Footer />}
    </>
  );
}