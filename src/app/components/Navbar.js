"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/places", "Destinations"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-4">
        <Link href="/" onClick={() => setOpen(false)} className="text-2xl font-extrabold text-blue-700">
          HolidayPackages
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-menu"
          className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-800 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <div
          id="main-menu"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pt-4 md:flex md:w-auto md:flex-row md:gap-2 md:pt-0`}
        >
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
              className={`rounded-lg px-3 py-2 font-medium ${
                pathname === href ? "bg-blue-100 text-blue-800" : "text-gray-700 hover:text-blue-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}