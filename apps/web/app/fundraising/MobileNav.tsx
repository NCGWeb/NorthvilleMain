"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { NAV, PHONE, PHONE_HREF } from "./content";
import { Callback } from "./parts";

/** Full screen hamburger menu for phones and tablets. */
export function MobileNav({ logo }: { logo: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lock = (on: boolean) => { document.documentElement.style.overflow = on ? "hidden" : ""; };
  const close = () => { ref.current?.close(); lock(false); };

  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => { ref.current?.showModal(); lock(true); }} aria-haspopup="dialog" aria-label="Open menu" className="-mr-2 grid h-11 w-11 place-items-center text-white">
        <Menu size={24} aria-hidden />
      </button>
      <dialog ref={ref} aria-label="Menu" onClose={() => lock(false)} className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-navy p-0 text-white">
        {/* Any tap on a link or button closes the menu. */}
        <div onClick={(e) => { if ((e.target as Element).closest("a,button")) close(); }} className="flex min-h-full flex-col px-6 pb-8 font-sans">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 py-3">
            <Link href="/fundraising">{logo}</Link>
            <button type="button" aria-label="Close menu" className="-mr-2 grid h-11 w-11 shrink-0 place-items-center"><X size={24} aria-hidden /></button>
          </div>
          <nav aria-label="Page" className="pt-2">
            {NAV.map((l) => <Link key={l.href} href={l.href} className="block border-b border-white/10 py-4 text-lg font-medium">{l.label}</Link>)}
          </nav>
          <div className="mt-auto pt-8">
            <p className="mb-4 font-semibold"><a href={PHONE_HREF}>{PHONE}</a></p>
            <Callback />
          </div>
        </div>
      </dialog>
    </div>
  );
}
