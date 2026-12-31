"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, PHONE } from "./content";
import { Callback } from "./parts";

/** Hamburger menu for phones and tablets. */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="fundraising-menu" aria-label={open ? "Close menu" : "Open menu"} className="-mr-2 grid h-11 w-11 place-items-center text-white">
        {open ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>
      {open && (
        // Any tap inside (a link or the callback button) closes the menu.
        <div id="fundraising-menu" onClick={() => setOpen(false)} className="absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-t border-white/10 bg-navy px-6 pb-6 pt-2 font-sans">
          <nav aria-label="Page">
            {NAV.map((l) => <Link key={l.href} href={l.href} className="block border-b border-white/10 py-3.5 text-base font-medium text-white">{l.label}</Link>)}
          </nav>
          <p className="py-4 font-semibold text-white">{PHONE}</p>
          <Callback />
        </div>
      )}
    </div>
  );
}
